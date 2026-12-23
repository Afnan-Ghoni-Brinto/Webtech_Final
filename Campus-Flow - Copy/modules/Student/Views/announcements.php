    <section class="dashboard-content announcements-content">
      <div class="page-heading">
        <h2>Campus Announcements</h2>
        <p>Stay updated with the latest news and notices from your campus.</p>
      </div>

      <div class="announcement-tools">
        <label class="search-box" for="announcementSearch">
          <span aria-hidden="true">⌕</span>
          <input type="search" id="announcementSearch" placeholder="Search announcements...">
        </label>
        <select id="categoryFilter" aria-label="Filter announcements by category">
          <option value="all">All Categories</option>
          <option value="events">Events</option>
          <option value="academic">Academic</option>
          <option value="maintenance">Maintenance</option>
          <option value="clubs">Clubs</option>
        </select>
      </div>

      <div class="announcement-list" id="announcementList">
        <?php foreach ($announcements as $announcement): ?>
          <?php $categorySlug = $announcement['categorySlug']; ?>
          <article class="announcement-card" data-category="<?= e($categorySlug) ?>">
            <div class="announcement-topline">
              <span class="announcement-category category-<?= e($categorySlug) ?>"><?= e($announcement['category']) ?></span>
              <time datetime="<?= e(date('Y-m-d', strtotime($announcement['publishedAt']))) ?>">
                <?= e(date('d M Y', strtotime($announcement['publishedAt']))) ?>
              </time>
            </div>
            <h3><?= e($announcement['title']) ?></h3>
            <p><?= e($announcement['content']) ?></p>
            <?php if ($categorySlug === 'events'): ?>
              <a href="index.php?page=events" class="announcement-link">Explore Events <span aria-hidden="true">→</span></a>
            <?php elseif ($categorySlug === 'maintenance'): ?>
              <a href="index.php?page=facilities-rooms" class="announcement-link">View Facilities <span aria-hidden="true">→</span></a>
            <?php elseif ($categorySlug === 'clubs'): ?>
              <a href="index.php?page=clubs" class="announcement-link">Browse Clubs <span aria-hidden="true">→</span></a>
            <?php else: ?>
              <span class="announcement-link announcement-link-muted">Campus Notice</span>
            <?php endif; ?>
          </article>
        <?php endforeach; ?>
      </div>

      <p class="empty-message" id="emptyMessage" <?= count($announcements) > 0 ? 'hidden' : '' ?>>
        <?= $announcements ? 'No announcements match your search.' : 'No announcements have been published for students yet.' ?>
      </p>
    </section>
