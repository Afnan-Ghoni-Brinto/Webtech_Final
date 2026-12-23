
const profileForm = document.getElementById("profileForm");
const profileInputs = profileForm.querySelectorAll("#fullName, #email");
const editButton = document.getElementById("editProfileButton");
const cancelButton = document.getElementById("cancelEditButton");
const actions = document.getElementById("profileActions");
const message = document.getElementById("profileMessage");

let originalValues = {};

function startEditing() {
    originalValues = {};

    profileInputs.forEach(function(input) {
        originalValues[input.id] = input.value;
        input.disabled = false;
    });

    editButton.hidden = true;
    actions.hidden = false;
    message.textContent = "";
    message.classList.remove("error");

    document.getElementById("fullName").focus();
}

function stopEditing() {
    profileInputs.forEach(function(input) {
        input.disabled = true;
    });

    editButton.hidden = false;
    actions.hidden = true;
}

editButton.addEventListener("click", startEditing);

cancelButton.addEventListener("click", function() {
    profileInputs.forEach(function(input) {
        if (Object.prototype.hasOwnProperty.call(originalValues, input.id)) {
            input.value = originalValues[input.id];
        }
    });

    stopEditing();

    message.textContent = "Changes cancelled.";
    message.classList.remove("error");
});

profileForm.addEventListener("submit", function(event) {
    const fullName = document.getElementById("fullName").value.trim();
    const emailInput = document.getElementById("email");
    const email = emailInput.value.trim();

    if (fullName.length < 3) {
        event.preventDefault();
        showError("Please enter a valid full name.");
        return;
    }

    if (!email || !emailInput.checkValidity()) {
        event.preventDefault();
        showError("Please enter a valid email address.");
    }
});

function showError(text) {
    message.textContent = text;
    message.classList.add("error");
}
