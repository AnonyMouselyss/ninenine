document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const pageTransition = document.querySelector('.page-transition');
    const searchInput = document.getElementById('searchInput');
    const contactForm = document.getElementById('contactForm');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href !== '#' && !href.startsWith('http')) {
                e.preventDefault();

                pageTransition.classList.add('active');

                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    });

    window.addEventListener('load', () => {
        pageTransition.classList.remove('active');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    const animateElements = document.querySelectorAll('.feature-card, .menu-item, .testimonial-card, .service-card, .value-card, .team-member');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const searchValue = searchInput.value.trim();
                if (searchValue) {
                    alert(`Searching for: ${searchValue}\n\nThis is a demo feature. In a real application, this would search the menu and products.`);
                    searchInput.value = '';
                }
            }
        });
    }

    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            const menuSection = document.querySelector('.menu-preview');
            if (menuSection) {
                menuSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.location.href = 'services.html';
            }
        });
    }

    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const featuresSection = document.querySelector('.features');
            if (featuresSection) {
                featuresSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    const orderButtons = document.querySelectorAll('.order-btn');
    orderButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const menuItem = btn.closest('.menu-item');
            const itemName = menuItem ? menuItem.querySelector('h3').textContent : 'item';

            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = 'scale(1.1)';
            }, 100);

            setTimeout(() => {
                alert(`${itemName} added to cart!\n\nThis is a demo feature. In a real application, this would add the item to your shopping cart.`);
            }, 200);
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };

            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #4ECDC4, #44A08D)';

                setTimeout(() => {
                    alert(`Thank you, ${data.name}!\n\nYour message has been received. We'll get back to you at ${data.email} as soon as possible.\n\nThis is a demo feature.`);
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 1000);
            }, 1500);
        });
    }

    let lastScrollTop = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        if (scrollTop > 50) {
            header.style.boxShadow = '0 6px 30px rgba(107, 68, 35, 0.4)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(107, 68, 35, 0.2)';
        }

        lastScrollTop = scrollTop;
    });

    const menuItems = document.querySelectorAll('.menu-list-item');
    menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.5s ease-out';

        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 50);
    });

    const socialIcons = document.querySelectorAll('.social-icons a, .social-icons-large a');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.preventDefault();
            icon.style.animation = 'none';
            setTimeout(() => {
                icon.style.animation = '';
            }, 10);

            

    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', () => {
            card.style.zIndex = '1';
        });
    });

    const testimonialsCards = document.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;

    if (testimonialsCards.length > 0) {
        setInterval(() => {
            testimonialsCards[currentTestimonial].style.transform = 'scale(1)';
            currentTestimonial = (currentTestimonial + 1) % testimonialsCards.length;

            testimonialsCards.forEach((card, index) => {
                if (index === currentTestimonial) {
                    card.style.transform = 'scale(1.02)';
                    card.style.boxShadow = '0 25px 60px rgba(107, 68, 35, 0.3)';
                } else {
                    card.style.transform = 'scale(1)';
                    card.style.boxShadow = '0 10px 30px rgba(107, 68, 35, 0.2)';
                }
            });
        }, 4000);
    }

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

    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });

        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    const logoElement = document.querySelector('.logo');
    if (logoElement) {
        logoElement.addEventListener('click', (e) => {
            e.preventDefault();
            pageTransition.classList.add('active');
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 500);
        });
    }

    const parallaxElements = document.querySelectorAll('.hero, .page-hero');
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(el => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;
            el.style.backgroundPositionY = rate + 'px';
        });
    });

    console.log('%c☕ Welcome to Cloud Nine Café! ☕', 'color: #D4AF37; font-size: 24px; font-weight: bold;');
    console.log('%cEnjoy your visit to our premium coffee experience!', 'color: #6B4423; font-size: 14px;');
});

let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function updateCart() {
    let items = document.getElementById("cart-items");
    let total = document.getElementById("cart-total");
    let count = document.getElementById("cart-count");

    items.innerHTML = "";
    let sum = 0;

    cart.forEach((item) => {
        sum += item.price;

        items.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>₱${item.price}</span>
            </div>
        `;
    });

    total.innerText = sum;
    count.innerText = cart.length;
}

function toggleCart() {
    document.getElementById("cartPanel").classList.toggle("open");
}

function checkout() {
    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully! (Demo)");
    cart = [];
    updateCart();
}
