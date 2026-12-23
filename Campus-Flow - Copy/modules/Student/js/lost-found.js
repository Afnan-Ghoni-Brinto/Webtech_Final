const reportForm = document.getElementById('lostFoundForm');
const itemList = document.getElementById('itemList');
const itemSearch = document.getElementById('itemSearch');
const typeFilter = document.getElementById('typeFilter');
const emptyMessage = document.getElementById('emptyMessage');
const formMessage = document.getElementById('formMessage');

function filterItems() {
  const searchText = itemSearch.value.trim().toLowerCase();
  const selectedType = typeFilter.value;
  const cards = itemList.querySelectorAll('.item-card');
  let visibleCount = 0;

  cards.forEach(card => {
    const matchesText = card.textContent.toLowerCase().includes(searchText);
    const matchesType = selectedType === 'all' || card.dataset.type === selectedType;
    card.hidden = !(matchesText && matchesType);
    if (!card.hidden) visibleCount++;
  });

  emptyMessage.hidden = visibleCount !== 0;
}

itemSearch.addEventListener('input', filterItems);
typeFilter.addEventListener('change', filterItems);

reportForm.addEventListener('submit', function(event) {
  formMessage.textContent = '';
  formMessage.classList.remove('error');

  const type = document.getElementById('reportType').value;
  const name = document.getElementById('itemName').value.trim();
  const location = document.getElementById('itemLocation').value.trim();
  const dateValue = document.getElementById('itemDate').value;
  const description = document.getElementById('itemDescription').value.trim();

  if (!type || !name || !location || !dateValue || !description) {
    event.preventDefault();
    showError('Please complete all required fields.');
    return;
  }

  if (name.length < 2 || description.length < 5) {
    event.preventDefault();
    showError('Please enter a valid item name and description.');
    return;
  }

  const selectedDate = new Date(dateValue + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate > today) {
    event.preventDefault();
    showError('Please select today or an earlier date.');
  }
});

function showError(message) {
  formMessage.textContent = message;
  formMessage.classList.add('error');
}

filterItems();
