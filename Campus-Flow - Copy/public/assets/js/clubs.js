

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



let clubs = [
    {
        id: 1,
        name: "AIUB Computer Club",
        category: "Technical",
        advisor: "Dr. Rahman",
        description: "A club for students interested in programming, technology, software development and innovation.",
        members: 85,
        status: "Active"
    },
    {
        id: 2,
        name: "AIUB Performing Arts Club",
        category: "Cultural",
        advisor: "Ms. Nusrat Jahan",
        description: "Promotes music, dance, drama and cultural activities among students.",
        members: 62,
        status: "Active"
    },
    {
        id: 3,
        name: "AIUB Sports Club",
        category: "Sports",
        advisor: "Mr. Kamal Hossain",
        description: "Organizes sports competitions, tournaments and fitness activities.",
        members: 120,
        status: "Active"
    },
    {
        id: 4,
        name: "AIUB Social Welfare Club",
        category: "Social",
        advisor: "Dr. Farzana Ahmed",
        description: "Encourages volunteering, charity events and community service.",
        members: 48,
        status: "Inactive"
    }
];

let clubRequests = [
    {
        id: 1,
        name: "AIUB Photography Club",
        submittedBy: "Tanvir Hasan",
        category: "Cultural",
        description: "A club for photography enthusiasts interested in learning photography and organizing exhibitions.",
        date: "2026-12-08",
        status: "Pending"
    },
    {
        id: 2,
        name: "AIUB Robotics Club",
        submittedBy: "Sarah Khan",
        category: "Technical",
        description: "A club focused on robotics, automation, electronics and hands-on engineering projects.",
        date: "2026-12-09",
        status: "Pending"
    },
    {
        id: 3,
        name: "AIUB Debate Club",
        submittedBy: "Rahim Ahmed",
        category: "Social",
        description: "A club dedicated to debating, public speaking and developing communication skills.",
        date: "2026-12-10",
        status: "Pending"
    }
];

let nextClubId = 5;
let nextRequestId = 4;

let editingClubId = null;
let currentRequestId = null;

const clubsTableBody = document.getElementById("clubsTableBody");
const clubRequestsTableBody = document.getElementById("clubRequestsTableBody");

const clubSearch = document.getElementById("clubSearch");
const clubCategoryFilter = document.getElementById("clubCategoryFilter");
const clubStatusFilter = document.getElementById("clubStatusFilter");

const totalClubs = document.getElementById("totalClubs");
const activeClubs = document.getElementById("activeClubs");
const pendingRequests = document.getElementById("pendingRequests");
const totalClubMembers = document.getElementById("totalClubMembers");

const addClubBtn = document.getElementById("addClubBtn");

const clubModal = document.getElementById("clubModal");
const clubModalTitle = document.getElementById("clubModalTitle");
const clubForm = document.getElementById("clubForm");

const clubName = document.getElementById("clubName");
const clubCategory = document.getElementById("clubCategory");
const clubAdvisor = document.getElementById("clubAdvisor");
const clubDescription = document.getElementById("clubDescription");
const clubStatus = document.getElementById("clubStatus");

const closeClubModal = document.getElementById("closeClubModal");
const cancelClubModal = document.getElementById("cancelClubModal");

const viewClubModal = document.getElementById("viewClubModal");

const viewClubName = document.getElementById("viewClubName");
const viewClubDescription = document.getElementById("viewClubDescription");
const viewClubCategory = document.getElementById("viewClubCategory");
const viewClubAdvisor = document.getElementById("viewClubAdvisor");
const viewClubMembers = document.getElementById("viewClubMembers");
const viewClubStatus = document.getElementById("viewClubStatus");

const closeViewClubModal = document.getElementById("closeViewClubModal");
const closeClubDetails = document.getElementById("closeClubDetails");

const clubRequestModal = document.getElementById("clubRequestModal");

const requestClubName = document.getElementById("requestClubName");
const requestSubmittedBy = document.getElementById("requestSubmittedBy");
const requestCategory = document.getElementById("requestCategory");
const requestDescription = document.getElementById("requestDescription");
const requestDate = document.getElementById("requestDate");

const closeClubRequestModal = document.getElementById("closeClubRequestModal");
const approveRequestBtn = document.getElementById("approveRequestBtn");
const rejectRequestBtn = document.getElementById("rejectRequestBtn");
const closeRequestDetails = document.getElementById("closeRequestDetails");



function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}



function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}



function getStatusClass(status) {
    return status.toLowerCase();
}


