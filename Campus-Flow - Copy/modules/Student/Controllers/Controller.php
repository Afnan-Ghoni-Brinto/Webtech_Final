<?php
// Escape a value before printing it in a view.
function e($value)
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

// Base controller: common functions used by all other controllers.
class Controller
{
    protected $conn;
    protected $studentID;

    public function __construct($conn)
    {
        $this->conn = $conn;

        // TEMPORARY: until the login module is connected, always use student 1.
        // Later, replace 1 with the user ID that the login saves in $_SESSION.
        $this->studentID = 1;
    }

    // Show a view between the shared header and footer.
    // Each key of $data becomes a variable inside the view.
    protected function view($view, $data = [])
    {
        $notificationModel = new Notification($this->conn);
        $data['notifications'] = $notificationModel->getLatest($this->studentID);
        $data['unreadCount'] = $notificationModel->countUnread($this->studentID);

        // Take the message saved by setMessage() so that it is shown only once.
        $data['message'] = $_SESSION['studentMessage'] ?? '';
        $data['messageType'] = $_SESSION['studentMessageType'] ?? 'success';
        unset($_SESSION['studentMessage'], $_SESSION['studentMessageType']);

        $data['activePage'] = $view;

        extract($data);
        require __DIR__ . '/../Views/header.php';
        require __DIR__ . '/../Views/' . $view . '.php';
        require __DIR__ . '/../Views/footer.php';
    }

    // Save a message to show on the next page.
    protected function setMessage($message, $type = 'success')
    {
        $_SESSION['studentMessage'] = $message;
        $_SESSION['studentMessageType'] = $type;
    }

    protected function redirect($page)
    {
        header('Location: index.php?page=' . $page);
        exit();
    }

    // Read a text value from the submitted form.
    protected function post($name)
    {
        $value = $_POST[$name] ?? '';
        if (!is_string($value)) {
            return '';
        }
        // Browsers send a new line as two characters; count it as one.
        return trim(str_replace("\r\n", "\n", $value));
    }

    // Show a number with at least two digits, e.g. 3 becomes 03.
    protected function twoDigits($number)
    {
        return str_pad((string) $number, 2, '0', STR_PAD_LEFT);
    }
}
