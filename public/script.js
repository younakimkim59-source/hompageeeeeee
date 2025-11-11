// ==================== Global State ====================
let db = null;
let portfolioData = [];
let skillsData = [];
let experienceData = [];

// ==================== Initialize App ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    // Setup navigation
    setupNavigation();
    
    // Setup smooth scrolling
    setupSmoothScrolling();
    
    // Initialize Firebase
    if (typeof firebase !== 'undefined') {
        try {
            db = firebase.firestore();
            console.log('Firebase initialized successfully');
            
            // Load data from Firebase
            await loadDataFromFirebase();
        } catch (error) {
            console.error('Firebase initialization error:', error);
            // Load sample data if Firebase fails
            loadSampleData();
        }
    } else {
        console.warn('Firebase not loaded, using sample data');
        loadSampleData();
    }
    
    // Setup portfolio filters
    setupPortfolioFilters();
    
    // Setup contact form
    setupContactForm();
    
    // Setup modal
    setupModal();
    
    // Add scroll animations
    setupScrollAnimations();
}

// ==================== Navigation ====================
function setupNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    menuToggle?.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Highlight active section
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== Firebase Data Loading ====================
async function loadDataFromFirebase() {
    try {
        // Load portfolio items
        const portfolioSnapshot = await db.collection('portfolio').orderBy('order', 'asc').get();
        portfolioData = portfolioSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        // Load skills
        const skillsSnapshot = await db.collection('skills').orderBy('order', 'asc').get();
        skillsData = skillsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        // Load experience
        const experienceSnapshot = await db.collection('experience').orderBy('order', 'asc').get();
        experienceData = experienceSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        // Render all data
        renderPortfolio(portfolioData);
        renderSkills(skillsData);
        renderExperience(experienceData);
        
        console.log('Data loaded from Firebase successfully');
    } catch (error) {
        console.error('Error loading data from Firebase:', error);
        loadSampleData();
    }
}

// ==================== Sample Data ====================
function loadSampleData() {
    portfolioData = [
        {
            id: '1',
            title: 'HeartNote (마음일기장)',
            description: 'Flutter와 Firebase를 활용한 부모-자녀 일기 공유 앱',
            category: 'app',
            icon: '📱',
            tags: ['Flutter', 'Firebase', 'Dart'],
            details: 'Flutter/Dart로 개발된 웹 애플리케이션으로, 일기 CRUD, 댓글, 스티커 반응, 감정 이모지, 오프라인 지원 등의 기능을 제공합니다.'
        },
        {
            id: '2',
            title: '포트폴리오 웹사이트',
            description: '개인 포트폴리오 및 자기소개 웹사이트',
            category: 'web',
            icon: '🌐',
            tags: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
            details: '따뜻하고 부드러운 디자인의 개인 포트폴리오 웹사이트입니다.'
        },
        {
            id: '3',
            title: 'E-Commerce 플랫폼',
            description: '반응형 쇼핑몰 웹 애플리케이션',
            category: 'web',
            icon: '🛒',
            tags: ['React', 'Node.js', 'MongoDB'],
            details: '사용자 친화적인 인터페이스와 안전한 결제 시스템을 갖춘 쇼핑몰입니다.'
        },
        {
            id: '4',
            title: 'UI/UX 디자인 시스템',
            description: '모던 디자인 시스템 및 컴포넌트 라이브러리',
            category: 'design',
            icon: '🎨',
            tags: ['Figma', 'Design System', 'UI/UX'],
            details: '재사용 가능한 컴포넌트와 일관된 디자인 가이드를 제공합니다.'
        }
    ];
    
    skillsData = [
        {
            id: '1',
            category: 'Frontend',
            icon: '💻',
            tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'Flutter'],
            level: 85
        },
        {
            id: '2',
            category: 'Backend',
            icon: '⚙️',
            tags: ['Node.js', 'Express', 'Python', 'Django'],
            level: 75
        },
        {
            id: '3',
            category: 'Database',
            icon: '🗄️',
            tags: ['MongoDB', 'Firebase', 'PostgreSQL', 'MySQL'],
            level: 80
        },
        {
            id: '4',
            category: 'Tools & Others',
            icon: '🛠️',
            tags: ['Git', 'Docker', 'AWS', 'Figma'],
            level: 70
        }
    ];
    
    experienceData = [
        {
            id: '1',
            title: '시니어 풀스택 개발자',
            company: 'Tech Company',
            period: '2022.01 - 현재',
            description: '웹 및 모바일 애플리케이션 개발, 프론트엔드 아키텍처 설계'
        },
        {
            id: '2',
            title: '프론트엔드 개발자',
            company: 'Startup Inc.',
            period: '2020.03 - 2021.12',
            description: 'React 기반 웹 애플리케이션 개발 및 유지보수'
        },
        {
            id: '3',
            title: '주니어 개발자',
            company: 'Digital Agency',
            period: '2018.06 - 2020.02',
            description: '웹사이트 개발 및 반응형 디자인 구현'
        }
    ];
    
    renderPortfolio(portfolioData);
    renderSkills(skillsData);
    renderExperience(experienceData);
}

