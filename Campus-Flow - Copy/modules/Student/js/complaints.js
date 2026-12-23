const complaintForm = document.getElementById('complaintForm');
const formMessage = document.getElementById('formMessage');

complaintForm.addEventListener('submit', function(event) {
  formMessage.textContent = '';
  formMessage.classList.remove('error');

  const title = document.getElementById('complaintTitle').value.trim();
  const category = document.getElementById('complaintCategory').value;
  const location = document.getElementById('complaintLocation').value.trim();
  const description = document.getElementById('complaintDescription').value.trim();

  if (!title || !category || !location || !description) {
    event.preventDefault();
    showError('Please complete all required fields.');
  } else if (title.length < 3) {
    event.preventDefault();
    showError('Complaint title must contain at least 3 characters.');
  } else if (description.length < 10) {
    event.preventDefault();
    showError('Please describe the issue in at least 10 characters.');
  }
});

function showError(message) {
  formMessage.textContent = message;
  formMessage.classList.add('error');
}
