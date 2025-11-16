function testimonialsCarousel() {
  const wrapper = document.querySelector(".testimonials_carousel_wrap");

  if (!wrapper) return;

  const slider = wrapper.querySelector(".testimonials_carousel_cms.swiper");
  const wrap = slider.querySelector(
    ".testimonials_carousel_list.swiper-wrapper"
  );
  const slides = wrap.querySelectorAll(".swiper-slide");
  const arrowPrev = wrapper.querySelector(".carousel_arrow.swiper-prev");
  const arrowNext = wrapper.querySelector(".carousel_arrow.swiper-next");

  slides.forEach((slide) => {
    const clone = slide.cloneNode(true);
    wrap.appendChild(clone);
  });

  let swiper = new Swiper(slider, {
    slidesPerView: "auto",
    spaceBetween: 0,
    speed: 200,
    loop: true,
    watchOverflow: true,
    centeredSlides: true,
    autoplay: {
      delay: 6000,
      pauseOnMouseEnter: true,
    },
    navigation: {
      nextEl: arrowNext,
      prevEl: arrowPrev,
    },
  });
}

document.addEventListener("DOMContentLoaded", function () {
  testimonialsCarousel();
});