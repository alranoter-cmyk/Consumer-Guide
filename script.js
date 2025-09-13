document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('main section');
    const navLinks = document.querySelectorAll('nav a');

    function activateNavLink() {
        let index = sections.length;

        while(--index && window.scrollY + 150 < sections[index].offsetTop) {}

        navLinks.forEach((link) => link.classList.remove('active'));
        if(navLinks[index]) {
            navLinks[index].classList.add('active');
        }
    }

    activateNavLink();
    window.addEventListener('scroll', activateNavLink);

    // Fade in sections on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(30px)';
        observer.observe(section);
    });

    // Set current year in footer
    const yearSpan = document.getElementById('currentYear');
    if(yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }
});
