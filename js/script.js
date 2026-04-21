// menu js
const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menu-button");
const closeButton = document.getElementById("close-button");

function openMenu() {
  sidebar.style.display = "flex";
  sidebar.style.animation = "";
  sidebar.style.animation = "sidebarIn 1s 0s forwards";
}

function closeMenu() {
  sidebar.style.animation = "";
  sidebar.style.animation = "sidebarOut 1s 0s forwards";
  setTimeout(close, 1200);
}

function close() {
  sidebar.style.display = "none";
}

menuButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
// Camping-Day-Use js
document.addEventListener("DOMContentLoaded", function () {
  new Splide("#splide-inspiration", {
    type: "loop",
    perPage: 8,
    focus: "center",
    autoplay: true,
    interval: 8000,
    flickMaxPages: 8,
    updateOnMove: true,
    pagination: false,
    throttle: 300,
    padding: 0,
    arrows: false,
    drag: "free",
    autoScroll: {
      speed: 1,
    },
    breakpoints: {
      1023.98: {
        perPage: 5,
      },
      767.98: {
        perPage: 4,
      },
      480: {
        perPage: 3,
      },
    },
  }).mount();
});
document.addEventListener("DOMContentLoaded", function () {
  const splide = new Splide("#splide", {
    arrows: true,
    pagination: true,
    rewind: true,
    perPage: 1,
    autoheight: true,
  });

  splide.mount();

  // Set the caption and caption title for the current slide.
  function setCaption() {
    const currentSlide = splide.Components.Elements.slides[splide.index];
    const caption = currentSlide.getAttribute("data-caption");
    const title = currentSlide.getAttribute("data-title");
    const subtitle = currentSlide.getAttribute("data-sub-tit");
    document.querySelector(".caption").textContent = caption;
    document.querySelector(".caption-title").textContent = title;
    document.querySelector(".caption-sub-tit").textContent = subtitle;
  }

  // Set the caption and caption title for the first slide.
  setCaption();

  // Update the caption and caption title when the slider moves to a new slide.
  splide.on("move", function () {
    setCaption();
  });
});
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".productCarousels").forEach((carousel) =>
    new Splide(carousel, {
      type: "loop",
      perPage: 8,
      focus: "center",
      autoplay: true,
      interval: 8000,
      flickMaxPages: 8,
      updateOnMove: true,
      pagination: false,
      throttle: 300,
      padding: 0,
      arrows: false,
      drag: "free",
      autoScroll: {
        speed: 1,
      },
      breakpoints: {
        1023.98: {
          perPage: 5,
        },
        767.98: {
          perPage: 4,
        },
        480: {
          perPage: 3,
        },
      },
    }).mount()
  );
});
// footer
document.querySelectorAll(".accordion-header").forEach((button) => {
  button.addEventListener("click", () => {
    const accordionContent = button.nextElementSibling;

    button.classList.toggle("active");

    if (button.classList.contains("active")) {
      accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
    } else {
      accordionContent.style.maxHeight = 0;
    }

    // Close other open accordion items
    document.querySelectorAll(".accordion-header").forEach((otherButton) => {
      if (otherButton !== button) {
        otherButton.classList.remove("active");
        otherButton.nextElementSibling.style.maxHeight = 0;
      }
    });
  });
});

// animaction
AOS.init({
  duration: 1200,
});
