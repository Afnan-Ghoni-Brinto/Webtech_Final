<?php
class Reservation extends Model
{
    // Rooms that can be selected in the reservation form.
    public function getAvailableRooms()
    {
        return $this->fetchAll(
            "SELECT r.roomID, r.roomNumber, r.roomType, r.capacity, b.buildingName
             FROM Rooms r
             INNER JOIN Building b ON r.buildingID = b.buildingID
             WHERE r.roomStatus = 'Available'
             ORDER BY b.buildingName, r.roomNumber"
        );
    }

    public function getByStudent($studentID)
    {
        return $this->fetchAll(
            "SELECT rs.reservationID, rs.reservationDate, rs.startTime, rs.endTime,
                    rs.purpose, rs.reservationStatus, rs.requestedAt,
                    r.roomNumber, r.roomType, b.buildingName
             FROM Reservations rs
             INNER JOIN Rooms r ON rs.roomID = r.roomID
             INNER JOIN Building b ON r.buildingID = b.buildingID
             WHERE rs.userID = ?
             ORDER BY rs.requestedAt DESC, rs.reservationID DESC",
            'i',
            [$studentID]
        );
    }

    public function countPending($studentID)
    {
        return $this->fetchCount(
            "SELECT COUNT(*) AS total FROM Reservations
             WHERE userID = ? AND reservationStatus = 'Pending'",
            'i',
            [$studentID]
        );
    }

    // Returns an error message, or an empty string when the request is valid.
    public function validate($data)
    {
        if ($data['roomID'] <= 0 || $data['reservationDate'] === '' || $data['startTime'] === ''
            || $data['endTime'] === '' || $data['purpose'] === '') {
            return 'Please complete all reservation fields.';
        }
        if (mb_strlen($data['purpose']) > 500) {
            return 'Purpose must be 500 characters or fewer.';
        }
        if (!$this->isValidDate($data['reservationDate'], 'Y-m-d')
            || !$this->isValidDate($data['startTime'], 'H:i')
            || !$this->isValidDate($data['endTime'], 'H:i')) {
            return 'Please enter a valid date and time.';
        }
        if ($data['reservationDate'] < date('Y-m-d')) {
            return 'Please select today or a future date.';
        }
        if ($data['startTime'] >= $data['endTime']) {
            return 'The end time must be later than the start time.';
        }
        if ($data['reservationDate'] === date('Y-m-d') && $data['startTime'] < date('H:i')) {
            return 'The start time has already passed. Please select a later time.';
        }

        $room = $this->fetchOne(
            "SELECT roomStatus FROM Rooms WHERE roomID = ?",
            'i',
            [$data['roomID']]
        );
        if (!$room) {
            return 'The selected room could not be found.';
        }
        if ($room['roomStatus'] !== 'Available') {
            return 'This room is not currently available.';
        }
        if ($this->hasConflict($data)) {
            return 'This room already has a pending or approved reservation during that time.';
        }
        return '';
    }

    private function hasConflict($data)
    {
        return $this->fetchCount(
            "SELECT COUNT(*) AS total FROM Reservations
             WHERE roomID = ? AND reservationDate = ?
             AND reservationStatus IN ('Pending', 'Approved')
             AND startTime < ? AND endTime > ?",
            'isss',
            [$data['roomID'], $data['reservationDate'], $data['endTime'], $data['startTime']]
        ) > 0;
    }

    public function create($studentID, $data)
    {
        return $this->execute(
            "INSERT INTO Reservations
             (roomID, userID, reservationDate, startTime, endTime, purpose)
             VALUES (?, ?, ?, ?, ?, ?)",
            'iissss',
            [
                $data['roomID'], $studentID, $data['reservationDate'],
                $data['startTime'], $data['endTime'], $data['purpose']
            ]
        ) !== false;
    }

    // Only the student's own pending request can be cancelled.
    public function cancel($reservationID, $studentID)
    {
        return $this->execute(
            "UPDATE Reservations
             SET reservationStatus = 'Cancelled'
             WHERE reservationID = ? AND userID = ? AND reservationStatus = 'Pending'",
            'ii',
            [$reservationID, $studentID]
        ) > 0;
    }
}
