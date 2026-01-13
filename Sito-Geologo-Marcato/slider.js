document.querySelectorAll("[data-slider]").forEach((slider) => {
  const slides = slider.querySelector(".work-slides");
  const images = slides ? slides.querySelectorAll("img") : [];
  const prev = slider.querySelector(".prev");
  const next = slider.querySelector(".next");

  if (!slides || images.length === 0) return;

  let index = 0;

  // Se c'è una sola immagine, niente controlli
  if (images.length === 1) {
    slider.classList.add("is-single");
    return;
  }

  function update() {
    slides.style.transform = `translateX(${-index * 100}%)`;
  }

  prev?.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    update();
  });

  next?.addEventListener("click", () => {
    index = (index + 1) % images.length;
    update();
  });

  // Swipe mobile
  let startX = 0;
  slides.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  slides.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const dx = endX - startX;
    if (Math.abs(dx) > 40) {
      index = (index + (dx < 0 ? 1 : -1) + images.length) % images.length;
      update();
    }
  });

  update();
});
