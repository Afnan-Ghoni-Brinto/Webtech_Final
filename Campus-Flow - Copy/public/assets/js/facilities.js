
/* =========================================
   CAMPUS FLOW - FACILITIES MANAGEMENT
========================================= */

// =========================================
// 1. SAMPLE FACILITY DATA
// =========================================

let facilities = [
    {
        id: 1,
        building: "Building A",
        room: "301",
        type: "Classroom",
        floor: 3,
        capacity: 40,
        status: "Available",
        equipment: "Projector, Whiteboard, Air Conditioning"
    },
    {
        id: 2,
        building: "Building A",
        room: "Computer Lab 1",
        type: "Computer Lab",
        floor: 2,
        capacity: 35,
        status: "Occupied",
        equipment: "35 Computers, Projector, Internet"
    },
    {
        id: 3,
        building: "Building B",
        room: "205",
        type: "Classroom",
        floor: 2,
        capacity: 45,
        status: "Available",
        equipment: "Projector, Whiteboard, Air Conditioning"
    },
    {
        id: 4,
        building: "Building C",
        room: "Main Auditorium",
        type: "Auditorium",
        floor: 1,
        capacity: 300,
        status: "Available",
        equipment: "Sound System, Projector, Stage, Microphones"
    },
    {
        id: 5,
        building: "Building D",
        room: "Chemistry Lab",
        type: "Laboratory",
        floor: 4,
        capacity: 30,
        status: "Maintenance",
        equipment: "Lab Equipment, Safety Kits, Ventilation System"
    },
    {
        id: 6,
        building: "Building B",
        room: "Meeting Room 1",
        type: "Meeting Room",
        floor: 5,
        capacity: 20,
        status: "Available",
        equipment: "Conference Table, Projector, Air Conditioning"
    },
    {
        id: 7,
        building: "Building C",
        room: "Computer Lab 2",
        type: "Computer Lab",
        floor: 3,
        capacity: 40,
        status: "Occupied",
        equipment: "40 Computers, Projector, Internet"
    },
    {
        id: 8,
        building: "Building D",
        room: "401",
        type: "Classroom",
        floor: 4,
        capacity: 50,
        status: "Available",
        equipment: "Projector, Whiteboard, Air Conditioning"
    }
];


// =========================================
// 2. SAMPLE RESERVATION DATA
// =========================================

let reservations = [
    {
        id: 1,
        requester: "Rahim Ahmed",
        room: "Building A - 301",
        date: "2026-12-15",
        startTime: "10:00",
        endTime: "12:00",
        purpose: "Programming Club Meeting",
        status: "Pending"
    },
    {
        id: 2,
        requester: "Sarah Khan",
        room: "Building C - Main Auditorium",
        date: "2026-12-18",
        startTime: "14:00",
        endTime: "17:00",
        purpose: "Technical Workshop",
        status: "Pending"
    },
    {
        id: 3,
        requester: "Tanvir Hasan",
        room: "Building B - 205",
        date: "2026-12-14",
        startTime: "09:00",
        endTime: "11:00",
        purpose: "Group Study Session",
        status: "Approved"
    },
    {
        id: 4,
        requester: "Imran Hossain",
        room: "Building B - Meeting Room 1",
        date: "2026-12-16",
        startTime: "13:00",
        endTime: "15:00",
        purpose: "Project Discussion",
        status: "Rejected"
    }
];

let nextFacilityId = 9;
let nextReservationId = 5;

let editingFacilityId = null;
let currentFacilityId = null;
let currentReservationId = null;


// =========================================
// 3. GET HTML ELEMENTS
// =========================================

// Facility table and filters

const facilitiesTableBody =
    document.getElementById("facilitiesTableBody");

const facilitySearch =
    document.getElementById("facilitySearch");

const buildingFilter =
    document.getElementById("buildingFilter");

const facilityTypeFilter =
    document.getElementById("facilityTypeFilter");

const facilityStatusFilter =
    document.getElementById("facilityStatusFilter");


// Reservation table

const reservationsTableBody =
    document.getElementById("reservationsTableBody");


