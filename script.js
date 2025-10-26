// JavaScript for the responsive landing page

// Function to handle navigation bar color change on scroll
function handleScroll() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Show/hide back to top button
    const backToTopButton = document.getElementById('back-to-top');
    if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
}

// Add scroll event listener to change navbar style and show back to top button
window.addEventListener('scroll', handleScroll);

// Function to handle smooth scrolling to sections
function smoothScrollToSection(event) {
    event.preventDefault();
    const targetId = event.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    const offsetTop = targetSection.offsetTop - 70; // Adjust for fixed navbar height

    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
}

// Add click event listeners to navigation links for smooth scrolling
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', smoothScrollToSection);
});

// Function to handle back to top button click
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add click event listener to back to top button
const backToTopButton = document.getElementById('back-to-top');
backToTopButton.addEventListener('click', scrollToTop);

// Function to validate form fields
function validateField(field, errorElement, validationFn) {
    const value = field.value.trim();
    const isValid = validationFn(value);

    if (!isValid) {
        errorElement.textContent = getErrorMessage(field.name);
        errorElement.style.display = 'block';
        field.style.borderColor = '#ff6b6b';
        return false;
    } else {
        errorElement.style.display = 'none';
        field.style.borderColor = '#007bff';
        return true;
    }
}

// Function to get error messages
function getErrorMessage(fieldName) {
    const messages = {
        name: 'Please enter a valid name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        message: 'Please enter a message (at least 10 characters).'
    };
    return messages[fieldName] || 'This field is required.';
}

// Function to validate name
function validateName(name) {
    return name.length >= 2;
}

// Function to validate email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to validate message
function validateMessage(message) {
    return message.length >= 10;
}

// Function to handle form submission with validation
function handleFormSubmit(event) {
    event.preventDefault();

    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    const isNameValid = validateField(nameField, nameError, validateName);
    const isEmailValid = validateField(emailField, emailError, validateEmail);
    const isMessageValid = validateField(messageField, messageError, validateMessage);

    if (isNameValid && isEmailValid && isMessageValid) {
        alert('Thank you for your message! I will get back to you soon.');
        // Here you could add code to send the form data to a server
        event.target.reset();
    }
}

// Add submit event listener to the contact form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);

    // Add real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            const errorElement = document.getElementById(`${input.id}-error`);
            const validationFn = input.type === 'email' ? validateEmail :
                                input.id === 'name' ? validateName : validateMessage;
            validateField(input, errorElement, validationFn);
        });
    });
}

// Function to handle dark mode toggle
function toggleDarkMode() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');

    body.classList.toggle('dark-mode');
    themeToggle.classList.toggle('dark');

    // Save theme preference to localStorage
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

// Function to load theme preference
function loadThemePreference() {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-mode');
        document.getElementById('theme-toggle').classList.add('dark');
    }
}

// Add click event listener to theme toggle button
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', toggleDarkMode);

// Load theme preference on page load
loadThemePreference();

// Services Carousel functionality
let currentSlide = 0;
const slidesToShow = 3;
const totalSlides = document.querySelectorAll('.service-card').length;

function updateCarousel() {
    const wrapper = document.querySelector('.services-wrapper');
    const slideWidth = document.querySelector('.service-card').offsetWidth + 32; // 32px gap
    wrapper.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
}

function nextSlide() {
    if (currentSlide < totalSlides - slidesToShow) {
        currentSlide++;
        updateCarousel();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateCarousel();
    }
}

// Add event listeners to carousel buttons
const nextButton = document.querySelector('.carousel-button.next');
const prevButton = document.querySelector('.carousel-button.prev');

if (nextButton && prevButton) {
    nextButton.addEventListener('click', nextSlide);
    prevButton.addEventListener('click', prevSlide);
}

// Function to animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('#about, #services, #contact');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// Initialize scroll animations
animateOnScroll();

// Function to add hover effects to service cards (additional enhancement)
function addServiceCardHoverEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize hover effects for service cards
addServiceCardHoverEffects();
