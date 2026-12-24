const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card");
const detailDialog = document.querySelector(".menu-detail-dialog");
const detailImage = document.querySelector(".menu-detail-image");
const detailCategory = document.querySelector(".menu-detail-category");
const detailTitle = document.querySelector("#menu-detail-title");
const detailDescription = document.querySelector(".menu-detail-description");
const detailClose = document.querySelector(".menu-detail-close");

menuCards.forEach((card) => {
    const cardImage = card.querySelector(".menu-card-image img");
    const imageButton = card.querySelector(".menu-card-image button");

    imageButton.addEventListener("click", () => {
        const cardImage = card.querySelector(".menu-card-image img");
        const cardTitle = card.querySelector(".menu-card-body h4").textContent.trim();
        const cardDescription = card.querySelector(".menu-card-body p").textContent.trim();
        const cardCategory = card.querySelector(".menu-badge").textContent.trim();

        detailImage.src = cardImage.src;
        detailImage.alt = cardImage.alt;
        detailCategory.textContent = cardCategory;
        detailTitle.textContent = cardTitle;
        detailDescription.textContent = cardDescription;
        detailDialog.showModal();
    });
});

detailClose.addEventListener("click", () => {
    detailDialog.close();
});

detailDialog.addEventListener("click", (event) => {
    if (event.target === detailDialog) {
        detailDialog.close();
    }
});

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach((item) => {
            const isSelected = item === button;
            item.classList.toggle("active", isSelected);
            item.setAttribute("aria-pressed", isSelected ? "true" : "false");
        });

        menuCards.forEach((card) => {
            const isVisible =
                selectedFilter === "all" ||
                card.dataset.category === selectedFilter;

            card.hidden = !isVisible;
        });
    });
});
