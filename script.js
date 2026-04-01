// Image Data - All images can be easily replaced here
const imageAssets = {
    // Hero Background
    heroBg: 'https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=1600',
    
    // Property Images
    properties: {
        villa1: 'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&w=800',
        penthouse: 'https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&w=800',
        coastal: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=800',
        oasis: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&w=800'
    },
    
    // Gallery Images for Property Details
    propertyGalleries: {
        villa1: [
            'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&w=800',
            'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&w=800',
            'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&w=800'
        ],
        penthouse: [
            'https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&w=800',
            'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&w=800',
            'https://images.pexels.com/photos/1571467/pexels-photo-1571467.jpeg?auto=compress&w=800'
        ],
        coastal: [
            'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=800',
            'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&w=800',
            'https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&w=800'
        ],
        oasis: [
            'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&w=800',
            'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&w=800',
            'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=800'
        ]
    },
    
    // Agent Images
    agents: {
        agent1: 'https://randomuser.me/api/portraits/women/44.jpg',
        agent2: 'https://randomuser.me/api/portraits/men/32.jpg',
        agent3: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    
    // Blog Images
    blog: {
        smartHomes: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&w=400'
    }
};

// Set Hero Background
document.querySelector('.hero').style.background = `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.25)), url('${imageAssets.heroBg}')`;
document.querySelector('.hero').style.backgroundSize = 'cover';
document.querySelector('.hero').style.backgroundPosition = 'center';
document.querySelector('.hero').style.backgroundAttachment = 'fixed';

// Property Filtering Function
function initPropertyFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const propertyCards = document.querySelectorAll('.property-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Get filter value
            const filterValue = btn.dataset.filter;
            
            // Filter properties
            propertyCards.forEach(card => {
                if (filterValue === 'all' || card.dataset.type === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// View All Properties
function viewAllProperties() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const propertyCards = document.querySelectorAll('.property-card');
    
    filterButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
    
    propertyCards.forEach(card => {
        card.style.display = 'block';
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 50);
    });
}

// Show Property Detail
function showPropertyDetail(propertyId) {
    // You can implement a modal or redirect to detail page
    alert(`Viewing details for Property #${propertyId}\n\nCheck the console for more information!`);
    console.log(`Property ${propertyId} details would be shown here`);
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    initPropertyFilters();
    
    // Add initial animation to property cards
    const cards = document.querySelectorAll('.property-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Add CSS transition for filtering
const style = document.createElement('style');
style.textContent = `
    .property-card {
        transition: opacity 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Animated Counters for Statistics
function initCounters() {
    let counted = false;
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            document.querySelectorAll('.stat-number').forEach(c => {
                let target = parseInt(c.dataset.target);
                let current = 0;
                const increment = target / 50;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        c.innerText = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        c.innerText = target;
                    }
                };
                updateCounter();
            });
        }
    }, { threshold: 0.5 });
    
    statsObserver.observe(document.getElementById('statsTrigger'));
}

// Initialize Testimonial Swiper
function initTestimonialSwiper() {
    new Swiper('.testimonial-swiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        slidesPerView: 1,
        spaceBetween: 30,
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
        },
        effect: 'slide',
        speed: 800,
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initCounters();
    initTestimonialSwiper();
});

// Testimonials Data
const testimonials = [
    { text: "An unparalleled experience. They understood our taste perfectly.", author: "Victoria & James" },
    { text: "Seamless transaction and breathtaking portfolio.", author: "Michael K." },
    { text: "The gold standard of real estate. Highly recommended.", author: "Priya S." }
];

// Blog Data
const blogs = [
    { title: "The Future of Smart Homes", desc: "AI-driven luxury living", img: imageAssets.blog.smartHomes }
];

// Render Functions
function renderPropertyGrid() {
    const grid = document.getElementById('propertyGrid');
    if (!grid) return;
    
    grid.innerHTML = properties.map(p => `
        <div class="property-card" onclick="showPropertyDetail(${p.id})">
            <div class="card-img">
                <img src="${p.img}" alt="${p.title}">
                <div class="badge">${p.badge}</div>
            </div>
            <div class="card-info">
                <h3>${p.title}</h3>
                <p>${p.location}</p>
                <p style="color:#C9A87C; font-weight:800; font-size:1.2rem;">${p.price}</p>
                <button onclick="event.stopPropagation(); openSchedule(${p.id})">Schedule Tour</button>
            </div>
        </div>
    `).join('');
    
    observeCards();
}

function showPropertyDetail(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    const galleryImages = imageAssets.propertyGalleries[propertyId === 1 ? 'villa1' : propertyId === 2 ? 'penthouse' : propertyId === 3 ? 'coastal' : 'oasis'];
    
    const galleryHTML = `
        <img src="${property.img}" class="detail-main-image" id="detailMainImage">
        <div class="detail-thumbnails">
            ${galleryImages.map(img => `<img src="${img}" class="detail-thumb" onclick="changeDetailImage('${img}')">`).join('')}
        </div>
    `;
    
    const infoHTML = `
        <h2>${property.title}</h2>
        <p style="color:#C9A87C; font-size:1.5rem; font-weight:700; margin:1rem 0;">${property.price}</p>
        <p><strong>Location:</strong> ${property.location}</p>
        <p><strong>Bedrooms:</strong> ${property.bedrooms} | <strong>Bathrooms:</strong> ${property.bathrooms} | <strong>Sqft:</strong> ${property.sqft}</p>
        <p style="margin:1rem 0;">${property.description}</p>
        <button onclick="openSchedule(${property.id})" style="background:#C9A87C; color:white; padding:1rem; width:100%; border:none; border-radius:40px; cursor:pointer;">Schedule a Viewing</button>
    `;
    
    document.getElementById('propertyDetailGallery').innerHTML = galleryHTML;
    document.getElementById('propertyDetailInfo').innerHTML = infoHTML;
    document.getElementById('propertyDetailModal').style.display = 'flex';
}

function changeDetailImage(imgSrc) {
    document.getElementById('detailMainImage').src = imgSrc;
}

function closePropertyDetail() {
    document.getElementById('propertyDetailModal').style.display = 'none';
}

function observeCards() {
    const cards = document.querySelectorAll('.property-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    
    cards.forEach(card => observer.observe(card));
}

function renderAgents() {
    const grid = document.getElementById('agentGrid');
    if (!grid) return;
    
    grid.innerHTML = agents.map(a => `
        <div class="property-card visible" style="text-align:center;">
            <img src="${a.img}" style="width:100%; height:260px; object-fit:cover; border-radius:24px 24px 0 0;">
            <div class="card-info">
                <h3>${a.name}</h3>
                <p>${a.role}</p>
            </div>
        </div>
    `).join('');
}

function renderTestimonials() {
    const wrap = document.getElementById('testimonialWrap');
    if (!wrap) return;
    
    wrap.innerHTML = testimonials.map(t => `
        <div class="swiper-slide">
            <div class="testimonial-card">
                <i class="fas fa-quote-left" style="color:#C9A87C; font-size:1.6rem;"></i>
                <p style="margin:1rem 0;">${t.text}</p>
                <h4>${t.author}</h4>
            </div>
        </div>
    `).join('');
    
    new Swiper('.testimonial-swiper', {
        loop: true,
        autoplay: { delay: 3800 },
        pagination: { el: '.swiper-pagination' },
        effect: 'slide'
    });
}

function renderBlogs() {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;
    
    grid.innerHTML = blogs.map(b => `
        <div class="property-card visible">
            <img src="${b.img}" style="height:220px; width:100%; object-fit:cover;">
            <div class="card-info">
                <h3>${b.title}</h3>
                <p>${b.desc}</p>
            </div>
        </div>
    `).join('');
}

function renderFaq() {
    const faqData = [
        { q: "How do I schedule a private tour?", a: "Simply click 'Schedule Tour' on any property or contact our concierge team." },
        { q: "What makes Havenly different?", a: "We offer curated estates with white-glove service and market expertise." },
        { q: "Do you offer virtual tours?", a: "Yes! We provide 3D virtual tours for all our premium listings." },
        { q: "What financing options are available?", a: "We partner with top lenders to offer competitive mortgage rates." }
    ];
    
    const container = document.getElementById('faqContainer');
    if (!container) return;
    
    container.innerHTML = faqData.map((f, i) => `
        <div class="faq-item">
            <div class="faq-question">
                <span>${f.q}</span>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                <p>${f.a}</p>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.faq-question').forEach((q) => {
        q.addEventListener('click', () => {
            q.parentElement.classList.toggle('active');
        });
    });
}

// Mortgage Calculator Function
function calculateMortgage() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value);
    const loanYears = parseFloat(document.getElementById('loanYears').value);
    
    if (loanAmount && interestRate && loanYears && !isNaN(loanAmount) && !isNaN(interestRate) && !isNaN(loanYears)) {
        const monthlyRate = interestRate / 100 / 12;
        const numberOfPayments = loanYears * 12;
        const monthlyPayment = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
        
        // Estimated property tax (1.2% of loan amount annually)
        const propertyTax = (loanAmount * 0.012) / 12;
        // Estimated home insurance ($100 per month)
        const homeInsurance = 100;
        const totalMonthly = monthlyPayment + propertyTax + homeInsurance;
        
        // Display results
        document.getElementById('mortgageResult').style.display = 'block';
        document.getElementById('resultAmount').innerHTML = `$${monthlyPayment.toFixed(2)}`;
        document.getElementById('principalInterest').innerHTML = `$${monthlyPayment.toFixed(2)}`;
        document.getElementById('totalCost').innerHTML = `$${totalMonthly.toFixed(2)}`;
        
        // Animate the result
        const resultContainer = document.getElementById('mortgageResult');
        resultContainer.style.animation = 'none';
        setTimeout(() => {
            resultContainer.style.animation = 'slideUp 0.5s ease';
        }, 10);
    } else {
        alert('Please fill in all fields with valid numbers');
    }
}

