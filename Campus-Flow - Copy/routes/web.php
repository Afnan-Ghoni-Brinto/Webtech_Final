
<?php

$router->get('/', 'AuthController', 'login');

$router->get('/login', 'AuthController', 'login');

$router->get('/logout', 'AuthController', 'logout');

$router->get('/student/dashboard', 'AuthController', 'studentDashboard');

$router->get('/admin/dashboard', 'DashboardController', 'index');

$router->get('/admin/users', 'UserController', 'index');

$router->get('/admin/announcements', 'AnnouncementController', 'index');

$router->get('/admin/clubs', 'ClubController', 'index');

$router->get('/admin/events', 'EventController', 'index');

$router->get('/admin/facilities', 'FacilityController', 'index');

$router->get('/admin/complaints', 'ComplaintController', 'index');

$router->get('/admin/buildings', 'BuildingController', 'index');

$router->get('/admin/departments', 'DepartmentController', 'index');

$router->post('/login', 'AuthController', 'authenticate');