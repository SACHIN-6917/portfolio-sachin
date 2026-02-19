// ============================================================
// SACHIN VELU — script.js
// Graffico × Shane Sayers Style
// Lenis · GSAP · IntersectionObserver · Interactive Particles
// ============================================================

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────
// 1. LOADER
// ─────────────────────────────────────────────
const loader = document.getElementById('loader');
const ldFill = document.getElementById('ld-fill');
const ldNum = document.getElementById('ld-num');

let p = 0;
const ldTimer = setInterval(() => {
    p += Math.random() * 14 + 2;
    if (p >= 100) { p = 100; clearInterval(ldTimer); }
    ldNum.textContent = Math.floor(p);
    ldFill.style.width = p + '%';
    if (p === 100) setTimeout(() => {
        loader.classList.add('done');
        heroReveal();
    }, 350);
}, 60);

// ─────────────────────────────────────────────
// 2. LENIS SMOOTH SCROLL
// ─────────────────────────────────────────────
const lenis = new Lenis({
    duration: 1.3,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    mouseMultiplier: 1.0,
    touchMultiplier: 1.8,
});
(function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// Anchor smooth scroll
document.querySelectorAll('[data-s]').forEach(a => {
    a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (!href?.startsWith('#')) return;
        const el = document.querySelector(href);
        if (el) { e.preventDefault(); lenis.scrollTo(el, { duration: 1.8, offset: -72 }); }
    });
});

// ─────────────────────────────────────────────
// 3. CURSOR
// ─────────────────────────────────────────────
if (window.matchMedia('(hover:hover)').matches) {
    const dot = document.getElementById('c-dot');
    const ring = document.getElementById('c-ring');
    let mx = -200, my = -200, rx = -200, ry = -200;

    document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    (function loop() {
        rx += (mx - rx) * 0.11; ry += (my - ry) * 0.11;
        ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
        requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a,button,.bc,.vc-card,.proj,.c-link,.c-form,.btn-primary,.btn-ghost').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('on'));
        el.addEventListener('mouseleave', () => ring.classList.remove('on'));
    });
}

// ─────────────────────────────────────────────
// 4. STICKY HEADER + ACTIVE NAV
// ─────────────────────────────────────────────
const hdr = document.getElementById('hdr');
const nls = document.querySelectorAll('.nl');
const sects = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    hdr.classList.toggle('stuck', window.scrollY > 50);
    let cur = '';
    sects.forEach(s => { if (window.scrollY >= s.offsetTop - 150) cur = s.id; });
    nls.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + cur));
}, { passive: true });

// ─────────────────────────────────────────────
// 5. HAMBURGER
// ─────────────────────────────────────────────
const ham = document.getElementById('ham');
const mobN = document.getElementById('mob-nav');
ham.addEventListener('click', () => {
    const o = mobN.classList.toggle('open');
    ham.classList.toggle('open', o);
});
mobN.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobN.classList.remove('open'); ham.classList.remove('open');
}));

// ─────────────────────────────────────────────
// 6. HERO REVEAL (Joffrey/Graffico style)
// ─────────────────────────────────────────────
function heroReveal() {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    // Hero H1 slides up
    tl.to('#hero-h1', { y: '0%', duration: 1.3, delay: 0.05 })

        // Badge
        .to('#hbadge', { opacity: 1, y: 0, duration: 0.7 }, '-=0.8')

        // Sub, tags, personal, cta stagger
        .to(['#hero-sub', '#hero-tags', '#hero-personal', '#hero-cta'], {
            opacity: 1, y: 0, duration: 0.75, stagger: 0.12
        }, '-=0.4')

        // Scroll circle fades in last
        .to('#scroll-cta', { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }, '-=0.2');
}

// Ensure journey section reveal
document.querySelectorAll('.j-item').forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            once: true
        },
        x: -40,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
    });
});

// ─────────────────────────────────────────────
// 7. SCROLL REVEAL — IntersectionObserver
// ─────────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        revealObs.unobserve(e.target);
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.r').forEach(el => revealObs.observe(el));

