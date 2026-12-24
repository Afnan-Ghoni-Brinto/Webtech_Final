

const notificationBtn = document.getElementById("notificationBtn");
const notificationDropdown =
    document.getElementById("notificationDropdown");

const notificationList =
    document.getElementById("notificationList");

const notificationCount =
    document.getElementById("notificationCount");

const markAllRead =
    document.getElementById("markAllRead");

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

    const unreadCount = notifications.filter(
        notification => !notification.read
    ).length;

    notificationCount.textContent = unreadCount;

    notificationCount.style.display =
        unreadCount > 0 ? "inline-flex" : "none";
}


notificationBtn.addEventListener("click", function(event) {

    event.stopPropagation();

    notificationDropdown.classList.toggle("show");

});


document.addEventListener("click", function(event) {

    if (!notificationDropdown.contains(event.target) &&
        !notificationBtn.contains(event.target)) {

        notificationDropdown.classList.remove("show");
    }

});


markAllRead.addEventListener("click", function() {

    notifications.forEach(notification => {
        notification.read = true;
    });

    displayNotifications();

});


displayNotifications();

let announcements = [
    {
        id: 1,
        title: "Semester Registration Notice",
        description: "Students are requested to complete their semester registration within the announced deadline.",
        audience: "Students",
        date: "2026-12-08",
        status: "Published"
    },
    {
        id: 2,
        title: "Faculty Meeting Schedule",
        description: "A faculty meeting will be held to discuss academic activities and upcoming events.",
        audience: "Faculty",
        date: "2026-12-07",
        status: "Published"
    },
    {
        id: 3,
        title: "Campus Cultural Festival",
        description: "The university cultural festival will include various performances and activities.",
        audience: "Everyone",
        date: "2026-12-05",
        status: "Published"
    },
    {
        id: 4,
        title: "New Library Guidelines",
        description: "New guidelines regarding library usage and borrowing facilities.",
        audience: "Students",
        date: "",
        status: "Draft"
    }
];

let nextAnnouncementId = 5;
let editingAnnouncementId = null;


const announcementTableBody =
    document.getElementById("announcementTableBody");

const announcementSearch =
    document.getElementById("announcementSearch");

const statusFilter =
    document.getElementById("statusFilter");

const audienceFilter =
    document.getElementById("audienceFilter");

const totalAnnouncements =
    document.getElementById("totalAnnouncements");

const publishedAnnouncements =
    document.getElementById("publishedAnnouncements");

const draftAnnouncements =
    document.getElementById("draftAnnouncements");

const addAnnouncementBtn =
    document.getElementById("addAnnouncementBtn");

const announcementModal =
    document.getElementById("announcementModal");

const announcementForm =
    document.getElementById("announcementForm");

const announcementModalTitle =
    document.getElementById("announcementModalTitle");

const announcementTitle =
    document.getElementById("announcementTitle");

const announcementDescription =
    document.getElementById("announcementDescription");

const announcementAudience =
    document.getElementById("announcementAudience");

const announcementStatus =
    document.getElementById("announcementStatus");

const viewAnnouncementModal =
    document.getElementById("viewAnnouncementModal");


function formatDate(date) {

    if (!date) {
        return "Not published";
    }

    const dateObject = new Date(date + "T00:00:00");

    return dateObject.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric"
    });
}


function renderAnnouncements() {

    const searchValue =
        announcementSearch.value.toLowerCase().trim();

    const selectedStatus =
        statusFilter.value;

    const selectedAudience =
        audienceFilter.value;

    const filteredAnnouncements = announcements.filter(function(item) {

        const matchesSearch =
            item.title.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "all" ||
            item.status === selectedStatus;

        const matchesAudience =
            selectedAudience === "all" ||
            item.audience === selectedAudience;

        return matchesSearch && matchesStatus && matchesAudience;

    });


    announcementTableBody.innerHTML = "";


    if (filteredAnnouncements.length === 0) {

        announcementTableBody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center; padding:25px;">
                    No announcements found.
                </td>
            </tr>
        `;

        updateStatistics();
        return;
    }
    filteredAnnouncements.forEach(function(item) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(item.title)}</td>

            <td>${escapeHTML(item.audience)}</td>

            <td>${formatDate(item.date)}</td>

            <td>
                <span class="status ${item.status.toLowerCase()}">
                    ${item.status}
                </span>
            </td>

            <td>
                <button class="action-btn"
                    data-action="view"
                    data-id="${item.id}">
                    View
                </button>

                <button class="action-btn"
                    data-action="edit"
                    data-id="${item.id}">
                    Edit
                </button>

                <button class="action-btn"
                    data-action="delete"
                    data-id="${item.id}">
                    Delete
                </button>
            </td>
        `;

        announcementTableBody.appendChild(row);

    });

    updateStatistics();
}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });
}



