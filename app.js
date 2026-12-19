/* Small, dependency-free enhancements. Every link and screenshot works without JS. */
(() => {
  document.documentElement.classList.add("js");

  const revealItems = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
    );
    revealItems.forEach((item) => reveal.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const dialog = document.querySelector("[data-shot-dialog]");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const image = dialog.querySelector("img");
  const caption = dialog.querySelector("[data-shot-caption]");
  const closeButton = dialog.querySelector("[data-shot-close]");

  document.querySelectorAll("[data-shot-open]").forEach((button) => {
    button.addEventListener("click", () => {
      const source = button.querySelector("img");
      image.src = button.dataset.shotOpen;
      image.alt = source ? source.alt : "LexDrill screenshot";
      caption.textContent = button.dataset.shotCaption || "";
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
