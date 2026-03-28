import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScene } from './scene';

gsap.registerPlugin(ScrollTrigger);

// Initialize 3D Scene
initScene();

// Navigation Scroll Effect
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('bg-black/80', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'py-3');
    nav.classList.remove('bg-transparent', 'py-4');
  } else {
    nav.classList.remove('bg-black/80', 'backdrop-blur-xl', 'border-b', 'border-white/10', 'py-3');
    nav.classList.add('bg-transparent', 'py-4');
  }
});

// Mobile Menu
const menuBtn = document.querySelector('#menu-btn');
const mobileMenu = document.querySelector('#mobile-menu');
const closeBtn = document.querySelector('#close-btn');

menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.remove('translate-x-full');
});

closeBtn?.addEventListener('click', () => {
  mobileMenu.classList.add('translate-x-full');
});

// GSAP Animations
// Split Text Utility
function splitText(selector) {
  const element = document.querySelector(selector);
  if (!element) return;
  const text = element.innerText;
  element.innerHTML = text.split('').map(char => 
    `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`
  ).join('');
  return element.querySelectorAll('span');
}

// Hero Section - Character Animation
const heroChars = splitText('.hero-title');
if (heroChars) {
  gsap.from(heroChars, {
    opacity: 0,
    y: 100,
    rotateX: -90,
    stagger: 0.02,
    duration: 1,
    ease: 'back.out(1.7)',
  });
  
  // Ensure hero title stays visible after animation
  gsap.to(heroChars, {
    opacity: 1,
    y: 0,
    rotateX: 0,
    delay: 1.2,
    duration: 0
  });
}

gsap.from('.hero-subtitle', {
  opacity: 0,
  filter: 'blur(10px)',
  y: 30,
  duration: 1.5,
  delay: 0.8,
  ease: 'power3.out'
});

// Skills Animation with Rotating Entrance
const skillTags = document.querySelectorAll('.skill-tag');
skillTags.forEach((tag, index) => {
  // Scroll-triggered rotating entrance
  gsap.from(tag, {
    opacity: 0,
    rotationY: 90,
    rotationX: -20,
    scale: 0.8,
    duration: 0.7,
    delay: index * 0.04,
    ease: 'back.out(1.5)',
    scrollTrigger: {
      trigger: tag,
      start: 'top 90%',
      once: true
    }
  });
  
  // Continuous subtle floating animation
  gsap.to(tag, {
    y: -8,
    duration: 3 + index * 0.15,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
    delay: index * 0.05
  });
  
  // Hover rotation effect
  tag.addEventListener('mouseenter', () => {
    gsap.to(tag, {
      rotationY: 10,
      rotationX: -5,
      duration: 0.4,
      ease: 'power2.out'
    });
  });
  
  tag.addEventListener('mouseleave', () => {
    gsap.to(tag, {
      rotationY: 0,
      rotationX: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)'
    });
  });
});

// Magnetic Buttons
const magneticBtns = document.querySelectorAll('.magnetic-btn');
magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)'
    });
  });
});

// Floating Animation for Skill Cards
gsap.to('.skill-card', {
  y: -15,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
  stagger: {
    each: 0.2,
    from: 'random'
  }
});

// Section Headers (Masked Reveal with Blur)
const headers = document.querySelectorAll('.section-header');
headers.forEach(header => {
  gsap.from(header, {
    scrollTrigger: {
      trigger: header,
      start: 'top 90%',
    },
    y: 50,
    opacity: 0,
    filter: 'blur(10px)',
    duration: 1.2,
    ease: 'power4.out'
  });
});

// Skill Progress Bars
const progressBars = document.querySelectorAll('.progress-bar');
progressBars.forEach(bar => {
  const width = bar.dataset.width;
  gsap.to(bar, {
    scrollTrigger: {
      trigger: bar,
      start: 'top 95%',
    },
    width: width,
    duration: 1.5,
    ease: 'power4.inOut'
  });
});

// Parallax Effects
gsap.to('.parallax-up', {
  scrollTrigger: {
    trigger: 'body',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1
  },
  y: -200
});

gsap.to('.parallax-down', {
  scrollTrigger: {
    trigger: 'body',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1
  },
  y: 200
});

// Experience Items (Slide in from side)
gsap.from('.experience-item', {
  scrollTrigger: {
    trigger: '#experience',
    start: 'top 70%',
  },
  opacity: 0,
  x: -100,
  filter: 'blur(10px)',
  stagger: 0.3,
  duration: 1.2,
  ease: 'power4.out'
});

// Project Cards (3D Tilt Reveal)
gsap.from('.project-card', {
  scrollTrigger: {
    trigger: '#projects',
    start: 'top 70%',
  },
  opacity: 0,
  rotationY: 45,
  rotationX: 15,
  z: -100,
  stagger: 0.2,
  duration: 1.5,
  ease: 'power4.out',
  overwrite: 'auto'
});

// Ensure project cards stay visible after animation
gsap.set('.project-card', {
  opacity: 1,
  rotationY: 0,
  rotationX: 0,
  z: 0,
  delay: 2
});
