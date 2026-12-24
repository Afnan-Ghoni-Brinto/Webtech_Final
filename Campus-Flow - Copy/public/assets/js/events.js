

let events = [
    {
        id: 1,
        name: "AIUB Tech Fest 2026",
        category: "Technical",
        description: "A university technology festival featuring programming competitions, project exhibitions and technology showcases.",
        date: "2026-12-18",
        venue: "AIUB Auditorium",
        startTime: "09:00",
        endTime: "17:00",
        capacity: 200,
        status: "Published",
        registrations: [
            {
                id: 1,
                name: "Rahim Ahmed",
                studentId: "23-12345-1",
                email: "rahim@student.aiub.edu",
                date: "2026-12-10"
            },
            {
                id: 2,
                name: "Sarah Khan",
                studentId: "23-12346-1",
                email: "sarah@student.aiub.edu",
                date: "2026-12-11"
            },
            {
                id: 3,
                name: "Tanvir Hasan",
                studentId: "23-12347-1",
                email: "tanvir@student.aiub.edu",
                date: "2026-12-12"
            }
        ]
    },
    {
        id: 2,
        name: "Annual Cultural Night",
        category: "Cultural",
        description: "An evening celebrating music, dance, drama and student performances.",
        date: "2026-12-22",
        venue: "AIUB Open Ground",
        startTime: "16:00",
        endTime: "21:00",
        capacity: 500,
        status: "Published",
        registrations: [
            {
                id: 4,
                name: "Imran Hossain",
                studentId: "22-11234-1",
                email: "imran@student.aiub.edu",
                date: "2026-12-09"
            },
            {
                id: 5,
                name: "Nusrat Jahan",
                studentId: "23-12567-1",
                email: "nusrat@student.aiub.edu",
                date: "2026-12-11"
            }
        ]
    },
    {
        id: 3,
        name: "Inter-University Football Tournament",
        category: "Sports",
        description: "A football tournament featuring participating universities and student teams.",
        date: "2027-01-10",
        venue: "AIUB Sports Ground",
        startTime: "10:00",
        endTime: "18:00",
        capacity: 300,
        status: "Published",
        registrations: []
    },
    {
        id: 4,
        name: "Research Paper Workshop",
        category: "Workshop",
        description: "A workshop covering research methodology, academic writing and paper publication.",
        date: "2027-01-15",
        venue: "Room 401, Building D",
        startTime: "11:00",
        endTime: "14:00",
        capacity: 80,
        status: "Draft",
        registrations: []
    },
    {
        id: 5,
        name: "Programming Contest",
        category: "Technical",
        description: "A competitive programming event for students.",
        date: "2026-12-05",
        venue: "Computer Lab 3",
        startTime: "09:00",
        endTime: "15:00",
        capacity: 100,
        status: "Completed",
        registrations: []
    }
];

let nextEventId = 6;
let nextRegistrationId = 6;

let editingEventId = null;
let currentEventId = null;


const eventsTableBody = document.getElementById("eventsTableBody");

const eventSearch = document.getElementById("eventSearch");
const eventCategoryFilter = document.getElementById("eventCategoryFilter");
const eventStatusFilter = document.getElementById("eventStatusFilter");

const totalEvents = document.getElementById("totalEvents");
const upcomingEvents = document.getElementById("upcomingEvents");
const publishedEvents = document.getElementById("publishedEvents");
const totalRegistrations = document.getElementById("totalRegistrations");

const addEventBtn = document.getElementById("addEventBtn");

const eventModal = document.getElementById("eventModal");
const eventModalTitle = document.getElementById("eventModalTitle");
const eventForm = document.getElementById("eventForm");

const eventName = document.getElementById("eventName");
const eventCategory = document.getElementById("eventCategory");
const eventDescription = document.getElementById("eventDescription");
const eventDate = document.getElementById("eventDate");
const eventVenue = document.getElementById("eventVenue");
const eventStartTime = document.getElementById("eventStartTime");
const eventEndTime = document.getElementById("eventEndTime");
const eventCapacity = document.getElementById("eventCapacity");
const eventStatus = document.getElementById("eventStatus");