// ==================== Render Functions ====================
function renderPortfolio(data) {
    const portfolioGrid = document.getElementById('portfolioGrid');
    if (!portfolioGrid) return;
    
    portfolioGrid.innerHTML = data.map(item => `
        <div class="portfolio-item fade-in" data-category="${item.category}" data-id="${item.id}">
            <div class="portfolio-image">${item.icon}</div>
            <div class="portfolio-content">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="portfolio-tags">
                    ${item.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click event to each portfolio item
    document.querySelectorAll('.portfolio-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = item.dataset.id;
            const project = portfolioData.find(p => p.id === id);
            if (project) {
                showProjectModal(project);
            }
        });
    });
}

function renderSkills(data) {
    const skillsGrid = document.getElementById('skillsGrid');
    if (!skillsGrid) return;
    
    skillsGrid.innerHTML = data.map(skill => `
        <div class="skill-card fade-in">
            <div class="skill-icon">${skill.icon}</div>
            <h3>${skill.category}</h3>
            <div class="skill-tags">
                ${skill.tags.map(tag => `<span class="skill-tag">${tag}</span>`).join('')}
            </div>
            <div class="skill-level">
                <div class="skill-bar">
                    <div class="skill-progress" style="width: 0%" data-level="${skill.level}"></div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Animate skill bars
    setTimeout(() => {
        document.querySelectorAll('.skill-progress').forEach(bar => {
            const level = bar.dataset.level;
            bar.style.width = `${level}%`;
        });
    }, 300);
}

function renderExperience(data) {
    const experienceTimeline = document.getElementById('experienceTimeline');
    if (!experienceTimeline) return;
    
    experienceTimeline.innerHTML = data.map(exp => `
        <div class="experience-item fade-in">
            <h4>${exp.title}</h4>
            <div class="company">${exp.company}</div>
            <div class="period">${exp.period}</div>
            <p>${exp.description}</p>
        </div>
    `).join('');
}

// ==================== Portfolio Filters ====================
function setupPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            filterPortfolio(filter);
        });
    });
}

function filterPortfolio(category) {
    const items = document.querySelectorAll('.portfolio-item');
    
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            setTimeout(() => item.classList.add('fade-in'), 10);
        } else {
            item.style.display = 'none';
        }
    });
}

// ==================== Modal ====================
function setupModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.modal-close');
    
    closeBtn?.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

function showProjectModal(project) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
        <div class="project-detail">
            <div class="project-icon">${project.icon}</div>
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            <div class="project-details">
                <h3>프로젝트 상세</h3>
                <p>${project.details || '상세 설명이 준비중입니다.'}</p>
            </div>
            <div class="project-tech">
                <h3>사용 기술</h3>
                <div class="portfolio-tags">
                    ${project.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// ==================== Contact Form ====================
function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: form.name.value,
            email: form.email.value,
            message: form.message.value,
            timestamp: new Date().toISOString()
        };
        
        try {
            if (db) {
                // Save to Firebase
                await db.collection('messages').add(formData);
                alert('메시지가 성공적으로 전송되었습니다!');
            } else {
                // Just log to console if Firebase is not available
                console.log('Contact form submission:', formData);
                alert('메시지가 전송되었습니다! (데모 모드)');
            }
            
            form.reset();
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('메시지 전송 중 오류가 발생했습니다.');
        }
    });
}

// ==================== Scroll Animations ====================
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.portfolio-item, .skill-card, .experience-item, .about-item').forEach(el => {
        observer.observe(el);
    });
}

// ==================== Helper Functions ====================
function showLoading(container) {
    if (container) {
        container.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    }
}

function showError(container, message) {
    if (container) {
        container.innerHTML = `<div class="error-message">${message}</div>`;
    }
}

