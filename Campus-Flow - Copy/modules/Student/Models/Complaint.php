<?php
class Complaint extends Model
{
    public $categories = [
        'Classroom', 'Washroom', 'Electricity', 'Air Conditioning',
        'Internet', 'Furniture', 'Other'
    ];

    public function getByStudent($studentID)
    {
        return $this->fetchAll(
            "SELECT complaintID, complaintDescription, category, complaintStatus,
                    submissionDate, resolutionNotes, resolvedAt
             FROM Complaints
             WHERE submittedBy = ?
             ORDER BY submissionDate DESC, complaintID DESC",
            'i',
            [$studentID]
        );
    }

    public function countActive($studentID)
    {
        return $this->fetchCount(
            "SELECT COUNT(*) AS total FROM Complaints
             WHERE submittedBy = ?
             AND complaintStatus IN ('Submitted', 'Assigned', 'In Progress')",
            'i',
            [$studentID]
        );
    }

    // Returns an error message, or an empty string when the data is valid.
    public function validate($data)
    {
        if ($data['title'] === '' || $data['category'] === ''
            || $data['location'] === '' || $data['description'] === '') {
            return 'Please complete all required fields.';
        }
        if (mb_strlen($data['title']) < 3 || mb_strlen($data['title']) > 100) {
            return 'Complaint title must be between 3 and 100 characters.';
        }
        if (!in_array($data['category'], $this->categories, true)) {
            return 'Please select a valid complaint category.';
        }
        if (mb_strlen($data['location']) > 120) {
            return 'Location must be 120 characters or fewer.';
        }
        if (mb_strlen($data['description']) < 10 || mb_strlen($data['description']) > 1000) {
            return 'Description must be between 10 and 1000 characters.';
        }
        return '';
    }

    public function create($studentID, $data)
    {
        // The Complaints table has no title or location column,
        // so these details are saved together in complaintDescription.
        $fullDescription = "Title: " . $data['title']
            . "\nLocation: " . $data['location']
            . "\n\nDetails: " . $data['description'];

        return $this->execute(
            "INSERT INTO Complaints (submittedBy, complaintDescription, category)
             VALUES (?, ?, ?)",
            'iss',
            [$studentID, $fullDescription, $data['category']]
        ) !== false;
    }

    // Read the title back from the saved description.
    public function getTitle($complaint)
    {
        if (preg_match('/^Title: (.+)/', $complaint['complaintDescription'], $matches)) {
            return $matches[1];
        }
        return 'Complaint #' . $complaint['complaintID'];
    }
}
