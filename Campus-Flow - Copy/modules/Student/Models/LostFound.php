<?php
class LostFound extends Model
{
    public function getOpenReports()
    {
        return $this->fetchAll(
            "SELECT lfID, reportType, itemName, itemDescription, location, lfDate, itemStatus
             FROM LostFound
             WHERE itemStatus = 'Open'
             ORDER BY lfDate DESC, lfID DESC"
        );
    }

    // Returns an error message, or an empty string when the data is valid.
    public function validate($data)
    {
        if (!in_array($data['reportType'], ['Lost', 'Found'], true)) {
            return 'Please select whether the item was lost or found.';
        }
        if (mb_strlen($data['itemName']) < 2 || mb_strlen($data['itemName']) > 150) {
            return 'Item name must be between 2 and 150 characters.';
        }
        if ($data['location'] === '' || mb_strlen($data['location']) > 200) {
            return 'Please enter a location (up to 200 characters).';
        }
        if (!$this->isValidDate($data['lfDate'], 'Y-m-d') || $data['lfDate'] > date('Y-m-d')) {
            return 'Please select a valid date that is today or earlier.';
        }
        if (mb_strlen($data['description']) < 5 || mb_strlen($data['description']) > 1000) {
            return 'Description must be between 5 and 1000 characters.';
        }
        return '';
    }

    public function create($studentID, $data)
    {
        return $this->execute(
            "INSERT INTO LostFound
             (reportType, reportedBy, itemName, itemDescription, location, lfDate)
             VALUES (?, ?, ?, ?, ?, ?)",
            'sissss',
            [
                $data['reportType'], $studentID, $data['itemName'],
                $data['description'], $data['location'], $data['lfDate']
            ]
        ) !== false;
    }
}
