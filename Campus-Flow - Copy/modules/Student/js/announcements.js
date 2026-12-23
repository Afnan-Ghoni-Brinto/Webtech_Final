const searchInput = document.getElementById("announcementSearch");
const categoryFilter = document.getElementById("categoryFilter");
const announcementCards = document.querySelectorAll(".announcement-card");
const emptyMessage = document.getElementById("emptyMessage");

function filterAnnouncements() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    let visibleCount = 0;

    announcementCards.forEach(function (card) {
        const cardText = card.textContent.toLowerCase();
        const matchesSearch = cardText.includes(searchText);
        const matchesCategory = selectedCategory === "all" ||
            card.dataset.category === selectedCategory;

        card.hidden = !(matchesSearch && matchesCategory);
        if (!card.hidden) visibleCount++;
    });

    emptyMessage.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterAnnouncements);
categoryFilter.addEventListener("change", filterAnnouncements);
