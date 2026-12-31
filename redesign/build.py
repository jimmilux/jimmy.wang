"""Builds preview-dark.html and preview-light.html from the live index.html.
Copy, numbers and case content are lifted verbatim so they cannot drift."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "index.html").read_text()

def grab(pattern):
    m = re.search(pattern, src, re.S)
    assert m, pattern
    return m.group(0)

cards = re.findall(r'<article class="case-card.*?</article>', src, re.S)
assert len(cards) == 4
def retag(card, i):
    card = re.sub(r'case-visual case-photo visual-\w+ case-thumbnail', 'case-thumbnail', card)
    if 'case-featured' in card:
        return card.replace('<article class="case-card case-featured">', '<article class="case-card case-featured" data-reveal>')
    return card.replace('<article class="case-card">', f'<article class="case-card" data-reveal style="--d:{0.06*i:.2f}s">')
cases_html = "\n".join("          " + retag(c, i) for i, c in enumerate(cards))

hero_h1 = grab(r'<h1 id="hero-title".*?</h1>')
hero_deck = grab(r'<p class="hero-deck">.*?</p>')
about_lead = grab(r'<p class="about-lead">.*?</p>')
about_copy = grab(r'<div class="about-copy">.*?\n          </div>')
signals = grab(r'<div class="about-signals".*?\n        </div>')
meta_desc = grab(r'<meta\s+name="description".*?/>')

TEMPLATE = """<!doctype html>
<html lang="en" data-theme="__THEME__">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="robots" content="noindex" />
    __META_DESC__
    <meta name="theme-color" content="__THEME_COLOR__" />
    <title>Jimmy Wang — Design Leadership for Complex Products</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    __FONTS__
    <script>document.documentElement.classList.add("js");</script>
    <link rel="stylesheet" href="redesign/redesign.css" />
    <link rel="stylesheet" href="redesign/study.css" />
  </head>
  <body>
    <a class="skip-link" href="#work">Skip to selected work</a>

    <header class="topbar" aria-label="Primary navigation">
      <a class="monogram" href="#top" aria-label="Jimmy Wang, home"><span>JW</span></a>
      <nav>
        <a href="#leadership">Leadership</a>
        <a href="#work">Selected work</a>
        <a href="#about">About</a>
      </nav>
      <a class="contact-link" href="#contact">Contact <span aria-hidden="true">↓</span></a>
    </header>

    <main id="top">
      <section class="hero" id="hero" aria-labelledby="hero-title">
        <div class="hero-aura" aria-hidden="true"><i></i><i></i></div>
        <div class="shell hero-body">
        <div class="hero-copy">
          <p class="eyebrow">Taipei · Global product teams</p>
          __HERO_H1__
          __HERO_DECK__
          <div class="hero-actions">
            <a class="button button-primary" href="#work">Selected Work</a>
          </div>
        </div>
        <div class="hero-foot">
          <p>Product strategy · Design operations · Team growth · Experience quality</p>
          <span>Scroll for the evidence</span>
        </div>
        </div>
      </section>

      <section class="leadership section-shell" id="leadership" aria-labelledby="leadership-title">
        <div class="section-heading" data-reveal>
          <p class="section-index">01 / Leadership system</p>
          <h2 id="leadership-title">Design leadership is an operating system, not a title.</h2>
          <p>I connect what executives want to the everyday decisions a team can actually repeat.</p>
        </div>

        <div class="system-layout" data-reveal style="--d:.08s">
          <div class="system-visual" aria-label="Leadership system">
            <div class="system-core">
              <span>Outcome</span>
              <strong>Quality<br />at scale</strong>
            </div>
            <div class="segmented" role="group" aria-label="Leadership layers">
              <span class="segment-thumb" aria-hidden="true"></span>
              <button class="system-node node-direction is-active" data-system="direction" type="button"><span>01</span>Direction</button>
              <button class="system-node node-systems" data-system="systems" type="button"><span>02</span>Systems</button>
              <button class="system-node node-people" data-system="people" type="button"><span>03</span>People</button>
            </div>
          </div>

          <div class="system-detail" aria-live="polite">
            <p class="detail-kicker" id="system-kicker">01 — Direction</p>
            <h3 id="system-title">Make the “why” visible before the team draws the “what.”</h3>
            <p id="system-copy">I turn business priorities, market signals and user evidence into a design direction the whole product team can evaluate, and not just admire.</p>
            <ul id="system-list">
              <li>Product and experience principles</li>
              <li>Decision narratives for executives</li>
              <li>Clear quality bars and success measures</li>
            </ul>
            <div class="detail-hint">Select a layer to inspect the system</div>
          </div>
        </div>
      </section>

      <section class="work section-shell" id="work" aria-labelledby="work-title">
        <div class="section-heading work-heading" data-reveal>
          <p class="section-index">02 / Evidence</p>
          <h2 id="work-title">Selected work from real products, with the outcomes attached.</h2>
        </div>

        <div class="case-grid">
