const statusFilter = document.getElementById('statusFilter');
const tableBody = document.getElementById('reservationTableBody');
const rows = Array.from(tableBody.querySelectorAll('tr'));
const emptyReservations = document.getElementById('emptyReservations');

function filterReservations() {
  const selected = statusFilter.value;
  let visible = 0;
  rows.forEach(row => {
    const matches = selected === 'all' || row.dataset.status === selected;
    row.hidden = !matches;
    if (matches) visible++;
  });
  emptyReservations.hidden = visible !== 0;
}
statusFilter.addEventListener('change', filterReservations);

const reservationModal = document.getElementById('reservationModal');
const detailsModal = document.getElementById('detailsModal');
document.getElementById('newRequestButton').addEventListener('click', () => {
  reservationModal.hidden = false;
});
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => { reservationModal.hidden = true; });
});
document.querySelectorAll('[data-close-details]').forEach(button => {
  button.addEventListener('click', () => { detailsModal.hidden = true; });
});

tableBody.addEventListener('click', event => {
  const button = event.target.closest('[data-view]');
  if (!button) return;
  document.getElementById('detailId').textContent = button.dataset.id;
  document.getElementById('detailRoom').textContent = button.dataset.room;
  document.getElementById('detailBuilding').textContent = button.dataset.building;
  document.getElementById('detailDate').textContent = button.dataset.date;
  document.getElementById('detailTime').textContent = button.dataset.time;
  document.getElementById('detailPurpose').textContent = button.dataset.purpose;
  document.getElementById('detailStatus').textContent = button.dataset.status;
  detailsModal.hidden = false;
});

[reservationModal, detailsModal].forEach(modal => {
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.hidden = true;
  });
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    reservationModal.hidden = true;
    detailsModal.hidden = true;
  }
});

document.getElementById('reservationForm').addEventListener('submit', event => {
  const start = document.getElementById('startTime').value;
  const end = document.getElementById('endTime').value;
  if (start && end && start >= end) {
    event.preventDefault();
    document.getElementById('formMessage').textContent = 'End time must be later than start time.';
  }
});
filterReservations();
