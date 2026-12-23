const searchInput = document.getElementById('eventSearch');
const categoryFilter = document.getElementById('eventCategory');
const registrationFilter = document.getElementById('registrationFilter');
const cards = Array.from(document.querySelectorAll('.event-card'));
const emptyMessage = document.getElementById('eventsEmpty');
const resultsText = document.getElementById('resultsText');

function filterEvents() {
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matches = card.dataset.search.includes(term);
    const registered = card.dataset.registered === 'true';
    const status = registrationFilter.value;
    const statusMatches = status === 'all' ||
      (status === 'registered' && registered) ||
      (status === 'not-registered' && !registered);
    card.hidden = !(matches && statusMatches);
    if (!card.hidden) visible++;
  });
  emptyMessage.hidden = visible !== 0;
  resultsText.textContent = 'Showing ' + visible + ' of ' + cards.length + ' events';
}
searchInput.addEventListener('input', filterEvents);
registrationFilter.addEventListener('change', filterEvents);

const modal = document.getElementById('eventModal');
document.querySelectorAll('[data-detail]').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = button.dataset.title;
    document.getElementById('modalDescription').textContent = button.dataset.description;
    document.getElementById('modalDate').textContent = button.dataset.date;
    document.getElementById('modalTime').textContent = button.dataset.time;
    document.getElementById('modalLocation').textContent = button.dataset.location;
    document.getElementById('modalStatus').textContent = button.dataset.status;
    modal.hidden = false;
  });
});
function closeModal() { modal.hidden = true; }
document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', closeModal));
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
filterEvents();