const closeEventModal = document.getElementById("closeEventModal");
const cancelEventModal = document.getElementById("cancelEventModal");

const viewEventModal = document.getElementById("viewEventModal");

const viewEventName = document.getElementById("viewEventName");
const viewEventCategory = document.getElementById("viewEventCategory");
const viewEventDescription = document.getElementById("viewEventDescription");
const viewEventDate = document.getElementById("viewEventDate");
const viewEventTime = document.getElementById("viewEventTime");
const viewEventVenue = document.getElementById("viewEventVenue");
const viewEventCapacity = document.getElementById("viewEventCapacity");
const viewEventRegistrations = document.getElementById("viewEventRegistrations");
const viewEventStatus = document.getElementById("viewEventStatus");

const closeViewEventModal = document.getElementById("closeViewEventModal");
const closeEventDetails = document.getElementById("closeEventDetails");

const eventRegistrationsModal = document.getElementById("eventRegistrationsModal");

const registrationEventName = document.getElementById("registrationEventName");
const registrationCount = document.getElementById("registrationCount");
const availableSeats = document.getElementById("availableSeats");
const registrationsTableBody = document.getElementById("registrationsTableBody");

const closeRegistrationsModal = document.getElementById("closeRegistrationsModal");
const closeRegistrationDetails = document.getElementById("closeRegistrationDetails");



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


function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}



function updateEventStatistics() {

    const today = getToday();

    const upcomingCount = events.filter(function (event) {
        return event.date >= today && event.status === "Published";
    }).length;

    const publishedCount = events.filter(function (event) {
        return event.status === "Published";
    }).length;

    const registrationCount = events.reduce(function (total, event) {
        return total + event.registrations.length;
    }, 0);

    totalEvents.textContent = events.length;
    upcomingEvents.textContent = upcomingCount;
    publishedEvents.textContent = publishedCount;
    totalRegistrations.textContent = registrationCount;
}