function updateClubStatistics() {

    const activeCount = clubs.filter(function (club) {
        return club.status === "Active";
    }).length;

    const pendingCount = clubRequests.filter(function (request) {
        return request.status === "Pending";
    }).length;

    const memberCount = clubs.reduce(function (total, club) {
        return total + Number(club.members);
    }, 0);

    totalClubs.textContent = clubs.length;
    activeClubs.textContent = activeCount;
    pendingRequests.textContent = pendingCount;
    totalClubMembers.textContent = memberCount;
}


function renderClubs() {

    const searchValue = clubSearch.value.toLowerCase().trim();
    const selectedCategory = clubCategoryFilter.value;
    const selectedStatus = clubStatusFilter.value;

    const filteredClubs = clubs.filter(function (club) {

        const matchesSearch = club.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            club.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "all" ||
            club.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    if (filteredClubs.length === 0) {
        clubsTableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    No clubs found.
                </td>
            </tr>
        `;
        return;
    }

    clubsTableBody.innerHTML = filteredClubs.map(function (club) {

        return `
            <tr>
                <td>${escapeHTML(club.name)}</td>

                <td>${escapeHTML(club.category)}</td>

                <td>${escapeHTML(club.advisor)}</td>

                <td>${club.members}</td>

                <td>
                    <span class="club-status ${getStatusClass(club.status)}">
                        ${escapeHTML(club.status)}
                    </span>
                </td>

                <td>
                    <button class="action-btn view-btn"
                        data-action="view"
                        data-id="${club.id}">
                        View
                    </button>

                    <button class="action-btn edit-btn"
                        data-action="edit"
                        data-id="${club.id}">
                        Edit
                    </button>

                    <button class="action-btn delete-btn"
                        data-action="delete"
                        data-id="${club.id}">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    }).join("");
}


function renderClubRequests() {

    if (clubRequests.length === 0) {
        clubRequestsTableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    No registration requests available.
                </td>
            </tr>
        `;
        return;
    }

    clubRequestsTableBody.innerHTML = clubRequests.map(function (request) {

        let actionButtons = "";

        if (request.status === "Pending") {
            actionButtons = `
                <button class="action-btn view-btn"
                    data-action="view-request"
                    data-id="${request.id}">
                    View
                </button>

                <button class="request-action-btn approve-btn"
                    data-action="approve-request"
                    data-id="${request.id}">
                    Approve
                </button>

                <button class="request-action-btn reject-btn"
                    data-action="reject-request"
                    data-id="${request.id}">
                    Reject
                </button>
            `;
        } else {
            actionButtons = `
                <button class="action-btn view-btn"
                    data-action="view-request"
                    data-id="${request.id}">
                    View
                </button>
            `;
        }

        return `
            <tr>
                <td>${escapeHTML(request.name)}</td>

                <td>${escapeHTML(request.submittedBy)}</td>

                <td>${escapeHTML(request.category)}</td>

                <td>${formatDate(request.date)}</td>

                <td>
                    <span class="club-status ${getStatusClass(request.status)}">
                        ${escapeHTML(request.status)}
                    </span>
                </td>

                <td>
                    ${actionButtons}
                </td>
            </tr>
        `;

    }).join("");
}



function renderAll() {
    renderClubs();
    renderClubRequests();
    updateClubStatistics();
}



function openClubModal() {
    clubModal.classList.add("show");
}

function closeClubModalFunction() {
    clubModal.classList.remove("show");
    clubForm.reset();
    editingClubId = null;
}



addClubBtn.addEventListener("click", function () {

    editingClubId = null;

    clubForm.reset();

    clubModalTitle.textContent = "Create New Club";

    openClubModal();
});



closeClubModal.addEventListener("click", closeClubModalFunction);

cancelClubModal.addEventListener("click", closeClubModalFunction);



clubModal.addEventListener("click", function (event) {

    if (event.target === clubModal) {
        closeClubModalFunction();
    }
});



clubForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = clubName.value.trim();
    const category = clubCategory.value;
    const advisor = clubAdvisor.value.trim();
    const description = clubDescription.value.trim();
    const status = clubStatus.value;

    if (!name || !category || !advisor || !description || !status) {
        alert("Please fill in all required fields.");
        return;
    }

    if (editingClubId !== null) {

        const club = clubs.find(function (item) {
            return item.id === editingClubId;
        });

        if (club) {
            club.name = name;
            club.category = category;
            club.advisor = advisor;
            club.description = description;
            club.status = status;
        }

        alert("Club updated successfully!");

    } else {

        const newClub = {
            id: nextClubId++,
            name: name,
            category: category,
            advisor: advisor,
            description: description,
            members: 0,
            status: status
        };

        clubs.push(newClub);

        alert("Club created successfully!");
    }

    closeClubModalFunction();
    renderAll();
});

function viewClub(id) {

    const club = clubs.find(function (item) {
        return item.id === id;
    });

    if (!club) return;

    viewClubName.textContent = club.name;
    viewClubDescription.textContent = club.description;
    viewClubCategory.textContent = club.category;
    viewClubAdvisor.textContent = club.advisor;
    viewClubMembers.textContent = club.members;
    viewClubStatus.textContent = club.status;

    viewClubModal.classList.add("show");
}


function closeViewClubModalFunction() {
    viewClubModal.classList.remove("show");
}

closeViewClubModal.addEventListener("click", closeViewClubModalFunction);

closeClubDetails.addEventListener("click", closeViewClubModalFunction);

viewClubModal.addEventListener("click", function (event) {

    if (event.target === viewClubModal) {
        closeViewClubModalFunction();
    }
});



function editClub(id) {

    const club = clubs.find(function (item) {
        return item.id === id;
    });

    if (!club) return;

    editingClubId = id;

    clubName.value = club.name;
    clubCategory.value = club.category;
    clubAdvisor.value = club.advisor;
    clubDescription.value = club.description;
    clubStatus.value = club.status;

    clubModalTitle.textContent = "Edit Club";

    openClubModal();
}


function deleteClub(id) {

    const club = clubs.find(function (item) {
        return item.id === id;
    });

    if (!club) return;

    const confirmed = confirm(
        `Are you sure you want to delete "${club.name}"?`
    );

    if (!confirmed) return;

    clubs = clubs.filter(function (item) {
        return item.id !== id;
    });

    renderAll();

    alert("Club deleted successfully!");
}


function viewClubRequest(id) {

    const request = clubRequests.find(function (item) {
        return item.id === id;
    });

    if (!request) return;

    currentRequestId = id;

    requestClubName.textContent = request.name;
    requestSubmittedBy.textContent = request.submittedBy;
    requestCategory.textContent = request.category;
    requestDescription.textContent = request.description;
    requestDate.textContent = formatDate(request.date);


    const isPending = request.status === "Pending";

    approveRequestBtn.style.display = isPending ? "" : "none";
    rejectRequestBtn.style.display = isPending ? "" : "none";

    clubRequestModal.classList.add("show");
}


function closeClubRequestModalFunction() {
    clubRequestModal.classList.remove("show");
    currentRequestId = null;
}

closeClubRequestModal.addEventListener(
    "click",
    closeClubRequestModalFunction
);

closeRequestDetails.addEventListener(
    "click",
    closeClubRequestModalFunction
);

clubRequestModal.addEventListener("click", function (event) {

    if (event.target === clubRequestModal) {
        closeClubRequestModalFunction();
    }
});



function approveClubRequest(id) {

    const request = clubRequests.find(function (item) {
        return item.id === id;
    });

    if (!request || request.status !== "Pending") return;

    const confirmed = confirm(
        `Approve the registration request for "${request.name}"?`
    );

    if (!confirmed) return;

  

    request.status = "Approved";


    const newClub = {
        id: nextClubId++,
        name: request.name,
        category: request.category,
        advisor: "Not assigned",
        description: request.description,
        members: 0,
        status: "Active"
    };

    clubs.push(newClub);

    closeClubRequestModalFunction();

    renderAll();

    alert("Club registration request approved successfully!");
}


function rejectClubRequest(id) {

    const request = clubRequests.find(function (item) {
        return item.id === id;
    });

    if (!request || request.status !== "Pending") return;

    const confirmed = confirm(
        `Reject the registration request for "${request.name}"?`
    );

    if (!confirmed) return;

    request.status = "Rejected";

    closeClubRequestModalFunction();

    renderAll();

    alert("Club registration request rejected.");
}



approveRequestBtn.addEventListener("click", function () {

    if (currentRequestId !== null) {
        approveClubRequest(currentRequestId);
    }
});



rejectRequestBtn.addEventListener("click", function () {

    if (currentRequestId !== null) {
        rejectClubRequest(currentRequestId);
    }
});



clubsTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    if (action === "view") {
        viewClub(id);
    }

    else if (action === "edit") {
        editClub(id);
    }

    else if (action === "delete") {
        deleteClub(id);
    }
});



clubRequestsTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    if (action === "view-request") {
        viewClubRequest(id);
    }

    else if (action === "approve-request") {
        approveClubRequest(id);
    }

    else if (action === "reject-request") {
        rejectClubRequest(id);
    }
});


clubSearch.addEventListener("input", renderClubs);

clubCategoryFilter.addEventListener("change", renderClubs);

clubStatusFilter.addEventListener("change", renderClubs);


renderAll();
