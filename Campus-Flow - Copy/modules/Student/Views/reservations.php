    <section class="dashboard-content reservations-content">
      <div class="page-intro">
        <div>
          <h2>Room Reservations</h2>
          <p>Request a campus room and keep track of your reservation status.</p>
        </div>
        <button class="primary-button" id="newRequestButton" type="button">+ New Reservation</button>
      </div>

      <?php if ($message !== ''): ?>
        <p class="form-message" role="status" style="margin:14px 0;color:<?= $messageType === 'error' ? '#B42318' : '#237647' ?>;"><?= e($message) ?></p>
      <?php endif; ?>

      <div class="reservation-stats">
        <article class="reservation-stat"><span>Total Requests</span><strong id="totalRequests"><?= $totalCount ?></strong></article>
        <article class="reservation-stat"><span>Pending</span><strong id="pendingRequests"><?= $pendingCount ?></strong></article>
        <article class="reservation-stat"><span>Approved</span><strong id="approvedRequests"><?= $approvedCount ?></strong></article>
        <article class="reservation-stat"><span>Rejected</span><strong id="rejectedRequests"><?= $rejectedCount ?></strong></article>
      </div>

      <div class="reservation-section-heading">
        <div><h3>My Reservation Requests</h3><p>View the details and current status of your requests.</p></div>
        <select id="statusFilter" aria-label="Filter reservations by status">
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div class="table-card">
        <div class="table-scroll">
          <table>
            <thead><tr>
              <th>Room / Facility</th><th>Building</th><th>Date</th><th>Time</th>
              <th>Purpose</th><th>Status</th><th>Action</th>
            </tr></thead>
            <tbody id="reservationTableBody">
            <?php foreach ($reservations as $reservation):
                $status = $reservation['reservationStatus'];
                $statusClass = strtolower($status);
                $dateLabel = date('d M Y', strtotime($reservation['reservationDate']));
                $timeLabel = date('h:i A', strtotime($reservation['startTime'])) . ' – ' . date('h:i A', strtotime($reservation['endTime']));
            ?>
              <tr data-status="<?= e($statusClass) ?>">
                <td><strong><?= e($reservation['roomType']) ?></strong><small>Room <?= e($reservation['roomNumber']) ?></small></td>
                <td><?= e($reservation['buildingName']) ?></td>
                <td><?= e($dateLabel) ?></td>
                <td><?= e($timeLabel) ?></td>
                <td><?= e($reservation['purpose']) ?></td>
                <td><span class="status-badge <?= e($statusClass) ?>"><?= e($status) ?></span></td>
                <td>
                  <button class="view-button" type="button"
                    data-view="1"
                    data-id="<?= (int)$reservation['reservationID'] ?>"
                    data-room="<?= e($reservation['roomType'] . ' — Room ' . $reservation['roomNumber']) ?>"
                    data-building="<?= e($reservation['buildingName']) ?>"
                    data-date="<?= e($dateLabel) ?>"
                    data-time="<?= e($timeLabel) ?>"
                    data-purpose="<?= e($reservation['purpose']) ?>"
                    data-status="<?= e($status) ?>">View</button>
                  <?php if ($status === 'Pending'): ?>
                    <form method="post" action="index.php?page=reservations&amp;action=cancel" style="display:inline;">
                      <input type="hidden" name="reservationID" value="<?= (int)$reservation['reservationID'] ?>">
                      <button class="view-button" type="submit" onclick="return confirm('Cancel this pending reservation request?')">Cancel</button>
                    </form>
                  <?php endif; ?>
                </td>
              </tr>
            <?php endforeach; ?>
            </tbody>
          </table>
        </div>
        <p class="empty-state" id="emptyReservations" <?= $reservations ? 'hidden' : '' ?>>
          <?= $reservations ? 'No reservation requests found for this status.' : 'No reservation requests found.' ?>
        </p>
      </div>
    </section>


<div class="modal-overlay" id="reservationModal" hidden>
  <section class="reservation-modal" role="dialog" aria-modal="true" aria-labelledby="formTitle">
    <button class="modal-close" type="button" data-close aria-label="Close form">×</button>
    <p class="modal-eyebrow">CAMPUS FACILITY</p>
    <h2 id="formTitle">New Reservation Request</h2>
    <p class="modal-description">Select an available room, date, time and purpose for your request.</p>

    <form id="reservationForm" method="post" action="index.php?page=reservations&amp;action=create">
      <label for="roomSelect">Room / Facility</label>
      <select id="roomSelect" name="roomID" required>
        <option value="">Select a room</option>
        <?php foreach ($rooms as $room): ?>
          <option value="<?= (int)$room['roomID'] ?>">
            <?= e($room['roomType']) ?> — Room <?= e($room['roomNumber']) ?> (<?= e($room['buildingName']) ?>, Capacity: <?= (int)$room['capacity'] ?>)
          </option>
        <?php endforeach; ?>
      </select>
      <?php if (!$rooms): ?><p class="form-message">No available rooms are currently listed in the database.</p><?php endif; ?>

      <div class="form-row">
        <div>
          <label for="reservationDate">Reservation Date</label>
          <input id="reservationDate" name="reservationDate" type="date" min="<?= date('Y-m-d') ?>" required>
        </div>
        <div>
          <label for="startTime">Start Time</label>
          <input id="startTime" name="startTime" type="time" required>
        </div>
      </div>
      <label for="endTime">End Time</label>
      <input id="endTime" name="endTime" type="time" required>

      <label for="reservationPurpose">Purpose</label>
      <textarea id="reservationPurpose" name="purpose" rows="3" maxlength="500" placeholder="Explain why you need this room..." required></textarea>

      <p class="form-message" id="formMessage" role="status"></p>
      <div class="form-actions">
        <button class="secondary-button" type="button" data-close>Cancel</button>
        <button class="primary-button" type="submit" <?= !$rooms ? 'disabled' : '' ?>>Submit Request</button>
      </div>
    </form>
  </section>
</div>

<div class="modal-overlay" id="detailsModal" hidden>
  <section class="reservation-modal details-modal" role="dialog" aria-modal="true" aria-labelledby="detailsTitle">
    <button class="modal-close" type="button" data-close-details aria-label="Close details">×</button>
    <p class="modal-eyebrow">REQUEST INFORMATION</p>
    <h2 id="detailsTitle">Reservation Details</h2>
    <div class="details-list">
      <div><span>Request ID</span><strong id="detailId"></strong></div>
      <div><span>Room / Facility</span><strong id="detailRoom"></strong></div>
      <div><span>Building</span><strong id="detailBuilding"></strong></div>
      <div><span>Date</span><strong id="detailDate"></strong></div>
      <div><span>Time</span><strong id="detailTime"></strong></div>
      <div><span>Purpose</span><strong id="detailPurpose"></strong></div>
      <div><span>Status</span><strong id="detailStatus"></strong></div>
    </div>
  </section>
</div>
