const nav = document.getElementById("site-nav");
const toggle = document.querySelector(".nav-toggle");
const year = document.getElementById("year");
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector(".lightbox-caption");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = button.getAttribute("data-lightbox") || "";
    lightboxImg.alt = button.querySelector("img")?.alt || "";
    if (lightboxCaption) {
      lightboxCaption.textContent = button.getAttribute("data-caption") || "";
    }
    lightbox.showModal();
  });
});

lightbox?.querySelector(".lightbox-close")?.addEventListener("click", () => {
  lightbox.close();
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    status.textContent = "Please fill in your name, email, and a short message.";
    return;
  }
  status.textContent = "Salamat. We’ll hold a table and confirm by email.";
  form.reset();
});
