<?php
class Announcement extends Model
{
    // Published announcements whose audience includes students.
    public function getForStudents($limit = 1000)
    {
        return $this->fetchAll(
            "SELECT a.title, a.category, a.content, a.publishedAt
             FROM Announcements a
             INNER JOIN AnnouncementAudience aa ON a.announcementID = aa.announcementID
             INNER JOIN Roles r ON aa.roleID = r.roleID
             WHERE a.announcementStatus = 'Published' AND r.roleName = 'Student'
             ORDER BY a.publishedAt DESC, a.announcementID DESC
             LIMIT ?",
            'i',
            [$limit]
        );
    }
}
