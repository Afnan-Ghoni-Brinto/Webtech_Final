<?php
class ClubController extends Controller
{
    public function index()
    {
        $clubModel = new Club($this->conn);

        $this->view('clubs', [
            'pageTitle' => 'Clubs',
            'styles' => ['../../Assets/css/common.css', 'css/student.css', 'css/clubs.css'],
            'scripts' => ['js/clubs.js'],
            'clubs' => $clubModel->getAllForStudent($this->studentID),
            'membershipCount' => $this->twoDigits($clubModel->countMemberships($this->studentID))
        ]);
    }

    public function join()
    {
        $clubModel = new Club($this->conn);
        $clubID = (int) $this->post('clubID');

        if ($clubModel->join($this->studentID, $clubID)) {
            $this->setMessage('You joined the club successfully.');
        } elseif ($clubModel->isDuplicateError()) {
            $this->setMessage('You are already a member of this club.', 'error');
        } else {
            $this->setMessage('Unable to join this club. Please try again.', 'error');
        }

        $this->redirect('clubs');
    }
}
