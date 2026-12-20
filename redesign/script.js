const systemContent = {
  direction: {
    kicker: "01 — Direction",
    title: "Make the “why” visible before the team draws the “what.”",
    copy: "I translate business priorities, market signals, and user evidence into a design direction the full product team can evaluate—not just admire.",
    list: ["Product and experience principles", "Decision narratives for executives", "Clear quality bars and success measures"],
  },
  systems: {
    kicker: "02 — Systems",
    title: "Reduce decision debt with standards that support judgment.",
    copy: "A design system is more than components. I connect tokens, critique rituals, ownership, and handoff expectations so quality survives speed and scale.",
    list: ["Design system governance", "Reusable review and delivery workflows", "Cross-functional source of truth"],
  },
  people: {
    kicker: "03 — People",
    title: "Build independent designers, not a queue for approvals.",
    copy: "I set context and constraints, then coach people to make stronger decisions. The goal is a team that can explain, challenge, and own its work.",
    list: ["Hiring and capability mapping", "Direct, teachable design critique", "Ownership matched to readiness"],
  },
};

const cases = {
  typus: {
    index: "Project 02 — Product design",
    title: "A two-week redesign that drove 80% more CTA clicks.",
    summary: "The existing landing page was rich in information but failed to guide users toward action. I used attention evidence to turn a dense feature story into a clearer conversion journey.",
    context: "A Web3 landing page with short sessions, low CTA engagement, an unclear visual hierarchy, and limited brand credibility.",
    move: "Analyzed heatmaps and contrast, clarified the information hierarchy, elevated trust signals, and connected the CTA language to the rocket concept.",
    evidence: "Delivered in two weeks. The redesigned landing page increased CTA clicks by 80% and improved engagement.",
    quote: "Visual hierarchy became the bridge between product value and user action.",
  },
  c88: {
    index: "Project 01 — Gaming platform",
    title: "A market shift required more than a visual refresh.",
    summary: "C88 expanded from a Vietnam-focused sportsbook into a casino platform for the Philippines. I redesigned the product around slot discovery, localized trust, and higher-converting promotion paths.",
    context: "The existing identity and navigation reflected sports betting, while the new market favored slots and casino content. Large banners and horizontal category browsing also hurt discovery.",
    move: "Repositioned the brand, redesigned navigation and game categorization, reduced promotional clutter, and created a consistent mobile-first platform experience.",
    evidence: "The redesigned experience increased sign-ups by 53% and click-through rate by 48%, while improving navigation satisfaction and brand alignment.",
    quote: "The strongest redesigns respond to market behavior, not just interface trends.",
  },
  "slot-games": {
    index: "Project 03 — Game design",
    title: "Product design across the complete game experience.",
    summary: "A collection of themed slot games that expanded my role beyond interface design into game concepts, animation, sound, and the details that shape player rhythm.",
    context: "The online gaming market needed memorable slot experiences that balanced familiar mechanics, distinctive themes, and consistent usability.",
    move: "Designed the UI and UX, built visual themes, shaped animation timing, and supported sound effects so every layer reinforced the same gameplay experience.",
    evidence: "End-to-end ownership across UI, UX, visual, animation, and SFX design from 2014 to 2018.",
    quote: "In game design, every visual and sound cue is part of the interaction model.",
  },
  "visual-design": {
    index: "Project 04 — Visual design",
    title: "Campaign craft designed for attention and adaptation.",
    summary: "A collection of promotional work created for digital campaigns, combining art direction, image retouching, brand consistency, and channel-specific execution.",
    context: "Campaign assets needed to capture attention quickly while adapting across audiences, placements, languages, and promotional messages.",
    move: "Built high-impact key visuals and translated them into flexible campaign systems without losing hierarchy, mood, or brand recognition.",
    evidence: "Visual design and retouching work delivered across multiple promotional campaigns during 2023–2024.",
    quote: "A campaign system succeeds when every adaptation still feels like the same idea.",
  },
};