// FAQ Data
const faqData = [
    {
        question: "What is the average return on investment for luxury real estate?",
        answer: "Luxury real estate typically yields 3-5% annual appreciation, with prime locations seeing higher returns. Factors include location, market conditions, and property uniqueness."
    },
    {
        question: "How do I finance a luxury property purchase?",
        answer: "Luxury properties often require jumbo loans, which have different qualification criteria. We partner with private banks and wealth management firms to offer tailored financing solutions."
    },
    {
        question: "What makes a property 'luxury'?",
        answer: "Luxury properties are defined by prime location, architectural significance, premium materials, exclusive amenities, and often historical value or unique features like ocean views."
    },
    {
        question: "How long does the buying process take?",
        answer: "Typically 30-60 days from offer to closing, but luxury transactions may take longer due to additional due diligence, inspections, and financing complexities."
    },
    {
        question: "Do you offer virtual property tours?",
        answer: "Yes! We provide immersive 3D virtual tours and private video walkthroughs for all our listings, allowing you to explore properties from anywhere in the world."
    },
    {
        question: "What are the ongoing costs of owning luxury property?",
        answer: "Beyond mortgage payments, expect property taxes (1-3% of value), HOA fees for condos, insurance, maintenance (1-2% annually), and possibly staff salaries for large estates."
    }
];

