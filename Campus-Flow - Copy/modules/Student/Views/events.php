    <section class="dashboard-content events-content">
      <div class="events-heading">
        <div>
          <h2>Explore Campus Events</h2>
          <p>Browse upcoming university events, view their details and manage your registrations.</p>
        </div>
        <div class="registered-summary">
          <span>My Registered Events</span>
          <strong id="registeredCount"><?= $registeredCount ?></strong>
        </div>
      </div>

      <?php if ($message !== ''): ?>
        <p class="events-note <?= e($messageType) ?>" role="status"><?= e($message) ?></p>
      <?php endif; ?>

      <div class="events-toolbar">
        <label class="event-search" for="eventSearch">
          <span aria-hidden="true">⌕</span>
          <input type="search" id="eventSearch" placeholder="Search events..." autocomplete="off">
        </label>
        <select id="eventCategory" aria-label="Filter events by category">
          <option value="all">All Events</option>
        </select>
        <select id="registrationFilter" aria-label="Filter events by registration status">
          <option value="all">All Events</option>
          <option value="registered">Registered</option>
          <option value="not-registered">Not Registered</option>
        </select>
      </div>

      <div class="events-results">
        <h3>Upcoming Events</h3>
        <span id="resultsText">Showing <?= count($events) ?> events</span>
      </div>

      <div class="events-grid" id="eventsGrid">
        <?php foreach ($events as $event):
          $title = $event['eventTitle'];
          $description = $event['eventDetails'] ?: 'No additional event details have been provided.';
          $date = new DateTime($event['eventDate']);
          $start = date('h:i A', strtotime($event['eventStart']));
          $end = date('h:i A', strtotime($event['eventEnd']));
          $searchText = mb_strtolower($title . ' ' . $description . ' ' . $event['eventLocation']);
          $registered = (int)$event['isRegistered'] > 0;
        ?>
          <article class="event-card"
            data-category="all"
            data-search="<?= e($searchText) ?>"
            data-event-id="<?= (int)$event['eventID'] ?>"
            data-registered="<?= $registered ? 'true' : 'false' ?>">
            <div class="event-banner technology-banner">
              <span>CAMPUS EVENT</span><strong>EV</strong>
            </div>
            <div class="event-card-body">
              <div class="event-date">
                <strong><?= $date->format('d') ?></strong>
                <span><?= strtoupper($date->format('M')) ?><br><?= $date->format('Y') ?></span>
              </div>
              <div class="event-main">
                <h3><?= e($title) ?></h3>
                <p><?= e($description) ?></p>
              </div>
            </div>
            <div class="event-meta">
              <span>◷ <?= e($start) ?> – <?= e($end) ?></span>
              <span>⌖ <?= e($event['eventLocation'] ?: 'Location to be announced') ?></span>
            </div>
            <div class="event-actions">
              <button class="details-button" type="button"
                data-detail="<?= (int)$event['eventID'] ?>"
                data-title="<?= e($title) ?>"
                data-description="<?= e($description) ?>"
                data-date="<?= e($date->format('d F Y')) ?>"
                data-time="<?= e($start . ' – ' . $end) ?>"
                data-location="<?= e($event['eventLocation'] ?: 'To be announced') ?>"
                data-status="<?= $registered ? 'Registered' : 'Not registered' ?>">View Details</button>
              <?php if ($registered): ?>
                <form method="post" action="index.php?page=events&amp;action=cancel">
                  <input type="hidden" name="eventID" value="<?= (int)$event['eventID'] ?>">
                  <button class="register-button registered" type="submit">Cancel Registration</button>
                </form>
              <?php elseif ($event['isClosed']): ?>
                <button class="register-button" type="button" disabled>Registration Closed</button>
              <?php elseif ($event['isFull']): ?>
                <button class="register-button" type="button" disabled>Event Full</button>
              <?php else: ?>
                <form method="post" action="index.php?page=events&amp;action=register">
                  <input type="hidden" name="eventID" value="<?= (int)$event['eventID'] ?>">
                  <button class="register-button" type="submit">Register</button>
                </form>
              <?php endif; ?>
            </div>
          </article>
        <?php endforeach; ?>
      </div>

      <p class="events-note" id="eventsEmpty" <?= count($events) > 0 ? 'hidden' : '' ?>>
        <?= $events ? 'No events match your search.' : 'No upcoming events are currently available.' ?>
      </p>
    </section>


<div class="modal-overlay" id="eventModal" hidden>
  <section class="event-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
    <button class="modal-close" type="button" data-close-modal aria-label="Close details">×</button>
    <p class="modal-eyebrow">EVENT DETAILS</p>
    <h2 id="modalTitle">Event title</h2>
    <p id="modalDescription"></p>
    <div class="modal-information">
      <div><span>Date</span><strong id="modalDate"></strong></div>
      <div><span>Time</span><strong id="modalTime"></strong></div>
      <div><span>Location</span><strong id="modalLocation"></strong></div>
      <div><span>Category</span><strong id="modalCategory">Campus event</strong></div>
      <div><span>Registration</span><strong id="modalStatus"></strong></div>
    </div>
    <button class="modal-action" type="button" data-close-modal>Close</button>
  </section>
</div>
