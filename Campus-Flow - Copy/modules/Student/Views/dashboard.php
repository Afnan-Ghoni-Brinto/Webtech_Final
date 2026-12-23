      <section class="dashboard-content">
        <div class="welcome">
          <h2>Welcome back, <?= e($studentName) ?>!</h2>
          <p>Here’s what’s happening around your campus.</p>
        </div>

        <section class="stats-grid" aria-label="Student summary">
          <article class="stat-card">
            <p>Registered Events</p>
            <strong><?= $registeredEvents ?></strong>
          </article>
          <article class="stat-card">
            <p>Club Memberships</p>
            <strong><?= $clubMemberships ?></strong>
          </article>
          <article class="stat-card">
            <p>Pending Reservations</p>
            <strong><?= $pendingReservations ?></strong>
          </article>
          <article class="stat-card">
            <p>Active Complaints</p>
            <strong><?= $activeComplaints ?></strong>
          </article>
        </section>

        <section class="information-grid">
          <article class="info-card">
            <h3>Upcoming Events</h3>
            <ul>
              <?php if (count($upcomingEvents) > 0): ?>
                <?php foreach ($upcomingEvents as $event): ?>
                  <li>
                    <strong><?= e($event['eventTitle']) ?></strong><br>
                    <?= e(date('d M Y', strtotime($event['eventDate']))) ?>
                    <?php if (!empty($event['eventStart'])): ?>
                      at <?= e(date('h:i A', strtotime($event['eventStart']))) ?>
                    <?php endif; ?>
                    <?php if (!empty($event['eventLocation'])): ?>
                      — <?= e($event['eventLocation']) ?>
                    <?php endif; ?>
                  </li>
                <?php endforeach; ?>
              <?php else: ?>
                <li>No upcoming events available.</li>
              <?php endif; ?>
            </ul>
          </article>
          <article class="info-card">
            <h3>Recent Announcements</h3>
            <ul>
              <?php if (count($announcements) > 0): ?>
                <?php foreach ($announcements as $announcement): ?>
                  <li><?= e($announcement['title']) ?></li>
                <?php endforeach; ?>
              <?php else: ?>
                <li>No recent announcements available.</li>
              <?php endif; ?>
            </ul>
          </article>
        </section>

        <section class="quick-access">
          <h3>Quick Access</h3>
          <div class="quick-grid">
            <a class="quick-card" href="index.php?page=clubs">Browse<br>Clubs</a>
            <a class="quick-card" href="index.php?page=events">Explore<br>Events</a>
            <a class="quick-card" href="index.php?page=facilities-rooms">Reserve a<br>Room</a>
            <a class="quick-card" href="index.php?page=complaints">Submit a<br>Complaint</a>
          </div>
        </section>
      </section>