// Render FAQ
function renderFAQ() {
    const faqContainer = document.getElementById('faqContainer');
    if (!faqContainer) return;
    
    faqContainer.innerHTML = faqData.map((faq, index) => `
        <div class="faq-item">
            <div class="faq-question">
                <span>${faq.question}</span>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                <p>${faq.answer}</p>
            </div>
        </div>
    `).join('');
    
    // Add click event listeners to FAQ items
    document.querySelectorAll('.faq-question').forEach((question, idx) => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            faqItem.classList.toggle('active');
            
            // Close other FAQ items (optional)
            document.querySelectorAll('.faq-item').forEach((item, i) => {
                if (i !== idx && item.classList.contains('active')) {
                    item.classList.remove('active');
                }
            });
        });
    });
}

// Blog Functions
function showBlogPost(postId) {
    alert(`Opening blog post #${postId}. Full article content would be displayed here.`);
    console.log(`Blog post ${postId} clicked`);
}

function viewAllBlogs() {
    alert("Viewing all blog articles. Our complete collection of insights will be displayed here.");
    console.log("View all blogs clicked");
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    renderFAQ();
    
    // Add scroll animations to blog cards
    const blogCards = document.querySelectorAll('.blog-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });
    
    blogCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// Schedule Viewing Functions
function openSchedule(id) {
    const modal = document.getElementById('viewingModal');
    const propId = document.getElementById('viewPropId');
    if (modal && propId) {
        const property = properties.find(p => p.id === id);
        propId.value = `${property.title} (ID: ${id})`;
        modal.style.display = 'flex';
    }
}

function submitViewing() {
    const propId = document.getElementById('viewPropId').value;
    const date = document.getElementById('viewingDate').value;
    const time = document.getElementById('viewingTime').value;
    
    if (!date || !time) {
        alert('Please select a date and time for your viewing.');
        return;
    }
    
    alert(`Viewing request sent for ${propId} on ${date} at ${time}. Our concierge will confirm shortly.`);
    closeModal();
}

function closeModal() {
    const modal = document.getElementById('viewingModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Search Handler
function handleSearch() {
    const searchValue = document.getElementById('searchInput').value;
    alert(`Explore ${searchValue || 'luxury'} homes with Havenly. Our team will contact you with curated options.`);
}

// Map Initialization
function initMap() {
    const map = L.map('interactiveMap').setView([34.0522, -118.2437], 11);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(map);
    
    const locations = [
        [34.0522, -118.2437, "Havenly HQ - Beverly Hills"],
        [34.1015, -118.3408, "The Sunset Villa"],
        [34.0300, -118.4150, "Oceanic Penthouse"],
        [34.0736, -118.4004, "Century City Towers"]
    ];
    
    locations.forEach(loc => {
        const marker = L.marker([loc[0], loc[1]]).addTo(map);
        marker.bindPopup(`<b>${loc[2]}</b><br>Premium Listing Available`);
        
        // Add animation effect
        marker.on('add', function() {
            setTimeout(() => {
                marker.openPopup();
                setTimeout(() => marker.closePopup(), 2000);
            }, 500);
        });
    });
}

// Navigation and Scroll Effects
function initNavigation() {
    // Sticky Nav
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('progressBar').style.width = scrolled + "%";
        
        // Back to Top Button
        const backBtn = document.getElementById('backToTop');
        if (window.scrollY > 500) {
            backBtn.style.opacity = 1;
        } else {
            backBtn.style.opacity = 0;
        }
    });
    
    // Back to Top Click
    document.getElementById('backToTop').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Mobile Menu Toggle
    document.getElementById('mobileMenu').addEventListener('click', () => {
        document.getElementById('navLinks').classList.toggle('show');
    });
    
    // Smooth Scroll for Navigation Links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const id = this.getAttribute('href').substring(1);
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu if open
                document.getElementById('navLinks').classList.remove('show');
            }
        });
    });
}