// Statistics

const totalFacilities =
    document.getElementById("totalFacilities");

const availableFacilities =
    document.getElementById("availableFacilities");

const occupiedFacilities =
    document.getElementById("occupiedFacilities");

const pendingReservations =
    document.getElementById("pendingReservations");


// Facility modal

const facilityModal =
    document.getElementById("facilityModal");

const facilityForm =
    document.getElementById("facilityForm");

const facilityModalTitle =
    document.getElementById("facilityModalTitle");


// View facility modal

const viewFacilityModal =
    document.getElementById("viewFacilityModal");


// Reservation modal

const reservationModal =
    document.getElementById("reservationModal");


// =========================================
// 4. HELPER FUNCTIONS
// =========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}


function formatDate(date) {
    if (!date) return "-";

    const parts = date.split("-");

    if (parts.length !== 3) return date;

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}


function formatTime(time) {
    if (!time) return "-";

    const [hours, minutes] = time.split(":");
    const hour = Number(hours);

    const period = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;

    return `${formattedHour}:${minutes} ${period}`;
}


function getFacilityStatusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
}


function getReservationStatusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
}


function showModal(modal) {
    modal.classList.add("show");
}


function hideModal(modal) {
    modal.classList.remove("show");
}


// =========================================
// 5. UPDATE STATISTICS
// =========================================

function updateFacilityStats() {

    const total = facilities.length;

    const available = facilities.filter(function (facility) {
        return facility.status === "Available";
    }).length;

    const occupied = facilities.filter(function (facility) {
        return facility.status === "Occupied";
    }).length;

    const pending = reservations.filter(function (reservation) {
        return reservation.status === "Pending";
    }).length;


    totalFacilities.textContent = total;
    availableFacilities.textContent = available;
    occupiedFacilities.textContent = occupied;
    pendingReservations.textContent = pending;
}


// =========================================
// 6. DISPLAY FACILITIES
// =========================================

function displayFacilities() {

    const searchValue = facilitySearch.value.toLowerCase();

    const selectedBuilding = buildingFilter.value;
    const selectedType = facilityTypeFilter.value;
    const selectedStatus = facilityStatusFilter.value;


    const filteredFacilities = facilities.filter(function (facility) {

        const matchesSearch =
            facility.building.toLowerCase().includes(searchValue) ||
            facility.room.toLowerCase().includes(searchValue);

        const matchesBuilding =
            selectedBuilding === "" ||
            facility.building === selectedBuilding;

        const matchesType =
            selectedType === "" ||
            facility.type === selectedType;

        const matchesStatus =
            selectedStatus === "" ||
            facility.status === selectedStatus;


        return matchesSearch &&
            matchesBuilding &&
            matchesType &&
            matchesStatus;
    });


    if (filteredFacilities.length === 0) {

        facilitiesTableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:25px;">
                    No facilities found.
                </td>
            </tr>
        `;

        return;
    }


    facilitiesTableBody.innerHTML = filteredFacilities.map(function (facility) {

        return `
            <tr>
                <td>${escapeHTML(facility.building)}</td>

                <td>${escapeHTML(facility.room)}</td>

                <td>${escapeHTML(facility.type)}</td>

                <td>${escapeHTML(facility.floor)}</td>

                <td>${escapeHTML(facility.capacity)}</td>

                <td>
                    <span class="facility-status ${getFacilityStatusClass(facility.status)}">
                        ${escapeHTML(facility.status)}
                    </span>
                </td>

                <td>
                    <div class="facility-actions">

                        <button class="facility-action-btn view"
                            data-action="view-facility"
                            data-id="${facility.id}"
                            title="View">
                            <i class="fas fa-eye"></i>
                        </button>

                        <button class="facility-action-btn edit"
                            data-action="edit-facility"
                            data-id="${facility.id}"
                            title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>

                        <button class="facility-action-btn delete"
                            data-action="delete-facility"
                            data-id="${facility.id}"
                            title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>

                    </div>
                </td>
            </tr>
        `;

    }).join("");
}


// =========================================
// 7. DISPLAY RESERVATIONS
// =========================================

function displayReservations() {

    if (reservations.length === 0) {

        reservationsTableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:25px;">
                    No reservation requests available.
                </td>
            </tr>
        `;

        return;
    }


    reservationsTableBody.innerHTML = reservations.map(function (reservation) {

        let actionButtons = `
            <button class="facility-action-btn view"
                data-action="view-reservation"
                data-id="${reservation.id}"
                title="View Details">
                <i class="fas fa-eye"></i>
            </button>
        `;


        if (reservation.status === "Pending") {

            actionButtons += `
                <button class="facility-action-btn approve"
                    data-action="approve-reservation"
                    data-id="${reservation.id}"
                    title="Approve">
                    <i class="fas fa-check"></i>
                </button>

                <button class="facility-action-btn reject"
                    data-action="reject-reservation"
                    data-id="${reservation.id}"
                    title="Reject">
                    <i class="fas fa-times"></i>
                </button>
            `;
        }


        return `
            <tr>

                <td>${escapeHTML(reservation.requester)}</td>

                <td>${escapeHTML(reservation.room)}</td>

                <td>${formatDate(reservation.date)}</td>

                <td>
                    ${formatTime(reservation.startTime)}
                    -
                    ${formatTime(reservation.endTime)}
                </td>

                <td>${escapeHTML(reservation.purpose)}</td>

                <td>
                    <span class="reservation-status ${getReservationStatusClass(reservation.status)}">
                        ${escapeHTML(reservation.status)}
                    </span>
                </td>

                <td>
                    <div class="facility-actions">
                        ${actionButtons}
                    </div>
                </td>

            </tr>
        `;

    }).join("");
}