function updateStatistics() {

    const total = announcements.length;

    const published = announcements.filter(function(item) {
        return item.status === "Published";
    }).length;

    const drafts = announcements.filter(function(item) {
        return item.status === "Draft";
    }).length;

    totalAnnouncements.textContent = total;
    publishedAnnouncements.textContent = published;
    draftAnnouncements.textContent = drafts;
}


function openAddModal() {

    editingAnnouncementId = null;

    announcementForm.reset();

    announcementModalTitle.textContent = "Create Announcement";

    announcementModal.style.display = "flex";
}


function openEditModal(id) {

    const announcement = announcements.find(function(item) {
        return item.id === id;
    });

    if (!announcement) return;

    editingAnnouncementId = id;

    announcementModalTitle.textContent = "Edit Announcement";

    announcementTitle.value = announcement.title;

    announcementDescription.value = announcement.description;

    announcementAudience.value = announcement.audience;

    announcementStatus.value = announcement.status;

    announcementModal.style.display = "flex";
}


function closeAnnouncementModal() {

    announcementModal.style.display = "none";

    announcementForm.reset();

    editingAnnouncementId = null;
}



announcementForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = announcementTitle.value.trim();

    const description = announcementDescription.value.trim();

    const audience = announcementAudience.value;

    const status = announcementStatus.value;

    if (!title || !description || !audience || !status) {
        alert("Please fill in all fields.");
        return;
    }


    if (editingAnnouncementId !== null) {


        const announcement = announcements.find(function(item) {
            return item.id === editingAnnouncementId;
        });

        if (!announcement) return;

        announcement.title = title;
        announcement.description = description;
        announcement.audience = audience;
        announcement.status = status;


        if (status === "Published" && !announcement.date) {

            announcement.date =
                new Date().toISOString().split("T")[0];

        }

        if (status === "Draft") {
            announcement.date = "";
        }

        alert("Announcement updated successfully!");

    } else {


        const newAnnouncement = {

            id: nextAnnouncementId++,

            title: title,

            description: description,

            audience: audience,

            date: status === "Published"
                ? new Date().toISOString().split("T")[0]
                : "",

            status: status

        };

        announcements.push(newAnnouncement);

        alert("Announcement created successfully!");
    }


    closeAnnouncementModal();

    renderAnnouncements();

});

function viewAnnouncement(id) {

    const announcement = announcements.find(function(item) {
        return item.id === id;
    });

    if (!announcement) return;

    document.getElementById("viewAnnouncementTitle").textContent =
        announcement.title;

    document.getElementById("viewAnnouncementDescription").textContent =
        announcement.description;

    document.getElementById("viewAnnouncementAudience").textContent =
        announcement.audience;

    document.getElementById("viewAnnouncementDate").textContent =
        formatDate(announcement.date);

    document.getElementById("viewAnnouncementStatus").textContent =
        announcement.status;

    viewAnnouncementModal.style.display = "flex";
}

function deleteAnnouncement(id) {

    const announcement = announcements.find(function(item) {
        return item.id === id;
    });

    if (!announcement) return;

    const confirmDelete = confirm(
        `Are you sure you want to delete "${announcement.title}"?`
    );

    if (!confirmDelete) return;

    announcements = announcements.filter(function(item) {
        return item.id !== id;
    });

    renderAnnouncements();

    alert("Announcement deleted successfully!");
}


announcementTableBody.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const action = button.dataset.action;

    const id = Number(button.dataset.id);

    if (action === "view") {

        viewAnnouncement(id);

    } else if (action === "edit") {

        openEditModal(id);

    } else if (action === "delete") {

        deleteAnnouncement(id);

    }

});


announcementSearch.addEventListener("input", renderAnnouncements);

statusFilter.addEventListener("change", renderAnnouncements);

audienceFilter.addEventListener("change", renderAnnouncements);



addAnnouncementBtn.addEventListener("click", openAddModal);

document.getElementById("closeAnnouncementModal")
    .addEventListener("click", closeAnnouncementModal);

document.getElementById("cancelAnnouncement")
    .addEventListener("click", closeAnnouncementModal);

document.getElementById("closeViewModal")
    .addEventListener("click", function() {
        viewAnnouncementModal.style.display = "none";
    });

document.getElementById("closeViewAnnouncement")
    .addEventListener("click", function() {
        viewAnnouncementModal.style.display = "none";
    });


announcementModal.addEventListener("click", function(event) {

    if (event.target === announcementModal) {
        closeAnnouncementModal();
    }

});

viewAnnouncementModal.addEventListener("click", function(event) {

    if (event.target === viewAnnouncementModal) {
        viewAnnouncementModal.style.display = "none";
    }

});

renderAnnouncements();
