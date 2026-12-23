<?php
class ProfileController extends Controller
{
    public function index()
    {
        $userModel = new User($this->conn);
        $student = $userModel->findById($this->studentID);

        if (!$student) {
            $this->setMessage(
                'No user record was found for user ID ' . $this->studentID . '. Please add this user to the Users table.',
                'error'
            );
        }

        $userName = $student['userName'] ?? '';

        $this->view('profile', [
            'pageTitle' => 'My Profile',
            'styles' => ['css/student.css', 'css/profile.css'],
            'scripts' => ['js/profile.js'],
            'userFound' => $student !== null,
            'studentID' => $this->studentID,
            'userName' => $userName,
            'userEmail' => $student['email'] ?? '',
            'accountStatus' => $student['accountStatus'] ?? 'Unknown',
            'roleName' => $student['roleName'] ?? 'Student',
            'departmentName' => $student['departmentName'] ?? 'Not assigned',
            'initial' => $userName !== '' ? mb_strtoupper(mb_substr($userName, 0, 1)) : 'S'
        ]);
    }

    public function update()
    {
        $userModel = new User($this->conn);
        $fullName = $this->post('fullName');
        $email = $this->post('email');
        $error = $userModel->validateProfile($fullName, $email);

        if ($error !== '') {
            $this->setMessage($error, 'error');
        } elseif ($userModel->updateProfile($this->studentID, $fullName, $email)) {
            $this->setMessage('Your profile has been updated successfully.');
        } elseif ($userModel->isDuplicateError()) {
            $this->setMessage('This email address is already used by another account.', 'error');
        } else {
            $this->setMessage('Could not update your profile. Please try again.', 'error');
        }

        $this->redirect('profile');
    }
}