/* ───────────────────────────────────────────────────────────
   Motion engine — springs that start from the current value,
   inherit velocity, and can be re-targeted at any moment.
   response = seconds to reach target (not a duration), damping 1 = no overshoot.
   ─────────────────────────────────────────────────────────── */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

class Spring {
  constructor(value, onUpdate, { rest = 0.05, onRest } = {}) {
    this.x = value;
    this.v = 0;
    this.target = value;
    this.onUpdate = onUpdate;
    this.onRest = onRest;
    this.rest = rest;
    this.raf = 0;
    this.w = (2 * Math.PI) / 0.4;
    this.z = 1;
    this.tick = this.tick.bind(this);
  }
  to(target, { response = 0.4, damping = 1, velocity } = {}) {
    this.target = target;
    this.w = (2 * Math.PI) / response;
    this.z = damping;
    if (velocity !== undefined) this.v = velocity;
    if (reduceMotion.matches) return this.set(target, true);
    if (!this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
  }
  set(value, fireRest = false) {
    this.stop();
    this.x = this.target = value;
    this.v = 0;
    this.onUpdate(value, 0);
    if (fireRest && this.onRest) this.onRest();
  }
  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  tick(now) {
    const dt = Math.min((now - this.last) / 1000, 1 / 20);
    this.last = now;
    const steps = Math.max(1, Math.ceil(dt / 0.004));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const a = -this.w * this.w * (this.x - this.target) - 2 * this.z * this.w * this.v;
      this.v += a * h;
      this.x += this.v * h;
    }
    if (Math.abs(this.x - this.target) < this.rest && Math.abs(this.v) < this.rest * 8) {
      this.raf = 0;
      this.x = this.target;
      this.v = 0;
      this.onUpdate(this.x, 0);
      if (this.onRest) this.onRest();
      return;
    }
    this.onUpdate(this.x, this.v);
    this.raf = requestAnimationFrame(this.tick);
  }
}

// Where a flick will come to rest (exponential-decay deceleration, as on scroll views).
const project = (velocity, rate = 0.998) => ((velocity / 1000) * rate) / (1 - rate);
// Progressive resistance past a boundary.
const rubberband = (offset, dimension, c = 0.55) => (offset * dimension * c) / (dimension + c * Math.abs(offset));

/* ── Leadership: segmented control with a spring-driven thumb ── */
const nodes = [...document.querySelectorAll("[data-system]")];
const systemEls = {
  kicker: document.querySelector("#system-kicker"),
  title: document.querySelector("#system-title"),
  copy: document.querySelector("#system-copy"),
  list: document.querySelector("#system-list"),
};
const thumb = document.querySelector(".segment-thumb");
const detail = document.querySelector(".system-detail");

const thumbX = new Spring(0, (x) => { thumb.style.transform = `translate3d(${x}px,0,0)`; }, { rest: 0.2 });
const detailIn = new Spring(1, (p) => {
  detail.style.opacity = String(Math.min(1, 0.25 + p * 0.75));
  detail.style.transform = `translate3d(0,${(1 - p) * 14}px,0)`;
}, { rest: 0.002 });

function placeThumb(animate) {
  const active = nodes.find((n) => n.classList.contains("is-active")) || nodes[0];
  thumb.style.width = `${active.offsetWidth}px`;
  const x = active.offsetLeft - 4;
  if (animate) thumbX.to(x, { response: 0.42, damping: 0.86 });
  else thumbX.set(x);
}

function selectSystem(node, { focus = false } = {}) {
  const content = systemContent[node.dataset.system];
  nodes.forEach((item) => {
    const on = item === node;
    item.classList.toggle("is-active", on);
    item.setAttribute("aria-pressed", String(on));
  });
  systemEls.kicker.textContent = content.kicker;
  systemEls.title.textContent = content.title;
  systemEls.copy.textContent = content.copy;
  systemEls.list.innerHTML = content.list.map((item) => `<li>${item}</li>`).join("");
  placeThumb(true);
  detailIn.set(0.35);
  detailIn.to(1, { response: 0.5, damping: 1 });
  if (focus) node.focus();
}