function renderEvents() {

    const searchValue = eventSearch.value.toLowerCase().trim();
    const selectedCategory = eventCategoryFilter.value;
    const selectedStatus = eventStatusFilter.value;

    const filteredEvents = events.filter(function (event) {

        const matchesSearch =
            event.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            event.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "all" ||
            event.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    if (filteredEvents.length === 0) {
        eventsTableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    No events found.
                </td>
            </tr>
        `;
        return;
    }

    eventsTableBody.innerHTML = filteredEvents.map(function (event) {

        let statusActions = "";

        if (event.status === "Published") {
            statusActions = `
                <button class="action-btn cancel-event-btn"
                    data-action="cancel-event"
                    data-id="${event.id}">
                    Cancel
                </button>
            `;
        } else if (event.status === "Draft") {
            statusActions = `
                <button class="action-btn publish-btn"
                    data-action="publish-event"
                    data-id="${event.id}">
                    Publish
                </button>
            `;
        }

        return `
            <tr>
                <td>${escapeHTML(event.name)}</td>

                <td>${escapeHTML(event.category)}</td>

                <td>${formatDate(event.date)}</td>

                <td>${escapeHTML(event.venue)}</td>

                <td>
                    ${event.registrations.length}/${event.capacity}
                </td>

                <td>
                    <span class="event-status ${getStatusClass(event.status)}">
                        ${escapeHTML(event.status)}
                    </span>
                </td>

                <td>
                    <button class="action-btn view-btn"
                        data-action="view"
                        data-id="${event.id}">
                        View
                    </button>

                    <button class="action-btn edit-btn"
                        data-action="edit"
                        data-id="${event.id}">
                        Edit
                    </button>

                    <button class="action-btn registrations-btn"
                        data-action="registrations"
                        data-id="${event.id}">
                        Registrations
                    </button>

                    ${statusActions}

                    <button class="action-btn delete-btn"
                        data-action="delete"
                        data-id="${event.id}">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    }).join("");
}



function renderAll() {
    renderEvents();
    updateEventStatistics();
}



function openEventModal() {
    eventModal.classList.add("show");
}


function closeEventModalFunction() {

    eventModal.classList.remove("show");

    eventForm.reset();

    editingEventId = null;
}


addEventBtn.addEventListener("click", function () {

    editingEventId = null;

    eventForm.reset();

    eventModalTitle.textContent = "Create New Event";

    openEventModal();
});


closeEventModal.addEventListener(
    "click",
    closeEventModalFunction
);

cancelEventModal.addEventListener(
    "click",
    closeEventModalFunction
);


eventModal.addEventListener("click", function (event) {

    if (event.target === eventModal) {
        closeEventModalFunction();
    }
});



eventForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = eventName.value.trim();
    const category = eventCategory.value;
    const description = eventDescription.value.trim();
    const date = eventDate.value;
    const venue = eventVenue.value.trim();
    const startTime = eventStartTime.value;
    const endTime = eventEndTime.value;
    const capacity = Number(eventCapacity.value);
    const status = eventStatus.value;


    if (
        !name ||
        !category ||
        !description ||
        !date ||
        !venue ||
        !startTime ||
        !endTime ||
        !capacity ||
        !status
    ) {
        alert("Please fill in all required fields.");
        return;
    }

    if (endTime <= startTime) {
        alert("End time must be later than start time.");
        return;
    }

    if (date < getToday() && status === "Published") {
        alert("You cannot publish an event with a past date.");
        return;
    }

    if (capacity < 1) {
        alert("Maximum participants must be at least 1.");
        return;
    }

    if (editingEventId !== null) {

        const existingEvent = events.find(function (item) {
            return item.id === editingEventId;
        });

        if (!existingEvent) return;

        if (capacity < existingEvent.registrations.length) {
            alert("Capacity cannot be lower than the current number of registrations.");
            return;
        }

        existingEvent.name = name;
        existingEvent.category = category;
        existingEvent.description = description;
        existingEvent.date = date;
        existingEvent.venue = venue;
        existingEvent.startTime = startTime;
        existingEvent.endTime = endTime;
        existingEvent.capacity = capacity;
        existingEvent.status = status;

        alert("Event updated successfully!");

    } else {

        const newEvent = {
            id: nextEventId++,
            name: name,
            category: category,
            description: description,
            date: date,
            venue: venue,
            startTime: startTime,
            endTime: endTime,
            capacity: capacity,
            status: status,
            registrations: []
        };

        events.push(newEvent);

        alert("Event created successfully!");
    }

    closeEventModalFunction();

    renderAll();
});



function viewEvent(id) {

    const event = events.find(function (item) {
        return item.id === id;
    });

    if (!event) return;

    viewEventName.textContent = event.name;
    viewEventCategory.textContent = event.category;
    viewEventDescription.textContent = event.description;
    viewEventDate.textContent = formatDate(event.date);

    viewEventTime.textContent =
        `${event.startTime} - ${event.endTime}`;

    viewEventVenue.textContent = event.venue;

    viewEventCapacity.textContent = event.capacity;

    viewEventRegistrations.textContent =
        `${event.registrations.length} / ${event.capacity}`;

    viewEventStatus.textContent = event.status;

    viewEventModal.classList.add("show");
}


function closeViewEventModalFunction() {
    viewEventModal.classList.remove("show");
}


closeViewEventModal.addEventListener(
    "click",
    closeViewEventModalFunction
);

closeEventDetails.addEventListener(
    "click",
    closeViewEventModalFunction
);


viewEventModal.addEventListener("click", function (event) {

    if (event.target === viewEventModal) {
        closeViewEventModalFunction();
    }
});



