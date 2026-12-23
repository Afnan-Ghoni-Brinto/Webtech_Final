<?php
// Front controller: every Student page is opened through this file.
// Example: index.php?page=events  or  index.php?page=events&action=register

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Keep PHP's date and time the same as the campus (XAMPP uses another zone by default).
date_default_timezone_set('Asia/Dhaka');

// Database connection of the main project. This file creates $conn.
require_once __DIR__ . '/../../Config/database.php';
$conn->set_charset('utf8mb4');

// Load a class file from Models or Controllers when the class is first used.
spl_autoload_register(function ($className) {
    foreach (['Models', 'Controllers'] as $folder) {
        $file = __DIR__ . '/' . $folder . '/' . $className . '.php';
        if (is_file($file)) {
            require_once $file;
            return;
        }
    }
});

// GET routes show a page: page => [controller, method]
$getRoutes = [
    'dashboard'        => ['DashboardController', 'index'],
    'announcements'    => ['AnnouncementController', 'index'],
    'clubs'            => ['ClubController', 'index'],
    'events'           => ['EventController', 'index'],
    'facilities-rooms' => ['FacilityController', 'index'],
    'reservations'     => ['ReservationController', 'index'],
    'complaints'       => ['ComplaintController', 'index'],
    'lost-found'       => ['LostFoundController', 'index'],
    'profile'          => ['ProfileController', 'index'],
];

// POST routes process a form: page/action => [controller, method]
$postRoutes = [
    'clubs/join'          => ['ClubController', 'join'],
    'events/register'     => ['EventController', 'register'],
    'events/cancel'       => ['EventController', 'cancel'],
    'reservations/create' => ['ReservationController', 'create'],
    'reservations/cancel' => ['ReservationController', 'cancel'],
    'complaints/submit'   => ['ComplaintController', 'submit'],
    'lost-found/report'   => ['LostFoundController', 'report'],
    'profile/update'      => ['ProfileController', 'update'],
];

$page = $_GET['page'] ?? 'dashboard';
$action = $_GET['action'] ?? '';
$route = null;

if (is_string($page) && is_string($action)) {
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $route = $postRoutes[$page . '/' . $action] ?? null;
    } else {
        $route = $getRoutes[$page] ?? null;
    }
}

if ($route === null) {
    http_response_code(404);
    echo 'Page not found. <a href="index.php">Go to the dashboard</a>';
    exit();
}

[$controllerName, $method] = $route;
$controller = new $controllerName($conn);
$controller->$method();
