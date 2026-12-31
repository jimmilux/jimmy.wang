const systemContent = {
  direction: {
    kicker: "01 — Direction",
    title: "Make the “why” visible before the team draws the “what.”",
    copy: "I turn business priorities, market signals and user evidence into a design direction the whole product team can evaluate, and not just admire.",
    list: ["Product and experience principles", "Decision narratives for executives", "Clear quality bars and success measures"],
  },
  systems: {
    kicker: "02 — Systems",
    title: "Reduce decision debt with standards that support judgment.",
    copy: "A design system is more than components. I connect tokens, critique, ownership and handoff expectations, so quality survives the sprint and the scale-up.",
    list: ["Design system governance", "Reusable review and delivery workflows", "Cross-functional source of truth"],
  },
  people: {
    kicker: "03 — People",
    title: "Build independent designers, not a queue for approvals.",
    copy: "I set context and constraints, then coach people toward better decisions. The goal is a team that can explain, challenge and own its work without queuing for my approval.",
    list: ["Hiring and capability mapping", "Direct, teachable design critique", "Ownership matched to readiness"],
  },
};

const cases = {
  typus: {
    index: "Project 03 — Product design",
    title: "Two weeks to a clearer landing page, and 80% more CTA clicks.",
    summary: "The page had plenty of information and no clear path to action. I used attention data to turn a dense feature story into a journey that leads to one decision.",
    context: "A Web3 landing page with short sessions, few CTA clicks, a muddy hierarchy and not much brand credibility.",
    move: "Read the heatmaps and contrast maps, fixed the hierarchy, moved trust signals up, and tied the CTA copy to the rocket concept.",
    evidence: "Delivered in two weeks. CTA clicks went up 80% and engagement improved.",
    quote: "People act on what they can see. Hierarchy decides what they see.",
  },
  c88: {
    index: "Project 02 — Gaming platform",
    title: "A new market needed a new product, not a new coat of paint.",
    summary: "C88 was moving from a Vietnam-focused sportsbook to a casino platform for the Philippines. I rebuilt the product around slot discovery, local trust and promotion paths that convert.",
    context: "The identity and navigation said sports betting. The new market wanted slots and casino games. Large banners and sideways category browsing made finding either harder.",
    move: "Repositioned the brand, rebuilt navigation and game categories, cut the promotional clutter, and made the whole platform consistent and mobile-first.",
    evidence: "Sign-ups rose 53% and click-through rate rose 48%. Navigation satisfaction and brand alignment improved too.",
    quote: "Design for how the market plays, not for what is trending on Dribbble.",
  },
  "game-cards": {
    index: "Project 01 — Design operations at scale",
    title: "Making card production something any designer on the team can run.",
    summary: "Every new game provider brings another wave of multilingual artwork. I treated it as an operating problem: how does a design organization absorb that demand without quality depending on one person?",
    context: "One 82-game run: 246 cards in English, Simplified Chinese and Traditional Chinese. Artwork took 6 min 22 s to generate and the run about 40 minutes end to end (estimate).",
    move: "Written standards, AI-assisted execution and people on the hook. AI executes. People own intent, exceptions and approval.",
    evidence: "One title's cards were built with the wrong art, and the self-check waved them through. We were checking craft, not identity. The fix and reviewer approval are still open.",
    quote: "Speed is only an advantage if the organization can trust what comes out.",
  },
  "visual-design": {
    index: "Project 04 — Visual design",
    title: "Campaign craft that holds up when it is adapted.",
    summary: "Promotional work for digital campaigns: art direction, retouching, brand consistency and channel-specific execution. I focused on making every adaptation read as the same idea.",
    context: "Campaign assets had to grab attention fast, then survive every audience, placement, language and promotional message.",
    move: "Built high-impact key visuals, then turned them into flexible campaign systems that kept their hierarchy, mood and brand recognition.",
    evidence: "Visual design and retouching for several promotional campaigns across 2023–2024.",
    quote: "A campaign system succeeds when every adaptation still feels like the same idea.",
  },
};

const nodes = document.querySelectorAll("[data-system]");
const systemEls = {
  kicker: document.querySelector("#system-kicker"),
  title: document.querySelector("#system-title"),
  copy: document.querySelector("#system-copy"),
  list: document.querySelector("#system-list"),
};

nodes.forEach((node) => {
  node.addEventListener("click", () => {
    const content = systemContent[node.dataset.system];
    nodes.forEach((item) => item.classList.toggle("is-active", item === node));
    systemEls.kicker.textContent = content.kicker;
    systemEls.title.textContent = content.title;
    systemEls.copy.textContent = content.copy;
    systemEls.list.innerHTML = content.list.map((item) => `<li>${item}</li>`).join("");
  });
});

const caseDialog = document.querySelector("[data-case-dialog]");
const dialogFields = ["index", "title", "summary", "context", "move", "evidence", "quote"];

document.querySelectorAll("[data-open-case]").forEach((button) => {
  button.addEventListener("click", () => {
    const caseId = button.dataset.openCase;
    const item = cases[caseId];
    dialogFields.forEach((field) => {
      document.querySelector(`#dialog-${field}`).textContent = item[field];
    });
    document.querySelector("#dialog-body").innerHTML = window.caseStudyContent[caseId].body;
    caseDialog.showModal();
    caseDialog.scrollTop = 0;
  });
});

document.querySelector("[data-close-dialog]").addEventListener("click", () => caseDialog.close());
caseDialog.addEventListener("click", (event) => {
  if (event.target === caseDialog) caseDialog.close();
});

const heroAction = document.querySelector("[data-hero-action]");
if (heroAction && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const actions = ["set direction", "align teams", "build systems"];
  let actionIndex = 0;
  window.setInterval(() => {
    heroAction.classList.add("is-changing");
    window.setTimeout(() => {
      actionIndex = (actionIndex + 1) % actions.length;
      heroAction.textContent = actions[actionIndex];
      heroAction.classList.remove("is-changing");
    }, 240);
  }, 3000);
}
