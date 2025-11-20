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
    gsap.set(cardContainer, { gap: "0px" });
    gsap.set("#card-1", { borderRadius: "20px 0 0 20px" });
    gsap.set("#card-2", { borderRadius: "0px" });
    gsap.set("#card-3", { borderRadius: "0 20px 20px 0" });
    gsap.set(".card", { rotationY: 0, y: 0, rotationZ: 0 });

    ScrollTrigger.create({
      trigger: ".hero-section",
      start: "top top",
      end: `+=${window.innerHeight * 4}px`,
      scrub: 1,
      pin: true,
      pinSpacing: true,
      onUpdate: (self) => {
        const progress = self.progress;

        // Header fade in animation
        if (progress >= 0.1 && progress <= 0.25) {
          const headerProgress = gsap.utils.mapRange(0.1, 0.25, 0, 1, progress);
          const yValue = gsap.utils.mapRange(0, 1, 40, 0, headerProgress);
          const opacityValue = gsap.utils.mapRange(0, 1, 0, 1, headerProgress);

          gsap.set(heroHeader, {
            y: yValue,
            opacity: opacityValue,
          });
        } else if (progress < 0.1) {
          gsap.set(heroHeader, { y: 40, opacity: 0 });
        } else if (progress > 0.25) {
          gsap.set(heroHeader, { y: 0, opacity: 1 });
        }

        // Card container width animation
        if (progress <= 0.25) {
          const widthPercentage = gsap.utils.mapRange(0, 0.25, 75, 60, progress);
          gsap.set(cardContainer, { width: `${widthPercentage}%` });
        } else {
          gsap.set(cardContainer, { width: "60%" });
        }

        // Card separation animation
        if (progress >= 0.35 && !isGapAnimationCompleted) {
          gsap.to(cardContainer, {
            gap: "20px",
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          });

          gsap.to(["#card-1", "#card-2", "#card-3"], {
            borderRadius: "20px",
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          });

          isGapAnimationCompleted = true;
        } else if (progress < 0.35 && isGapAnimationCompleted) {
          gsap.to(cardContainer, {
            gap: "0px",
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          });

          gsap.to("#card-1", {
            borderRadius: "20px 0 0 20px",
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          });

          gsap.to("#card-2", {
            borderRadius: "0px",
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          });

          gsap.to("#card-3", {
            borderRadius: "0 20px 20px 0",
            duration: 0.6,
            ease: "power2.out",
            overwrite: true,
          });

          isGapAnimationCompleted = false;
        }

        // Card flip animation
        if (progress >= 0.7 && !isFlipAnimationCompleted) {
          // First flip all cards
          gsap.to(".card", {
            rotationY: 180,
            duration: 0.8,
            ease: "power2.inOut",
            stagger: 0.15,
            overwrite: true,
          });

          // Then apply the tilt and movement to side cards (without conflicting with rotationY)
          gsap.to("#card-1", {
            y: 30,
            duration: 0.8,
            ease: "power2.inOut",
            overwrite: "auto",
          });

          gsap.to("#card-3", {
            y: 30,
            duration: 0.8,
            ease: "power2.inOut",
            overwrite: "auto",
          });

          isFlipAnimationCompleted = true;
        } else if (progress < 0.7 && isFlipAnimationCompleted) {
          // Flip back all cards
          gsap.to(".card", {
            rotationY: 0,
            duration: 0.8,
            ease: "power2.inOut",
            stagger: -0.15,
            overwrite: true,
          });

          // Reset side cards position
          gsap.to(["#card-1", "#card-3"], {
            y: 0,
            duration: 0.8,
            ease: "power2.inOut",
            overwrite: "auto",
          });

          isFlipAnimationCompleted = false;
        }
      },
    });

    return () => {};
  });
}

// Sticky Features Animation
function initStickyFeatures() {
  const cards = gsap.utils.toArray(".feature-card");

  if (cards.length === 0) return;

  // Pin the intro section while cards animate
  ScrollTrigger.create({
    trigger: cards[0],
    start: "top 35%",
    endTrigger: cards[cards.length - 1],
    end: "top 30%",
    pin: ".features-intro",
    pinSpacing: false,
  });

  // Animate each card
  cards.forEach((card, index) => {
    const isLastCard = index === cards.length - 1;
    const cardInner = card.querySelector(".feature-card-inner");

    if (!isLastCard) {
      // Pin each card except the last one
      ScrollTrigger.create({
        trigger: card,
        start: "top 35%",
        endTrigger: ".features-outro",
        end: "top 65%",
        pin: true,
        pinSpacing: false,
      });

      // Animate card moving up
      gsap.to(cardInner, {
        y: `-${(cards.length - index) * 14}vh`,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top 35%",
          endTrigger: ".features-outro",
          end: "top 65%",
          scrub: true,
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
