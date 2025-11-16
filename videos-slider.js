function videosCarousel() {
  const wrapper = document.querySelector(".videos_carousel_wrap");

  if (!wrapper) return;

  const slider = wrapper.querySelector(".videos_carousel_cms.swiper");
  const arrowPrev = wrapper.querySelector(".carousel_arrow.swiper-prev");
  const arrowNext = wrapper.querySelector(".carousel_arrow.swiper-next");

  let swiper = new Swiper(slider, {
    slidesPerView: "auto",
    spaceBetween: 0,
    speed: 200,
    watchOverflow: true,
    navigation: {
      nextEl: arrowNext,
      prevEl: arrowPrev,
    },
    pagination: {
      el: ".videos_carousel_pagination",
      clickable: true,
    },
  });
}

document.addEventListener("DOMContentLoaded", function () {
  videosCarousel();
});