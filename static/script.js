document.addEventListener('DOMContentLoaded', () => {
    // --- 1. PROJECT ACCORDIONS (DYNAMIC HEIGHT) ---
    const mainBoxes = document.querySelectorAll('.mainbox');
    mainBoxes.forEach((box) => {
        box.addEventListener('click', () => {
            const card = box.parentElement;
            const subbox = card.querySelector('.subbox');
            const isActive = card.classList.toggle('active');

            if (subbox) {
                subbox.style.maxHeight = isActive ? `${subbox.scrollHeight + 28}px` : '0px';
            }
        });
    });

    // --- 2. PROJECT TAB SWITCHER (ACADEMIC / DEVOPS) ---
    const btnAcademic = document.querySelector('.academic');
    const btnDevops = document.querySelector('.devops');
    const containerAcademic = document.getElementById('academic-container');
    const containerDevops = document.getElementById('devops-container');

    function revealContainerItems(container) {
        if (!container) return;
        container.querySelectorAll('.reveal-item').forEach((item, idx) => {
            item.style.setProperty('--card-delay', `${idx * 0.06}s`);
            requestAnimationFrame(() => item.classList.add('is-visible'));
        });
    }

    if (btnAcademic && btnDevops && containerAcademic && containerDevops) {
        btnAcademic.addEventListener('click', () => {
            containerAcademic.classList.remove('hidden');
            containerDevops.classList.add('hidden');
            btnAcademic.classList.add('active');
            btnDevops.classList.remove('active');
            revealContainerItems(containerAcademic);
        });

        btnDevops.addEventListener('click', () => {
            containerDevops.classList.remove('hidden');
            containerAcademic.classList.add('hidden');
            btnDevops.classList.add('active');
            btnAcademic.classList.remove('active');
            revealContainerItems(containerDevops);
        });
    }

    // --- 3. SMART STICKY NAVBAR, MOBILE DRAWER & ACTIVE LINKS ---
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navElement = navbar ? navbar.querySelector('nav') : null;
    const navLinks = document.querySelectorAll('.nav-link');
    let lastScrollTop = 0;

    if (navToggle && navElement) {
        navToggle.addEventListener('click', () => {
            const isOpen = navElement.classList.toggle('open');
            navToggle.classList.toggle('open', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navElement.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const trackedSections = Array.from(document.querySelectorAll('section[id], div.hero-backdrop[id]'));

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const menuOpen = navElement && navElement.classList.contains('open');

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollTop > 20);

            if (!menuOpen && scrollTop > 120 && scrollTop > lastScrollTop) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

        // Highlight active nav link
        let currentId = 'home';
        trackedSections.forEach((section) => {
            const top = section.offsetTop - 160;
            if (scrollTop >= top) {
                currentId = section.id;
            }
        });

        navLinks.forEach((link) => {
            const hrefId = link.getAttribute('href')?.replace('#', '');
            link.classList.toggle('active', hrefId === currentId);
        });
    }, { passive: true });

    // --- 4. SKILL DETAIL MODALS ---
    const skillButtons = document.querySelectorAll('.skillsinnerbox[data-target]');
    const darkOverlay = document.getElementById('dark-overlay');
    const allPopups = document.querySelectorAll('.skill-popup');
    const closeButtons = document.querySelectorAll('.popup-close');

    function closeAllSkillPopups() {
        if (!darkOverlay) return;
        darkOverlay.classList.remove('active');
        darkOverlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('locked-screen');
        allPopups.forEach((popup) => popup.classList.remove('active-popup'));
    }

    skillButtons.forEach((box) => {
        box.addEventListener('click', () => {
            const targetSkill = box.getAttribute('data-target');
            const targetPopup = document.getElementById(`popup-${targetSkill}`);
            if (targetPopup && darkOverlay) {
                allPopups.forEach((popup) => popup.classList.remove('active-popup'));
                darkOverlay.classList.add('active');
                darkOverlay.setAttribute('aria-hidden', 'false');
                document.body.classList.add('locked-screen');
                targetPopup.classList.add('active-popup');
            }
        });
    });

    closeButtons.forEach((btn) => {
        btn.addEventListener('click', closeAllSkillPopups);
    });

    if (darkOverlay) {
        darkOverlay.addEventListener('click', (e) => {
            if (e.target === darkOverlay) {
                closeAllSkillPopups();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && darkOverlay && darkOverlay.classList.contains('active')) {
            closeAllSkillPopups();
        }
    });

    // --- 5. CONTACT FORM SUBMISSION WITH INLINE FEEDBACK ---
    const contactForm = document.getElementById('contact-form');
    const sendBtn = document.getElementById('send-button');
    const formStatus = document.getElementById('form-status');

    function showFormStatus(message, type) {
        if (!formStatus) return;
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
    }

    if (contactForm && sendBtn) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const blockedDomains = [
                'tempmail.com', 'throwaway.email', 'mailinator.com', 'guerrillamail.com',
                'yopmail.com', 'sharklasers.com', 'trashmail.com', 'dispostable.com',
                'maildrop.cc', 'spam4.me', 'fakeinbox.com', 'temp-mail.org',
                '10minutemail.com', 'getnada.com', 'discard.email'
            ];

            const emailInput = contactForm.querySelector('input[name="user_email"]').value.trim();
            const emailDomain = emailInput.split('@')[1]?.toLowerCase();

            if (!emailDomain || blockedDomains.includes(emailDomain)) {
                showFormStatus('Please use a valid, permanent email address.', 'error');
                return;
            }

            const btnText = sendBtn.querySelector('span');
            sendBtn.disabled = true;
            if (btnText) btnText.textContent = 'SENDING...';
            if (formStatus) {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }

            const formData = {
                user_name: contactForm.querySelector('input[name="user_name"]').value.trim(),
                user_email: emailInput,
                user_phone: contactForm.querySelector('input[name="user_phone"]').value.trim(),
                subject: contactForm.querySelector('input[name="subject"]').value.trim(),
                message: contactForm.querySelector('textarea[name="message"]').value.trim()
            };

            fetch('/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    showFormStatus('Message sent successfully! Thank you for reaching out.', 'success');
                    contactForm.reset();
                } else {
                    showFormStatus(data.message || 'Server error: Could not send message.', 'error');
                }
            })
            .catch(() => {
                showFormStatus('Unable to reach the server right now. Please email moganjana711@gmail.com directly.', 'error');
            })
            .finally(() => {
                sendBtn.disabled = false;
                if (btnText) btnText.textContent = 'SEND MESSAGE';
            });
        });
    }

    // --- 6. UNIFIED SCROLL REVEAL ---
    const revealItems = document.querySelectorAll('.reveal-item');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    // --- 7. FREELANCING CARD SPOTLIGHT & SUBTLE 3D TILT ---
    if (window.matchMedia('(hover: hover)').matches) {
        const freelanceCards = document.querySelectorAll('.freelance-card');
        freelanceCards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);

                const rotateY = ((x / rect.width) - 0.5) * 6;
                const rotateX = ((y / rect.height) - 0.5) * -6;
                card.style.transitionDelay = '0s';
                card.style.transitionDuration = '0.12s';
                card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.015)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transitionDelay = '0s';
                card.style.transitionDuration = '0.35s';
                card.style.transform = '';
            });
        });
    }

    // --- 8. KPP SILKS & SAREES "STAY TUNED" BUTTON FEEDBACK ---
    const stayTunedBtn = document.getElementById('kpp-stay-tuned-btn');
    if (stayTunedBtn) {
        const label = stayTunedBtn.querySelector('span');
        let resetTimer = null;

        stayTunedBtn.addEventListener('click', () => {
            stayTunedBtn.classList.remove('pulse-feedback');
            void stayTunedBtn.offsetWidth;
            stayTunedBtn.classList.add('pulse-feedback');

            if (label) {
                label.textContent = 'Launching Soon — Stay Tuned!';
                clearTimeout(resetTimer);
                resetTimer = setTimeout(() => {
                    label.textContent = 'Stay Tuned';
                }, 2200);
            }
        });
    }
});
