<section class="dashboard-content facilities-content">
<div class="facilities-heading">
<h2>Explore Campus Facilities</h2>
<p>Find campus facilities and check room information, availability and operating hours.</p>
</div>

<div class="facility-summary">
<article class="facility-stat"><span class="stat-icon">⌂</span><div><strong id="totalCount"><?= $totalCount ?></strong><span>Facilities &amp; Rooms</span></div></article>
<article class="facility-stat"><span class="stat-icon">✓</span><div><strong id="availableCount"><?= $availableCount ?></strong><span>Currently Available</span></div></article>
<article class="facility-stat"><span class="stat-icon">◷</span><div><strong>See details</strong><span>Opening hours vary by facility</span></div></article>
</div>

<div class="facilities-toolbar">
<label class="facility-search" for="facilitySearch"><span>⌕</span><input id="facilitySearch" type="search" placeholder="Search facilities or rooms..."></label>
<select id="buildingFilter" aria-label="Filter by building">
<option value="all">All Buildings</option>
<?php foreach ($buildings as $building): ?>
<option value="<?= e(mb_strtolower($building)) ?>"><?= e($building) ?></option>
<?php endforeach; ?>
</select>
<select id="availabilityFilter" aria-label="Filter by availability">
<option value="all">All Availability</option>
<option value="available">Available</option>
<option value="unavailable">Unavailable</option>
<option value="maintenance">Under Maintenance</option>
</select>
</div>

<div class="section-heading"><div><h3>Campus Facilities &amp; Rooms</h3><p id="resultsText">Showing <?= count($items) ?> facilities and rooms</p></div></div>

<div class="facilities-grid" id="facilitiesGrid">
<?php foreach ($items as $item):
    $status = $item['itemStatus'];
    $statusClass = $status === 'Available' ? 'available' : ($status === 'Unavailable' ? 'unavailable' : 'maintenance');
    $building = $item['buildingName'] ?: 'Building not specified';
    $hours = $item['openingHours'] ?: 'Opening hours not provided';
    $search = mb_strtolower($item['itemName'] . ' ' . $item['itemDescription'] . ' ' . $building . ' ' . $item['roomNumber']);
    $features = [];
    if ($item['roomType']) $features[] = $item['roomType'];
    if ($item['capacity']) $features[] = 'Capacity: ' . $item['capacity'];
    if ($item['floor'] !== null) $features[] = 'Floor: ' . $item['floor'];
?>
<article class="facility-card"
 data-building="<?= e(mb_strtolower($building)) ?>"
 data-status="<?= e($statusClass) ?>"
 data-search="<?= e($search) ?>">
<div class="card-top">
<span class="facility-icon"><?= $item['itemType'] === 'room' ? '▣' : '▤' ?></span>
<span class="status <?= e($statusClass) ?>"><?= e($status) ?></span>
</div>
<small><?= $item['itemType'] === 'room' ? 'Room' : 'Campus Facility' ?></small>
<h3><?= e($item['itemName']) ?></h3>
<p><?= e($item['itemDescription'] ?: 'No description has been provided.') ?></p>
<div class="facility-meta">
<span>⌖ <?= e($building) ?><?= $item['roomNumber'] ? ' · Room ' . e($item['roomNumber']) : '' ?></span>
<?php if ($item['floor'] !== null): ?><span>Floor <?= e($item['floor']) ?></span><?php endif; ?>
</div>
<button type="button" class="facility-detail-button"
 data-name="<?= e($item['itemName']) ?>"
 data-type="<?= $item['itemType'] === 'room' ? 'Room' : 'Campus Facility' ?>"
 data-description="<?= e($item['itemDescription'] ?: 'No description available.') ?>"
 data-building="<?= e($building) ?>"
 data-hours="<?= e($hours) ?>"
 data-status="<?= e($status) ?>"
 data-features="<?= e($features ? implode(', ', $features) : 'Not specified') ?>"
 data-contact="<?= e($item['contactEmail']) ?>">View Details <span>→</span></button>
</article>
<?php endforeach; ?>
</div>

<p class="facilities-empty" id="facilitiesEmpty" <?= $items ? 'hidden' : '' ?>><?= $items ? 'No facilities or rooms match your search.' : 'No facilities or rooms have been added to the database yet.' ?></p>
</section>


<div class="facility-modal" id="facilityModal" hidden>
<div class="modal-backdrop" data-close></div>
<section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
<button class="modal-close" type="button" aria-label="Close" data-close>×</button>
<small id="modalType">Facility</small>
<h2 id="modalTitle"></h2>
<p id="modalDescription"></p>
<div class="modal-grid">
<div><span>Building</span><strong id="modalBuilding"></strong></div>
<div><span>Opening Hours</span><strong id="modalHours"></strong></div>
<div><span>Availability</span><strong id="modalStatus"></strong></div>
<div><span>Room Details</span><strong id="modalFeatures"></strong></div>
<div id="contactRow" hidden><span>Contact</span><strong id="modalContact"></strong></div>
</div>
<a class="reserve-link" href="index.php?page=reservations">Go to Reservations <span>→</span></a>
</section>
</div>
