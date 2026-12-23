<?php
class Notification extends Model
{
    public function getLatest($userID, $limit = 5)
    {
        return $this->fetchAll(
            "SELECT notificationMessage, createdAt, isRead
             FROM Notifications
             WHERE userID = ?
             ORDER BY createdAt DESC, notificationID DESC
             LIMIT ?",
            'ii',
            [$userID, $limit]
        );
    }

    public function countUnread($userID)
    {
        return $this->fetchCount(
            "SELECT COUNT(*) AS total FROM Notifications
             WHERE userID = ? AND isRead = 0",
            'i',
            [$userID]
        );
    }
}
