
document.addEventListener("DOMContentLoaded", () => {
   
    let complaints = [
        {
            id: "CMP-1001",
            subject: "Broken Air Conditioning",
            submittedBy: "Rahim Ahmed (Student)",
            category: "Facility",
            priority: "High",
            date: "2026-12-08",
            location: "Building B - Room 302",
            description: "The air conditioning unit in the classroom is not working properly.",
            assignedTo: "Maintenance Staff - Rahim",
            assignmentNote: "Technician assigned for inspection.",
            status: "In Progress",
            resolutionNotes: ""
        },
        {
            id: "CMP-1002",
            subject: "Wi-Fi Connection Issue",
            submittedBy: "Sarah Khan (Faculty)",
            category: "IT Support",
            priority: "Medium",
            date: "2026-12-09",
            location: "Building A - Room 405",
            description: "The Wi-Fi connection keeps disconnecting during lectures.",
            assignedTo: "",
            assignmentNote: "",
            status: "Pending",
            resolutionNotes: ""
        },
        {
            id: "CMP-1003",
            subject: "Washroom Cleanliness",
            submittedBy: "Tanvir Hasan (Student)",
            category: "Cleanliness",
            priority: "Medium",
            date: "2026-12-10",
            location: "Building C - 2nd Floor",
            description: "The washroom needs cleaning and maintenance.",
            assignedTo: "Maintenance Staff - Karim",
            assignmentNote: "Cleaning staff notified.",
            status: "In Progress",
            resolutionNotes: ""
        },
        {
            id: "CMP-1004",
            subject: "Classroom Projector Not Working",
            submittedBy: "Imran Hossain (Faculty)",
            category: "Facility",
            priority: "High",
            date: "2026-12-11",
            location: "Building D - Room 401",
            description: "The projector is not displaying anything during class.",
            assignedTo: "",
            assignmentNote: "",
            status: "Pending",
            resolutionNotes: ""
        },
        {
            id: "CMP-1005",
            subject: "Course Registration Portal Error",
            submittedBy: "Nusrat Jahan (Student)",
            category: "IT Support",
            priority: "Low",
            date: "2026-12-12",
            location: "Online Portal",
            description: "An error appears when attempting to register for a course.",
            assignedTo: "IT Support - Tanvir",
            assignmentNote: "IT support team investigated the issue.",
            status: "Resolved",
            resolutionNotes: "The registration portal issue was fixed and verified."
        },
        {
            id: "CMP-1006",
            subject: "Unauthorized Parking",
            submittedBy: "Mahin Islam (Student)",
            category: "Security",
            priority: "Low",
            date: "2026-12-12",
            location: "Main Gate",
            description: "Vehicles are being parked in a restricted area.",
            assignedTo: "",
            assignmentNote: "",
            status: "Pending",
            resolutionNotes: ""
        }
    ];

    // --------------------------------
    // DOM ELEMENTS
    // --------------------------------

    const tableBody = document.getElementById("complaintsTableBody");

    const searchInput = document.getElementById("complaintSearch");
    const categoryFilter = document.getElementById("complaintCategoryFilter");
    const priorityFilter = document.getElementById("complaintPriorityFilter");
    const statusFilter = document.getElementById("complaintStatusFilter");

    const detailsModal = document.getElementById("complaintDetailsModal");
    const assignModal = document.getElementById("assignComplaintModal");
    const updateModal = document.getElementById("updateComplaintModal");

    const assignForm = document.getElementById("assignComplaintForm");
    const updateForm = document.getElementById("updateComplaintForm");

    // --------------------------------
    // HELPER FUNCTIONS
    // --------------------------------

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => {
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

    function getStatusClass(status) {
        return status.toLowerCase().replace(/\s+/g, "-");
    }

    function getPriorityClass(priority) {
        return priority.toLowerCase();
    }

    function findComplaint(id) {
        return complaints.find(complaint => complaint.id === id);
    }

    function openModal(modal) {
        if (modal) {
            modal.classList.add("show");
        }
    }

    function closeModal(modal) {
        if (modal) {
            modal.classList.remove("show");
        }
    }

    // --------------------------------
    // UPDATE STATISTICS
    // --------------------------------

    function updateStatistics() {
        document.getElementById("totalComplaints").textContent =
            complaints.length;

        document.getElementById("pendingComplaints").textContent =
            complaints.filter(c => c.status === "Pending").length;

        document.getElementById("inProgressComplaints").textContent =
            complaints.filter(c => c.status === "In Progress").length;

        document.getElementById("resolvedComplaints").textContent =
            complaints.filter(c => c.status === "Resolved").length;
    }

    // --------------------------------
    // RENDER COMPLAINT TABLE
    // --------------------------------

    function renderComplaints() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const selectedCategory = categoryFilter.value;
        const selectedPriority = priorityFilter.value;
        const selectedStatus = statusFilter.value;

        const filteredComplaints = complaints.filter(complaint => {
            const matchesSearch =
                complaint.id.toLowerCase().includes(searchTerm) ||
                complaint.subject.toLowerCase().includes(searchTerm) ||
                complaint.submittedBy.toLowerCase().includes(searchTerm) ||
                complaint.category.toLowerCase().includes(searchTerm) ||
                complaint.location.toLowerCase().includes(searchTerm);

            const matchesCategory =
                !selectedCategory || complaint.category === selectedCategory;

            const matchesPriority =
                !selectedPriority || complaint.priority === selectedPriority;

            const matchesStatus =
                !selectedStatus || complaint.status === selectedStatus;

            return matchesSearch &&
                matchesCategory &&
                matchesPriority &&
                matchesStatus;
        });

        if (filteredComplaints.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="8" class="empty-state">
                        No complaints found.
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = filteredComplaints.map(complaint => `
            <tr>
                <td>${escapeHTML(complaint.id)}</td>
                <td>${escapeHTML(complaint.subject)}</td>
                <td>${escapeHTML(complaint.submittedBy)}</td>
                <td>${escapeHTML(complaint.category)}</td>

                <td>
                    <span class="complaint-priority ${getPriorityClass(complaint.priority)}">
                        ${escapeHTML(complaint.priority)}
                    </span>
                </td>

                <td>${escapeHTML(complaint.date)}</td>

                <td>
                    <span class="complaint-status ${getStatusClass(complaint.status)}">
                        ${escapeHTML(complaint.status)}
                    </span>
                </td>

                <td>
                    <div class="action-buttons">
                        <button class="action-btn"
                            data-action="view"
                            data-id="${escapeHTML(complaint.id)}">
                            View
                        </button>

                        <button class="action-btn"
                            data-action="assign"
                            data-id="${escapeHTML(complaint.id)}">
                            Assign
                        </button>

                        <button class="action-btn"
                            data-action="update"
                            data-id="${escapeHTML(complaint.id)}">
                            Update
                        </button>
                    </div>
                </td>
            </tr>
        `).join("");
    }

    // --------------------------------
    // VIEW COMPLAINT DETAILS
    // --------------------------------

    function viewComplaint(id) {
        const complaint = findComplaint(id);

        if (!complaint) return;

        document.getElementById("detailComplaintId").textContent =
            complaint.id;

        document.getElementById("detailComplaintSubject").textContent =
            complaint.subject;

        document.getElementById("detailComplaintUser").textContent =
            complaint.submittedBy;

        document.getElementById("detailComplaintCategory").textContent =
            complaint.category;

        document.getElementById("detailComplaintPriority").textContent =
            complaint.priority;

        document.getElementById("detailComplaintDate").textContent =
            complaint.date;

        document.getElementById("detailComplaintLocation").textContent =
            complaint.location;

        document.getElementById("detailComplaintAssigned").textContent =
            complaint.assignedTo || "Not assigned";

        document.getElementById("detailComplaintStatus").textContent =
            complaint.status;

        document.getElementById("detailComplaintDescription").textContent =
            complaint.description;

        document.getElementById("detailComplaintResolution").textContent =
            complaint.resolutionNotes || "No resolution recorded.";

        openModal(detailsModal);
    }

    // --------------------------------
    // ASSIGN COMPLAINT
    // --------------------------------

    function openAssignModal(id) {
        const complaint = findComplaint(id);

        if (!complaint) return;

        document.getElementById("assignComplaintId").value =
            complaint.id;

        document.getElementById("assignedStaff").value =
            complaint.assignedTo || "";

        document.getElementById("assignmentNote").value =
            complaint.assignmentNote || "";

        openModal(assignModal);
    }

    assignForm.addEventListener("submit", event => {
        event.preventDefault();

        const id = document.getElementById("assignComplaintId").value;
        const complaint = findComplaint(id);

        if (!complaint) return;

        complaint.assignedTo =
            document.getElementById("assignedStaff").value;

        complaint.assignmentNote =
            document.getElementById("assignmentNote").value.trim();

        closeModal(assignModal);

        renderComplaints();
        updateStatistics();

        alert("Complaint assigned successfully!");
    });

    // --------------------------------
    // UPDATE COMPLAINT STATUS
    // --------------------------------

    function openUpdateModal(id) {
        const complaint = findComplaint(id);

        if (!complaint) return;

        document.getElementById("updateComplaintId").value =
            complaint.id;

        document.getElementById("updateComplaintStatus").value =
            complaint.status;

        document.getElementById("resolutionNotes").value =
            complaint.resolutionNotes || "";

        openModal(updateModal);
    }

    updateForm.addEventListener("submit", event => {
        event.preventDefault();

        const id = document.getElementById("updateComplaintId").value;
        const complaint = findComplaint(id);

        if (!complaint) return;

        const newStatus =
            document.getElementById("updateComplaintStatus").value;

        const resolutionNotes =
            document.getElementById("resolutionNotes").value.trim();

        if (newStatus === "Resolved" && !resolutionNotes) {
            alert("Please provide resolution notes before resolving a complaint.");
            return;
        }

        complaint.status = newStatus;
        complaint.resolutionNotes = resolutionNotes;

        closeModal(updateModal);

        renderComplaints();
        updateStatistics();

        alert("Complaint status updated successfully!");
    });

    // --------------------------------
    // TABLE ACTION BUTTONS
    // --------------------------------

    tableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const id = button.dataset.id;

        if (action === "view") {
            viewComplaint(id);
        }

        if (action === "assign") {
            openAssignModal(id);
        }

        if (action === "update") {
            openUpdateModal(id);
        }
    });

    // --------------------------------
    // SEARCH AND FILTERS
    // --------------------------------

    searchInput.addEventListener("input", renderComplaints);

    categoryFilter.addEventListener("change", renderComplaints);

    priorityFilter.addEventListener("change", renderComplaints);

    statusFilter.addEventListener("change", renderComplaints);

    // --------------------------------
    // MODAL CLOSE BUTTONS
    // --------------------------------

    const closeButtons = [
        ["closeComplaintDetails", detailsModal],
        ["closeComplaintDetailsBtn", detailsModal],
        ["closeAssignModal", assignModal],
        ["cancelAssignModal", assignModal],
        ["closeUpdateModal", updateModal],
        ["cancelUpdateModal", updateModal]
    ];

    closeButtons.forEach(([buttonId, modal]) => {
        const button = document.getElementById(buttonId);

        if (button) {
            button.addEventListener("click", () => closeModal(modal));
        }
    });

    // Close when clicking outside the modal content
    [detailsModal, assignModal, updateModal].forEach(modal => {
        if (modal) {
            modal.addEventListener("click", event => {
                if (event.target === modal) {
                    closeModal(modal);
                }
            });
        }
    });

    // Close modal using Escape key
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal(detailsModal);
            closeModal(assignModal);
            closeModal(updateModal);
        }
    });

    // --------------------------------
    // INITIAL LOAD
    // --------------------------------

    renderComplaints();
    updateStatistics();
});
