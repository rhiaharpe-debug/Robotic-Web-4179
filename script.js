document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById('menuBtn');
    const menuIcon = document.getElementById('menuIcon');
    const menuToggle = document.getElementById('menuToggle');
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('overlay');
    const backToTop = document.getElementById('backToTop');
    let isOpen = false;
    let isAnimating = false;

    if (menuBtn && menuIcon) {
        menuBtn.addEventListener('click', () => {
            if (isAnimating) return;

            if (!isOpen) {
                isAnimating = true;
                menuIcon.src = "images/menu-icon.png";
                
                setTimeout(() => {
                    menuIcon.src = "images/menu_end.png";
                    isOpen = true;
                    isAnimating = false;
                }, 1000);
            } else {
                isAnimating = true;
                menuIcon.src = "images/menu-icon.png";

                setTimeout(() => {
                    menuIcon.src = "images/menu_start.png";
                    isOpen = false;
                    isAnimating = false;
                }, 1000);
            }
        });
    }

    function goToContact(level) {
        localStorage.setItem("selectedSponsorLevel", level);

        const select = document.querySelector(".support-contact-form select");
        if (select) {
            select.value = level;
        }

        const contact = document.getElementById("financial-contact");
        if (contact) {
            contact.scrollIntoView({ behavior: "smooth" });
        }
    }


    const tabs = document.querySelectorAll(".support-tab");
    const panels = document.querySelectorAll(".support-panel");
    const indicator = document.querySelector(".tab-indicator");
    const tabsContainer = document.querySelector(".support-tabs");

    function moveIndicator(tab) {
    const tabRect = tab.getBoundingClientRect();
    const containerRect = tabsContainer.getBoundingClientRect();

    indicator.style.width = `${tabRect.width}px`;
    indicator.style.height = `${tabRect.height}px`;
    indicator.style.left = `${tabRect.left - containerRect.left}px`;
    indicator.style.top = `${tabRect.top - containerRect.top}px`;
    }

    tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const targetId = tab.dataset.target;

        tabs.forEach(t => t.classList.remove("active"));
        panels.forEach(panel => panel.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(targetId).classList.add("active");

        moveIndicator(tab);
    });
    });

    window.addEventListener("load", () => {
    const activeTab = document.querySelector(".support-tab.active");
    moveIndicator(activeTab);
    });

    window.addEventListener("resize", () => {
    const activeTab = document.querySelector(".support-tab.active");
    moveIndicator(activeTab);
    });

    const selectedItems = new Set();

    const addButtons = document.querySelectorAll(".wishlist-add-btn");
    const itemInput = document.getElementById("materialItemInput");
    const donationTypeSelect = document.getElementById("materialDonationType");
    const materialContact = document.getElementById("material-contact");
    const askButtons = document.querySelectorAll(".wishlist-ask-btn");
    const messageInput = document.getElementById("materialMessage");

    function updateMaterialForm() {
        const items = Array.from(selectedItems);

        if (itemInput) {
            itemInput.value = items.join(", ");
        }

        if (donationTypeSelect) {
            donationTypeSelect.value = items.length > 1 ? "Multiple Items" : "";
        }
    }

    addButtons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".wishlist-card");
            const itemName = card.dataset.item;
            const itemType = card.dataset.type;

            if (selectedItems.has(itemName)) {
                selectedItems.delete(itemName);
                button.textContent = "+ Add Item";
                button.classList.remove("added");
            } else {
                selectedItems.add(itemName);
                button.textContent = "✓ Added";
                button.classList.add("added");

                if (donationTypeSelect && selectedItems.size === 1) {
                    donationTypeSelect.value = itemType;
                }
            }

            updateMaterialForm();

            if (materialContact) {
                const yOffset = -90;
                const y = materialContact.getBoundingClientRect().top + window.pageYOffset + yOffset;

                window.scrollTo({
                    top: y,
                    behavior: "smooth"
                });
                materialContact.classList.add("highlight");

                setTimeout(() => {
                    materialContact.classList.remove("highlight");
                }, 1200);
            }
            
            if (itemInput) {
                itemInput.focus();

                itemInput.classList.add("input-highlight", "input-pulse");

                setTimeout(() => {
                    itemInput.classList.remove("input-highlight", "input-pulse");
                }, 800);
            }
        });
    });

    askButtons.forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".wishlist-card");
            const itemName = card.dataset.item;
            const itemType = card.dataset.type;


            if (itemInput) {
                itemInput.value = itemName;
            }


            if (donationTypeSelect) {
                donationTypeSelect.value = itemType;
            }


            if (messageInput) {
                messageInput.value =
                    `Hi! I'm interested in learning more about donating "${itemName}". Could you provide more details?`;
            }


            const yOffset = -90;
            const y = materialContact.getBoundingClientRect().top + window.pageYOffset + yOffset;

            window.scrollTo({
                top: y,
                behavior: "smooth"
            });

        
            if (messageInput) {
                messageInput.focus();
                messageInput.classList.add("input-highlight", "input-pulse");

                setTimeout(() => {
                    messageInput.classList.remove("input-highlight", "input-pulse");
                }, 800);
            }
        });
    });

    // add
    const volunteerButtons = document.querySelectorAll(".volunteer-contact-btn");
    const volunteerSelect = document.getElementById("volunteerInterest");
    const volunteerContact = document.getElementById("volunteer-contact");

    volunteerButtons.forEach(button => {
        button.addEventListener("click", () => {
            const interest = button.dataset.interest;

            if (volunteerSelect) {
                volunteerSelect.value = interest;
            }

            if (volunteerContact) {
                const yOffset = -90;
                const y = volunteerContact.getBoundingClientRect().top + window.pageYOffset + yOffset;

                window.scrollTo({
                    top: y,
                    behavior: "smooth"
                });

                volunteerContact.classList.add("highlight");

                setTimeout(() => {
                    volunteerContact.classList.remove("highlight");
                }, 1200);
            }
        });
    });

});
