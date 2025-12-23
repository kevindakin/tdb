// GLOBAL VARIABLES
const durationFast = 0.4;
const durationBase = 0.8;
const durationSlow = 1.2;
const easeBase = "power3.out";
const easeBack = "back.inOut";

//
// FUNCTION DECLARATIONS
//

function lenisScroll() {
  (lenis = new Lenis({
    lerp: 0.4,
  })),
    lenis.on("scroll", ScrollTrigger.update),
    gsap.ticker.add((e) => {
      lenis.raf(1e3 * e);
    }),
    gsap.ticker.lagSmoothing(0);
}

function disableScrolling() {
  document.body.classList.add("no-scroll");
}

function enableScrolling() {
  document.body.classList.remove("no-scroll");
}

function loader() {
  const nav = document.querySelector('[data-menu="nav"]');
  const eyebrow = document.querySelector('[data-load="eyebrow"]');
  const ups = document.querySelectorAll('[data-load="fade-up"]');
  const lefts = document.querySelectorAll('[data-load="fade-left"]');
  const imageWraps = document.querySelectorAll('[data-load="image-reveal"]'); // Changed to querySelectorAll
  const scales = document.querySelectorAll('[data-load="scale-in"]');

  let tl = gsap.timeline({
    defaults: {
      duration: 0.6,
      ease: easeBack,
    },
  });

  if (nav) {
    tl.to(
      nav,
      {
        y: "0%",
        opacity: 1,
      },
      0
    );
  }

  if (eyebrow) {
    const icon = eyebrow.querySelector(".g_eyebrow_icon");
    const text = eyebrow.querySelector(".g_eyebrow_text");

    const split = new SplitText(text, {
      type: "chars",
      tag: "span",
      charsClass: "char",
    });

    gsap.set(icon, { yPercent: 100 });
    gsap.set(split.chars, { yPercent: 100 });
    gsap.set(eyebrow, { visibility: "visible" });

    tl.to(
      icon,
      {
        yPercent: 0,
        duration: 0.5,
      },
      0
    ).to(
      split.chars,
      {
        yPercent: 0,
        stagger: 0.02,
        duration: 0.5,
      },
      0.1
    );
  }

  if (ups.length) {
    tl.to(
      ups,
      {
        opacity: 1,
        y: "0rem",
        stagger: 0.1,
        duration: 0.7,
      },
      0.15
    );
  }

  if (lefts.length) {
    tl.to(
      lefts,
      {
        opacity: 1,
        x: "0rem",
        stagger: 0.1,
        duration: 0.7,
      },
      0.3
    );
  }

  if (imageWraps.length) {
    imageWraps.forEach((imageWrap) => {
      const overlay = imageWrap.querySelector(".hero_home_overlay");
      const image = imageWrap.querySelector(".hero_home_base");

      tl.to(
        overlay,
        {
          height: "0%",
          borderRadius: "0 0 100% 100%",
          ease: easeBase,
        },
        0.3
      ).to(
        image,
        {
          scale: 1,
          ease: easeBase,
        },
        0.3
      );
    });
  }

  if (scales.length) {
    tl.to(
      scales,
      {
        opacity: 1,
        scale: 1,
        rotate: 0,
        duration: 0.7,
      },
      0.3
    );
  }
}

function navScroll() {
  const nav = document.querySelector('[data-menu="nav"]');
  const border = nav.querySelector(".nav_border");

  let scrollAnim = gsap.timeline({
    scrollTrigger: {
      trigger: "body",
      start: "top -1px",
      end: "top -2px",
      toggleActions: "play none none reverse",
      onEnter: () => nav.classList.add("is-scrolled"),
      onLeaveBack: () => nav.classList.remove("is-scrolled"),
    },
    defaults: {
      duration: durationBase,
      ease: easeBase,
    },
  });

  scrollAnim.to(border, {
    opacity: 1,
  });
}