// Animated Counters
function initCounters() {
    let counted = false;
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            document.querySelectorAll('.stat-number').forEach(c => {
                let target = parseInt(c.dataset.target);
                let current = 0;
                const increment = target / 50;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        c.innerText = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        c.innerText = target;
                    }
                };
                updateCounter();
            });
        }
    }, { threshold: 0.5 });
    
    statsObserver.observe(document.getElementById('statsTrigger'));
}

// Reveal Animations
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('section, .stats-container');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });
    
    revealElements.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });
}

// Mouse Glow Effect
function initMouseGlow() {
    document.addEventListener('mousemove', (e) => {
        const glow = document.getElementById('mouseGlow');
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
}

// Contact Form Handler
function initContactForm() {
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thank you for your inquiry. Our luxury concierge will respond within 24 hours.");
        e.target.reset();
    });
}

// Newsletter Form Handler
function handleNewsletter(event) {
    event.preventDefault();
    const form = event.target;
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    if (email) {
        // Show success message
        alert(`Thank you for subscribing! We'll send luxury insights to ${email}`);
        
        // Clear the input
        emailInput.value = '';
        
        // Optional: Send to backend or analytics
        console.log('Newsletter subscription:', email);
    }
    return false;
}

// Add smooth hover animation for footer links
document.addEventListener('DOMContentLoaded', () => {
    // Animate footer columns on scroll
    const footerColumns = document.querySelectorAll('.footer-column');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    footerColumns.forEach(column => {
        column.style.opacity = '0';
        column.style.transform = 'translateY(30px)';
        column.style.transition = 'all 0.6s ease';
        observer.observe(column);
    });
});

// Close Modal on Click Outside
window.onclick = function(event) {
    const modal = document.getElementById('viewingModal');
    const detailModal = document.getElementById('propertyDetailModal');
    if (event.target === modal) {
        closeModal();
    }
    if (event.target === detailModal) {
        closePropertyDetail();
    }
};

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    // Load all content
    setTimeout(() => {
        renderPropertyGrid();
        renderAgents();
        renderTestimonials();
        renderBlogs();
        renderFaq();
    }, 200);
    
    initMap();
    initNavigation();
    initCounters();
    initRevealAnimations();
    initMouseGlow();
    initContactForm();
});