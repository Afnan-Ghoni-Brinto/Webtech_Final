<?php
class Club extends Model
{
    // All clubs, with isMember = 1 for the clubs this student has joined.
    public function getAllForStudent($studentID)
    {
        return $this->fetchAll(
            "SELECT c.clubID, c.clubName, c.clubDescription, c.contactEmail,
                    CASE WHEN cm.membershipID IS NULL THEN 0 ELSE 1 END AS isMember
             FROM Clubs c
             LEFT JOIN ClubMemberships cm ON c.clubID = cm.clubID AND cm.userID = ?
             ORDER BY c.clubName ASC",
            'i',
            [$studentID]
        );
    }

    public function countMemberships($studentID)
    {
        return $this->fetchCount(
            "SELECT COUNT(*) AS total FROM ClubMemberships WHERE userID = ?",
            'i',
            [$studentID]
        );
    }

    public function join($studentID, $clubID)
    {
        return $this->execute(
            "INSERT INTO ClubMemberships (userID, clubID) VALUES (?, ?)",
            'ii',
            [$studentID, $clubID]
        ) !== false;
    }
}
