function startSecureDownload() {
  console.log("Locker Triggered");
  window.alert("Redirecting to Secure Content Locker...");
}

(function initCarousel() {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;

  const track = root.querySelector(".carousel__track");
  const slides = track ? Array.from(track.querySelectorAll(".carousel__slide")) : [];
  const prev = root.querySelector('[data-carousel-prev]');
  const next = root.querySelector('[data-carousel-next]');
  const dots = root.querySelector("[data-carousel-dots]");
  if (!track || slides.length === 0) return;

  let index = 0;

  function clamp(i) {
    if (i < 0) return slides.length - 1;
    if (i >= slides.length) return 0;
    return i;
  }

  function renderDots() {
    if (!dots) return;
    dots.innerHTML = "";
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "carousel__dot" + (i === index ? " is-active" : "");
      b.setAttribute("aria-label", "Go to slide " + (i + 1));
      b.addEventListener("click", () => {
        index = i;
        update();
      });
      dots.appendChild(b);
    });
  }

  function update() {
    const offset = -index * 100;
    track.style.transform = "translateX(" + offset + "%)";
    slides.forEach((s, i) => s.setAttribute("aria-hidden", i === index ? "false" : "true"));
    if (dots) {
      Array.from(dots.querySelectorAll(".carousel__dot")).forEach((d, i) => {
        d.classList.toggle("is-active", i === index);
      });
    }
  }

  prev?.addEventListener("click", () => {
    index = clamp(index - 1);
    update();
  });

  next?.addEventListener("click", () => {
    index = clamp(index + 1);
    update();
  });

  renderDots();
  update();
})();
