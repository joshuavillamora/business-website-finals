const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar')

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    sidebar.classList.toggle('active');
})

const heroImage = document.getElementById('hero-image');
const contactsSection = document.getElementById('contacts-section');

if (heroImage) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            heroImage.classList.toggle('full', entry.isIntersecting);
        });
    }, { 
        threshold: 0.4 // triggers when 60% of hero section is visible  
    });

    observer.observe(heroImage);
}

// Operating Hours: Highlight today's row dynamically
const todayIndex = new Date().getDay(); // 0: Sunday, 1: Monday, ..., 6: Saturday
const hoursRows = document.querySelectorAll('.hours-table tbody tr');
if (hoursRows.length > 0) {
    hoursRows.forEach(row => {
        row.classList.remove('today-highlight');
        if (parseInt(row.getAttribute('data-day')) === todayIndex) {
            row.classList.add('today-highlight');
        }
    });
}

// Contact/Reservation Form Handling
const contactForm = document.getElementById('contact-form');
const topicSelect = document.getElementById('topic');
const partySizeGroup = document.getElementById('party-size-group');

function updateReservationFields() {
    if (!topicSelect || !partySizeGroup) return;
    if (topicSelect.value === 'reservation') {
        partySizeGroup.style.display = 'flex';
    } else {
        partySizeGroup.style.display = 'none';
    }
}

if (topicSelect) {
    topicSelect.addEventListener('change', updateReservationFields);
    updateReservationFields();
}

if (contactForm) {
    // Set minimum date to today so users cannot book in the past
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const todayStr = new Date().toISOString().split('T')[0];
        dateInput.min = todayStr;
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const alertBox = document.getElementById('form-alert');
        const nameInput = document.getElementById('name');
        const dateInput = document.getElementById('date');
        const partySizeInput = document.getElementById('party-size');
        const name = nameInput ? nameInput.value.trim() : 'Guest';
        const topic = topicSelect ? topicSelect.options[topicSelect.selectedIndex].text : 'Inquiry';

        let details = `Your request for <em>"${topic}"</em> has been received.`;
        if (topicSelect && topicSelect.value === 'reservation') {
            const dateVal = dateInput && dateInput.value ? dateInput.value : '';
            const partySizeVal = partySizeInput ? partySizeInput.value : '2';
            details = `Your table reservation for <strong>${partySizeVal} guest(s)</strong>${dateVal ? ` on <strong>${dateVal}</strong>` : ''} has been received.`;
        }

        if (alertBox) {
            alertBox.className = 'form-alert success';
            alertBox.style.display = 'block';
            alertBox.innerHTML = `<strong>Thank you, ${name}!</strong> ${details} We will get back to you shortly.`;
            alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        contactForm.reset();
        updateReservationFields();
    });
}

// Customer Feedback Form Handling
const feedbackForm = document.getElementById('feedback-form');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const alertBox = document.getElementById('feedback-alert');
        const nameInput = document.getElementById('feedback-name');
        const name = nameInput ? nameInput.value.trim() : 'Valued Guest';

        if (alertBox) {
            alertBox.className = 'form-alert success';
            alertBox.style.display = 'block';
            alertBox.innerHTML = `<strong>Thank you, ${name}!</strong> We truly appreciate your feedback and hope to see you again soon at Centrale by Kucho.`;
            alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        feedbackForm.reset();
    });
}
