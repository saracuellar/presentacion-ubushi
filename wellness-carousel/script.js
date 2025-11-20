import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis smooth scroll
const lenis = new Lenis();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// Hero Card Flip Animation
function initHeroCardAnimation() {
  const cardContainer = document.querySelector(".card-container");
  const heroHeader = document.querySelector(".hero-header h1");

  if (!cardContainer || !heroHeader) return;

  let isGapAnimationCompleted = false;
  let isFlipAnimationCompleted = false;

  const mm = gsap.matchMedia();

  mm.add("(max-width: 999px)", () => {
    document
      .querySelectorAll(".card, .card-container, .hero-header h1")
      .forEach((el) => (el.style = ""));
    return {};
  });

  mm.add("(min-width: 1000px)", () => {
    // Set initial states
    gsap.set(heroHeader, { y: 40, opacity: 0 });
    gsap.set(cardContainer, { gap: "0px", width: "75%" });
    gsap.set("#card-1", { borderRadius: "20px 0 0 20px" });
    gsap.set("#card-2", { borderRadius: "0px" });
    gsap.set("#card-3", { borderRadius: "0 20px 20px 0" });
    gsap.set(".card", { rotationY: 0, y: 0, rotationZ: 0 });

    // Create timeline for smooth bidirectional animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: `+=${window.innerHeight * 4}px`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
      },
    });

    // Header fade in (0-10% to 10-25%)
    tl.to(
      heroHeader,
      {
        y: 0,
        opacity: 1,
        duration: 0.15,
        ease: "power2.out",
      },
      0.1
    );

    // Card container width (0-25%)
    tl.to(
      cardContainer,
      {
        width: "60%",
        duration: 0.25,
        ease: "power2.out",
      },
      0
    );

    // Card separation (at 35%)
    tl.to(
      cardContainer,
      {
        gap: "20px",
        duration: 0.1,
        ease: "power2.out",
      },
      0.35
    );

    tl.to(
      "#card-1",
      {
        borderRadius: "20px",
        duration: 0.1,
        ease: "power2.out",
      },
      0.35
    );

    tl.to(
      "#card-2",
      {
        borderRadius: "20px",
        duration: 0.1,
        ease: "power2.out",
      },
      0.35
    );

    tl.to(
      "#card-3",
      {
        borderRadius: "20px",
        duration: 0.1,
        ease: "power2.out",
      },
      0.35
    );

    // Card flip animation (at 70%)
    tl.to(
      ".card",
      {
        rotationY: 180,
        duration: 0.2,
        ease: "power2.inOut",
        stagger: 0.03,
      },
      0.7
    );

    tl.to(
      "#card-1",
      {
        y: 30,
        duration: 0.2,
        ease: "power2.inOut",
      },
      0.7
    );

    tl.to(
      "#card-3",
      {
        y: 30,
        duration: 0.2,
        ease: "power2.inOut",
      },
      0.7
    );

    return () => {};
  });
}

// Sticky Cards Animation
function initStickyFeatures() {
  const stickyCards = document.querySelectorAll(".sticky-card");

  if (stickyCards.length === 0) return;

  stickyCards.forEach((card, index) => {
    // Pin all cards except the last one
    if (index < stickyCards.length - 1) {
      ScrollTrigger.create({
        trigger: card,
        start: "top top",
        endTrigger: stickyCards[stickyCards.length - 1],
        end: "top top",
        pin: true,
        pinSpacing: false,
      });
    }

    // Apply scale, rotation, and overlay effect when next card arrives
    if (index < stickyCards.length - 1) {
      ScrollTrigger.create({
        trigger: stickyCards[index + 1],
        start: "top bottom",
        end: "top top",
        onUpdate: (self) => {
          const progress = self.progress;
          const scale = 1 - progress * 0.25;
          const rotation = (index % 2 === 0 ? 5 : -5) * progress;
          const afterOpacity = progress;

          gsap.set(card, {
            scale: scale,
            rotation: rotation,
            "--after-opacity": afterOpacity,
          });
        },
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroCardAnimation();
  initStickyFeatures();

  // Handle resize
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      initHeroCardAnimation();
      initStickyFeatures();
    }, 250);
  });
});