nodes.forEach((node, i) => {
  node.setAttribute("aria-pressed", String(node.classList.contains("is-active")));
  node.addEventListener("click", () => selectSystem(node));
  node.addEventListener("keydown", (e) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    selectSystem(nodes[(i + dir + nodes.length) % nodes.length], { focus: true });
  });
});
placeThumb(false);
window.addEventListener("resize", () => placeThumb(false));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => placeThumb(false));

/* ── Case study sheet: opens from its card, follows the finger, throws on release ── */
const caseDialog = document.querySelector("[data-case-dialog]");
const grab = document.querySelector("[data-dialog-grab]");
const dialogFields = ["index", "title", "summary", "context", "move", "evidence", "quote"];
const isSheet = () => window.matchMedia("(max-width: 680px)").matches;
let open = 0;   // 0 → 1, scale/fade in (desktop)
let dragY = 0;  // px offset of the sheet (drag, and slide in/out on small screens)
let lastTrigger = null;

function render() {
  const H = caseDialog.offsetHeight || window.innerHeight;
  const sheet = isSheet();
  const shown = open * (1 - Math.min(1, Math.max(0, dragY / H)));
  const y = dragY < 0 ? rubberband(dragY, H) : dragY;
  const lift = sheet ? 0 : (1 - open) * 36;
  const scale = sheet ? 1 : 0.9 + 0.1 * open;
  caseDialog.style.transform = `translate3d(0,${(y + lift).toFixed(2)}px,0) scale(${scale.toFixed(4)})`;
  caseDialog.style.opacity = sheet ? "1" : String(Math.min(1, open * 1.7));
  caseDialog.style.setProperty("--p", shown.toFixed(3));
}

const openSpring = new Spring(0, (v) => { open = v; render(); }, { rest: 0.012 });
const dragSpring = new Spring(0, (v) => { dragY = v; render(); }, { rest: 0.4 });

function finishClose() {
  caseDialog.close();
  document.body.classList.remove("is-locked");
  openSpring.set(0);
  dragSpring.set(0);
  if (lastTrigger) lastTrigger.focus({ preventScroll: true });
}
openSpring.onRest = () => { if (open === 0 && caseDialog.open) finishClose(); };
dragSpring.onRest = () => { if (dragY > 0 && caseDialog.open) finishClose(); };

function openCase(button) {
  const item = cases[button.dataset.openCase];
  dialogFields.forEach((field) => {
    document.querySelector(`#dialog-${field}`).textContent = item[field];
  });
  document.querySelector("#dialog-body").innerHTML = window.caseStudyContent[button.dataset.openCase].body;
  lastTrigger = button;
  document.body.classList.add("is-locked");
  openSpring.stop();
  dragSpring.stop();
  caseDialog.showModal();
  caseDialog.scrollTop = 0;
  // Grow out of the card the person tapped.
  const r = button.getBoundingClientRect();
  const d = caseDialog.getBoundingClientRect();
  caseDialog.style.transformOrigin = `${r.left + r.width / 2 - d.left}px ${r.top + r.height / 2 - d.top}px`;
  if (isSheet()) {
    openSpring.set(1);
    dragSpring.set(window.innerHeight);
    dragSpring.to(0, { response: 0.42, damping: 0.88 });
  } else {
    dragSpring.set(0);
    openSpring.set(0);
    openSpring.to(1, { response: 0.46, damping: 0.9 });
  }
}

// Leave the way it came in: same path, reversed. Starts from wherever the sheet is right now.
function closeCase(velocity = 0) {
  if (!caseDialog.open) return;
  if (isSheet() || dragY > 1) dragSpring.to(window.innerHeight, { response: 0.36, damping: 1, velocity });
  else openSpring.to(0, { response: 0.36, damping: 1 });
}

