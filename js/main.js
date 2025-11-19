// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Hero Animations
const tl = gsap.timeline();

tl.from(".navbar", {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
})
.from(".hero-title", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
}, "-=0.5")
.from(".hero-subtitle", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
}, "-=0.6")
.from(".btn-primary", {
    scale: 0.8,
    opacity: 0,
    duration: 0.5,
    ease: "back.out(1.7)"
}, "-=0.4");

// Featured Section Animation
gsap.from(".section-title", {
    scrollTrigger: {
        trigger: ".featured",
        start: "top 80%",
    },
    x: -50,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
});

gsap.from(".game-card", {
    scrollTrigger: {
        trigger: ".featured-grid",
        start: "top 75%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out"
});

// Categories Animation
gsap.from(".category-item", {
    scrollTrigger: {
        trigger: ".categories",
        start: "top 85%",
    },
    scale: 0,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: "back.out(1.7)"
});

// Hover effects for cards (Parallax tilt effect could be added here for extra polish)
const cards = document.querySelectorAll('.game-card');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Simple subtle movement for internal elements if desired
        // For now, CSS handles the main hover scale
    });
});
