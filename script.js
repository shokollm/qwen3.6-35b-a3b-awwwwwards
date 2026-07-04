document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lenis (Smooth Scroll)
    const lenis = new Lenis();
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. Custom Cursor
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX - 16,
            y: e.clientY - 16,
            duration: 0.1
        });
        gsap.to(follower, {
            x: e.clientX - 4,
            y: e.clientY - 4,
            duration: 0.3
        });
    });

    // Cursor interaction with links/buttons
    const interactiveElements = document.querySelectorAll('a, button, .project-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 2, borderColor: '#bc13fe', duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, borderColor: '#00f3ff', duration: 0.3 });
        });
    });

    // 3. Preloader Animation
    const tl = gsap.timeline();

    tl.to("#loader-bar", {
        width: "100%",
        duration: 2,
        ease: "power4.inOut"
    })
    .to("#preloader", {
        yPercent: -100,
        duration: 1,
        ease: "expo.inOut"
    })
    .from("#hero-sub", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.5")
    .from("#hero-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out"
    }, "-=0.6")
    .from("#hero-desc", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.8")
    .from("#hero-cta", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, "-=0.6");

    // 4. Scroll Animations (GSAP ScrollTrigger)
    gsap.registerPlugin(ScrollTrigger);

    // Project Cards Reveal
    gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
            delay: i * 0.2
        });
    });

    // About Section Reveal
    gsap.from("#about h3", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 70%"
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from("#about p", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 75%"
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.3
    });

    // Parallax effect on project images
    gsap.utils.toArray('.project-card img').forEach(img => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            },
            scale: 1.3,
            y: -20
        });
    });

    // Smoothly handle navigation link clicks (Lenis)
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            lenis.scrollTo(targetElement);
        });
    });
});