// =========================================
// 8. REFRESH PAGE DATA
// =========================================

function refreshFacilityPage() {

    updateFacilityStats();

    displayFacilities();

    displayReservations();
}


// =========================================
// 9. OPEN ADD FACILITY MODAL
// =========================================

document.getElementById("addFacilityBtn").addEventListener("click", function () {

    editingFacilityId = null;

    facilityForm.reset();

    facilityModalTitle.textContent = "Add Facility";

    showModal(facilityModal);
});


// =========================================
// 10. CLOSE FACILITY MODAL
// =========================================

document.getElementById("closeFacilityModal").addEventListener("click", function () {
    hideModal(facilityModal);
});


document.getElementById("cancelFacilityModal").addEventListener("click", function () {
    hideModal(facilityModal);
});


// =========================================
// 11. ADD / EDIT FACILITY
// =========================================

facilityForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const building = document.getElementById("facilityBuilding").value.trim();

    const room = document.getElementById("facilityRoom").value.trim();

    const type = document.getElementById("facilityType").value;

    const floor = Number(document.getElementById("facilityFloor").value);

    const capacity = Number(document.getElementById("facilityCapacity").value);

    const status = document.getElementById("facilityStatus").value;

    const equipment = document.getElementById("facilityEquipment").value.trim();


    // Validate numeric values

    if (!Number.isInteger(floor) || floor < 0 ||
        !Number.isInteger(capacity) || capacity < 1) {

        alert("Please enter a valid floor and capacity.");

        return;
    }


    // Prevent duplicate room records

    const duplicateRoom = facilities.some(function (facility) {

        return facility.building.toLowerCase() === building.toLowerCase() &&
            facility.room.toLowerCase() === room.toLowerCase() &&
            facility.id !== editingFacilityId;
    });


    if (duplicateRoom) {

        alert("This room already exists in the selected building.");

        return;
    }


    if (editingFacilityId !== null) {

        // Update existing facility

        const facility = facilities.find(function (item) {
            return item.id === editingFacilityId;
        });

        if (!facility) return;

        facility.building = building;
        facility.room = room;
        facility.type = type;
        facility.floor = floor;
        facility.capacity = capacity;
        facility.status = status;
        facility.equipment = equipment;


        // Update the room name in existing reservation records
        // if its building or room number changed.

        reservations.forEach(function (reservation) {

            if (reservation.facilityId === facility.id) {

                reservation.room = `${building} - ${room}`;
            }
        });


        alert("Facility updated successfully.");

    } else {

        // Create new facility

        const newFacility = {
            id: nextFacilityId++,
            building: building,
            room: room,
            type: type,
            floor: floor,
            capacity: capacity,
            status: status,
            equipment: equipment
        };

        facilities.push(newFacility);

        alert("Facility added successfully.");
    }


    hideModal(facilityModal);

    facilityForm.reset();

    refreshFacilityPage();
});


