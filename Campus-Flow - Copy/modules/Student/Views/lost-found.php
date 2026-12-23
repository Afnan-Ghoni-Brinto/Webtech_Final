    <section class="dashboard-content lost-found-content">
      <div class="page-heading">
        <h2>Campus Lost &amp; Found</h2>
        <p>Report lost or found items and browse reports from campus.</p>
      </div>

      <?php if ($message !== ''): ?>
        <p class="form-message <?= $messageType === 'error' ? 'error' : '' ?>" role="status" aria-live="polite">
          <?= e($message) ?>
        </p>
      <?php endif; ?>

      <section class="report-panel">
        <h3>Report an Item</h3>
        <form id="lostFoundForm" method="post" action="index.php?page=lost-found&amp;action=report">
          <div class="form-row">
            <div class="form-group">
              <label for="reportType">Report Type</label>
              <select id="reportType" name="reportType" required>
                <option value="">Choose type</option>
                <option value="Lost">I lost an item</option>
                <option value="Found">I found an item</option>
              </select>
            </div>
            <div class="form-group">
              <label for="itemName">Item Name</label>
              <input id="itemName" name="itemName" type="text" minlength="2" maxlength="150"
                placeholder="e.g. Black wallet" required>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="itemLocation">Last Seen / Found Location</label>
              <input id="itemLocation" name="location" type="text" maxlength="200"
                placeholder="Building, floor or room" required>
            </div>
            <div class="form-group">
              <label for="itemDate">Date</label>
              <input id="itemDate" name="lfDate" type="date" max="<?= date('Y-m-d') ?>" required>
            </div>
          </div>

          <div class="form-group">
            <label for="itemDescription">Description</label>
            <textarea id="itemDescription" name="description" rows="3" minlength="5" maxlength="1000"
              placeholder="Add a few details to identify the item..." required></textarea>
          </div>

          <button class="primary-button" type="submit">Submit Report</button>
          <p class="form-message" id="formMessage" role="status" aria-live="polite"></p>
        </form>
      </section>

      <section class="items-section">
        <div class="items-heading">
          <div>
            <h3>Reported Items</h3>
            <p>Browse currently open lost and found reports from campus.</p>
          </div>
          <div class="item-filters">
            <input id="itemSearch" type="search" placeholder="Search items..." aria-label="Search items">
            <select id="typeFilter" aria-label="Filter by report type">
              <option value="all">All Reports</option>
              <option value="Lost">Lost Items</option>
              <option value="Found">Found Items</option>
            </select>
          </div>
        </div>

        <div class="report-counts">
          <span>Open reports: <strong><?= count($items) ?></strong></span>
          <span>Lost: <strong><?= $lostCount ?></strong></span>
          <span>Found: <strong><?= $foundCount ?></strong></span>
        </div>

        <div class="item-list" id="itemList">
          <?php foreach ($items as $item):
            $typeClass = $item['reportType'] === 'Lost' ? 'lost-tag' : 'found-tag';
          ?>
            <article class="item-card" data-type="<?= e($item['reportType']) ?>">
              <div class="item-card-top">
                <span class="item-tag <?= e($typeClass) ?>"><?= e($item['reportType']) ?></span>
                <span class="item-date"><?= e(date('d M Y', strtotime($item['lfDate']))) ?></span>
              </div>
              <h4><?= e($item['itemName']) ?></h4>
              <p><?= e($item['itemDescription'] ?: 'No additional description provided.') ?></p>
              <span class="item-location">Location: <?= e($item['location']) ?></span>
              <small class="item-status">Status: <?= e($item['itemStatus']) ?></small>
            </article>
          <?php endforeach; ?>
        </div>
        <p class="empty-message" id="emptyMessage" <?= $items ? 'hidden' : '' ?>>
          <?= $items ? 'No reports match your search.' : 'No open lost or found reports are currently available.' ?>
        </p>
      </section>
    </section>
