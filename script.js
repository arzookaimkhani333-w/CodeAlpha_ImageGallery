const items = document.querySelectorAll(".item");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const caption = document.querySelector(".lightbox-caption");
const counter = document.querySelector(".lightbox-counter");

let visibleItems = Array.from(items);
let currentIndex = 0;

// Category filter
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    items.forEach((item) => {
      const match = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("hide", !match);
    });

    visibleItems = Array.from(items).filter((i) => !i.classList.contains("hide"));
  });
});

// Lightbox
function showImage() {
  const item = visibleItems[currentIndex];
  const img = item.querySelector("img");

  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  caption.textContent = item.querySelector("figcaption").textContent;
  counter.textContent = (currentIndex + 1) + " / " + visibleItems.length;
}

function openLightbox(item) {
  currentIndex = visibleItems.indexOf(item);
  showImage();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

function changeImage(step) {
  currentIndex = (currentIndex + step + visibleItems.length) % visibleItems.length;
  lightboxImg.classList.add("fade");
  setTimeout(() => {
    showImage();
    lightboxImg.classList.remove("fade");
  }, 200);
}

items.forEach((item) => {
  item.addEventListener("click", () => openLightbox(item));
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter") openLightbox(item);
  });
});

document.querySelector(".close").addEventListener("click", closeLightbox);
document.querySelector(".next").addEventListener("click", () => changeImage(1));
document.querySelector(".prev").addEventListener("click", () => changeImage(-1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") changeImage(1);
  if (e.key === "ArrowLeft") changeImage(-1);
});

// Mobile swipe
let startX = 0;
lightbox.addEventListener("touchstart", (e) => {
  startX = e.changedTouches[0].clientX;
});
lightbox.addEventListener("touchend", (e) => {
  const distance = e.changedTouches[0].clientX - startX;
  if (Math.abs(distance) > 50) changeImage(distance < 0 ? 1 : -1);
});