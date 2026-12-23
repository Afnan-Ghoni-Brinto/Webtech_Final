<?php
class EventController extends Controller
{
    public function index()
    {
        $eventModel = new Event($this->conn);
        $events = $eventModel->getUpcomingForStudent($this->studentID);
        $registeredCount = 0;

        foreach ($events as $key => $event) {
            if ($event['isRegistered']) {
                $registeredCount++;
            }
            $events[$key]['isFull'] = $eventModel->isFull($event);
            $events[$key]['isClosed'] = $eventModel->isDeadlinePassed($event);
        }

        $this->view('events', [
            'pageTitle' => 'Events',
            'styles' => ['css/student.css', 'css/events.css'],
            'scripts' => ['js/events.js'],
            'events' => $events,
            'registeredCount' => $this->twoDigits($registeredCount)
        ]);
    }

    public function register()
    {
        $eventModel = new Event($this->conn);
        $eventID = (int) $this->post('eventID');
        $error = $eventModel->getRegistrationError($eventID);

        if ($error !== '') {
            $this->setMessage($error, 'error');
        } elseif ($eventModel->register($eventID, $this->studentID)) {
            $this->setMessage('You have successfully registered for the event.');
        } else {
            $this->setMessage('Registration could not be completed. Please try again.', 'error');
        }

        $this->redirect('events');
    }

    public function cancel()
    {
        $eventModel = new Event($this->conn);
        $eventID = (int) $this->post('eventID');

        if ($eventModel->cancelRegistration($eventID, $this->studentID)) {
            $this->setMessage('Your event registration has been cancelled.');
        } else {
            $this->setMessage('No active registration was found for this event.', 'error');
        }

        $this->redirect('events');
    }
}
