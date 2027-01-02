const studyImage = (src, alt, caption = "") => `
  <figure class="study-media">
    <img src="${src}" alt="${alt}" loading="lazy" />
    ${caption ? `<figcaption>${caption}</figcaption>` : ""}
  </figure>`;

const studyVideo = (src, caption = "") => `
  <figure class="study-media">
    <video controls muted loop playsinline preload="metadata">
      <source src="${src}" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    ${caption ? `<figcaption>${caption}</figcaption>` : ""}
  </figure>`;

const leadershipLens = (direction, systems, people) => `
      <section class="study-section">
        <p class="study-eyebrow">Leadership lens</p>
        <h3>Direction, systems, people: what this case shows.</h3>
        <div class="study-card-grid study-card-grid-three">
          <article><span>01</span><h4>Direction</h4><p>${direction}</p></article>
          <article><span>02</span><h4>Systems</h4><p>${systems}</p></article>
          <article><span>03</span><h4>People</h4><p>${people}</p></article>
        </div>
      </section>`;

window.caseStudyContent = {
  typus: {
    body: `
      ${studyImage("assets/hd/typus-hero.webp", "Typus Finance hero design with the redesigned interface", "Typus Finance — landing page redesign")}

      <section class="study-section">
        <p class="study-eyebrow">01 / Overview</p>
        <h3>A page full of information and no idea where to send people.</h3>
        <p>When we took over, the landing page had plenty to say and no way of getting visitors to click the CTA. Traffic arrived. It did not convert.</p>
        ${studyImage("assets/hd/typus-original.webp", "Original Typus Finance platform showing yield infrastructure and DeFi gameplay features", "The original visual lacked emotional brand connection, professionalism, and credibility.")}
      </section>
      ${leadershipLens("Set one job for the page: understand the value, trust it, click the CTA. The quality bar was measurable, with primary actions targeted at 16–18% visibility.", "A repeatable method: heatmap and contrast analysis before design, and the same heatmaps to validate the result after.", "Decisions rested on attention data the team could check, not on anyone’s taste.")}

      <section class="study-section">
        <p class="study-eyebrow">02 / Goals and challenges</p>
        <div class="study-columns">
          <div>
            <h4>Goals</h4>
            <ul>
              <li>Increase conversion rate.</li>
              <li>Enhance the brand’s professional image and quality perception.</li>
            </ul>
          </div>
          <div>
            <h4>Challenges</h4>
            <ul>
              <li><strong>Low conversion:</strong> short sessions and a very low CTA click rate.</li>
              <li><strong>Unclear hierarchy:</strong> core value propositions were difficult to identify.</li>
              <li><strong>Weak emotional connection:</strong> the visual tone did not build trust.</li>
              <li><strong>Poor DeFi fit:</strong> flat elements lacked the expected high-tech character.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">03 / Design analysis</p>
        <h3>Heatmaps settled the hierarchy argument.</h3>
        <p>We ran a heatmap analysis to see where attention went, what visitors missed, and where the visual journey fell apart.</p>
        ${studyImage("assets/hd/typus-research.webp", "Heatmap analysis of the original Typus Finance landing page", "The headline and primary CTA attracted attention, while essential features and metrics were frequently missed.")}
        <div class="study-metrics">
          <div><strong>6.8%</strong><span>Text visibility<br />below 11% average</span></div>
          <div><strong>5.1%</strong><span>Subheading visibility<br />below 10% average</span></div>
          <div><strong>35.1%</strong><span>Heading visibility<br />above 19% average</span></div>
          <div><strong>4.9%</strong><span>CTA visibility<br />above 2.4% average</span></div>
        </div>
        ${studyImage("assets/hd/typus-aoi-original.webp", "Areas of Interest analysis for the original Typus page", "Heatmap and Areas of Interest")}
        <div class="study-columns study-columns-compact">
          <div><h4>Key findings</h4><ul><li>14–15% attention values appeared across both critical and non-critical elements.</li><li>Functional modules and navigation had insufficient contrast.</li></ul></div>
          <div><h4>Opportunities</h4><ul><li>Raise primary actions toward 16–18% target visibility.</li><li>Create clearer separation between trading modules and supporting information.</li></ul></div>
        </div>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">04 / Design decisions</p>
        <div class="study-card-grid">
          <article><span>01</span><h4>Immersive dark mode</h4><p>Key messages got the light and secondary elements got dimmed. Futuristic visuals and micro-interactions gave a DeFi product the high-tech look it was missing.</p></article>
          <article><span>02</span><h4>Stronger hierarchy</h4><p>Transaction volume, user count and other trust-building numbers moved up the page and got contrast to match.</p></article>
          <article><span>03</span><h4>Clearer modules</h4><p>Trading, Earnings and DeFi Gamification became three separate groups, each easy to take in on its own.</p></article>
          <article><span>04</span><h4>Motivating CTA</h4><p>“Launch” became “Start Your Engine!”, which fits the rocket concept and gives the button some energy.</p></article>
        </div>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">05 / Solutions</p>
        <h3>From structure to a direction we could test.</h3>
        ${studyImage("assets/hd/typus-wireframes.webp", "Typus Finance wireframe explorations for desktop and mobile", "Initial wireframe explorations")}
        ${studyImage("assets/hd/typus-lofi.webp", "Low-fidelity Typus Finance interface mockup", "Lo-fi mockup establishing the product structure and gamification areas")}
        <h4 class="study-subtitle">Heatmap validation</h4>
        <p>On the redesign, attention gathered around the key metrics, the trading modules and the primary CTA, which is where we wanted it.</p>
        ${studyImage("assets/hd/typus-aoi-redesign.webp", "Heatmap showing attention flow on the redesigned Typus interface", "Redesigned Areas of Interest")}
        <div class="study-metrics">
          <div><strong>14%</strong><span>Text visibility<br />above 11% average</span></div>
          <div><strong>11.4%</strong><span>Subheading visibility<br />above 10% average</span></div>
          <div><strong>9.7%</strong><span>CTA visibility<br />above 3.4% average</span></div>
          <div><strong>23.1%</strong><span>Image visibility<br />above 17% average</span></div>
        </div>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">06 / Before and after</p>
        <div class="study-media-grid study-media-grid-tall">
          ${studyImage("assets/hd/typus-contrast-original.webp", "Original Typus Finance contrast map", "Original: important and secondary UI competed for attention")}
          ${studyImage("assets/hd/typus-contrast-redesign.webp", "Redesigned Typus Finance contrast map", "Redesign: CTAs, metrics, and modules form clearer focal areas")}
        </div>
        <ul class="study-callout-list">
          <li>Dark mode improved readability by 40%.</li>
          <li>Key CTAs reached high-contrast values of 16–17%.</li>
          <li>Distinct color-temperature zones clarified module boundaries.</li>
        </ul>
        ${studyImage("assets/hd/typus-final.webp", "Before-and-after comparison of the final Typus Finance design", "Final design implementation")}
      </section>

      <section class="study-section study-impact">
        <p class="study-eyebrow">07 / Impact</p>
        <h3>People looked at the right things, then clicked them.</h3>
        <div class="study-metrics study-metrics-large">
          <div><strong>+80%</strong><span>CTA clicks</span></div>
          <div><strong>+45%</strong><span>User engagement</span></div>
          <div><strong>+63%</strong><span>Strategy completion</span></div>
          <div><strong>−32%</strong><span>Support tickets</span></div>
        </div>
        <p>The redesign also recorded an 87% user satisfaction rating. Evidence-led hierarchy, a stronger brand and tighter messaging moved the page from telling people things to getting them to act.</p>
        <h4 class="study-subtitle">Next steps</h4>
        <ul>
          <li>Develop personalized strategy recommendations based on user behavior and goals.</li>
          <li>Expand educational content with interactive tutorials and simulations.</li>
          <li>Integrate additional portfolio-performance visualization tools.</li>
          <li>Create a mobile-optimized experience for on-the-go monitoring.</li>
        </ul>
      </section>
    `,
  },

  c88: {
    body: `
      ${studyImage("assets/hd/c88-hero.webp", "C88 Games redesigned mobile casino platform", "C88 Games — platform redesign for the Philippines market")}

      <section class="study-section">
        <p class="study-eyebrow">01 / Overview</p>
        <h3>A sportsbook that had to learn to be a casino.</h3>
        <p>C88 Games, a leading online gaming platform in the Philippines, asked us to redesign the experience as the product grew into a full online casino. It had plenty of content and features. It also had a weak visual identity, awkward navigation and little local resonance, which made players hard to win and harder to keep.</p>
        <div class="study-columns">
          <div><h4>Original market</h4><p>Vietnam, where sports betting dominated the gambling landscape.</p></div>
          <div><h4>New market</h4><p>The Philippines, where slots and casino products required a complete rebranding and content-priority shift.</p></div>
        </div>
      </section>
      ${leadershipLens("Repositioned a sportsbook as a casino-first product for the Philippines, with player interviews shaping the direction.", "A design system, brand visual guidelines and marketing material, so the platform stayed consistent across surfaces.", "I coached 5 designers to build the design system, plan the usability test, and create the brand visual guidelines and marketing material.")}

      <section class="study-section">
        <p class="study-eyebrow">02 / Goals and challenges</p>
        <div class="study-card-grid study-card-grid-three">
          <article><span>01</span><h4>Brand recognition</h4><p>Establish a strong and locally relevant identity in the Philippine market.</p></article>
          <article><span>02</span><h4>User acquisition</h4><p>Create a more immersive first-touch experience that motivates exploration.</p></article>
          <article><span>03</span><h4>Retention</h4><p>Use gamified elements to drive early engagement and continued use.</p></article>
        </div>
        <div class="study-columns">
          <div><h4>Visual disconnection</h4><p>The sports-betting aesthetic failed to express the diversity and entertainment value of casino gaming.</p></div>
          <div><h4>Low emotional connection</h4><p>Limited cultural relevance and brand personality created low trust and little motivation to explore.</p></div>
        </div>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">03 / User research</p>
        <h3>Asking the people who actually play.</h3>
        <p>We interviewed active online gaming players in the Philippines about first impressions, finding games and how the product made them feel.</p>
        ${studyImage("assets/hd/c88-interview.webp", "Users participating in a C88 research interview", "User interview session")}
        <div class="study-quote-grid">
          <blockquote>“It looks simple and clean… but not like a casino.”</blockquote>
          <blockquote>“I usually play slot machines, sabong, and instant games.”</blockquote>
          <blockquote>“There are so many categories, but you can only see a few at once.”</blockquote>
        </div>
        <h4 class="study-subtitle">Pain points</h4>
        <ul>
          <li>Horizontal swiping hid most game categories at any given moment.</li>
          <li>Oversized banners distracted players and ate the space games needed.</li>
          <li>The sportsbook look did not match what people expect from a casino.</li>
        </ul>
        ${studyImage("assets/hd/c88-market-comparison.webp", "Comparison of the 20BET, 22BET, BC.GAME, BET88 and C88 mobile home pages. Promotion takes 42, 19, 25, 30 and 17 percent of the screen. The first game appears 65, 44, 49, 45 and 26 percent down. C88 is shown with its new side navigation and is the lightest of the five.", "Page structure and visual style compared. C88 has its new navigation but not yet the dark theme. Competitor screens: January 2027.")}
      </section>

      <section class="study-section">
        <p class="study-eyebrow">04 / Design decisions</p>
        <div class="study-decision">
          <div><span>01</span><h4>Casino visual language</h4><p>A dark interface with high-contrast neon gave the product a casino atmosphere, eased visual fatigue and raised perceived value.</p></div>
          ${studyImage("assets/hd/c88-dark-theme.webp", "C88 dark casino interface with neon visual elements", "Visual style and brand reinforcement")}
        </div>
        <div class="study-decision">
          <div><span>02</span><h4>Navigation optimization</h4><p>One vertical scroll replaced the horizontal swiping. Categories follow how people play, with popular games at the top.</p></div>
          ${studyImage("assets/hd/c88-navigation.webp", "Before and after comparison of C88 game navigation", "Game-category navigation redesign")}
        </div>
        <div class="study-decision">
          <div><span>03</span><h4>Gamified retention</h4><p>Daily check-ins, lucky spins, task challenges and bonuses give players a reason to engage early and a reason to come back.</p></div>
          ${studyImage("assets/hd/c88-gamification.webp", "C88 lucky wheel, daily sign-in, missions, and bonus features", "Engagement and retention features")}
        </div>
        <div class="study-decision">
          <div><span>04</span><h4>Branded motion</h4><p>Microcopy and custom animation give the brand a personality in the moments when players wait or win.</p></div>
          ${studyVideo("assets/portfolio/c88-motion.mp4", "Customized branded animation")}
        </div>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">05 / Usability testing</p>
        <p>We tested early prototypes and watched how players moved through them. The direction held up. The friction points we found were fixed before delivery.</p>
        ${studyImage("assets/hd/c88-usability.webp", "Participants testing the redesigned C88 mobile platform", "Interactive usability-testing session")}
        <div class="study-quote-grid study-quote-grid-two">
          <blockquote>“The new design is very casino-esque. The interface is rich and detailed, very different from other brands.”</blockquote>
          <blockquote>“The games are categorized at a glance, with the most frequently played ones at the top.”</blockquote>
        </div>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">06 / Final design</p>
        ${studyImage("assets/hd/c88-process.webp", "C88 sketches, wireframes, and high-fidelity mockups", "Sketch → wireframe → mockup")}
        <div class="study-media-grid">
          ${studyImage("assets/hd/c88-daily-signin.webp", "C88 daily sign-in experience", "Daily sign-in activity")}
          ${studyImage("assets/hd/c88-holiday.webp", "C88 holiday campaign theme", "Customized holiday theme")}
          ${studyImage("assets/hd/c88-vip.webp", "C88 VIP bonus experience", "VIP bonus")}
          ${studyImage("assets/hd/c88-games.webp", "C88 game lobby and wheel of fortune mobile screens", "Mobile platform overview")}
        </div>
        ${studyImage("assets/hd/c88-final.webp", "C88 mobile app screens showing missions, promotions, and the game lobby", "Dark backgrounds, neon highlights, and detailed graphics create a cohesive casino atmosphere.")}
      </section>

      <section class="study-section study-impact">
        <p class="study-eyebrow">07 / Impact and takeaways</p>
        <h3>A casino built for how the Philippines plays, with numbers to show for it.</h3>
        <div class="study-metrics study-metrics-large">
          <div><strong>+53%</strong><span>Sign-up rate</span></div>
          <div><strong>+48%</strong><span>Click-through rate</span></div>
          <div><strong>↑</strong><span>Navigation satisfaction</span></div>
          <div><strong>↑</strong><span>Brand alignment</span></div>
        </div>
        <p>Once the product was built around local expectations and behavior, a generic sportsbook became an engaging, gamified casino. Usability, brand perception, engagement and retention all improved.</p>
        <ul>
          <li>Conversion depended on a visual style, tone of voice and trust signals that felt local.</li>
          <li>Microcopy and interaction design moved players emotionally at the moments that mattered.</li>
          <li>Future iterations should add deeper accessibility audits and earlier A/B testing.</li>
        </ul>
        <h4 class="study-subtitle">Next steps</h4>
        <ul>
          <li>Extend localization strategies to other regions and gaming preferences.</li>
          <li>Add achievement badges and loyalty rewards.</li>
          <li>Improve accessibility to meet global standards.</li>
          <li>Introduce AI-driven game recommendations.</li>
        </ul>
      </section>
    `,
  },

  "game-cards": {
    body: `
      ${studyImage("assets/hd/game-cards-cover.webp", "A ticket feeding three games through the pipeline: source art, AI-cleaned art and finished game cards", "One ticket, three games: source art, AI-cleaned art, finished card.")}

      <section class="study-section">
        <p class="study-eyebrow">Overview</p>
        <h3>The cards were never the hard part.</h3>
        <p>I treated it as an operating problem, not a production one. My answer: written standards, AI-assisted execution, and people who stay accountable. This case follows one 82-game run: what the system delivered, where it failed, and what that means for scaling it.</p>
      </section>

      ${leadershipLens("Make quality a property of the process, not of an individual.", "Shared components, testable rules, an operating manual and reusable AI skills.", "AI executes. People own intent, exceptions and approval.")}


      <section class="study-section">
        <p class="study-eyebrow">At a glance</p>
        <h3>One 82-game run.</h3>
        <div class="study-metrics">
          <div><strong>82</strong><span>games, 246 cards in English, Simplified Chinese and Traditional Chinese</span></div>
          <div><strong>6 min 22 s</strong><span>to generate the artwork</span></div>
          <div><strong>~40 min</strong><span>end to end (estimate)</span></div>
          <div><strong>1</strong><span>title built with the wrong art, which exposed a gap in how we check</span></div>
        </div>
        <p>That fix and reviewer approval are still open.</p>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">01 / The leadership question</p>
        <h3>The bottleneck was never only production.</h3>
        <p>Card production looks like execution. Underneath it is a stack of judgment calls: what to do when an asset is missing, how far AI may redraw a client’s art, when a title should wrap and when it should shrink. Keep those calls in one designer’s head and the team can’t scale, hand over or audit them, or let that designer take a holiday.</p>
        <p>I set one bar for success: <strong>any designer in the organization should be able to produce the same output.</strong></p>
        <div class="study-columns">
          <div><h4>My role</h4><p>I defined the problem, set the quality rules, made the trade-off calls and designed the review process.</p></div>
          <div><h4>Timeline and tools</h4><p>December 2026. Claude, Figma, Magnific, Jira, Google Drive.</p></div>
        </div>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">02 / The operating model</p>
        <h3>Automate execution. Keep accountability human.</h3>
        <div class="study-table-wrap"><table class="study-table">
          <thead><tr><th>Stage</th><th>AI does</th><th>People own</th></tr></thead>
          <tbody>
            <tr><td>Intake</td><td>Reads the ticket and game list</td><td>Priority: what gets made</td></tr>
            <tr><td>Assets</td><td>Matches art to the list, flags gaps</td><td>Calls no rule covers</td></tr>
            <tr><td>Artwork</td><td>Removes titles, rebuilds backgrounds</td><td>Brand and art integrity</td></tr>
            <tr><td>Layout</td><td>Builds from the shared component</td><td>The design standard</td></tr>
            <tr><td>Delivery</td><td>Self-checks, lists exceptions</td><td>Approval and release</td></tr>
          </tbody>
        </table></div>
        <p>Three principles hold it together:</p>
        <ul>
          <li><strong>Write taste down.</strong> A rule a team can test beats a preference only one person can apply. Titles stop at a 24px floor and four lines; a Chinese line never holds a single character.</li>
          <li><strong>Flag, don’t guess.</strong> Stand-ins and AI-redrawn art are declared, so reviewers know where to look.</li>
          <li><strong>Protect what already exists.</strong> Existing work is never overwritten, and ticket status stays in human hands.</li>
        </ul>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">03 / What the system produced</p>
        <h3>Before and after.</h3>
        <p>This run re-produced an already approved ticket on a new page, leaving the original work untouched. Each set reads left to right: source art, AI-cleaned art, finished card.</p>
        ${studyImage("assets/hd/alien.webp", "Source art, cleaned art and finished card: the character is kept and the title area becomes background", "The character and composition carry over. The title area becomes extended background.")}
        ${studyImage("assets/hd/riches.webp", "Source art, cleaned art and finished card: coins and treasure generated in the lower half", "The lower half, hidden by the title, is rebuilt with coins and treasure.")}
        ${studyImage("assets/hd/jewels.webp", "Source art, cleaned art and finished card: body, plants and path generated", "Here the model invents a body, foliage and a path. This is new artwork, so it needs a reviewer’s approval.")}
      </section>

      <section class="study-section">
        <p class="study-eyebrow">04 / Where the time goes</p>
        <h3>Generation is the smallest block.</h3>
        <div class="study-table-wrap"><table class="study-table">
          <thead><tr><th>Stage</th><th>Time</th><th>Share</th></tr></thead>
          <tbody>
            <tr><td>Intake and source assets</td><td>about 16 min</td><td>about 41%</td></tr>
            <tr><td>Image generation, including retries</td><td>6 min 22 s</td><td>about 16%</td></tr>
            <tr><td>Build and self-check</td><td>about 17 min</td><td>about 43%</td></tr>
            <tr><td><strong>Total</strong></td><td><strong>about 40 min</strong></td><td><strong>100%</strong></td></tr>
          </tbody>
        </table></div>
        <p><strong>The implication for investment:</strong> generation is already the smallest block. The larger gains are likely in the work around it: asset access, intake and verification. A faster model alone would not change much.</p>
        <p class="study-note">Generation time comes from file timestamps. The total is an estimate that includes waiting for network access. Banner work is excluded. There is no timed manual baseline, so I make no savings claim.</p>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">05 / The failure that mattered</p>
        <h3>The self-check passed the wrong art.</h3>
        <p>A retry picked up another game’s source image. Three cards, one per language, carried the wrong art. The self-check passed them.</p>
        ${studyImage("assets/hd/wrong-art.webp", "Source art of the affected title, its card with the wrong art, and the card the art belongs to", "Left to right: the correct source art, the card as built, and the game the art actually belongs to.")}
        <p>The root cause was in the system, not just in one step. We checked craft (leftover logos, line breaks) but not identity (is this the right game?). When output is produced in minutes, <strong>verification has to be designed as deliberately as production.</strong></p>
        <p>The controls I am adding:</p>
        <div class="study-table-wrap"><table class="study-table">
          <thead><tr><th>Gap</th><th>Control</th></tr></thead>
          <tbody>
            <tr><td>Source ID entered by hand on retry</td><td>Look it up from the file number</td></tr>
            <tr><td>Self-check never compared with the source</td><td>Side-by-side review of every card</td></tr>
          </tbody>
        </table></div>
        <p>Smaller exceptions were surfaced for review: one title blocked by content checks (composited stand-in), 35 bordered source images (cropped) and a font weight that would not load (Bold used).</p>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">06 / From workflow to capability</p>
        <h3>A workflow only its author can run is a personal shortcut.</h3>
        <p>I had it documented as an operating manual (access, setup, production rules, review, troubleshooting) and reusable Claude skills for cards and banners.</p>
      </section>

      <section class="study-section">
        <p class="study-eyebrow">07 / What I would do next</p>
        <h3>Adoption and measurement make it real.</h3>
        <p>A manual shows the author can explain the process. The test is whether someone else can run it.</p>
        <ul>
          <li><strong>Prove transfer.</strong> Have a designer who did not build it run a batch from the manual alone.</li>
          <li><strong>Set a scorecard.</strong> Lead time per batch, first-pass approval rate, errors caught before and after review, cost per title.</li>
          <li><strong>Time a manual baseline,</strong> so return on investment rests on evidence.</li>
          <li><strong>Name an owner</strong> for the rules, so each failure updates the standard.</li>
          <li><strong>Set the boundary for AI-altered art</strong> with the business, including who can approve it.</li>
        </ul>
      </section>
    `,
  },

  "visual-design": {
    body: `
      ${studyImage("assets/hd/visual-design.webp", "Casino promotional billboard created for a 100 percent reward campaign", "Visual Design — promotional and campaign work")}

      <section class="study-section">
        <p class="study-eyebrow">01 / Overview</p>
        <h3>Same idea, every placement.</h3>
        <p>Promotional and campaign work from 2023–2024: visual direction, retouching, composition, localized messaging, and execution across digital placements.</p>
      </section>
      ${leadershipLens("I set the art direction: one campaign idea that keeps its hierarchy, mood and brand recognition in every placement.", "Flexible campaign systems that adapt one key visual across channels, languages and messages without starting over.", "I coached the team on image processing, typography and motion design.")}

      <section class="study-section">
        <p class="study-eyebrow">02 / Selected work</p>
        <div class="study-gallery">
          ${studyImage("assets/hd/visual-05.webp", "Promotional casino campaign key visual", "Campaign key visual 01")}
          ${studyImage("assets/hd/visual-06.webp", "Casino promotional design with branded composition", "Campaign key visual 02")}
          ${studyImage("assets/hd/visual-07.webp", "Promotional visual design for an online gaming campaign", "Campaign key visual 03")}
          ${studyImage("assets/hd/visual-08.webp", "Wide-format online gaming promotional banner", "Digital campaign banner")}
          ${studyImage("assets/hd/visual-09.webp", "Localized casino promotion artwork", "Localized promotional design 01")}
          ${studyImage("assets/hd/visual-10.webp", "Localized digital gaming campaign visual", "Localized promotional design 02")}
          ${studyImage("assets/hd/visual-11.webp", "Casino campaign art direction and retouching", "Campaign art direction 01")}
          ${studyImage("assets/hd/visual-12.webp", "Online casino banner campaign design", "Campaign art direction 02")}
          ${studyImage("assets/hd/visual-13.webp", "Gaming promotion with visual effects and typography", "Promotional composition")}
          ${studyImage("assets/hd/visual-14.webp", "Digital campaign visual for casino marketing", "Marketing visual")}
          ${studyImage("assets/hd/visual-15.webp", "Casino campaign image retouching and layout", "Retouching and campaign layout")}
        </div>
      </section>
    `,
  },
};
