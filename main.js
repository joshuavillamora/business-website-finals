const heroImage = document.getElementById('hero-image');
const contactsSection = document.getElementById('contacts-section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        heroImage.classList.toggle('full', entry.isIntersecting);
    });
}, { 
    threshold: 0.4 // triggers when 60% of hero section is visible  
});

observer.observe(heroImage);