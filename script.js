// ===== COURSE DATA WITH ENHANCED ICONS =====
const coursesData = [
    {
        id: 1,
        title: 'JavaScript Basics',
        category: 'programming',
        price: '$49',
        level: 'Beginner',
        rating: '4.8',
        reviews: 324,
        emoji: '🚀',
        description: 'Master the fundamentals of JavaScript programming',
        fullDescription: 'Learn JavaScript from scratch with this comprehensive beginner course. Covers variables, functions, DOM manipulation, and event handling.',
        modules: [
            '📖 Introduction to JavaScript',
            '🔤 Variables and Data Types',
            '⚙️ Functions and Scope',
            '🎨 DOM Manipulation',
            '🖱️ Event Handling',
            '⏳ Async Programming',
            '🎯 Project: Interactive Web App'
        ]
    },
    {
        id: 2,
        title: 'UI/UX Design',
        category: 'design',
        price: '$59',
        level: 'Intermediate',
        rating: '4.9',
        reviews: 512,
        emoji: '🎨',
        description: 'Create beautiful and user-friendly interfaces',
        fullDescription: 'Learn the principles of UI/UX design. Understand user research, wireframing, prototyping, and creating engaging interfaces.',
        modules: [
            '🎯 Design Principles',
            '🔍 User Research',
            '📐 Wireframing',
            '🖼️ Prototyping',
            '🌈 Visual Design',
            '♿ Accessibility',
            '🎨 Project: Design a Website'
        ]
    },
    {
        id: 3,
        title: 'React Essentials',
        category: 'programming',
        price: '$69',
        level: 'Intermediate',
        rating: '4.7',
        reviews: 456,
        emoji: '⚛️',
        description: 'Build modern web applications with React',
        fullDescription: 'Master React fundamentals and build scalable web applications. Learn components, hooks, state management, and routing.',
        modules: [
            '⚙️ React Setup',
            '🧩 Components & JSX',
            '📦 Props & State',
            '🎣 Hooks',
            '✅ Forms & Validation',
            '🔗 API Integration',
            '🛍️ Project: E-commerce App'
        ]
    },
    {
        id: 4,
        title: 'Digital Marketing',
        category: 'business',
        price: '$44',
        level: 'Beginner',
        rating: '4.6',
        reviews: 289,
        emoji: '📱',
        description: 'Master digital marketing strategies',
        fullDescription: 'Learn SEO, social media marketing, email campaigns, and analytics. Build a successful digital marketing strategy.',
        modules: [
            '🔍 SEO Fundamentals',
            '📲 Social Media Strategy',
            '📧 Email Marketing',
            '✍️ Content Marketing',
            '📊 Analytics',
            '🎯 Campaign Management',
            '📈 Project: Marketing Plan'
        ]
    },
    {
        id: 5,
        title: 'Web Design Masterclass',
        category: 'design',
        price: '$79',
        level: 'Advanced',
        rating: '4.9',
        reviews: 678,
        emoji: '✨',
        description: 'Advanced web design techniques and best practices',
        fullDescription: 'Take your web design skills to the next level. Learn responsive design, animations, and advanced CSS techniques.',
        modules: [
            '🎯 Advanced CSS',
            '📦 CSS Grid & Flexbox',
            '🎬 Animations & Transitions',
            '📱 Responsive Design',
            '⚡ Performance Optimization',
            '♿ Accessibility Standards',
            '🏗️ Project: Complex Website'
        ]
    },
    {
        id: 6,
        title: 'Business Strategy & Analytics',
        category: 'business',
        price: '$89',
        level: 'Advanced',
        rating: '4.8',
        reviews: 423,
        emoji: '📊',
        description: 'Data-driven business decisions',
        fullDescription: 'Learn to analyze business data, create strategies, and make informed decisions using analytics tools.',
        modules: [
            '🏢 Business Fundamentals',
            '📊 Data Analysis',
            '💰 Financial Metrics',
            '🔍 Market Research',
            '🎯 Strategic Planning',
            '📚 Case Studies',
            '📈 Project: Business Analysis'
        ]
    }
];

