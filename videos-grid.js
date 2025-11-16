function videoFilters() {
  const form = document.querySelector(".filters_form");
  const searchInput = document.querySelector(".filters_search_input");
  const searchReset = document.querySelector(".filters_search_reset");
  const filtersClear = document.querySelector(".filters_clear");

  // Hide buttons initially
  searchReset.style.display = "none";
  filtersClear.style.display = "none";

  // Handle search input
  searchInput.addEventListener("input", function () {
    const hasSearchValue = searchInput.value.trim() !== "";
    searchReset.style.display = hasSearchValue ? "flex" : "none";
  });

  // Handle search reset click
  searchReset.addEventListener("click", function (e) {
    e.preventDefault();
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input", { bubbles: true }));
    searchReset.style.display = "none";
  });

  // Handle radio buttons with event delegation
  form.addEventListener("change", function (e) {
    if (e.target.type === "radio") {
      // Check if any radio button is checked
      const anyChecked =
        form.querySelector('input[type="radio"]:checked') !== null;
      filtersClear.style.display = anyChecked ? "flex" : "none";
    }
  });

  // Handle clear all click
  filtersClear.addEventListener("click", function () {
    const radios = form.querySelectorAll('input[type="radio"]');

    radios.forEach((radio) => {
      radio.checked = false;
      radio.dispatchEvent(new Event("change", { bubbles: true }));
    });

    filtersClear.style.display = "none";
  });
}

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
          .set(content, { display: "block" })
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
  videoFilters();

  gsap.matchMedia().add("(max-width: 991px)", () => {
    filterAccordions();
  });
});