function mobileMenu() {
  const nav = document.querySelector('[data-menu="nav"]');
  const menu = nav.querySelector(".nav_content");
  const links = menu.querySelectorAll(".nav_link_wrap");
  const button = nav.querySelector('[data-menu="hamburger"]');
  const btnWrap = nav.querySelector(".nav_menu_secondary .btn_main_wrap");

  const lineTop = button.children[0];
  const lineBottom = button.children[1];

  gsap.set(links, { y: "6rem", opacity: 0 });
  gsap.set(btnWrap, { y: "6rem", opacity: 0 });

  let mobileMenuAnim = gsap.timeline({
    paused: true,
    defaults: {
      duration: durationBase,
      ease: easeBack,
    },
  });

  mobileMenuAnim
    .to(lineTop, {
      y: 6,
      rotate: 135,
    })
    .to(
      lineBottom,
      {
        y: -6,
        rotate: -135,
      },
      "<"
    )
    .to(
      menu,
      {
        opacity: 1,
        duration: 0.4,
      },
      "<"
    )
    .to(
      links,
      {
        y: "0rem",
        opacity: 1,
        stagger: 0.06,
      },
      "<-0.1"
    )
    .to(
      btnWrap,
      {
        y: "0rem",
        opacity: 1,
      },
      "<0.3"
    );

  button.addEventListener("click", () => {
    if (!menu.classList.contains("is-open")) {
      menu.style.display = "flex";
      menu.style.pointerEvents = "auto";
      requestAnimationFrame(() => {
        menu.classList.add("is-open");
        mobileMenuAnim.timeScale(1).play();
        disableScrolling();
      });
    } else {
      menu.classList.remove("is-open");
      menu.style.pointerEvents = "none";
      mobileMenuAnim
        .timeScale(1.5)
        .reverse()
        .eventCallback("onReverseComplete", () => {
          menu.style.display = "none";
        });
      enableScrolling();
    }
  });
}

function copyright() {
  const copyrightDate = document.querySelector(
    '[data-element="copyright-date"]'
  );

  if (copyrightDate) {
    const currentYear = new Date().getFullYear();
    copyrightDate.textContent = currentYear;
  }
}

function floatingLabel() {
  document.querySelectorAll(".form_main_input").forEach(function (input) {
    function checkValue() {
      if (input.value.length > 0) {
        input.classList.add("focus-out");
      } else {
        input.classList.remove("focus-out");
      }
    }

    input.addEventListener("focusout", checkValue);
    input.addEventListener("input", checkValue); // optional: handles real-time typing
    checkValue(); // check immediately on load
  });
}

// Animations

function charsHover() {
  const links = document.querySelectorAll('[data-hover-chars="wrap"]');
  if (!links.length) return;

  links.forEach((link) => {
    const text = link.querySelectorAll('[data-hover-chars="text"]');
    if (!text.length) return;

    const splitTexts = [];
    text.forEach((textEl) => {
      const split = new SplitText(textEl, {
        type: "chars",
        tag: "span",
        charsClass: "char",
      });
      splitTexts.push(split);
    });

    link.addEventListener("mouseenter", () => {
      gsap.killTweensOf([splitTexts[0].chars, splitTexts[1].chars]);

      gsap.set([splitTexts[0].chars, splitTexts[1].chars], {
        yPercent: 0,
      });

      // Run the animation
      gsap
        .timeline({
          defaults: { duration: 0.5, ease: easeBack },
        })
        .to(
          splitTexts[0].chars,
          {
            yPercent: -100,
            stagger: 0.014,
          },
          -0.1
        )
        .to(
          splitTexts[1].chars,
          {
            yPercent: -100,
            stagger: 0.014,
          },
          -0.1
        );
    });

    link.addEventListener("mouseleave", () => {
      gsap.killTweensOf([splitTexts[0].chars, splitTexts[1].chars]);
      gsap.set([splitTexts[0].chars, splitTexts[1].chars], {
        yPercent: 0,
      });
    });
  });
}

