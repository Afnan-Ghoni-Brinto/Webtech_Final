<?php
class AnnouncementController extends Controller
{
    public function index()
    {
        $announcementModel = new Announcement($this->conn);
        $announcements = $announcementModel->getForStudents();

        // The slug is used by the category filter and the CSS, e.g. "Events" becomes "events".
        foreach ($announcements as $key => $announcement) {
            $category = strtolower(trim($announcement['category']));
            $announcements[$key]['categorySlug'] = preg_replace('/[^a-z0-9]+/', '-', $category);
        }

        $this->view('announcements', [
            'pageTitle' => 'Announcements',
            'styles' => ['../../Assets/css/common.css', 'css/student.css', 'css/announcements.css'],
            'scripts' => ['js/announcements.js'],
            'announcements' => $announcements
        ]);
    }
}
