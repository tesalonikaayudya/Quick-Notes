(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("motion-ready");
  if (reduce) return;
  const nodes = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    nodes.forEach((n) => io.observe(n));
  } else nodes.forEach((n) => n.classList.add("is-visible"));
  const grid = document.querySelector(".notes-grid");
  if (grid) {
    const stagger = () =>
      grid.querySelectorAll(".note-card").forEach((c, i) => {
        c.style.setProperty("--stagger", Math.min(i * 65, 390) + "ms");
        c.classList.add("is-visible");
      });
    stagger();
    new MutationObserver(stagger).observe(grid, { childList: true });
  }
  document.querySelectorAll(".btn").forEach((b) => {
    b.addEventListener("pointerdown", () => b.classList.add("pressed"));
    ["pointerup", "pointerleave", "blur"].forEach((ev) =>
      b.addEventListener(ev, () => b.classList.remove("pressed")),
    );
  });
})();