// ===== INSTRUCTOR DATA =====
const instructorsData = [
    {
        name: 'Sarah Johnson',
        expertise: 'Web Development',
        emoji: '👩‍💻',
        bio: 'Senior developer with 10+ years of experience in building scalable web applications.'
    },
    {
        name: 'Michael Chen',
        expertise: 'UI/UX Design',
        emoji: '👨‍🎨',
        bio: 'Award-winning designer specializing in user experience and interface design.'
    },
    {
        name: 'Emma Williams',
        expertise: 'Digital Marketing',
        emoji: '👩‍💼',
        bio: 'Marketing strategist with proven track record in building successful campaigns.'
    },
    {
        name: 'David Martinez',
        expertise: 'React & JavaScript',
        emoji: '👨‍💻',
        bio: 'Full-stack developer passionate about teaching modern JavaScript frameworks.'
    },
    {
        name: 'Lisa Anderson',
        expertise: 'Business Strategy',
        emoji: '👩‍📊',
        bio: 'Business consultant helping companies develop effective growth strategies.'
    },
    {
        name: 'James Wilson',
        expertise: 'CSS & Animation',
        emoji: '👨‍🎨',
        bio: 'Creative developer focused on building beautiful and interactive web experiences.'
    }
];

// ===== FAQ DATA =====
// ===== FAQ DATA WITH COLORFUL EMOJIS =====
const faqData = [
    {
        question: '❓ How do I enroll in a course?',
        answer: 'Simply browse our course catalog, click the "Preview" button on any course, and then select "Enroll Now". You\'ll have lifetime access to the course materials.'
    },
    {
        question: '🎖️ Do you provide certificates?',
        answer: 'Yes! Upon successful completion of any course, you\'ll receive a digital certificate that you can add to your resume and LinkedIn profile.'
    },
    {
        question: '⏳ Is there lifetime access?',
        answer: 'Absolutely! Once you enroll in a course, you have lifetime access to all the materials, including future updates and additions.'
    },
    {
        question: '💰 What if I don\'t like the course?',
        answer: 'We offer a 30-day money-back guarantee. If you\'re not satisfied, simply contact our support team for a full refund.'
    },
    {
        question: '⬇️ Can I download the course materials?',
        answer: 'Yes, you can download all video lectures, projects, and resources for offline learning. Perfect for learning on the go!'
    },
    {
        question: '👥 Is there community support?',
        answer: 'Yes! Every course includes access to our community forum where you can ask questions, get feedback, and connect with other learners.'
    }
];

// ===== INITIALIZE PAGE =====
document.addEventListener('DOMContentLoaded', function() {
    renderCourses(coursesData);
    renderInstructors();
    renderFAQ();
    setupEventListeners();
    setupPageNavigation();
    addInteractiveEffects();
});

// ===== ADD INTERACTIVE EFFECTS =====
function addInteractiveEffects() {
    // Add click ripple effect to cards
    document.addEventListener('click', function(e) {
        const target = e.target.closest('.course-card, .instructor-card, .feature-card');
        if (target) {
            addRipple(e, target);
        }
    });
}

