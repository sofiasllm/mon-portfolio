/* ═══════════════════════════════════════════════════════════
   Main — scroll-reveal, nav dots, skill bars, year
   ═══════════════════════════════════════════════════════════ */
(function () {
    "use strict";

    /* ── Year ── */
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ── Scroll-reveal (IntersectionObserver) ── */
    const reveals = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.15 }
    );

    reveals.forEach((el) => revealObserver.observe(el));

    /* ── Skill bars animation ── */
    const skillBars = document.querySelectorAll(".skill-bar");

    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const level = entry.target.getAttribute("data-level") || 0;
                    entry.target.style.width = level + "%";
                }
            });
        },
        { threshold: 0.3 }
    );

    skillBars.forEach((bar) => skillObserver.observe(bar));

    /* ── Nav links — highlight on scroll ── */
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll(".section");
    const header = document.querySelector(".site-header");

    function updateNav() {
        let current = "";
        sections.forEach((section) => {
            const top = section.offsetTop - window.innerHeight * 0.4;
            if (window.scrollY >= top) current = section.id;
        });

        links.forEach((link) => {
            link.classList.toggle("active", link.dataset.target === current);
        });

        if (header) {
            if (window.scrollY > 60) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
    }

    window.addEventListener("scroll", updateNav, { passive: true });
    updateNav();

    /* ── Nav link click → smooth scroll ── */
    links.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const target = document.getElementById(link.dataset.target);
            if (target) target.scrollIntoView({ behavior: "smooth" });
        });
    });

    /* ── Cursor Glow ── */
    const cursorGlow = document.querySelector('.cursor-glow');
    if (cursorGlow) {
        window.addEventListener('mousemove', (e) => {
            // Using transform for optimal paint-free performance
            // center of 600px is 300px
            cursorGlow.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
        });
    }
})();