// =========================================
// 12. EDIT FACILITY
// =========================================

function editFacility(id) {

    const facility = facilities.find(function (item) {
        return item.id === id;
    });

    if (!facility) return;


    editingFacilityId = id;

    facilityModalTitle.textContent = "Edit Facility";


    document.getElementById("facilityBuilding").value = facility.building;

    document.getElementById("facilityRoom").value = facility.room;

    document.getElementById("facilityType").value = facility.type;

    document.getElementById("facilityFloor").value = facility.floor;

    document.getElementById("facilityCapacity").value = facility.capacity;

    document.getElementById("facilityStatus").value = facility.status;

    document.getElementById("facilityEquipment").value = facility.equipment;


    showModal(facilityModal);
}


// =========================================
// 13. VIEW FACILITY DETAILS
// =========================================

function viewFacility(id) {

    const facility = facilities.find(function (item) {
        return item.id === id;
    });

    if (!facility) return;


    currentFacilityId = id;


    document.getElementById("viewFacilityName").textContent =
        facility.room;

    document.getElementById("viewFacilityBuilding").textContent =
        facility.building;

    document.getElementById("viewFacilityRoom").textContent =
        facility.room;

    document.getElementById("viewFacilityType").textContent =
        facility.type;

    document.getElementById("viewFacilityFloor").textContent =
        facility.floor;

    document.getElementById("viewFacilityCapacity").textContent =
        facility.capacity + " people";

    document.getElementById("viewFacilityStatus").textContent =
        facility.status;

    document.getElementById("viewFacilityEquipment").textContent =
        facility.equipment || "No equipment information provided";


    showModal(viewFacilityModal);
}


// =========================================
// 14. CLOSE VIEW FACILITY MODAL
// =========================================

document.getElementById("closeViewFacilityModal").addEventListener("click", function () {
    hideModal(viewFacilityModal);
});


document.getElementById("closeFacilityDetails").addEventListener("click", function () {
    hideModal(viewFacilityModal);
});


// =========================================
// 15. DELETE FACILITY
// =========================================

function deleteFacility(id) {

    const facility = facilities.find(function (item) {
        return item.id === id;
    });

    if (!facility) return;


    // Prevent deletion if the facility has an active reservation.

    const hasActiveReservation = reservations.some(function (reservation) {

        return reservation.facilityId === id &&
            (reservation.status === "Pending" ||
             reservation.status === "Approved");
    });


    if (hasActiveReservation) {

        alert("This facility has a pending or approved reservation. Resolve those reservations before deleting it.");

        return;
    }


    const confirmDelete = confirm(
        `Are you sure you want to delete ${facility.room} from ${facility.building}?`
    );


    if (!confirmDelete) return;


    facilities = facilities.filter(function (item) {
        return item.id !== id;
    });


    alert("Facility deleted successfully.");

    refreshFacilityPage();
}


// =========================================
// 16. VIEW RESERVATION DETAILS
// =========================================

function viewReservation(id) {

    const reservation = reservations.find(function (item) {
        return item.id === id;
    });

    if (!reservation) return;


    currentReservationId = id;


    document.getElementById("reservationRequester").textContent =
        reservation.requester;

    document.getElementById("reservationRoom").textContent =
        reservation.room;

    document.getElementById("reservationDate").textContent =
        formatDate(reservation.date);

    document.getElementById("reservationTime").textContent =
        `${formatTime(reservation.startTime)} - ${formatTime(reservation.endTime)}`;

    document.getElementById("reservationPurpose").textContent =
        reservation.purpose;

    document.getElementById("reservationStatus").textContent =
        reservation.status;


    // Only allow pending requests to be approved or rejected.

    document.getElementById("approveReservationBtn").style.display =
        reservation.status === "Pending" ? "inline-flex" : "none";

    document.getElementById("rejectReservationBtn").style.display =
        reservation.status === "Pending" ? "inline-flex" : "none";


    showModal(reservationModal);
}