document.querySelectorAll("[data-open-case]").forEach((button) => {
  button.addEventListener("click", () => openCase(button));
  const card = button.closest(".case-card");
  const press = () => card.classList.add("is-pressed");   // respond on pointer-down, not on release
  const lift = () => card.classList.remove("is-pressed");
  button.addEventListener("pointerdown", press);
  ["pointerup", "pointerleave", "pointercancel"].forEach((t) => button.addEventListener(t, lift));
});

document.querySelector("[data-close-dialog]").addEventListener("click", () => closeCase());
caseDialog.addEventListener("cancel", (e) => { e.preventDefault(); closeCase(); });
caseDialog.addEventListener("click", (e) => {
  const r = caseDialog.getBoundingClientRect();
  const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  if (outside) closeCase();
});

// Drag the sheet by its handle: 1:1 tracking, then project the flick to decide.
let drag = null;
grab.addEventListener("pointerdown", (e) => {
  grab.setPointerCapture(e.pointerId);
  openSpring.stop();
  dragSpring.stop(); // grab it mid-flight, no waiting for the animation
  drag = { startY: e.clientY, startOffset: dragY, samples: [{ y: e.clientY, t: e.timeStamp }] };
});
grab.addEventListener("pointermove", (e) => {
  if (!drag) return;
  drag.samples.push({ y: e.clientY, t: e.timeStamp });
  if (drag.samples.length > 6) drag.samples.shift();
  dragY = drag.startOffset + (e.clientY - drag.startY); // keeps the offset from where it was grabbed
  render();
});
function endDrag() {
  if (!drag) return;
  const s = drag.samples;
  const a = s[0];
  const b = s[s.length - 1];
  const velocity = b.t > a.t ? ((b.y - a.y) / (b.t - a.t)) * 1000 : 0;
  drag = null;
  dragSpring.x = dragY;
  const H = caseDialog.offsetHeight || window.innerHeight;
  const landing = dragY + project(velocity);
  if (landing > H * 0.3 || velocity > 900) closeCase(velocity);
  else dragSpring.to(0, { response: 0.4, damping: 0.8, velocity });
  if (open < 1 && !isSheet()) openSpring.to(1, { response: 0.4, damping: 1 });
}
grab.addEventListener("pointerup", endDrag);
grab.addEventListener("pointercancel", endDrag);

/* ── Hero: rotating verb (materializes in and out) + a gentle pointer-follow glow ── */
const heroAction = document.querySelector("[data-hero-action]");
if (heroAction && !reduceMotion.matches) {
  const actions = ["set direction", "align teams", "build systems"];
  let actionIndex = 0;
  window.setInterval(() => {
    heroAction.classList.add("is-changing");
    window.setTimeout(() => {
      actionIndex = (actionIndex + 1) % actions.length;
      heroAction.textContent = actions[actionIndex];
      heroAction.classList.remove("is-changing");
    }, 320);
  }, 3200);
}

const hero = document.querySelector(".hero");
const aura = document.querySelector(".hero-aura");
if (hero && aura && window.matchMedia("(hover: hover)").matches && !reduceMotion.matches) {
  const gx = new Spring(0, (v) => aura.style.setProperty("--gx", `${v.toFixed(1)}px`), { rest: 0.2 });
  const gy = new Spring(0, (v) => aura.style.setProperty("--gy", `${v.toFixed(1)}px`), { rest: 0.2 });
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    gx.to(((e.clientX - r.left) / r.width - 0.5) * -90, { response: 1.2 });
    gy.to(((e.clientY - r.top) / r.height - 0.5) * -90, { response: 1.2 });
  });
}

/* ── Reveal on scroll + current-section highlight ── */
const reveals = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-in"));
}

const navLinks = [...document.querySelectorAll(".topbar nav a")];
const spyTargets = [document.querySelector("#hero"), ...navLinks.map((a) => document.querySelector(a.getAttribute("href")))].filter(Boolean);
if ("IntersectionObserver" in window && spyTargets.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  spyTargets.forEach((s) => spy.observe(s));
}
