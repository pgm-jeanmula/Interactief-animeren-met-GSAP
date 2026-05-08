gsap.registerPlugin(ScrollTrigger);

gsap.to(".box", {
  x: 200,
  duration: 1,
  ease: "power2.out"
});

gsap.from(".items .item", {
  y: 50,
  opacity: 0,
  duration: 0.6,
  stagger: 0.2
});

const tl = gsap.timeline({
  repeat: -1,
  yoyo: true
});

tl.to(".timeline-box", { x: 200, duration: 1 })
  .to(".timeline-box", { y: 100, duration: 1 })
  .to(".timeline-box", { x: 0, duration: 1 })
  .to(".timeline-box", { y: 0, duration: 1 });

const dropdownTl = gsap.timeline({ paused: true });

dropdownTl.to(".dropdown", {
  height: "auto",
  opacity: 1,
  duration: 0.4
});

document.querySelector(".toggle").addEventListener("click", () => {
  dropdownTl.reversed() ? dropdownTl.play() : dropdownTl.reverse();
});

dropdownTl.reverse();

gsap.utils.toArray(".scroll-grid .item").forEach((item, index) => {
  gsap.from(item, {
    x: index % 2 === 0 ? -100 : 100,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: item,
      start: "top 80%"
    }
  });
});

gsap.to(".arrow", {
  y: 15,
  duration: 0.6,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut"
});

gsap.to(".horizontal-track", {
  xPercent: -200,
  ease: "none",
  scrollTrigger: {
    trigger: ".horizontal",
    pin: true,
    scrub: true,
    end: "+=2000"
  }
});

const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
  header.addEventListener("click", () => {
    const content = header.nextElementSibling;

    // Sluit alle andere
    document.querySelectorAll(".accordion-content").forEach(item => {
      if (item !== content) {
        gsap.to(item, { height: 0, duration: 0.3 });
      }
    });

    // Toggle huidige
    const isOpen = content.offsetHeight > 0;

    gsap.to(content, {
      height: isOpen ? 0 : content.scrollHeight,
      duration: 0.3
    });
  });
});

const modal = document.querySelector(".modal");
const openModal = document.querySelector(".open-modal");
const closeModal = document.querySelector(".close-modal");

openModal.addEventListener("click", () => {
  modal.showModal();
  closeModal.focus();
});

closeModal.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("keydown", e => {
  if (e.key === "Tab") {
    e.preventDefault();
  }
});

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll) {
    gsap.to(".navbar", { y: -80, duration: 0.3 });
  } else {
    gsap.to(".navbar", { y: 0, duration: 0.3 });
  }

  lastScroll = currentScroll;
});