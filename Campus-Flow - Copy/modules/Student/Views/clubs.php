<section class="dashboard-content clubs-content">
  <div class="clubs-heading">
    <div><h2>Explore Campus Clubs</h2><p>Discover student communities and explore membership opportunities.</p></div>
    <div class="membership-summary"><span>My Memberships</span><strong id="membershipCount"><?= $membershipCount ?></strong></div>
  </div>
  <div class="clubs-toolbar">
    <label class="club-search" for="clubSearch"><span aria-hidden="true">⌕</span><input id="clubSearch" type="search" placeholder="Search clubs..."></label>
    <select id="clubCategory" aria-label="Filter clubs">
      <option value="all">All Clubs</option>
    </select>
  </div>
  <?php if ($message !== ''): ?>
    <p class="clubs-note <?= e($messageType) ?>" role="status"><?= e($message) ?></p>
  <?php endif; ?>

  <div class="clubs-grid">
    <?php if (count($clubs) > 0): ?>
      <?php foreach ($clubs as $club): ?>
        <?php
          $symbol = mb_strtoupper(mb_substr($club['clubName'], 0, 2));
          $joined = (int) $club['isMember'] === 1;
        ?>
        <article class="club-card"
                 data-category="all"
                 data-name="<?= e(mb_strtolower($club['clubName'])) ?>">
          <div class="club-card-top">
            <div class="club-symbol"><?= e($symbol) ?></div>
            <span class="club-category">Campus Club</span>
          </div>
          <h3><?= e($club['clubName']) ?></h3>
          <p><?= e($club['clubDescription'] ?: "No description has been added for this club yet.") ?></p>
          <div class="club-meta">
            <span>Student Community</span>
            <span><?= $joined ? "Membership active" : "Open membership" ?></span>
          </div>
          <div class="club-actions">
            <?php if (!empty($club['contactEmail'])): ?>
              <a href="mailto:<?= e($club['contactEmail']) ?>" class="club-details-link">Contact Club</a>
            <?php else: ?>
              <span class="club-details-link">Campus Club</span>
            <?php endif; ?>

            <?php if ($joined): ?>
              <button class="join-button joined" type="button" disabled>Joined</button>
            <?php else: ?>
              <form method="post" action="index.php?page=clubs&amp;action=join">
                <input type="hidden" name="clubID" value="<?= (int) $club['clubID'] ?>">
                <button class="join-button" type="submit">Join Club</button>
              </form>
            <?php endif; ?>
          </div>
        </article>
      <?php endforeach; ?>
    <?php else: ?>
      <p class="clubs-empty">No clubs have been added yet.</p>
    <?php endif; ?>
  </div>
  <p class="clubs-empty" id="clubsEmpty" hidden>No clubs match your search.</p>
  
</section>
