    <section class="dashboard-content complaints-content">
      <div class="page-heading">
        <h2>Submit a Complaint</h2>
        <p>Report campus issues and track the progress of your complaint.</p>
      </div>

      <?php if ($message !== ''): ?>
        <p class="form-message <?= $messageType === 'error' ? 'error' : '' ?>" role="status" aria-live="polite"
           style="margin:0 0 14px;"><?= e($message) ?></p>
      <?php endif; ?>

      <section class="complaint-card">
        <div class="complaint-card-heading">
          <h3>Complaint Details</h3>
          <p>Provide details about the issue you experienced on campus.</p>
        </div>

        <form id="complaintForm" method="post" action="index.php?page=complaints&amp;action=submit">
          <div class="form-group">
            <label for="complaintTitle">Complaint Title</label>
            <input type="text" id="complaintTitle" name="title"
              placeholder="Enter a short title for your complaint" maxlength="100" required>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="complaintCategory">Complaint Category</label>
              <select id="complaintCategory" name="category" required>
                <option value="">Select a category</option>
                <?php foreach ($categories as $category): ?>
                  <option value="<?= e($category) ?>"><?= e($category) ?></option>
                <?php endforeach; ?>
              </select>
            </div>
            <div class="form-group">
              <label for="complaintLocation">Location</label>
              <input type="text" id="complaintLocation" name="location"
                placeholder="Enter building, floor and room" maxlength="120" required>
            </div>
          </div>

          <div class="form-group">
            <label for="complaintDescription">Description</label>
            <textarea id="complaintDescription" name="description" rows="5" maxlength="1000"
              placeholder="Describe the issue in detail..." required></textarea>
            <small class="field-hint">Minimum 10 and maximum 1000 characters.</small>
          </div>

          <div class="form-actions">
            <button class="submit-complaint" type="submit">Submit Complaint</button>
            <p id="formMessage" class="form-message" role="status" aria-live="polite"></p>
          </div>
        </form>
      </section>

      <section class="complaint-history">
        <div class="page-heading">
          <h2>My Complaints</h2>
          <p>Track the status and response to your submitted complaints.</p>
        </div>
        <div class="complaint-summary">
          <span>Total Complaints <strong><?= count($complaints) ?></strong></span>
          <span>Open / In Progress <strong><?= $openCount ?></strong></span>
          <span>Resolved <strong><?= $resolvedCount ?></strong></span>
        </div>

        <?php if (!$complaints): ?>
          <div class="complaint-history-card"><p>You have not submitted any complaints yet.</p></div>
        <?php else: ?>
          <?php foreach ($complaints as $complaint):
            $statusClass = strtolower(str_replace(' ', '-', $complaint['complaintStatus']));
          ?>
            <article class="complaint-history-card">
              <div class="complaint-history-top">
                <h4><?= e($complaint['title']) ?></h4>
                <span class="complaint-status <?= e($statusClass) ?>"><?= e($complaint['complaintStatus']) ?></span>
              </div>
              <div class="complaint-history-meta">
                <?= e($complaint['category']) ?> · Submitted <?= e(date('d M Y, h:i A', strtotime($complaint['submissionDate']))) ?>
              </div>
              <p><?= e($complaint['complaintDescription']) ?></p>
              <?php if (!empty($complaint['resolutionNotes'])): ?>
                <div class="complaint-resolution">
                  <strong>Staff response</strong>
                  <p><?= e($complaint['resolutionNotes']) ?></p>
                  <?php if (!empty($complaint['resolvedAt'])): ?>
                    <small class="field-hint">Updated <?= e(date('d M Y, h:i A', strtotime($complaint['resolvedAt']))) ?></small>
                  <?php endif; ?>
                </div>
              <?php endif; ?>
            </article>
          <?php endforeach; ?>
        <?php endif; ?>
      </section>
    </section>
