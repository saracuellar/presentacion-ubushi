import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, CustomEase, ScrollTrigger);

CustomEase.create(
  "hop",
  "M0,0 C0.071,0.505 0.192,0.726 0.318,0.852 0.45,0.984 0.504,1 1,1"
);

const carouselSlides = [
  {
    title: "Transform Your Wellness Business",
    image: "/wellness/1.PNG",
  },
  {
    title: "See Every Revenue Opportunity",
    image: "/wellness/2.PNG",
  },
  {
    title: "Know What Your Time Is Worth",
    image: "/wellness/3.PNG",
  },
  {
    title: "Your Dashboard. Your Data. Your Profits.",
    image: "/wellness/4.PNG",
  },
];

let carousel, carouselImages, prevBtn, nextBtn;

let currentIndex = 0;
let carouselTextElements = [];
let splitTextInstances = [];
let isAnimating = false;
let slideOffset = 500;

function initCarousel() {
  carousel = document.querySelector(".carousel");
  carouselImages = document.querySelector(".carousel-images");
  prevBtn = document.querySelector(".prev-btn");
  nextBtn = document.querySelector(".next-btn");

  createCarouselTitles();
  createInitialSlide();
  bindCarouselControls();
  setSlideOffset();

  window.addEventListener("resize", setSlideOffset);

  document.fonts.ready.then(() => {
    splitTitles();
    initFirstSlide();
  });
}

function setSlideOffset() {
  slideOffset = window.innerWidth < 1000 ? 100 : 500;
}

function createCarouselTitles() {
  carouselSlides.forEach((slide) => {
    const slideTitleContainer = document.createElement("div");
    slideTitleContainer.classList.add("slide-title-container");

    const slideTitle = document.createElement("h1");
    slideTitle.classList.add("title");
    slideTitle.textContent = slide.title;

    slideTitleContainer.appendChild(slideTitle);
    carousel.appendChild(slideTitleContainer);

    carouselTextElements.push(slideTitleContainer);
  });
}

function createInitialSlide() {
  const initialSlideImgContainer = document.createElement("div");
  initialSlideImgContainer.classList.add("img");

  const initialSlideImg = document.createElement("img");
  initialSlideImg.src = carouselSlides[0].image;

  initialSlideImgContainer.appendChild(initialSlideImg);
  carouselImages.appendChild(initialSlideImgContainer);
}

function splitTitles() {
  carouselTextElements.forEach((slide) => {
    const slideTitle = slide.querySelector(".title");
    const splitText = new SplitText(slideTitle, {
      type: "words",
      wordsClass: "word",
    });
    splitTextInstances.push(splitText);
  });
}

function bindCarouselControls() {
  nextBtn.addEventListener("click", () => {
    if (isAnimating) return;
    currentIndex = (currentIndex + 1) % carouselSlides.length;
    animateSlide("right");
  });

  prevBtn.addEventListener("click", () => {
    if (isAnimating) return;
    currentIndex =
      (currentIndex - 1 + carouselSlides.length) % carouselSlides.length;
    animateSlide("left");
  });
}

function initFirstSlide() {
  const initialSlideWords = carouselTextElements[0].querySelectorAll(".word");
  gsap.to(initialSlideWords, {
    filter: "blur(0px)",
    opacity: 1,
    duration: 2,
    ease: "power3.out",
  });
}

function updateActiveTextSlide() {
  gsap.killTweensOf(".word");

  carouselTextElements.forEach((slide, index) => {
    const words = slide.querySelectorAll(".word");

    if (index !== currentIndex) {
      gsap.to(words, {
        filter: "blur(75px)",
        opacity: 0,
        duration: 2,
        ease: "power2.out",
        overwrite: true,
        stagger: 0.02,
      });
    }
  });

  const currentWords =
    carouselTextElements[currentIndex].querySelectorAll(".word");
  gsap.to(currentWords, {
    filter: "blur(0px)",
    opacity: 1,
    duration: 2.2,
    ease: "power3.out",
    overwrite: true,
    stagger: 0.03,
    onComplete: () => {
      gsap.set(currentWords, {
        filter: "blur(0px)",
        opacity: 1,
      });
    },
  });
}

function animateSlide(direction) {
  if (isAnimating) return;
  isAnimating = true;

  setSlideOffset();

  const currentSlide = carouselImages.querySelector(".img:last-child");
  const currentSlideImage = currentSlide.querySelector("img");

  const newSlideImgContainer = document.createElement("div");
  newSlideImgContainer.classList.add("img");

  const newSlideImg = document.createElement("img");
  newSlideImg.src = carouselSlides[currentIndex].image;

  gsap.set(newSlideImg, {
    x: direction === "left" ? -slideOffset : slideOffset,
    scale: 1.2,
    rotation: direction === "left" ? -5 : 5,
  });

  newSlideImgContainer.appendChild(newSlideImg);
  carouselImages.appendChild(newSlideImgContainer);

  // Animate out current image with scale and fade
  gsap.to(currentSlide, {
    opacity: 0,
    duration: 1.2,
    ease: "power2.inOut",
  });

  gsap.to(currentSlideImage, {
    x: direction === "left" ? slideOffset * 0.5 : -slideOffset * 0.5,
    scale: 0.9,
    rotation: direction === "left" ? 3 : -3,
    duration: 1.8,
    ease: "power3.inOut",
  });

  // Improved clip-path animation with perspective effect
  gsap.fromTo(
    newSlideImgContainer,
    {
      clipPath:
        direction === "left"
          ? "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)"
          : "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
      opacity: 0,
    },
    {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      opacity: 1,
      duration: 1.8,
      ease: "power3.inOut",
      onComplete: () => {
        cleanupCarouselSlides();
        isAnimating = false;
      },
    }
  );

  // Animate in new image with scale and rotation
  gsap.to(newSlideImg, {
    x: 0,
    scale: 1,
    rotation: 0,
    duration: 1.8,
    ease: "power3.inOut",
  });

  updateActiveTextSlide();
}

function cleanupCarouselSlides() {
  const imgElements = carouselImages.querySelectorAll(".img");
  if (imgElements.length > 1) {
    for (let i = 0; i < imgElements.length - 1; i++) {
      imgElements[i].remove();
    }
  }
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
  initCarousel();
  initStickyFeatures();
});
