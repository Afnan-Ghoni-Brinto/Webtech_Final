
// Search and Filter Elements
const searchInput = document.getElementById("userSearch");
const roleFilter = document.getElementById("roleFilter");
const tableBody = document.getElementById("userTableBody");

// View User Modal
const userModal = document.getElementById("userModal");
const closeModal = document.getElementById("closeModal");
const doneModal = document.getElementById("doneModal");

// Add User Modal
const addUserButton = document.querySelector(".page-heading .btn-primary");
const addUserModal = document.getElementById("addUserModal");
const closeAddModal = document.getElementById("closeAddModal");
const cancelAddUser = document.getElementById("cancelAddUser");
const addUserForm = document.getElementById("addUserForm");


// Edit User Modal
const editUserModal = document.getElementById("editUserModal");
const closeEditModal = document.getElementById("closeEditModal");
const cancelEditUser = document.getElementById("cancelEditUser");
const editUserForm = document.getElementById("editUserForm");

let selectedRow = null;


// 1. SEARCH AND FILTER USERS
function filterUsers() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedRole = roleFilter.value.toLowerCase();

    const rows = tableBody.querySelectorAll("tr");

    rows.forEach(row => {
        const rowText = row.textContent.toLowerCase();
        const userRole = row.cells[2].textContent.toLowerCase();

        const matchesSearch = rowText.includes(searchValue);
        const matchesRole =
            selectedRole === "" || userRole === selectedRole;

        row.style.display =
            matchesSearch && matchesRole ? "" : "none";
    });
}

searchInput.addEventListener("input", filterUsers);
roleFilter.addEventListener("change", filterUsers);


// 2. CREATE ACTION BUTTONS
function createActionButton(text, action) {
    const button = document.createElement("button");

    button.className = "action-btn";
    button.textContent = text;
    button.dataset.action = action;

    return button;
}


// 3. VIEW, EDIT AND DELETE USERS
tableBody.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const row = button.closest("tr");
    const cells = row.cells;
    const action = button.dataset.action;

    // VIEW USER
    if (action === "view") {

        document.getElementById("modalName").textContent =
            cells[0].textContent;

        document.getElementById("modalEmail").textContent =
            cells[1].textContent;

        document.getElementById("modalRole").textContent =
            cells[2].textContent;

        document.getElementById("modalDepartment").textContent =
            cells[3].textContent;

        document.getElementById("modalStatus").textContent =
            cells[4].textContent.trim();

        userModal.classList.add("show");
    }


    // EDIT USER
    else if (action === "edit") {

        selectedRow = row;

        document.getElementById("editUserName").value =
            cells[0].textContent;

        document.getElementById("editUserEmail").value =
            cells[1].textContent;

        document.getElementById("editUserRole").value =
            cells[2].textContent;

        document.getElementById("editUserDepartment").value =
            cells[3].textContent;

        document.getElementById("editUserStatus").value =
            cells[4].textContent.trim();

        editUserModal.classList.add("show");
    }


    // DELETE USER
    else if (action === "delete") {

        const userName = cells[0].textContent;

        const confirmation = confirm(
            `Are you sure you want to delete ${userName}?`
        );

        if (confirmation) {
            row.remove();
            filterUsers();

            alert("User deleted successfully!");
        }
    }

});


// 4. CLOSE VIEW MODAL
function hideModal() {
    userModal.classList.remove("show");
}

closeModal.addEventListener("click", hideModal);
doneModal.addEventListener("click", hideModal);

userModal.addEventListener("click", function(event) {
    if (event.target === userModal) {
        hideModal();
    }
});


// 5. OPEN ADD USER MODAL
addUserButton.addEventListener("click", function() {
    addUserModal.classList.add("show");
});


// CLOSE ADD USER MODAL
function hideAddModal() {
    addUserModal.classList.remove("show");
}

closeAddModal.addEventListener("click", hideAddModal);
cancelAddUser.addEventListener("click", hideAddModal);

addUserModal.addEventListener("click", function(event) {
    if (event.target === addUserModal) {
        hideAddModal();
    }
});


