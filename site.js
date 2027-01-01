(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollMode = matchMedia("(hover: none), (max-width: 760px)");
  const photos = [...document.querySelectorAll(".photo")];
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const ease = n => n * n * (3 - 2 * n);

  // Origin stories arrive word by word
  document.querySelectorAll(".fact").forEach(f => {
    f.innerHTML = f.textContent.split(" ").map((w, i) => `<span style="--i:${i}">${w}</span>`).join(" ");
  });

  // Combos unfold and dishes tip up as they scroll into view
  const movers = calm ? [] : [...document.querySelectorAll(".pairs li, .grid li")].map(el => ({ el, now: 0, goal: 0 }));
  let docTop = [];
  const measure = () => {
    movers.forEach(m => { m.top = m.el.offsetTop; m.left = m.el.offsetLeft / innerWidth; });
    docTop = photos.map(p => ({ p, top: p.parentElement.offsetTop, bottom: p.parentElement.offsetTop + p.parentElement.offsetHeight }));
  };

  const shot = document.querySelector(".shot"), stage = document.querySelector(".stage");

  let running = false, last = 0;
  const frame = time => {
    const dt = clamp((time - last) / 16.7, 0.5, 4); last = time;
    const y = scrollY, vh = innerHeight, end = y + vh >= document.documentElement.scrollHeight - 2;
    let busy = false;
    const glide = (now, goal, speed) => {
      const next = now + (goal - now) * (1 - Math.pow(1 - speed, dt));
      if (Math.abs(goal - next) < 0.002) return goal;
      busy = true; return next;
    };
    movers.forEach(m => {
      m.goal = end ? 1 : ease(clamp((y + vh - m.top) / (vh * 0.5) - m.left * 0.3));
      const next = glide(m.now, m.goal, 0.14);
      if (next !== m.now || !m.set) { m.now = next; m.set = true; m.el.style.setProperty("--p", next.toFixed(4)); m.el.classList.toggle("flat", next === 1); }
    });

    // Phones: the dish at the middle of the screen shows its story, left then right
    if (scrollMode.matches) {
      const line = y + vh * 0.5;
      const row = docTop.filter(d => d.top <= line && d.bottom > line);
      const current = row.length ? row[Math.min(row.length - 1, Math.floor((line - row[0].top) / (row[0].bottom - row[0].top) * row.length))].p : null;
      if (y !== frame.y) photos.forEach(p => p.classList.toggle("on", p === current));
    } else if (y !== frame.y) photos.forEach(p => p.classList.remove("on"));
    frame.y = y;

    if (busy) requestAnimationFrame(frame); else running = false;
  };
  const wake = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };

  // Tap a dish to show its story straight away
  photos.forEach(p => p.addEventListener("click", () => {
    if (scrollMode.matches) photos.forEach(q => q.classList.toggle("on", q === p));
  }));

  if (!calm) {
    // Mouse: the whole burger drifts gently
    if (shot) shot.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || scrollMode.matches) return;
      const r = shot.getBoundingClientRect();
      stage.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * -24}px, ${((e.clientY - r.top) / r.height - 0.5) * -24}px) scale(1.06)`;
    });
    if (shot) shot.addEventListener("pointerleave", () => { stage.style.transform = ""; });

    // Mouse: dishes lean towards the pointer and catch the light
    photos.forEach(p => {
      p.addEventListener("pointermove", e => {
        if (e.pointerType !== "mouse" || scrollMode.matches) return;
        const r = p.parentElement.getBoundingClientRect(), x = clamp((e.clientX - r.left) / p.offsetWidth), y = clamp((e.clientY - r.top) / p.offsetHeight);
        p.style.setProperty("--ry", (x - 0.5) * 18 + "deg"); p.style.setProperty("--rx", (0.5 - y) * 18 + "deg");
        p.style.setProperty("--mx", x * 100 + "%"); p.style.setProperty("--my", y * 100 + "%");
      });
      p.addEventListener("pointerleave", () => { p.style.removeProperty("--rx"); p.style.removeProperty("--ry"); });
    });
  }

  const relayout = () => {
    measure(); frame.y = null; // layout moved, so recheck which dish is in the middle
    wake();
  };
  measure(); wake();
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", relayout);
  if ("ResizeObserver" in window) new ResizeObserver(relayout).observe(document.body);
})();
