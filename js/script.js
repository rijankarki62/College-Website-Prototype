document.addEventListener('DOMContentLoaded', () => {
    // Dark mode toggle
    const body = document.body;
    const navbarNav = document.querySelector('#navbarNav ul');
    const darkModeToggle = document.createElement('li');
    darkModeToggle.classList.add('nav-item');
    darkModeToggle.innerHTML = '<span id="dark-mode-toggle" class="nav-link">🌙</span>';
    navbarNav.appendChild(darkModeToggle);

    const toggleButton = document.getElementById('dark-mode-toggle');
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark');
        toggleButton.textContent = '☀️';
    }

    toggleButton.addEventListener('click', () => {
        body.classList.toggle('dark');
        if (body.classList.contains('dark')) {
            localStorage.setItem('darkMode', 'enabled');
            toggleButton.textContent = '☀️';
        } else {
            localStorage.setItem('darkMode', 'disabled');
            toggleButton.textContent = '🌙';
        }
    });

    // Fade-in sections on scroll
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });

    // Scroll to top button
    const scrollToTop = document.createElement('button');
    scrollToTop.id = 'scroll-to-top';
    scrollToTop.textContent = '↑';
    document.body.appendChild(scrollToTop);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTop.classList.add('show');
        } else {
            scrollToTop.classList.remove('show');
        }
    });

    scrollToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Smooth scroll for section navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Log hover events on topic cards and sections for debugging
    const cards = document.querySelectorAll('.topic-card, .section');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            console.log(`Hovered over: ${card.querySelector('h5, h2')?.textContent || 'Unknown section'}`);
        });
    });

    // Toggle active class on navbar links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add('active');
        }
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Add tooltip to navbar links (using Bootstrap tooltips)
    navLinks.forEach(link => {
        link.setAttribute('data-bs-toggle', 'tooltip');
        link.setAttribute('data-bs-placement', 'bottom');
        link.setAttribute('title', `Go to ${link.textContent}`);
    });
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
});