const navbar = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

// Task Requirement: Change color/style when scrolled
window.addEventListener('scroll', () => {
    // If scrolled more than 50px down, add the 'scrolled' class
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Toggle Mobile Menu for Responsiveness
mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});