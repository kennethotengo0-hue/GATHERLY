
// Search events
const searchInput = document.getElementById("searchInput");
const eventCards = document.querySelectorAll(".event-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function displayEvents() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    eventCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector(".event-info > p").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            title.includes(searchText) ||
            description.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.hidden = visibleCount !== 0;
}

// Search as the user types
searchInput.addEventListener("input", displayEvents);

// Filter by category
function filterEvents(category, button) {
    selectedCategory = category;

    document.querySelectorAll(".categories button").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayEvents();
}

// Simulate event registration
function registerEvent(button) {
    if (button.textContent === "Registered ✓") {
        alert("You have already registered your interest!");
        return;
    }

    button.textContent = "Registered ✓";
    button.style.background = "#27965b";

    alert("Your interest has been registered!");
}
