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
        const topicSelect = document.getElementById('topic');
        const name = nameInput ? nameInput.value.trim() : 'Guest';
        const topic = topicSelect ? topicSelect.options[topicSelect.selectedIndex].text : 'Inquiry';

        if (alertBox) {
            alertBox.className = 'form-alert success';
            alertBox.style.display = 'block';
            alertBox.innerHTML = `<strong>Thank you, ${name}!</strong> Your request for <em>"${topic}"</em> has been received. We will get back to you shortly.`;
            alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        contactForm.reset();
    });
}
