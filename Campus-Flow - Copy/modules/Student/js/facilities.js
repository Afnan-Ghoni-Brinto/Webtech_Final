const facilityCards = Array.from(document.querySelectorAll('.facility-card'));
const searchBox = document.getElementById('facilitySearch');
const buildingSelect = document.getElementById('buildingFilter');
const availabilitySelect = document.getElementById('availabilityFilter');
const emptyState = document.getElementById('facilitiesEmpty');
const resultsText = document.getElementById('resultsText');

function filterFacilities() {
  const term = searchBox.value.trim().toLowerCase();
  let shown = 0;
  facilityCards.forEach(card => {
    const buildingMatch = buildingSelect.value === 'all' || card.dataset.building === buildingSelect.value;
    const filter = availabilitySelect.value;
    const statusMatch = filter === 'all' ||
      (filter === 'available' && card.dataset.status === 'available') ||
      (filter === 'unavailable' && card.dataset.status === 'unavailable') ||
      (filter === 'maintenance' && card.dataset.status === 'maintenance');
    const match = card.dataset.search.includes(term) && buildingMatch && statusMatch;
    card.hidden = !match;
    if (match) shown++;
  });
  emptyState.hidden = shown !== 0;
  resultsText.textContent = 'Showing ' + shown + ' of ' + facilityCards.length + ' facilities and rooms';
}
searchBox.addEventListener('input', filterFacilities);
buildingSelect.addEventListener('change', filterFacilities);
availabilitySelect.addEventListener('change', filterFacilities);

const modal = document.getElementById('facilityModal');
document.querySelectorAll('.facility-detail-button').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = button.dataset.name;
    document.getElementById('modalType').textContent = button.dataset.type;
    document.getElementById('modalDescription').textContent = button.dataset.description;
    document.getElementById('modalBuilding').textContent = button.dataset.building;
    document.getElementById('modalHours').textContent = button.dataset.hours;
    document.getElementById('modalStatus').textContent = button.dataset.status;
    document.getElementById('modalFeatures').textContent = button.dataset.features;
    const contactRow = document.getElementById('contactRow');
    contactRow.hidden = !button.dataset.contact;
    document.getElementById('modalContact').textContent = button.dataset.contact;
    modal.hidden = false;
  });
});
function closeFacilityModal() { modal.hidden = true; }
document.querySelectorAll('[data-close]').forEach(element => element.addEventListener('click', closeFacilityModal));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeFacilityModal(); });
filterFacilities();