// Skill bars
const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        const bar = e.target.querySelector('.sk-bar');
        if (bar) setTimeout(() => { bar.style.width = e.target.dataset.p + '%'; }, 200);
        skillObs.unobserve(e.target);
    });
}, { threshold: 0.4 });
document.querySelectorAll('.sk').forEach(el => skillObs.observe(el));

// ─────────────────────────────────────────────
// 8. GSAP SCROLL EXTRAS
// ─────────────────────────────────────────────
// About image wipe
gsap.from('.about-img-box', {
    scrollTrigger: { trigger: '#about', start: 'top 80%', once: true },
    clipPath: 'inset(0 100% 0 0)', duration: 1.3, ease: 'power4.inOut',
});

// Float pill pop
gsap.from('.float-pill', {
    scrollTrigger: { trigger: '#about', start: 'top 65%', once: true },
    scale: 0.7, opacity: 0, duration: 0.9, delay: 0.5, ease: 'back.out(2)',
});

// Vision quote big text
gsap.from('.q-text', {
    scrollTrigger: { trigger: '#vision', start: 'top 80%', once: true },
    y: 40, opacity: 0, duration: 1.1, ease: 'power3.out',
});

// Journey line growth
gsap.from('.journey-line', {
    scrollTrigger: {
        trigger: '.journey-wrap',
        start: 'top 80%',
        end: 'bottom 80%',
        scrub: true
    },
    scaleY: 0,
    transformOrigin: 'top'
});

// Project items stagger
document.querySelectorAll('.proj').forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: { trigger: item, start: 'top 88%', once: true },
        y: 30, opacity: 0, duration: 0.85, delay: i * 0.06, ease: 'power3.out',
    });
});

// Testimonial slide
gsap.from('.testi-card', {
    scrollTrigger: { trigger: '.testi-sec', start: 'top 80%', once: true },
    y: 40, opacity: 0, duration: 1, ease: 'power3.out',
});

// Contact form
gsap.from('.c-form', {
    scrollTrigger: { trigger: '#contact', start: 'top 80%', once: true },
    x: 36, opacity: 0, duration: 1, ease: 'power3.out',
});

// ─────────────────────────────────────────────
// 9. BENTO / CARD 3D TILT
// ─────────────────────────────────────────────
document.querySelectorAll('.bc,.vc-card,.proj-img').forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const y = ((e.clientY - r.top) / r.height - 0.5) * 8;
        card.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// ─────────────────────────────────────────────
// 10. TYPEWRITER HERO SUB
// ─────────────────────────────────────────────
(function typewriter() {
    const el = document.getElementById('hero-sub');
    if (!el) return;
    const phrases = [
        'Building Digital Ecosystems with Design',
        'Transforming Visions into Digital Reality.',
        'Full Stack Developer & UI Designer.',
        'Code · Design · Lead.',
    ];
    let pi = 0, ci = 0, del = false;
    function tick() {
        const ph = phrases[pi];
        el.textContent = del ? ph.slice(0, ci - 1) : ph.slice(0, ci + 1);
        del ? ci-- : ci++;
        let w = del ? 48 : 105;
        if (!del && ci === ph.length) { del = true; w = 2600; }
        else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; w = 500; }
        setTimeout(tick, w);
    }
    // Start after hero reveal
    setTimeout(tick, 2200);
})();

// ─────────────────────────────────────────────
// 11. SCROLL CTA — scrolls to about on click
// ─────────────────────────────────────────────
document.getElementById('scroll-cta')?.addEventListener('click', () => {
    lenis.scrollTo('#about', { duration: 1.8, offset: -72 });
});

// ─────────────────────────────────────────────
// 12. CONTACT FORM
// ─────────────────────────────────────────────
document.getElementById('cf')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type=submit]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>SENT ✓</span>';
    btn.style.background = 'var(--green)'; btn.style.color = 'var(--text)';
    gsap.from(btn, { scale: 0.95, duration: 0.35, ease: 'back.out(2)' });
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.style.color = ''; this.reset(); }, 3200);
});

// ─────────────────────────────────────────────
// 13. SCROLL TO TOP
// ─────────────────────────────────────────────
document.getElementById('top-btn')?.addEventListener('click', () => lenis.scrollTo('#hero', { duration: 2 }));