function editEvent(id) {

    const event = events.find(function (item) {
        return item.id === id;
    });

    if (!event) return;

    editingEventId = id;

    eventName.value = event.name;
    eventCategory.value = event.category;
    eventDescription.value = event.description;
    eventDate.value = event.date;
    eventVenue.value = event.venue;
    eventStartTime.value = event.startTime;
    eventEndTime.value = event.endTime;
    eventCapacity.value = event.capacity;

   
    eventStatus.value =
        ["Published", "Draft"].includes(event.status)
            ? event.status
            : "Draft";

    eventModalTitle.textContent = "Edit Event";

    openEventModal();
}



function deleteEvent(id) {

    const event = events.find(function (item) {
        return item.id === id;
    });

    if (!event) return;

    const confirmed = confirm(
        `Are you sure you want to delete "${event.name}"?`
    );

    if (!confirmed) return;

    events = events.filter(function (item) {
        return item.id !== id;
    });

    renderAll();

    alert("Event deleted successfully!");
}



function publishEvent(id) {

    const event = events.find(function (item) {
        return item.id === id;
    });

    if (!event || event.status !== "Draft") return;

    if (event.date < getToday()) {
        alert("You cannot publish an event with a past date.");
        return;
    }

    const confirmed = confirm(
        `Publish "${event.name}"?`
    );

    if (!confirmed) return;

    event.status = "Published";

    renderAll();

    alert("Event published successfully!");
}


function cancelEvent(id) {

    const event = events.find(function (item) {
        return item.id === id;
    });

    if (!event || event.status !== "Published") return;

    const confirmed = confirm(
        `Are you sure you want to cancel "${event.name}"?`
    );

    if (!confirmed) return;

    event.status = "Cancelled";

    renderAll();

    alert("Event cancelled successfully!");
}




function viewRegistrations(id) {

    const event = events.find(function (item) {
        return item.id === id;
    });

    if (!event) return;

    currentEventId = id;

    registrationEventName.textContent = event.name;

    const registeredCount = event.registrations.length;

    const remainingSeats = Math.max(
        0,
        event.capacity - registeredCount
    );

    registrationCount.textContent = registeredCount;

    availableSeats.textContent = remainingSeats;

    if (registeredCount === 0) {

        registrationsTableBody.innerHTML = `
            <tr>
                <td colspan="4" class="empty-message">
                    No registrations yet.
                </td>
            </tr>
        `;

    } else {

        registrationsTableBody.innerHTML =
            event.registrations.map(function (registration) {

                return `
                    <tr>
                        <td>${escapeHTML(registration.name)}</td>

                        <td>${escapeHTML(registration.studentId)}</td>

                        <td>${escapeHTML(registration.email)}</td>

                        <td>${formatDate(registration.date)}</td>
                    </tr>
                `;

            }).join("");
    }

    eventRegistrationsModal.classList.add("show");
}


function closeRegistrationsModalFunction() {

    eventRegistrationsModal.classList.remove("show");

    currentEventId = null;
}


closeRegistrationsModal.addEventListener(
    "click",
    closeRegistrationsModalFunction
);

closeRegistrationDetails.addEventListener(
    "click",
    closeRegistrationsModalFunction
);


eventRegistrationsModal.addEventListener("click", function (event) {

    if (event.target === eventRegistrationsModal) {
        closeRegistrationsModalFunction();
    }
});


eventsTableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const action = button.dataset.action;

    const id = Number(button.dataset.id);

    if (action === "view") {
        viewEvent(id);
    }

    else if (action === "edit") {
        editEvent(id);
    }

    else if (action === "delete") {
        deleteEvent(id);
    }

    else if (action === "registrations") {
        viewRegistrations(id);
    }

    else if (action === "publish-event") {
        publishEvent(id);
    }

    else if (action === "cancel-event") {
        cancelEvent(id);
    }
});



eventSearch.addEventListener("input", renderEvents);

eventCategoryFilter.addEventListener("change", renderEvents);

eventStatusFilter.addEventListener("change", renderEvents);

renderAll();
