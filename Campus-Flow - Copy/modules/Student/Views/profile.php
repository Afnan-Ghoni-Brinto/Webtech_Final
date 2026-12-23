    <section class="dashboard-content profile-content">
      <div class="page-heading">
        <h2>My Profile</h2>
        <p>View and update your student information.</p>
      </div>

      <section class="profile-card">
        <div class="profile-summary">
          <div class="avatar" aria-hidden="true"><?= e($initial) ?></div>
          <div>
            <h3 id="profileNameDisplay"><?= e($userName ?: 'Student Name') ?></h3>
            <p><?= e($roleName) ?> Account</p>
          </div>
          <span class="account-status"><?= e($accountStatus) ?></span>
        </div>

        <div class="section-heading">
          <div>
            <h3>Personal Information</h3>
            <p>Update the information stored in your account.</p>
          </div>
          <button type="button" class="edit-button" id="editProfileButton" <?= !$userFound ? 'disabled' : '' ?>>Edit Profile</button>
        </div>

        <form id="profileForm" method="post" action="index.php?page=profile&amp;action=update">
          <div class="profile-grid">
            <div class="form-group">
              <label for="fullName">Full Name</label>
              <input id="fullName" name="fullName" type="text" value="<?= e($userName) ?>" maxlength="100" disabled required>
            </div>
            <div class="form-group">
              <label for="studentId">Student ID</label>
              <input id="studentId" name="studentId" type="text" value="<?= e($studentID) ?>" disabled>
            </div>
            <div class="form-group">
              <label for="email">Email Address</label>
              <input id="email" name="email" type="email" value="<?= e($userEmail) ?>" maxlength="150" disabled required>
            </div>
            <div class="form-group">
              <label for="department">Department</label>
              <input id="department" name="department" type="text" value="<?= e($departmentName) ?>" disabled>
            </div>
          </div>

          <div class="profile-actions" id="profileActions" hidden>
            <button class="save-button" type="submit">Save Changes</button>
            <button class="cancel-button" id="cancelEditButton" type="button">Cancel</button>
          </div>
          <p class="form-message <?= $messageType === 'error' ? 'error' : '' ?>" id="profileMessage" role="status" aria-live="polite"><?= e($message) ?></p>
        </form>
      </section>
    </section>
