// Step 1: Get all elements with class "mainbox"
var boxes = document.querySelectorAll('.mainbox');

// Step 2: Go through each box one by one
boxes.forEach(function(box) {

    // Step 3: When the box is clicked
    box.addEventListener('click', function() {

        // Step 4: Find the parent and add/remove "active" class
        box.parentElement.classList.toggle('active');

    });

});


// Grab the Buttons
var btnAcademic = document.querySelector('.academic');
var btnDevops = document.querySelector('.devops');

// Grab the Containers
var containerAcademic = document.getElementById('academic-container');
var containerDevops = document.getElementById('devops-container');

// Listen for clicks on the Academic Button
btnAcademic.addEventListener('click', () => {
    // 1. Show Academic, Hide DevOps
    containerAcademic.classList.remove('hidden');
    containerDevops.classList.add('hidden');
    
    // 2. Change button colors (Moves the 'active' class)
    btnAcademic.classList.add('active');
    btnDevops.classList.remove('active');
});

// Listen for clicks on the DevOps Button
btnDevops.addEventListener('click', () => {
    // 1. Show DevOps, Hide Academic
    containerDevops.classList.remove('hidden');
    containerAcademic.classList.add('hidden');
    
    // 2. Change button colors (Moves the 'active' class)
    btnDevops.classList.add('active');
    btnAcademic.classList.remove('active');
});

// Force the Academic button to "click" itself the moment the page loads
btnAcademic.click();

// --- SMART STICKY NAVBAR LOGIC ---

let lastScrollTop = 0; // Keeps track of where you were
var navbar = document.querySelector('.options'); // Grabs your navbar

window.addEventListener('scroll', function() {
    // Get the current scroll position
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
    navbar.style.transform = "translateY(-100%)";
    } else {
        navbar.style.transform = "translateY(0)";
    }
    
    // Update the last position for the next movement
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; 
});

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const btn = document.getElementById('send-button');

    // Block disposable/spam email domains
    const blockedDomains = [
        'tempmail.com', 'throwaway.email', 'mailinator.com', 'guerrillamail.com',
        'yopmail.com', 'sharklasers.com', 'trashmail.com', 'dispostable.com',
        'maildrop.cc', 'spam4.me', 'fakeinbox.com', 'temp-mail.org',
        '10minutemail.com', 'getnada.com', 'discard.email'
    ];

    const emailInput = document.querySelector('input[name="user_email"]').value.trim();
    const emailDomain = emailInput.split('@')[1]?.toLowerCase();

    if (!emailDomain || blockedDomains.includes(emailDomain)) {
        alert('Please use a valid, permanent email address.');
        return;
    }

    btn.innerText = 'Sending...';

    // 1. Package the data exactly how Python expects it
    const formData = {
        user_name: document.querySelector('input[name="user_name"]').value,
        user_email: document.querySelector('input[name="user_email"]').value,
        user_phone: document.querySelector('input[name="user_phone"]').value,
        message: document.querySelector('textarea[name="message"]').value
    };

    // 2. Send the data to your local Python server
    fetch('/send-email', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        // 3. Handle the response from Python
        if (data.status === 'success') {
            alert('Message Sent Successfully!');
            document.getElementById('contact-form').reset();
        } else {
            alert('Server error: Could not send message.');
        }
    })
    .catch(error => {
        alert('Could not connect to the backend server. Is Python running?');
    })
    .finally(() => {
        btn.innerText = 'SEND';
    });
});


// animating the frame here
document.addEventListener("DOMContentLoaded", function() {

    // Check if the animation has already played before
    if (localStorage.getItem('introAnimated')) {
        // Already played — just make all elements visible immediately, no animation
        document.querySelectorAll('.intro a, .photo').forEach((el) => {
            el.style.opacity = '1';
            el.style.transform = 'none';
            el.style.animation = 'none';
        });
        return; // Stop here, don't set up the observer
    }

    // First time visit — run the animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.intro a, .photo');
    animatedElements.forEach((el) => observer.observe(el));

    // Mark as played so it never runs again
    localStorage.setItem('introAnimated', 'true');
});



// Grab the elements
const skillBoxes = document.querySelectorAll('.skillsinnerbox');
const darkOverlay = document.getElementById('dark-overlay');
const allPopups = document.querySelectorAll('.skill-popup');
const body = document.body;

// 1. Loop through every skill box on the page
skillBoxes.forEach(box => {
    box.addEventListener('click', () => {
        // Find out which skill was clicked (e.g., "maven")
        const targetSkill = box.getAttribute('data-target');
        
        // If it has a target, open the overlay and the specific popup
        if (targetSkill) {
            darkOverlay.classList.add('active');
            body.classList.add('locked-screen');
            
            // Find the matching popup (e.g., "popup-maven") and show it
            const targetPopup = document.getElementById(`popup-${targetSkill}`);
            if (targetPopup) {
                targetPopup.classList.add('active-popup');
            }
        }
    });
});

// 2. When the dark screen is clicked: Hide overlay and ALL popups
darkOverlay.addEventListener('click', (e) => {
    // This makes sure clicking inside the white box doesn't close it!
    if (e.target === darkOverlay) {
        darkOverlay.classList.remove('active');
        body.classList.remove('locked-screen');
        
        // Hide all popups so the next one opens clean
        allPopups.forEach(popup => {
            popup.classList.remove('active-popup');
        });
    }
});

// --- FREELANCING SECTION: SCROLL REVEAL & INTERACTIVE ANIMATIONS ---
document.addEventListener('DOMContentLoaded', () => {
    const revealItems = document.querySelectorAll('.reveal-item');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealItems.forEach(item => revealObserver.observe(item));
    } else {
        revealItems.forEach(item => item.classList.add('is-visible'));
    }

    // Cursor spotlight glow & subtle 3D tilt on desktop hover
    if (window.matchMedia('(hover: hover)').matches) {
        const freelanceCards = document.querySelectorAll('.freelance-card');
        freelanceCards.forEach(card => {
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
                card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.015)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transitionDelay = '0s';
                card.style.transitionDuration = '0.35s';
                card.style.transform = '';
            });
        });
    }

    // Interactive feedback for KPP Silks & Sarees "Stay Tuned" button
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