function imageReveal() {
  const wrapper = document.querySelectorAll('[data-scroll="image-reveal"]');
  if (!wrapper.length) return;

  wrapper.forEach((wrap) => {
    const overlay = wrap.querySelector(".split_main_image_overlay");
    const img = wrap.querySelector(".u-cover-absolute");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrap,
        start: "top bottom",
        toggleActions: "play none none reset",
      },
      defaults: {
        duration: 0.6,
        ease: easeBase,
      },
    });

    tl.from(
      wrap,
      {
        rotate: 0,
      },
      "<0.2"
    )
      .to(
        overlay,
        {
          height: "0%",
          borderRadius: "0 0 100% 100%",
        },
        "<"
      )
      .to(
        img,
        {
          scale: 1,
          filter: "blur(0px)",
        },
        "<0.05"
      );
  });
}

function eyebrowAnim() {
  const wrapper = document.querySelectorAll('[data-scroll="eyebrow"]');
  if (!wrapper.length) return;

  wrapper.forEach((wrap) => {
    const icon = wrap.querySelector(".g_eyebrow_icon");
    const text = wrap.querySelector(".g_eyebrow_text");

    const split = new SplitText(text, {
      type: "chars",
      tag: "span",
      charsClass: "char",
    });

    gsap.set(icon, { yPercent: 100 });
    gsap.set(split.chars, { yPercent: 100 });
    gsap.set(wrapper, { visibility: "visible" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrap,
        start: "top bottom",
        toggleActions: "play none none reset",
      },
      defaults: {
        duration: 0.5,
        ease: easeBack,
      },
    });

    tl.to(icon, {
      yPercent: 0,
    }).to(
      split.chars,
      {
        yPercent: 0,
        stagger: 0.02,
      },
      "<0.1"
    );
  });
}

function fadeUp() {
  const fadeEls = document.querySelectorAll('[data-scroll="fade-up"]');
  if (!fadeEls.length) return;

  fadeEls.forEach((el) => {
    let fadeUp = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        toggleActions: "play none none reset",
      },
      defaults: {
        duration: 0.7,
        ease: easeBack,
      },
    });

    fadeUp.to(el, {
      opacity: 1,
      y: "0rem",
    });
  });
}

function fadeLeft() {
  const fadeEls = document.querySelectorAll('[data-scroll="fade-left"]');
  if (!fadeEls.length) return;

  fadeEls.forEach((el) => {
    let fadeUp = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        toggleActions: "play none none reset",
      },
      defaults: {
        duration: 0.7,
        ease: easeBack,
      },
    });

    fadeUp.to(el, {
      opacity: 1,
      x: "0rem",
    });
  });
}

function rotateIn() {
  const rotateEls = document.querySelectorAll('[data-scroll="rotate-in"]');
  if (!rotateEls) return;

  rotateEls.forEach((el) => {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        toggleActions: "play none none reset",
      },
      defaults: {
        duration: 0.7,
        ease: easeBack,
      },
    });

    tl.from(el, {
      rotate: 0,
    });
  });
}

function fsRefresh() {
  const items = document.querySelectorAll(".category_wrap.is-filter");

  items.forEach((item) => {
    item.addEventListener("click", () => {
      setTimeout(() => {
        console.log("Refreshing Scroll Trigger");
        ScrollTrigger.refresh();
      }, 200);
    });
  });
}

//
// FUNCTION INITS
//

document.addEventListener("DOMContentLoaded", function () {
  lenisScroll();
  loader();
  navScroll();
  copyright();
  floatingLabel();
  imageReveal();
  eyebrowAnim();
  fadeUp();
  fadeLeft();
  rotateIn();
  fsRefresh();

  // Mobile Only Functions
  gsap.matchMedia().add("(max-width: 991px)", () => {
    mobileMenu();
  });

  // Hover Only Functions
  gsap.matchMedia().add("(min-width: 992px)", () => {
    charsHover();
  });
});