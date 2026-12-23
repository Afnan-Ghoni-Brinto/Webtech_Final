<?php
// Sidebar links: page => label
$menu = [
    'dashboard' => 'Dashboard',
    'announcements' => 'Announcements',
    'clubs' => 'Clubs',
    'events' => 'Events',
    'facilities-rooms' => 'Facilities & Rooms',
    'reservations' => 'Reservations',
    'complaints' => 'Complaints',
    'lost-found' => 'Lost & Found',
    'profile' => 'My Profile'
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Campus Flow | <?= e($pageTitle) ?></title>
  <?php foreach ($styles as $style): ?>
    <link rel="stylesheet" href="<?= e($style) ?>">
  <?php endforeach; ?>
</head>
<body>
<div class="app-shell">
  <aside class="sidebar" id="sidebar">
    <div class="brand"><h2>Campus Flow</h2><p>Student Portal</p></div>
    <nav class="side-nav" aria-label="Student navigation">
      <?php foreach ($menu as $page => $label): ?>
        <a class="nav-link<?= $page === 'profile' ? ' profile-link' : '' ?><?= $page === $activePage ? ' active' : '' ?>"
           href="index.php?page=<?= e($page) ?>"><?= e($label) ?></a>
      <?php endforeach; ?>
      <a class="nav-link logout-link" href="../../index.php">Logout</a>
    </nav>
  </aside>

  <main class="main-area">
    <header class="topbar">
      <button class="menu-toggle" id="menuToggle" type="button" aria-label="Toggle navigation">☰</button>
      <h1><?= e($pageTitle) ?></h1>
      <div class="topbar-actions">
        <button class="notification-button" id="notificationButton" type="button">
          Notifications (<?= $unreadCount ?>)
        </button>
        <span class="role-badge">Student</span>
        <div class="notification-popover" id="notificationPopover" hidden>
          <h3>Notifications</h3>
          <?php foreach ($notifications as $notification): ?>
            <p><?= e($notification['notificationMessage']) ?></p>
          <?php endforeach; ?>
          <?php if (!$notifications): ?>
            <p>No notifications yet.</p>
          <?php endif; ?>
        </div>
      </div>
    </header>
