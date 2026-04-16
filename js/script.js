// Update copyright year automatically
document.getElementById('year').textContent = new Date().getFullYear();

// Live Clock and Greeting
function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    const clockElement = document.getElementById('clock');
    if (clockElement) {
        clockElement.textContent = timeString;
    }
    
    // Greeting message based on time of day
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        const hour = now.getHours();
        if (hour < 12) greetingElement.textContent = '🌅 Good morning! Have a wonderful day!';
        else if (hour < 18) greetingElement.textContent = '☀️ Good afternoon! Keep learning!';
        else greetingElement.textContent = '🌙 Good evening! Time to relax and code.';
    }
}

// Update clock every second
setInterval(updateClock, 1000);
updateClock();

// Fun Facts array for index page
const funFacts = [
    "Did you know? GitHub Pages hosts over 2 million websites!",
    "The first website ever is still online: info.cern.ch",
    "You can use your own domain with GitHub Pages for free.",
    "JavaScript was created in just 10 days!",
    "CSS was first proposed in 1994."
];

const funFactBtn = document.getElementById('funFactBtn');
const funFactDisplay = document.getElementById('funFactDisplay');

if (funFactBtn && funFactDisplay) {
    funFactBtn.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * funFacts.length);
        funFactDisplay.textContent = funFacts[randomIndex];
        funFactDisplay.style.animation = 'none';
        setTimeout(() => funFactDisplay.style.animation = null, 10);
    });
}

// Contact Form Handling (demo, no actual backend)
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (name && email && message) {
            formFeedback.innerHTML = `✅ Thanks ${name}! Your message has been sent (demo). I'll get back to you soon.`;
            formFeedback.style.color = '#27ae60';
            contactForm.reset();
        } else {
            formFeedback.innerHTML = '⚠️ Please fill in all fields before sending.';
            formFeedback.style.color = '#e74c3c';
        }
        
        // Auto clear feedback after 5 seconds
        setTimeout(() => {
            if (formFeedback) formFeedback.innerHTML = '';
        }, 5000);
    });
}

// Simple console message for learning
console.log('🚀 Website loaded! Ready for GitHub deployment.');
