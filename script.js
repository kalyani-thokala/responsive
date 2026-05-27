// DOM Elements
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// ES6 Arrow Function
const toggleMenu = () => {
    navLinks.classList.toggle("active");
};

// Event Listener
menuToggle.addEventListener("click", toggleMenu);