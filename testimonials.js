// Load Swiper library if not already loaded
if (!window.Swiper && !document.querySelector('script[src*="swiper-bundle.min.js"]')) {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css';
  document.head.appendChild(css);
  
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js';
  document.head.appendChild(script);
}

function testimonialsCarousel() {
  document.querySelectorAll(".testimonials_carousel_wrap").forEach((wrapper) => {
    if (wrapper.dataset.scriptInitialized) return;
    wrapper.dataset.scriptInitialized = "true";

    const slider = wrapper.querySelector(".testimonials_carousel_cms.swiper");
    const wrap = slider.querySelector(".testimonials_carousel_list.swiper-wrapper");
    const slides = wrap.querySelectorAll(".swiper-slide");
    const arrowPrev = wrapper.querySelector(".carousel_arrow.swiper-prev");
    const arrowNext = wrapper.querySelector(".carousel_arrow.swiper-next");

    // Safety check in case structure is missing
    if (!slider || !wrap || slides.length === 0) return;

    slides.forEach((slide) => {
      const clone = slide.cloneNode(true);
      wrap.appendChild(clone);
    });

    new Swiper(slider, {
      slidesPerView: "auto",
      spaceBetween: 0,
      speed: 200,
      loop: true,
      watchOverflow: true,
      centeredSlides: true,
      autoplay: {
        delay: 9000,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: arrowNext,
        prevEl: arrowPrev,
      },
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  let attempts = 0;
  const maxAttempts = 100; // 5 seconds max wait
  
  function initCarousels() {
    if (window.Swiper) {
      testimonialsCarousel();
    } else if (attempts < maxAttempts) {
      attempts++;
      setTimeout(initCarousels, 50);
    } else {
      console.warn('Swiper failed to load for testimonials carousel');
    }
  }
  initCarousels();
});