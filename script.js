particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80 },
        "color": { "value": "#2dd4bf" },
        "line_linked": { "enable": true, "color": "#2dd4bf" }
    }
});

// Smooth Scroll Logic
document.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});