function addRipple(e, target) {
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('div');
    ripple.style.width = ripple.style.height = '20px';
    ripple.style.background = 'rgba(255, 255, 255, 0.7)';
    ripple.style.borderRadius = '50%';
    ripple.style.position = 'absolute';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'expand 0.6s ease-out';
    
    target.style.position = 'relative';
    target.style.overflow = 'hidden';
    target.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add expand animation to document
const style = document.createElement('style');
style.textContent = `
    @keyframes expand {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== RENDER COURSES =====
function renderCourses(courses) {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    courses.forEach((course, index) => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.setAttribute('role', 'listitem');
        courseCard.style.animation = `fadeIn 0.5s ease ${index * 0.1}s both`;

        courseCard.innerHTML = `
            <div class="course-image">${course.emoji}</div>
            <div class="course-body">
                <div class="course-category">${course.category.charAt(0).toUpperCase() + course.category.slice(1)}</div>
                <h3>${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-rating">
                    <span class="stars">${'★'.repeat(Math.floor(parseFloat(course.rating)))}</span>
                    <span>(${course.reviews} reviews)</span>
                </div>
                <p class="course-level">📊 Level: ${course.level}</p>
                <p class="course-price">💰 ${course.price}</p>
                <button class="btn btn-enroll" onclick="openCourseModal(${course.id})">
                    🔍 Preview Course
                </button>
            </div>
        `;

        coursesGrid.appendChild(courseCard);
    });
}

// ===== RENDER INSTRUCTORS =====
function renderInstructors() {
    const instructorsGrid = document.querySelector('.instructors-grid');
    instructorsGrid.innerHTML = '';

    instructorsData.forEach((instructor, index) => {
        const instructorCard = document.createElement('div');
        instructorCard.className = 'instructor-card';
        instructorCard.setAttribute('role', 'listitem');
        instructorCard.style.animation = `fadeIn 0.5s ease ${index * 0.1}s both`;

        instructorCard.innerHTML = `
            <div class="instructor-avatar">${instructor.emoji}</div>
            <h3>${instructor.name}</h3>
            <div class="instructor-expertise">🎯 ${instructor.expertise}</div>
            <p class="instructor-bio">${instructor.bio}</p>
        `;

        instructorsGrid.appendChild(instructorCard);
    });
}

// ===== RENDER FAQ =====
function renderFAQ() {
    const faqContainer = document.querySelector('.faq-container');
    faqContainer.innerHTML = '';

    faqData.forEach((item, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.style.animation = `fadeIn 0.5s ease ${index * 0.08}s both`;

        faqItem.innerHTML = `
            <div class="faq-header" onclick="toggleFAQ(this)">
                <span>${item.question}</span>
                <span class="faq-toggle">▼</span>
            </div>
            <div class="faq-content">
                <div class="faq-text">${item.answer}</div>
            </div>
        `;

        faqContainer.appendChild(faqItem);
    });
}

// ===== TOGGLE FAQ ACCORDION =====
function toggleFAQ(header) {
    const content = header.nextElementSibling;
    const toggle = header.querySelector('.faq-toggle');

    // Close all other FAQs
    document.querySelectorAll('.faq-header').forEach(h => {
        if (h !== header) {
            h.classList.remove('active');
            h.nextElementSibling.classList.remove('open');
            h.querySelector('.faq-toggle').classList.remove('open');
        }
    });

    // Toggle current FAQ
    header.classList.toggle('active');
    content.classList.toggle('open');
    toggle.classList.toggle('open');
}

// ===== COURSE MODAL =====
function openCourseModal(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    const modal = document.getElementById('courseModal');
    const modalBody = document.getElementById('modalBody');

    const curriculumHTML = course.modules
        .map(module => `<div class="curriculum-item">✓ ${module}</div>`)
        .join('');

    modalBody.innerHTML = `
        <h2 id="modalTitle">${course.emoji} ${course.title}</h2>
        <p><strong>💵 Price:</strong> ${course.price}</p>
        <p><strong>📚 Level:</strong> ${course.level}</p>
        <p><strong>⭐ Rating:</strong> <span class="stars">${'⭐'.repeat(Math.floor(parseFloat(course.rating)))}</span> ${course.rating} (${course.reviews} reviews)</p>
        <h4 style="color: #667eea; margin-top: 1.5rem; margin-bottom: 0.5rem;">📖 About this course</h4>
        <p>${course.fullDescription}</p>
        <div class="curriculum">
            <h4>📚 What you'll learn:</h4>
            ${curriculumHTML}
        </div>
        <button class="btn btn-primary" style="width: 100%;" onclick="closeModal(); showEnrollmentAlert('${course.title}');">
            🎓 Enroll Now
        </button>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

// ===== CLOSE MODAL =====
function closeModal() {
    const modal = document.getElementById('courseModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

function showEnrollmentAlert(courseName) {
    alert('🎉 Thank you for enrolling in ' + courseName + '! Welcome to Pastel Academy!');
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('courseModal');
    if (event.target === modal) {
        closeModal();
    }
});

// ===== SETUP EVENT LISTENERS =====
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('courseSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            filterCourses();
        });
    }

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterCourses();
        });
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('📨 Thank you for your message! We\'ll get back to you soon. 💌');
            this.reset();
        });
    }

    // Menu toggle for mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navbarMenu.style.display = navbarMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }
}

// ===== FILTER COURSES =====
function filterCourses() {
    const searchTerm = document.getElementById('courseSearch').value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');

    const filtered = coursesData.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm) ||
                            course.description.toLowerCase().includes(searchTerm);
        const matchesFilter = activeFilter === 'all' || course.category === activeFilter;
        return matchesSearch && matchesFilter;
    });

    renderCourses(filtered);
}

// ===== PAGE NAVIGATION =====
function setupPageNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageName = this.getAttribute('data-page');
            navigateTo(pageName);

            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function navigateTo(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    let targetPage;
    if (pageName === 'home') {
        targetPage = document.getElementById('home');
    } else if (pageName === 'courses') {
        targetPage = document.getElementById('courses');
        renderCourses(coursesData); // Reset courses to all
        document.querySelector('.filter-btn.active').classList.remove('active');
        document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
        document.getElementById('courseSearch').value = '';
    } else if (pageName === 'instructors') {
        targetPage = document.getElementById('instructors');
    } else if (pageName === 'faq') {
        targetPage = document.getElementById('faq');
    } else if (pageName === 'contact') {
        targetPage = document.getElementById('contact');
    }

    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// ===== KEYBOARD ACCESSIBILITY =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});