// =========================================
// 17. CLOSE RESERVATION MODAL
// =========================================

document.getElementById("closeReservationModal").addEventListener("click", function () {
    hideModal(reservationModal);
});


document.getElementById("closeReservationDetails").addEventListener("click", function () {
    hideModal(reservationModal);
});


// =========================================
// 18. APPROVE RESERVATION
// =========================================

function approveReservation(id) {

    const reservation = reservations.find(function (item) {
        return item.id === id;
    });

    if (!reservation || reservation.status !== "Pending") return;


    // Check whether another approved reservation overlaps
    // for the same room on the same date.

    const overlappingReservation = reservations.some(function (item) {

        if (item.id === id ||
            item.room !== reservation.room ||
            item.date !== reservation.date ||
            item.status !== "Approved") {

            return false;
        }


        return reservation.startTime < item.endTime &&
            reservation.endTime > item.startTime;
    });


    if (overlappingReservation) {

        alert("This room already has an approved reservation during the requested time.");

        return;
    }


    const confirmApproval = confirm(
        "Are you sure you want to approve this reservation?"
    );

    if (!confirmApproval) return;


    reservation.status = "Approved";

    alert("Reservation approved successfully.");

    hideModal(reservationModal);

    refreshFacilityPage();
}


// =========================================
// 19. REJECT RESERVATION
// =========================================

function rejectReservation(id) {

    const reservation = reservations.find(function (item) {
        return item.id === id;
    });

    if (!reservation || reservation.status !== "Pending") return;


    const confirmReject = confirm(
        "Are you sure you want to reject this reservation?"
    );

    if (!confirmReject) return;


    reservation.status = "Rejected";

    alert("Reservation rejected successfully.");

    hideModal(reservationModal);

    refreshFacilityPage();
}


// =========================================
// 20. RESERVATION MODAL BUTTONS
// =========================================

document.getElementById("approveReservationBtn").addEventListener("click", function () {

    if (currentReservationId !== null) {
        approveReservation(currentReservationId);
    }
});


document.getElementById("rejectReservationBtn").addEventListener("click", function () {

    if (currentReservationId !== null) {
        rejectReservation(currentReservationId);
    }
});


// =========================================
// 21. TABLE ACTION HANDLERS
// =========================================

// Event delegation allows dynamically generated
// table buttons to work without individual listeners.

facilitiesTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;


    const id = Number(button.dataset.id);

    const action = button.dataset.action;


    if (action === "view-facility") {
        viewFacility(id);
    }

    else if (action === "edit-facility") {
        editFacility(id);
    }

    else if (action === "delete-facility") {
        deleteFacility(id);
    }
});


reservationsTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;


    const id = Number(button.dataset.id);

    const action = button.dataset.action;


    if (action === "view-reservation") {
        viewReservation(id);
    }

    else if (action === "approve-reservation") {
        approveReservation(id);
    }

    else if (action === "reject-reservation") {
        rejectReservation(id);
    }
});


// =========================================
// 22. SEARCH AND FILTER LISTENERS
// =========================================

facilitySearch.addEventListener("input", displayFacilities);

buildingFilter.addEventListener("change", displayFacilities);

facilityTypeFilter.addEventListener("change", displayFacilities);

facilityStatusFilter.addEventListener("change", displayFacilities);


// =========================================
// 23. CLOSE MODALS WHEN CLICKING OUTSIDE
// =========================================

[facilityModal, viewFacilityModal, reservationModal].forEach(function (modal) {

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            hideModal(modal);
        }
    });
});


// =========================================
// 24. INITIAL PAGE LOAD
// =========================================

refreshFacilityPage();