// 6. ADD NEW USER
addUserForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("newUserName").value.trim();

    const email =
        document.getElementById("newUserEmail").value.trim();

    const role =
        document.getElementById("newUserRole").value;

    const department =
        document.getElementById("newUserDepartment").value.trim();

    const status =
        document.getElementById("newUserStatus").value;

    const password =
    document.getElementById("newUserPassword").value;

    const confirmPassword =
        document.getElementById("confirmUserPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }    
    const newRow = document.createElement("tr");

    const nameCell = newRow.insertCell();
    const emailCell = newRow.insertCell();
    const roleCell = newRow.insertCell();
    const departmentCell = newRow.insertCell();
    const statusCell = newRow.insertCell();
    const actionCell = newRow.insertCell();

    nameCell.textContent = name;
    emailCell.textContent = email;
    roleCell.textContent = role;
    departmentCell.textContent = department;

    const statusSpan = document.createElement("span");
    statusSpan.className = `status ${status.toLowerCase()}`;
    statusSpan.textContent = status;

    statusCell.appendChild(statusSpan);

    actionCell.appendChild(createActionButton("View", "view"));
    actionCell.appendChild(createActionButton("Edit", "edit"));
    actionCell.appendChild(createActionButton("Delete", "delete"));

    tableBody.appendChild(newRow);

    addUserForm.reset();
    hideAddModal();

    filterUsers();

    alert("User added successfully!");
});


// 7. SAVE EDITED USER
editUserForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!selectedRow) return;

    const name =
        document.getElementById("editUserName").value.trim();

    const email =
        document.getElementById("editUserEmail").value.trim();

    const role =
        document.getElementById("editUserRole").value;

    const department =
        document.getElementById("editUserDepartment").value.trim();

    const status =
        document.getElementById("editUserStatus").value;

    selectedRow.cells[0].textContent = name;
    selectedRow.cells[1].textContent = email;
    selectedRow.cells[2].textContent = role;
    selectedRow.cells[3].textContent = department;

    const statusSpan = selectedRow.cells[4].querySelector("span");

    statusSpan.className = `status ${status.toLowerCase()}`;
    statusSpan.textContent = status;

    selectedRow = null;

    editUserForm.reset();
    hideEditModal();

    filterUsers();

    alert("User updated successfully!");
});


// CLOSE EDIT USER MODAL
function hideEditModal() {
    editUserModal.classList.remove("show");
    selectedRow = null;
}

closeEditModal.addEventListener("click", hideEditModal);
cancelEditUser.addEventListener("click", hideEditModal);

editUserModal.addEventListener("click", function(event) {
    if (event.target === editUserModal) {
        hideEditModal();
    }
});


// 8. ADD ACTION BUTTONS TO EXISTING USERS
const existingRows = tableBody.querySelectorAll("tr");

existingRows.forEach(row => {

    const actionCell = row.cells[5];

    actionCell.innerHTML = "";

    actionCell.appendChild(createActionButton("View", "view"));
    actionCell.appendChild(createActionButton("Edit", "edit"));
    actionCell.appendChild(createActionButton("Delete", "delete"));

});


// NOTIFICATION SYSTEM

const notificationBtn = document.getElementById("notificationBtn");
const notificationDropdown =
    document.getElementById("notificationDropdown");

const notificationList =
    document.getElementById("notificationList");

const notificationCount =
    document.getElementById("notificationCount");

const markAllRead =
    document.getElementById("markAllRead");


// Sample notification data
const notifications = [
    {
        id: 1,
        title: "New announcement published",
        message: "A new campus announcement is available.",
        time: "10 minutes ago",
        read: false
    },
    {
        id: 2,
        title: "Upcoming campus event",
        message: "A new campus event has been scheduled.",
        time: "1 hour ago",
        read: false
    },
    {
        id: 3,
        title: "User account created",
        message: "A new user account has been added.",
        time: "Yesterday",
        read: false
    }
];


// Display notifications
function displayNotifications() {

    notificationList.innerHTML = "";

    notifications.forEach(notification => {

        const item = document.createElement("div");

        item.className = notification.read
            ? "notification-item"
            : "notification-item unread";

        const content = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = notification.title;

        const message = document.createElement("p");
        message.textContent = notification.message;

        const time = document.createElement("small");
        time.textContent = notification.time;

        content.appendChild(title);
        content.appendChild(message);
        content.appendChild(time);

        item.appendChild(content);

        item.addEventListener("click", function() {
            notification.read = true;
            displayNotifications();
        });

        notificationList.appendChild(item);

    });

    // Update unread count
    const unreadCount = notifications.filter(
        notification => !notification.read
    ).length;

    notificationCount.textContent = unreadCount;

    notificationCount.style.display =
        unreadCount > 0 ? "inline-flex" : "none";
}


// Open and close dropdown
notificationBtn.addEventListener("click", function(event) {

    event.stopPropagation();

    notificationDropdown.classList.toggle("show");

});


// Close dropdown when clicking outside
document.addEventListener("click", function(event) {

    if (!notificationDropdown.contains(event.target) &&
        !notificationBtn.contains(event.target)) {

        notificationDropdown.classList.remove("show");
    }

});


// Mark all notifications as read
markAllRead.addEventListener("click", function() {

    notifications.forEach(notification => {
        notification.read = true;
    });

    displayNotifications();

});


// Initial display
displayNotifications();
