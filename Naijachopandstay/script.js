// SLIDESHOW - AUTO + DOTS

let current = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    current = index;
    slides.forEach((s, i) => {
        s.classList.toggle('active', i === index);
        dots[i].classList.toggle('active', i === index);
    });
}

// Auto change every 4 seconds
setInterval(() => {
    let next = (current + 1) % slides.length;
    showSlide(next);
}, 4000);

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// WORK WITH ME FORM - SEND TO EMAIL

const workForm = document.getElementById('workForm');

if (workForm) {
    workForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('fName').value;
        const email = document.getElementById('fEmail').value;
        const type = document.getElementById('fType').value;
        const message = document.getElementById('fMessage').value;

        const subject = "New Project / Idea - " + type + " - From " + name;
        const body = "Hello OLUWATOSIN,\n\nMy Name: " + name + "\nMy Email: " + email + "\nProject Type: " + type + "\n\nMy Project / Idea:\n" + message + "\n\nI would like us to work together. Please reply to me.";

        // Open email app to send to tosinamusan93@gmail.com
        window.location.href = "mailto:tosinamusan93@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

        alert("Thank you " + name + "! Your email app will open now to send your project / idea to tosinamusan93@gmail.com");
    });
}

console.log("OLUWATOSIN - Massive Project Coming Soon loaded");