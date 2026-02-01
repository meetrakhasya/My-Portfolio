document.addEventListener('DOMContentLoaded', () => {

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Theme Manager
    class ThemeManager {
        constructor() {
            this.toggleBtn = document.getElementById('theme-toggle');
            this.html = document.documentElement;
            this.theme = localStorage.getItem('theme') || 'dark';

            this.init();
        }

        init() {
            // Set initial theme
            if (this.theme === 'light') {
                this.html.setAttribute('data-theme', 'light');
            }

            // Event listener
            if (this.toggleBtn) {
                // Handle multiple buttons if present (though id implies unique, classes are better for multiple)
                // Since we use id="theme-toggle" but on multiple pages, it's fine per page load.
                // But wait, if I want to support multiple buttons on one page (unlikely), I should use class.
                // For now, ID is fine as there's 1 per page.
                this.toggleBtn.addEventListener('click', () => this.toggleTheme());
            }

            // Ensure icons match state
            this.updateIcons();
        }

        toggleTheme() {
            if (this.theme === 'dark') {
                this.theme = 'light';
                this.html.setAttribute('data-theme', 'light');
            } else {
                this.theme = 'dark';
                this.html.removeAttribute('data-theme');
            }

            localStorage.setItem('theme', this.theme);
            this.updateIcons();

            // Dispatch event for 3D scene
            const event = new CustomEvent('themeChanged', { detail: { theme: this.theme } });
            window.dispatchEvent(event);
        }

        updateIcons() {
            const sunIcons = document.querySelectorAll('.sun-icon');
            const moonIcons = document.querySelectorAll('.moon-icon');

            if (this.theme === 'light') {
                sunIcons.forEach(icon => icon.style.display = 'none');
                moonIcons.forEach(icon => icon.style.display = 'block');
            } else {
                sunIcons.forEach(icon => icon.style.display = 'block');
                moonIcons.forEach(icon => icon.style.display = 'none');
            }
        }
    }

    // Initialize Theme Manager
    new ThemeManager();

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }


    // Hamburger Menu Logic
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');

            // Prevent body scroll when menu is open
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

});
