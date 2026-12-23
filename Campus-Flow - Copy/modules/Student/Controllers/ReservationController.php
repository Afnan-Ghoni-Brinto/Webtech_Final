<?php
class ReservationController extends Controller
{
    public function index()
    {
        $reservationModel = new Reservation($this->conn);
        $reservations = $reservationModel->getByStudent($this->studentID);

        $counts = ['Pending' => 0, 'Approved' => 0, 'Rejected' => 0, 'Cancelled' => 0];
        foreach ($reservations as $reservation) {
            $counts[$reservation['reservationStatus']]++;
        }

        $this->view('reservations', [
            'pageTitle' => 'Reservations',
            'styles' => ['css/student.css', 'css/reservations.css'],
            'scripts' => ['js/reservations.js'],
            'rooms' => $reservationModel->getAvailableRooms(),
            'reservations' => $reservations,
            'totalCount' => $this->twoDigits(count($reservations)),
            'pendingCount' => $this->twoDigits($counts['Pending']),
            'approvedCount' => $this->twoDigits($counts['Approved']),
            'rejectedCount' => $this->twoDigits($counts['Rejected'])
        ]);
    }

    public function create()
    {
        $reservationModel = new Reservation($this->conn);
        $data = [
            'roomID' => (int) $this->post('roomID'),
            'reservationDate' => $this->post('reservationDate'),
            'startTime' => $this->post('startTime'),
            'endTime' => $this->post('endTime'),
            'purpose' => $this->post('purpose')
        ];
        $error = $reservationModel->validate($data);

        if ($error !== '') {
            $this->setMessage($error, 'error');
        } elseif ($reservationModel->create($this->studentID, $data)) {
            $this->setMessage('Your reservation request was submitted successfully.');
        } else {
            $this->setMessage('The reservation request could not be submitted. Please try again.', 'error');
        }

        $this->redirect('reservations');
    }

    public function cancel()
    {
        $reservationModel = new Reservation($this->conn);
        $reservationID = (int) $this->post('reservationID');

        if ($reservationModel->cancel($reservationID, $this->studentID)) {
            $this->setMessage('Your pending reservation request has been cancelled.');
        } else {
            $this->setMessage('Only your pending reservation requests can be cancelled.', 'error');
        }

        $this->redirect('reservations');
    }
}
