/* ═══════════════════════════════════════════════════════════
   Immersive particle network — reacts to mouse movement
   ═══════════════════════════════════════════════════════════ */
(function () {
    "use strict";

    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const glow = document.querySelector(".cursor-glow");

    const pointer = { x: -9999, y: -9999 };
    const config = {
        count: 110,
        linkDist: 140,
        mouseRadius: 200,
        mouseForce: 1.4,
        baseSpeed: 0.35,
        color: { r: 0, g: 255, b: 255 },      // neon cyan
        colorAlt: { r: 191, g: 0, b: 255 },    // neon violet
    };

    let particles = [];
    let w, h;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }

    class Particle {
        constructor(initial) {
            this.x = initial ? Math.random() * w : (Math.random() < 0.5 ? -10 : w + 10);
            this.y = Math.random() * h;
            this.vx = (Math.random() - 0.5) * config.baseSpeed;
            this.vy = (Math.random() - 0.5) * config.baseSpeed;
            this.r = Math.random() * 1.8 + 0.5;
            this.alpha = Math.random() * 0.55 + 0.2;
            this.hue = Math.random(); // blend between accent & cyan
        }

        update() {
            const dx = pointer.x - this.x;
            const dy = pointer.y - this.y;
            const dist = Math.hypot(dx, dy);

            if (dist < config.mouseRadius && dist > 0) {
                const force = ((config.mouseRadius - dist) / config.mouseRadius) * config.mouseForce;
                this.vx -= (dx / dist) * force * 0.06;
                this.vy -= (dy / dist) * force * 0.06;
            }

            // damping
            this.vx *= 0.995;
            this.vy *= 0.995;

            this.x += this.vx;
            this.y += this.vy;

            // wrap edges
            if (this.x < -30) this.x = w + 20;
            if (this.x > w + 30) this.x = -20;
            if (this.y < -30) this.y = h + 20;
            if (this.y > h + 30) this.y = -20;
        }

        draw() {
            const c = config.color;
            const ca = config.colorAlt;
            const t = this.hue;
            const r = Math.round(c.r + (ca.r - c.r) * t);
            const g = Math.round(c.g + (ca.g - c.g) * t);
            const b = Math.round(c.b + (ca.b - c.b) * t);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${r},${g},${b},${this.alpha})`;
            ctx.fill();
        }
    }

    function init() {
        particles = [];
        for (let i = 0; i < config.count; i++) particles.push(new Particle(true));
    }

    function drawLinks() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = dx * dx + dy * dy; // squared for perf
                if (dist < config.linkDist * config.linkDist) {
                    const opacity = (1 - Math.sqrt(dist) / config.linkDist) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0,255,255,${opacity})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        }
    }

    function frame() {
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) { p.update(); p.draw(); }
        drawLinks();
        requestAnimationFrame(frame);
    }

    window.addEventListener("resize", () => { resize(); init(); });
    window.addEventListener("mousemove", (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        if (glow) glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    window.addEventListener("mouseout", () => { pointer.x = -9999; pointer.y = -9999; });

    resize();
    init();
    frame();
})();
