
// =====================================
// RWTRANSPORT - JAVASCRIPT
// =====================================

// GANTI DENGAN NOMOR WHATSAPP RWTRANSPORT
// Format: 62 diikuti nomor HP tanpa tanda + atau spasi.
const WHATSAPP_NUMBER = "628XXXXXXXXXX";

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("show")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll(".nav-menu a").forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("show");

        const icon = menuToggle.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});

// FLEET FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const carCards = document.querySelectorAll(".car-card");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        carCards.forEach(function(card) {
            const category = card.getAttribute("data-category");

            if (filter === "all" || category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

// WHATSAPP BOOKING
function contactWhatsApp() {

    const message = encodeURIComponent(
        "Halo RWTransport, saya ingin bertanya mengenai layanan rental mobil. Mohon informasi lebih lanjut. Terima kasih."
    );

    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message;

    window.open(url, "_blank");
}

// BOOK SPECIFIC CAR
function bookCar(carName) {

    const message = encodeURIComponent(
        "Halo RWTransport, saya tertarik untuk menyewa " + carName +
        ". Mohon informasi harga dan ketersediaan unit, serta pilihan rental dengan driver atau lepas kunci. Terima kasih."
    );

    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message;

    window.open(url, "_blank");
}

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();
