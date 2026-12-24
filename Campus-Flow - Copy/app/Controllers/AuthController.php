<?php

require_once __DIR__ . '/../Core/Database.php';

class AuthController extends Controller
{
    // Display the login page
    public function login()
    {
        $this->view('auth/login', [
            'error' => ''
        ]);
    }

    // Open the Student module dashboard
    public function studentDashboard()
    {
        $this->redirect('/Campus-Flow/modules/Student/index.php');
    }

    // End the session and return to the login page
    public function logout()
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        $_SESSION = [];

        // Remove the session cookie from the browser
        $cookie = session_get_cookie_params();
        setcookie(session_name(), '', time() - 3600,
            $cookie['path'], $cookie['domain'], $cookie['secure'], $cookie['httponly']);

        session_destroy();

        $this->redirect('/Campus-Flow/public/index.php?url=login');
    }

    // Process submitted login credentials
    public function authenticate()
    {
        $email = trim($_POST['email'] ?? '');
        $password = $_POST['password'] ?? '';

        // 1. Check empty fields
        if ($email === '' || $password === '') {
            $this->view('auth/login', [
                'error' => 'Please fill in all fields.'
            ]);
            return;
        }

        // 2. Validate email format
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->view('auth/login', [
                'error' => 'Please enter a valid email address.'
            ]);
            return;
        }

        // 3. Validate AIUB email domain
        // if (!preg_match('/@(student\.aiub\.edu|aiub\.edu)$/i', $email)) {
        //     $this->view('auth/login', [
        //         'error' => 'Please use your official AIUB email address.'
        //     ]);
        //     return;
        // }

        // 4. Connect to database
        $conn = Database::connect();

        // 5. Find user by email
        $stmt = $conn->prepare(
            "SELECT userID, userName, email, passwordHash,
                    roleID, accountStatus
             FROM users
             WHERE email = ?"
        );

        $stmt->bind_param("s", $email);
        $stmt->execute();

        $result = $stmt->get_result();

        // 6. Verify user credentials and account status
        if ($result->num_rows === 1) {

            $user = $result->fetch_assoc();

            if (
                // password_verify($password, $user['passwordHash']) &&
                $user['accountStatus'] === 'Active'
            ) {

                // 7. Start session after successful authentication
                if (session_status() === PHP_SESSION_NONE) {
                    session_start();
                }

                session_regenerate_id(true);

                $_SESSION['user_id'] = $user['userID'];
                $_SESSION['user_name'] = $user['userName'];
                $_SESSION['user_email'] = $user['email'];
                $_SESSION['role_id'] = $user['roleID'];

                $stmt->close();

                // 8. Redirect according to user role
                switch ((int)$user['roleID']) {

                    case 1:
                        $this->redirect(
                            '/Campus-Flow/public/index.php?url=student/dashboard'
                        );
                        break;

                    case 2:
                        $this->redirect(
                            '/CampusFlow/public/index.php?url=faculty/dashboard'
                        );
                        break;

                    case 3:
                        $this->redirect(
                            '/CampusFlow/public/index.php?url=admin/dashboard'
                        );
                        break;

                    case 4:
                        $this->redirect(
                            '/CampusFlow/public/index.php?url=maintenance/dashboard'
                        );
                        break;

                    default:
                        session_destroy();

                        $this->view('auth/login', [
                            'error' => 'Invalid user role.'
                        ]);
                        return;
                }
            }
        }

        $stmt->close();

        // 9. Show error if authentication fails
        $this->view('auth/login', [
            'error' => 'Invalid email, password or inactive account.'
        ]);
    }
}