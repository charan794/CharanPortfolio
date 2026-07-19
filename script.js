/* JavaScript Interactivity for Charan's Portfolio */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (!systemPrefersDark.matches) {
        document.documentElement.setAttribute('data-theme', 'light');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = 'dark';
            
            if (currentTheme !== 'light') {
                newTheme = 'light';
            }
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // 2. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle hamburger icon if fontawesome/lucide is updated
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.replace('fa-bars', 'fa-times');
                } else {
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            }
        });

        // Close menu when a link is clicked
        navLinksItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            });
        });
    }

    // 3. Typing Animation in Hero Section
    const typingTextElement = document.querySelector('.typing-text');
    if (typingTextElement) {
        const words = ["Computer Science Engineer", "Full-Stack Developer", "Android Developer", "Problem Solver"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let delay = 150;

        function type() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                delay = 80;
            } else {
                typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                delay = 150;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                delay = 1500; // Pause at end of word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = 500; // Pause before typing next
            }

            setTimeout(type, delay);
        }
        
        // Start typing loop
        setTimeout(type, 1000);
    }

    // 4. Smooth Scrolling & Active Link Indicator
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });

        // Show/hide Back to Top Button
        const backToTopBtn = document.getElementById('back-to-top');
        if (backToTopBtn) {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    });

    // Back to top click handler
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 5. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 6. Project Filter Functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'flex';
                    // Retrigger fade-in reveal
                    card.classList.add('active');
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 7. Contact Form Handling with client validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract inputs
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');

            if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
                alert('Please fill out all fields.');
                return;
            }

            // Basic email match
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                alert('Please enter a valid email address.');
                return;
            }

            // Mock success feedback
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                }, 3000);
            }, 1500);
        });
    }

    // 8. Custom Print button function
    const printBtn = document.getElementById('print-resume');
    if (printBtn) {
        printBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.print();
        });
    }

    // 9. Project Details Modal System
    const projectData = {
        'food-ordering': {
            title: "Food Ordering Landing Page",
            tagline: "High-Fidelity Restaurant Landing Page",
            icon: "fa-utensils",
            duration: "1 Month",
            teamSize: "1 (Individual)",
            description: "A highly responsive web application featuring a stunning menu display, interactive restaurant listings, and an elegant layout with navigation and call-to-actions. Focused heavily on high-end UI/UX and scalability.",
            features: [
                "Interactive restaurant listings with real-time category filtering",
                "Fully responsive CSS grid & flexbox menus optimized for mobile devices",
                "Node.js & Express server handling order routing workflows",
                "SQLite database integration storing static menu data",
                "Call-to-action sections with interactive hover micro-animations"
            ],
            tags: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express.js", "SQLite"],
            github: "https://github.com/charan794"
        },
        'news-wiki': {
            title: "News Wiki App",
            tagline: "Real-Time Global News Reader",
            icon: "fa-newspaper",
            duration: "45 Days",
            teamSize: "1 (Individual)",
            description: "An Android application that displays real-time global news articles. Implements JSON processing, live API requests, and an integrated search system enabling users to find articles by keyword.",
            features: [
                "REST API integration for fetching live news articles",
                "Local JSON parsing and asynchronous task scheduling",
                "Advanced article search filter by keyword or news category",
                "Clean native XML UI layout matching Material Design principles",
                "Bookmark manager enabling users to store stories offline"
            ],
            tags: ["Java", "XML", "Android SDK", "REST API", "JSON"],
            github: "https://github.com/charan794"
        },
        'stadium-booking': {
            title: "Stadium Seat & Food Booking",
            tagline: "Full-Stack Web App & Java Swing Desktop Client",
            icon: "fa-ticket-alt",
            duration: "2 Months",
            teamSize: "2 (Collaborative)",
            description: "A comprehensive booking system with a dual frontend. It features a modern React web application styled with Tailwind CSS for user transactions, coupled with an original Java Swing/AWT desktop application (NetBeans project) for administrative use, both connected to a PostgreSQL database.",
            features: [
                "React & Vite Web App: Responsive web booking with multi-step wizard navigation",
                "Booking Wizard: Stepper interface to pick stadium locations, match events, and seat categories",
                "Seating Chart: Interactive individual seat selector representing real-time availability",
                "Pre-Order Food: Integrated food item menu for ordering refreshments during ticket booking",
                "User Dashboard: Access to active bookings, ticket print actions, and purchase history",
                "Admin Dashboard: Control panel to edit stadium layouts, schedule matches, and modify menu items",
                "Java Swing NetBeans App: Legacy desktop management client utilizing JDBC with PostgreSQL"
            ],
            tags: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Java Swing", "AWT", "NetBeans"],
            github: "https://github.com/charan794/Stadium-booking-Website"
        },
        'cricket-tournament': {
            title: "SkyCharan Tournament Manager",
            tagline: "Django-Powered Cricket Tournament Dashboard",
            icon: "fa-trophy",
            duration: "1 Month",
            teamSize: "1 (Individual)",
            description: "A full-stack cricket tournament management app built with Django and SQLite, designed to simplify scheduling and tracking tournament standings with dynamic real-time updates.",
            features: [
                "Auto-Calculating Points Table: Automatically updates standings (Win = 2 pts, Loss = 0 pts) upon saving match results",
                "Team Management: CRUD dashboard to manage team records, official logos, and coach profiles",
                "Player Stats Tracker: Store player profiles with roles (Batsman/Bowler/All-rounder), runs, and wickets",
                "Match Scheduler: Easily arrange fixtures between teams with date and venue inputs",
                "Fetch API Live Refresh: Instantly refresh scores and the points table without reloading the page",
                "Secure Admin Panel: Custom authentication middleware safeguarding admin-only CRUD routes",
                "Glassmorphism UI: Beautiful dark mode themed with vibrant green highlights and micro-animations"
            ],
            tags: ["Python", "Django 5+", "SQLite", "Fetch API", "Vanilla JS", "Glassmorphism", "HTML5/CSS3"],
            github: "https://github.com/charan794/Charan-Sky-Cricket-Manager"
        },
        'bank-management': {
            title: "Bank Management System",
            tagline: "Spring Boot & Angular Secure Banking Portal",
            icon: "fa-university",
            duration: "1.5 Months",
            teamSize: "2 (Collaborative)",
            description: "A robust banking platform comprising a Spring Boot backend API and an Angular frontend interface, engineered with authentication, multi-account structures, and transaction controls.",
            features: [
                "Multi-Account Support: Customers can manage up to three distinct checking/savings accounts",
                "Transactional Services: APIs for secure money deposit, withdrawal, and peer account transfers",
                "Spring Security & JWT: High-security token authentication guarding account routes",
                "Detailed Account Summaries: Real-time balance calculations, card numbers, and CVV rendering",
                "Spring Data JPA & Hibernate: Object-relational mapping on a PostgreSQL database",
                "Interactive API Docs: Self-documenting backend endpoints using Swagger UI",
                "Angular Frontend: A neat dashboard built with Angular for transaction lists and transfer actions"
            ],
            tags: ["Java", "Spring Boot", "Spring Security", "JWT", "Spring Data JPA", "Angular", "PostgreSQL", "Maven", "Swagger"],
            github: "https://github.com/charan794/Bank-of-Settipalli/blob/main/bank-management-system-springboot-main",
            frontendGithub: "https://github.com/Mohammed-eid35/bank-management-system-angular",
            schema: `
  +--------------+          +-----------------+          +-----------------+
  |     USER     |          |     ACCOUNT     |          |   TRANSACTION   |
  +--------------+          +-----------------+          +-----------------+
  | id (PK)      | <------  | id (PK)         | <------  | id (PK)         |
  | name         |          | card_number(UQ) |          | type            |
  | password     |          | cvv             |          | amount          |
  | phone (UQ)   |          | balance         |          | notes           |
  | email (UQ)   |          | user_id (FK)    |          | timestamp       |
  +--------------+          +-----------------+          | account_id (FK) |
                                                         +-----------------+
  * Relation: User (1) ---- (M) Account (1) ---- (M) Transaction
`
        }
    };

    // Select DOM elements
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body-content');
    const modalCloseBtn = document.getElementById('modal-close');
    const projectLinks = document.querySelectorAll('.project-link');

    // Open Modal
    function openProjectModal(projectId) {
        const project = projectData[projectId];
        if (!project) return;

        // Build features list
        const featuresHtml = project.features.map(feat => `
            <li><i class="fas fa-check-circle"></i> <span>${feat}</span></li>
        `).join('');

        // Build tags list
        const tagsHtml = project.tags.map(tag => `
            <span class="modal-tag">${tag}</span>
        `).join('');

        // Build github actions buttons
        let actionsHtml = `<a href="${project.github}" target="_blank" class="btn-modal btn-modal-primary"><i class="fab fa-github"></i> Repository</a>`;
        if (project.frontendGithub) {
            actionsHtml += `<a href="${project.frontendGithub}" target="_blank" class="btn-modal btn-modal-secondary"><i class="fab fa-angular"></i> Frontend Repo</a>`;
        }

        // Build schema section if available
        let schemaHtml = '';
        if (project.schema) {
            schemaHtml = `
                <div class="modal-section">
                    <h4>Database Schema</h4>
                    <div class="modal-schema-box">${project.schema}</div>
                </div>
            `;
        }

        // Populate modal body
        modalBody.innerHTML = `
            <div class="modal-project-header">
                <div class="modal-project-icon">
                    <i class="fas ${project.icon}"></i>
                </div>
                <div class="modal-project-title">
                    <h2>${project.title}</h2>
                    <div class="modal-project-tagline">${project.tagline}</div>
                </div>
            </div>
            
            <div class="modal-meta-grid">
                <div class="modal-meta-item">
                    <i class="far fa-clock"></i>
                    <span><strong>Duration:</strong> ${project.duration}</span>
                </div>
                <div class="modal-meta-item">
                    <i class="fas fa-users"></i>
                    <span><strong>Team Size:</strong> ${project.teamSize}</span>
                </div>
            </div>

            <div class="modal-section">
                <h4>Project Overview</h4>
                <p>${project.description}</p>
            </div>

            <div class="modal-section">
                <h4>Key Features & Implementation</h4>
                <ul class="modal-features-list">
                    ${featuresHtml}
                </ul>
            </div>

            ${schemaHtml}

            <div class="modal-section">
                <h4>Technologies Used</h4>
                <div class="modal-tags">
                    ${tagsHtml}
                </div>
            </div>

            <div class="modal-actions">
                ${actionsHtml}
                <button class="btn-modal btn-modal-secondary" id="btn-modal-close"><i class="fas fa-times"></i> Close</button>
            </div>
        `;

        // Add event listener to the close button in modal actions
        const btnModalClose = document.getElementById('btn-modal-close');
        if (btnModalClose) {
            btnModalClose.addEventListener('click', closeProjectModal);
        }

        // Show modal and lock background scrolling
        modal.style.display = 'flex';
        document.body.classList.add('modal-open');
        modal.setAttribute('aria-hidden', 'false');

        // Trigger CSS transition
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }

    // Close Modal
    function closeProjectModal() {
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
        modal.setAttribute('aria-hidden', 'true');
        // Hide modal after transition completes
        setTimeout(() => {
            modal.style.display = 'none';
            modalBody.innerHTML = '';
        }, 300);
    }

    // Event listener for project cards details button
    projectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const card = link.closest('.project-card');
            if (card) {
                const projectId = card.getAttribute('data-project');
                openProjectModal(projectId);
            }
        });
    });

    // Close on clicking backdrop
    if (modal) {
        const backdrop = modal.querySelector('.modal-backdrop');
        if (backdrop) {
            backdrop.addEventListener('click', closeProjectModal);
        }
        
        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeProjectModal);
        }
    }

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeProjectModal();
        }
    });

    // 10. 3D Canvas Starfield Backdrop
    const canvas = document.getElementById('starfield');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let stars = [];
        const numStars = 150;
        let speed = 0.8;
        let centerX = window.innerWidth / 2;
        let centerY = window.innerHeight / 2;
        let mouseX = centerX;
        let mouseY = centerY;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            centerX = canvas.width / 2;
            centerY = canvas.height / 2;
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // Create Star class
        class Star {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = (Math.random() - 0.5) * canvas.width * 2;
                this.y = (Math.random() - 0.5) * canvas.height * 2;
                this.z = Math.random() * canvas.width;
                this.color = Math.random() > 0.5 ? 'var(--primary-color)' : 'var(--secondary-color)';
                this.radius = Math.random() * 1.5 + 0.5;
            }

            update() {
                // Move closer (Z decreases)
                this.z -= speed;

                // Adjust trajectory based on mouse position relative to center
                const targetX = (mouseX - centerX) * 0.05;
                const targetY = (mouseY - centerY) * 0.05;
                this.x -= targetX * (1 - this.z / canvas.width);
                this.y -= targetY * (1 - this.z / canvas.width);

                // Reset star if it passes the screen plane
                if (this.z <= 0) {
                    this.reset();
                    this.z = canvas.width;
                }
            }

            draw() {
                // Project 3D coordinate onto 2D viewport
                const fov = 150;
                const px = (this.x / this.z) * fov + centerX;
                const py = (this.y / this.z) * fov + centerY;

                // Render if within borders
                if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height) {
                    const size = (1 - this.z / canvas.width) * this.radius * 2 + 0.5;
                    ctx.beginPath();
                    ctx.arc(px, py, size, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = this.color;
                    ctx.fill();
                    ctx.shadowBlur = 0;
                } else {
                    this.reset();
                }
            }
        }

        // Initialize star cluster
        for (let i = 0; i < numStars; i++) {
            stars.push(new Star());
        }

        // Animating Frame loop
        function animate() {
            ctx.fillStyle = 'rgba(3, 0, 10, 0.25)'; // trail smear effect
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            stars.forEach(star => {
                star.update();
                star.draw();
            });

            requestAnimationFrame(animate);
        }

        animate();

        // Warp stars based on pointer moves
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
    }

    // 11. Custom Interactive Cursor Tracker
    const cursor = document.getElementById('custom-cursor');
    const trail = document.getElementById('cursor-trail');

    if (cursor && trail) {
        let cursorX = 0;
        let cursorY = 0;
        let trailX = 0;
        let trailY = 0;

        window.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;
        });

        // Smooth trailing loop using linear interpolation
        function updateTrail() {
            const dx = cursorX - trailX;
            const dy = cursorY - trailY;
            trailX += dx * 0.15;
            trailY += dy * 0.15;

            trail.style.left = `${trailX}px`;
            trail.style.top = `${trailY}px`;

            requestAnimationFrame(updateTrail);
        }
        updateTrail();

        // Fade in/out cursor when entering/leaving browser page bounds
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            trail.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
            trail.style.opacity = '1';
        });

        // Update hover elements logic
        function updateHoverListeners() {
            const hoverables = document.querySelectorAll('a, button, .filter-btn, .project-card-container, .social-icon');
            hoverables.forEach(el => {
                // Remove existing to avoid stacking
                el.removeEventListener('mouseenter', onHoverEnter);
                el.removeEventListener('mouseleave', onHoverLeave);
                
                el.addEventListener('mouseenter', onHoverEnter);
                el.addEventListener('mouseleave', onHoverLeave);
            });
        }

        function onHoverEnter() {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.backgroundColor = 'var(--secondary-color)';
            trail.style.width = '55px';
            trail.style.height = '55px';
            trail.style.borderColor = 'var(--primary-color)';
            trail.style.boxShadow = '0 0 20px rgba(0, 242, 254, 0.6)';
        }

        function onHoverLeave() {
            cursor.style.width = '8px';
            cursor.style.height = '8px';
            cursor.style.backgroundColor = 'var(--primary-color)';
            trail.style.width = '34px';
            trail.style.height = '34px';
            trail.style.borderColor = 'var(--secondary-color)';
            trail.style.boxShadow = '0 0 15px rgba(243, 85, 136, 0.4)';
        }

        // Initialize listeners
        updateHoverListeners();

        // Re-apply hover listeners when project filters redraw cards
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                setTimeout(updateHoverListeners, 100);
            });
        });
    }

    // 12. Mobile Tap-to-Flip cards
    const cardInners = document.querySelectorAll('.project-card-inner');
    cardInners.forEach(inner => {
        inner.addEventListener('click', (e) => {
            // Toggles flip states on touch screens
            if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
                // Ignore clicks targeting actual footer actions
                if (e.target.closest('.project-link') || e.target.closest('.project-github-link') || e.target.closest('a')) {
                    return;
                }
                e.preventDefault();
                inner.classList.toggle('flipped');
            }
        });
    });
});

