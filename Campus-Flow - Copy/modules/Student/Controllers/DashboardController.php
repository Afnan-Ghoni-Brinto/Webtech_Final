<?php
class DashboardController extends Controller
{
    public function index()
    {
        $userModel = new User($this->conn);
        $eventModel = new Event($this->conn);
        $clubModel = new Club($this->conn);
        $reservationModel = new Reservation($this->conn);
        $complaintModel = new Complaint($this->conn);
        $announcementModel = new Announcement($this->conn);

        $student = $userModel->findById($this->studentID);

        $this->view('dashboard', [
            'pageTitle' => 'Student Dashboard',
            'styles' => ['../../Assets/css/common.css', 'css/student.css'],
            'studentName' => $student['userName'] ?? 'Student',
            'registeredEvents' => $eventModel->countRegistrations($this->studentID),
            'clubMemberships' => $clubModel->countMemberships($this->studentID),
            'pendingReservations' => $reservationModel->countPending($this->studentID),
            'activeComplaints' => $complaintModel->countActive($this->studentID),
            'upcomingEvents' => $eventModel->getUpcoming(5),
            'announcements' => $announcementModel->getForStudents(5)
        ]);
    }
}