__CASES__
        </div>
      </section>

      <section class="about section-shell" id="about" aria-labelledby="about-title">
        <div class="about-intro" data-reveal>
          <p class="section-index">03 / About</p>
          <h2 id="about-title">I build design organizations that keep up with the business.</h2>
        </div>
        <div class="about-grid" data-reveal>
          __ABOUT_LEAD__
          __ABOUT_COPY__
        </div>
        __SIGNALS__
      </section>

      <section class="contact section-shell" id="contact" aria-labelledby="contact-title">
        <div class="contact-heading" data-reveal>
          <p class="section-index">04 / Contact</p>
          <h2 id="contact-title">Let’s make design quality something the business can count on.</h2>
        </div>
        <div class="contact-list" aria-label="Contact details" data-reveal>
          <a href="mailto:jimmilux@proton.me"><span>Email</span><strong>jimmilux@proton.me</strong></a>
        </div>
        <div class="footer-meta"><span>Jimmy Wang · Design Leadership</span><span>Taipei / Global</span><span>© 2026</span></div>
      </section>
    </main>

    <dialog id="project-details" class="case-dialog" data-case-dialog aria-labelledby="dialog-title">
      <div class="dialog-grab" data-dialog-grab aria-hidden="true"><span></span></div>
      <button class="dialog-close" type="button" data-close-dialog aria-label="Close case study">Close <span>×</span></button>
      <div class="dialog-inner">
        <p class="dialog-index" id="dialog-index"></p>
        <h2 id="dialog-title"></h2>
        <p class="dialog-summary" id="dialog-summary"></p>
        <div class="decision-grid">
          <div><span>Context</span><p id="dialog-context"></p></div>
          <div><span>Design response</span><p id="dialog-move"></p></div>
          <div><span>Evidence</span><p id="dialog-evidence"></p></div>
        </div>
        <blockquote id="dialog-quote"></blockquote>
        <div class="case-study-body" id="dialog-body"></div>
      </div>
    </dialog>

    <script src="case-studies.js"></script>
    <script src="redesign/script.js"></script>
  </body>
</html>
"""

FONTS_DARK = """<link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Mozilla+Headline:wght@200..700&display=swap" rel="stylesheet" />"""

for theme, color, fonts, out in [
    ("dark", "#090c0a", FONTS_DARK, "preview-dark.html"),
    ("light", "#f5f5f7", "", "preview-light.html"),
]:
    html = (TEMPLATE
        .replace("__THEME__", theme).replace("__THEME_COLOR__", color)
        .replace("__FONTS__", fonts).replace("__META_DESC__", meta_desc)
        .replace("__HERO_H1__", hero_h1).replace("__HERO_DECK__", hero_deck)
        .replace("__CASES__", cases_html)
        .replace("__ABOUT_LEAD__", about_lead).replace("__ABOUT_COPY__", about_copy)
        .replace("__SIGNALS__", signals))
    (root / out).write_text(html)
    print(out, len(html))
