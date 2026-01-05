
    //  Back to Top Button 
    const backToTopButton = document.createElement('a');
    backToTopButton.href = '#Home';
    backToTopButton.className = 'back-to-top';
    backToTopButton.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(backToTopButton);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ========== Heart Like/Unlike ==========
    document.querySelectorAll('.fa-heart').forEach(heart => {
        heart.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            if (this.style.color === 'red' || this.classList.contains('liked')) {
                this.style.color = '#595959';
                this.classList.remove('liked');
                this.classList.add('fa-regular');
                this.classList.remove('fa-solid');
                
                showNotification('Property removed from favorites ❤️‍🩹');
            } else {
                this.style.color = 'red';
                this.classList.add('liked');
                this.classList.remove('fa-regular');
                this.classList.add('fa-solid');
                
                this.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 300);
                
                showNotification('Property added to favorites! ❤️');
            }
        });
    });

    const searchBtn = document.querySelector('.my-purple-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const locationInput = document.querySelector('input[placeholder="Enter city,neighborhood, or zip"]');
            const propertyType = document.getElementById('types');
            const priceRange = document.getElementById('price');
            
            if (locationInput && locationInput.value.trim() === '') {
                locationInput.classList.add('error-shake');
                setTimeout(() => {
                    locationInput.classList.remove('error-shake');
                }, 500);
                
                locationInput.focus();
                showNotification('Please enter a location first! 📍', 'warning');
                return;
            }
            
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fa-solid fa-spinner fa-spin mx-2"></i> Searching...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                showNotification(`Found 25 properties in ${locationInput.value}! 🏠`, 'success');
                
                document.querySelector('#Properties').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 1500);
        });
    }

    const faqAccordions = document.querySelectorAll('.accordion-button');
    faqAccordions.forEach(button => {
        button.addEventListener('click', function() {
            faqAccordions.forEach(otherBtn => {
                if (otherBtn !== this && otherBtn.classList.contains('collapsed') === false) {
                    otherBtn.classList.add('collapsed');
                    const targetId = otherBtn.getAttribute('data-bs-target');
                    const targetContent = document.querySelector(targetId);
                    if (targetContent) {
                        targetContent.classList.remove('show');
                    }
                }
            });
            
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(360deg)';
                setTimeout(() => {
                    icon.style.transform = 'rotate(0deg)';
                }, 300);
            }
        });
    });

    function showNotification(message, type = 'info') {
        const existingNotif = document.querySelector('.custom-notification');
        if (existingNotif) {
            existingNotif.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `custom-notification alert alert-${type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'info'} alert-dismissible fade show`;
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            border-radius: 10px;
            animation: slideIn 0.5s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    const formInputs = document.querySelectorAll('input, select');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });

    document.querySelectorAll('.btn-mov').forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.card');
            const title = card.querySelector('.card-text').textContent;
            const price = card.querySelector('.burble-color').textContent;
            
            showNotification(`Tour scheduled for ${title} (${price})! 🗓️ We'll contact you soon.`, 'success');
            
            this.innerHTML = '<i class="fa-solid fa-check mx-2"></i> Scheduled!';
            this.classList.remove('btn-primary');
            this.classList.add('btn-success');
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = 'Schedule Tour';
                this.classList.add('btn-primary');
                this.classList.remove('btn-success');
                this.disabled = false;
            }, 3000);
        });
    });

    const counters = document.querySelectorAll('.fs-2.fw-bold');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent.replace(/,/g, ''));
                const suffix = counter.textContent.includes('+') ? '+' : '';
                const percent = counter.textContent.includes('%') ? '%' : '';
                
                let start = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    start += increment;
                    if (start >= target) {
                        counter.textContent = target.toLocaleString() + suffix + percent;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(start).toLocaleString() + suffix + percent;
                    }
                }, 30);
                
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });

    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = '';
            navbar.style.boxShadow = '';
            navbar.style.backdropFilter = '';
        }
    });

    document.addEventListener('DOMContentLoaded', function() {
        const style = document.createElement('style');
        style.textContent = `
            .back-to-top {
                position: fixed;
                bottom: 30px;
                right: 30px;
                background: linear-gradient(135deg, #7F22FE, #9117FB);
                color: white;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
                opacity: 0;
                transform: translateY(20px);
                transition: all 0.3s ease;
                z-index: 1000;
                box-shadow: 0 5px 15px rgba(127, 34, 254, 0.3);
            }
            
            .back-to-top.show {
                opacity: 1;
                transform: translateY(0);
            }
            
            .back-to-top:hover {
                transform: translateY(-5px);
                box-shadow: 0 8px 20px rgba(127, 34, 254, 0.4);
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            .error-shake {
                animation: shake 0.5s ease;
                border-color: #dc3545 !important;
            }
            
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                20%, 60% { transform: translateX(-5px); }
                40%, 80% { transform: translateX(5px); }
            }
            
            .fa-heart {
                cursor: pointer;
                transition: all 0.3s ease !important;
            }
            
            .fa-heart:hover {
                transform: scale(1.2);
            }
            
            .liked {
                animation: heartBeat 0.5s ease;
            }
            
            @keyframes heartBeat {
                0% { transform: scale(1); }
                50% { transform: scale(1.3); }
                100% { transform: scale(1); }
            }
            
            input, select {
                transition: all 0.3s ease;
            }
            
            .btn-mov {
                transition: all 0.3s ease !important;
            }
            
            .btn-mov:hover {
                transform: translateY(-3px);
                box-shadow: 0 5px 15px rgba(127, 34, 254, 0.3);
            }
        `;
        document.head.appendChild(style);
        
        // Show welcome message
        setTimeout(() => {
            showNotification('Welcome to EliteHomes! 🏡 Find your dream property today.', 'success');
        }, 1000);
    });
