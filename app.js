document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Elements ---
    const navLinks = document.querySelectorAll('.nav-link, .logo, .hero-buttons a');
    const sections = document.querySelectorAll('.view');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    // Form and Popup Selectors
    const incidentForm = document.getElementById('incidentForm');
    const successOverlay = document.getElementById('successOverlay');
    const closePopupBtn = document.getElementById('closePopup');
    const generalContactForm = document.getElementById('generalContactForm');

    // --- View Switcher Routing Logic ---
    function navigateToSection(targetId) {
        // Hide all views
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show selected view
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Update Nav Menu UI Active Links
        navLinks.forEach(link => {
            if (link.getAttribute('data-target') === targetId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Auto Close Mobile Menu after click
        if (navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    }

    // Handle clicks dynamically on menu links and buttons
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('data-target');
            if (targetId) {
                e.preventDefault();
                navigateToSection(targetId);
                // Update URL Hash without causing native page jumps
                history.pushState(null, null, `#${targetId}`);
            }
        });
    });

    // Handle Native Browser Back/Forward navigation
    window.addEventListener('popstate', () => {
        const currentHash = window.location.hash.replace('#', '') || 'home';
        navigateToSection(currentHash);
    });

    // Initial load route verification
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash) {
        navigateToSection(initialHash);
    }

    // --- Mobile Navigation Menu Toggle ---
    function toggleMobileMenu() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    }

    navToggle.addEventListener('click', toggleMobileMenu);

    // --- Form Handling ---
    
    // Incident Report Submission
    if (incidentForm) {
        incidentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Collect Form Inputs
            const formData = {
                name: document.getElementById('fullName').value,
                phone: document.getElementById('phoneNumber').value,
                lga: document.getElementById('lga').value,
                type: document.getElementById('incidentType').value,
                description: document.getElementById('description').value
            };

            // Developer validation check
            if (formData.name && formData.phone && formData.lga && formData.type && formData.description) {
                // Show Success Overlay Message
                successOverlay.classList.add('active');
                
                // Clear Form after successful handling
                incidentForm.reset();
            }
        });
    }

    // Close Popup Button Event Handler
    if (closePopupBtn) {
        closePopupBtn.addEventListener('click', () => {
            successOverlay.classList.remove('active');
        });
    }

    // Dismiss overlay if user clicks background area
    if (successOverlay) {
        successOverlay.addEventListener('click', (e) => {
            if (e.target === successOverlay) {
                successOverlay.classList.remove('active');
            }
        });
    }

    // Non-Emergency General Contact Submission
    if (generalContactForm) {
        generalContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Mock submission feedback
            alert("Feedback received! This is a structural interface prototype. SafeAlert will address message features in later versions.");
            generalContactForm.reset();
        });
    }
});