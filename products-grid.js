function filterAccordions() {
  const filterWraps = document.querySelectorAll(".filters_topic_wrap");

  filterWraps.forEach((wrap) => {
    const trigger = wrap.querySelector(".filters_topic_title");
    const content = wrap.querySelector(".filters_topic_content");
    const icon = wrap.querySelector(".filters_topic_icon");
    let isOpen = false;

    // Set initial state
    gsap.set(content, { display: "none", height: 0 });

    trigger.addEventListener("click", () => {
      if (!isOpen) {
        // Open animation
        gsap
          .timeline()
          .set(content, { display: "flex" })
          .to(content, {
            height: "auto",
            duration: durationFast,
            ease: easeBase,
          })
          .to(
            icon,
            {
              rotation: -135,
              duration: durationFast,
              ease: easeBase,
            },
            0
          );
      } else {
        // Close animation
        gsap
          .timeline()
          .to(content, {
            height: 0,
            duration: durationFast,
            ease: easeBase,
          })
          .to(
            icon,
            {
              rotation: 0,
              duration: durationFast,
              ease: easeBase,
            },
            0
          )
          .set(content, { display: "none" });
      }

      isOpen = !isOpen;
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  gsap.matchMedia().add("(max-width: 991px)", () => {
    filterAccordions();
  });
});