const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-nav");
const mobileLinks = mobileMenu.querySelectorAll("a");
const printButtons = document.querySelectorAll("[data-print]");
const weekHeaders = document.querySelectorAll(".week-header");
const backToTop = document.querySelector(".back-to-top");
const navigationLinks = document.querySelectorAll(".desktop-nav a");
const trackedSections = [...navigationLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  mobileMenu.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

printButtons.forEach((button) => {
  button.addEventListener("click", () => window.print());
});

weekHeaders.forEach((button) => {
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
  });
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateScrollUI() {
  const scrollPosition = window.scrollY;
  header.classList.toggle("scrolled", scrollPosition > 30);
  backToTop.classList.toggle("visible", scrollPosition > 650);

  const currentSection = trackedSections
    .filter((section) => section.offsetTop <= scrollPosition + 180)
    .at(-1);

  navigationLinks.forEach((link) => {
    const isCurrent = currentSection && link.getAttribute("href") === `#${currentSection.id}`;
    link.classList.toggle("active", Boolean(isCurrent));
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -30px" }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min((index % 4) * 70, 210)}ms`;
  revealObserver.observe(element);
});

const mobileQuery = window.matchMedia("(max-width: 650px)");

function setAccordionDefaults(event) {
  if (event.matches) {
    weekHeaders.forEach((button, index) => {
      button.setAttribute("aria-expanded", String(index === 0));
    });
  } else {
    weekHeaders.forEach((button) => button.setAttribute("aria-expanded", "true"));
  }
}

setAccordionDefaults(mobileQuery);
mobileQuery.addEventListener("change", setAccordionDefaults);
