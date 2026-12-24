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
