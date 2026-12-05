// Select the menu button and navigation links.

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

// Open and close the mobile menu.

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

});

// Close the menu when someone clicks a navigation link.

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

    });

});

// Automatically display the current year.

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();