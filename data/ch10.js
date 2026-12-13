/* Chapter 10 — Creating Effective Organizational Designs
   Source: Dess et al., Strategic Management: Text & Cases (McGraw Hill) */
window.STUDY_CHAPTERS = window.STUDY_CHAPTERS || [];
window.STUDY_CHAPTERS.push({
  id: "ch10",
  number: 10,
  title: "Effective Organizational Designs",
  tagline: "How managers align organizational structure, global units, boundaryless designs (barrier-free, modular, virtual), and ambidextrous architectures to execute strategy and innovate simultaneously.",

  objectives: [
    { code: "LO 10-1", text: "Explain the growth patterns of major corporations and the relationship between a firm’s strategy and its structure.", topics: ["t1"] },
    { code: "LO 10-2", text: "Identify each of the traditional types of organizational structure: simple, functional, divisional, and matrix.", topics: ["t2", "t3"] },
    { code: "LO 10-3", text: "Describe the implications of a firm’s international operations for organizational structure.", topics: ["t4"] },
    { code: "LO 10-4", text: "Identify the different types of boundaryless organizations—barrier-free, modular, and virtual—and their relative advantages and disadvantages.", topics: ["t5", "t6", "t7"] },
    { code: "LO 10-5", text: "Explain the need for creating ambidextrous organizational designs that enable firms to explore new opportunities and effectively integrate existing operations.", topics: ["t8"] }
  ],

  bigPicture: `
    <p>Even the sharpest business, corporate, or international strategy will fail without the right <strong>organizational design</strong> to execute it. Chapter 10 covers three progressive layers of modern design:</p>
    <div class="layers">
      <div class="layer outer"><span>1. Traditional &amp; International Structures (LO 10-1 to 10-3)</span><small>Growth Path: Simple → Functional → Divisional (SBU / Holding) · Matrix · 5 International Forms &amp; Global Startups</small>
        <div class="layer inner"><span>2. Boundaryless Designs (LO 10-4)</span><small>Permeable Boundaries: Barrier-Free · Modular · Virtual + Coordination &amp; Relational Trade-offs</small>
          <div class="layer core"><span>3. Ambidextrous Designs (LO 10-5)</span><small style="color:#e0e7ff;margin:4px 0 0">Alignment (Today) + Adaptability (Tomorrow)</small></div>
        </div>
      </div>
    </div>
    <p>Effective managers balance two timeless structural tensions: <strong>dividing tasks</strong> into focused units while <strong>integrating</strong> them so information, talent, and innovation flow seamlessly.</p>`,

  openingCase: {
    title: "Learning from Mistakes: Boeing’s 787 Dreamliner Modular Outsourcing Crisis",
    html: `<p>The <strong>Boeing 787 Dreamliner</strong> was a technological marvel — the first commercial airliner with a composite skin instead of aluminum, slashing fuel burn by <strong>20%</strong> vs. the 767 and drawing <strong>900+ orders</strong> before its first flight. To limit upfront investment, Boeing abandoned its traditional in-house engineering model and adopted a <strong>modular structure</strong>, handing detailed design, engineering, and manufacturing of major subsystems to <strong>~50 suppliers across 4 continents</strong> while Seattle handled final assembly.</p>
    <p><strong>What went wrong?</strong> Many suppliers lacked engineering depth and quietly subcontracted work further, breaking oversight (former aviation chief <strong>Jim Albaugh</strong>: <em>“We gave work to people that had never really done this kind of technology before, and we didn’t provide the oversight that was necessary”</em>). Boeing had to spend <strong>~$1 billion</strong> buying Vought Aircraft’s fuselage unit, co-locate suppliers for 6 months when the nose and fuselage didn’t fit together, and endure a <strong>2013 fleet grounding</strong> over outsourced lithium-ion battery fires.</p>
    <p><strong>Costly outcome:</strong> Delivered <strong>3 years late</strong> and billions over budget (costing more than in-house design). Former CEO <strong>Jim McNerney</strong> admitted the plan packed <em>“too many firsts all at once.”</em></p>
    <p class="lesson"><strong>Lesson:</strong> Outsourcing and modular structures can cut costs only when paired with strong oversight — giving away core engineering control invites catastrophic delays, cost overruns, and quality crises.</p>`
  },

  topics: [
    /* ---------------------------------------------------------------- T1 */
    {
      id: "t1", lo: "LO 10-1", short: "Strategy & Structure Growth",
      title: "Corporate Growth Patterns & the Two-Way Strategy–Structure Link",
      summary: `<strong>Organizational structure</strong> defines the formalized patterns of interactions linking a firm’s tasks, technologies, and people — balancing the division of labor into specialized groups against the integration needed for efficiency. As firms grow in revenue, diversify products, and expand overseas, their structures evolve along predictable paths (Exhibit 10.1), typically from <em>Simple → Functional → Divisional → International</em>. Crucially, the relationship runs <strong>both ways</strong>: while structure generally follows strategy, an existing structure is costly and slow to change and therefore actively shapes what strategies a firm can formulate and execute (as <strong>Pfizer’s</strong> COVID-19 vaccine breakthrough proves).`,
      keyPoints: [
        "<strong>Two conflicting forces of structure:</strong> Every structure must balance (1) <em>division of tasks</em> into meaningful specialized groupings with (2) <em>integration</em> of those groupings to ensure efficiency and effectiveness.",
        "<strong>Exhibit 10.1 (Galbraith &amp; Kazanjian — Dominant Growth Patterns):</strong> Most firms begin small with a <strong>Simple Structure</strong>; as revenue and staff grow, they adopt a <strong>Functional Structure</strong> to boost efficiency and manage vertical integration.",
        "<strong>Three branching paths from Functional Structure:</strong> (1) <em>Related diversification</em> (dominant U.S. path) → <strong>Divisional Structure</strong> → <strong>International Structures</strong>; (2) <em>Vertical integration</em> → vertically integrated <strong>Functional</strong> → <strong>Worldwide Functional</strong> → (if diversified) International Structures; (3) <em>Unrelated (conglomerate) diversification</em> → <strong>Holding Company Structure</strong> → <strong>Worldwide Holding Company</strong>.",
        "<strong>Structure ALSO influences strategy formulation:</strong> Changing an entrenched structure is expensive and disruptive (executive resistance, relocations, hiring/training costs) — so managers cannot formulate realistic strategy without accounting for existing structural capabilities.",
        "<strong>Strategy Spotlight 10.2 (Pfizer’s Record-Time COVID-19 Vaccine):</strong> CEO <strong>Albert Bourla</strong> (appointed Jan 2019) reshaped Pfizer around a competitive internal resource-allocation culture (<em>“You are here to compete for resources… bring me proposals that significantly improve the standard of care”</em>). Pfizer’s existing <strong>decentralized drug-development structure</strong> enabled seamless, low-conflict collaboration with Germany’s <strong>BioNTech</strong>.",
        "<strong>Speed + Heritage + Independence at Pfizer:</strong> Backed by its 170+ year safety heritage, Pfizer committed hundreds of millions upfront to build a global manufacturing network <em>before</em> vaccine approval — declining federal funding to avoid government-agency delays (a friction rival <strong>Moderna</strong> faced after taking federal funds)."
      ],
      definitions: [
        { term: "Organizational structure", def: "The formalized patterns of interactions that link a firm’s tasks, technologies, and people — defining responsibilities, hierarchy, information flows, and balancing task division with integration." }
      ],
      visual: `
        <div class="gp-wrap">
          <div class="gp-top">
            <div class="gp-node dom"><b>1. Simple Structure</b><small>Small startup · Owner-manager</small></div>
            <div class="gp-arrow dom">↓ <span>Growth in revenues &amp; employees</span></div>
            <div class="gp-node dom"><b>2. Functional Structure</b><small>Grouped by Production, Marketing, R&amp;D, Finance</small></div>
          </div>
          <div class="gp-branches">
            <div class="gp-col">
              <div class="gp-tag">Unrelated Diversification</div>
              <div class="gp-node alt1"><b>Holding Company</b><small>Conglomerate · Tiny HQ</small></div>
              <div class="gp-arrow">↓ <span>Intl expansion</span></div>
              <div class="gp-node alt1"><b>Worldwide Holding</b><small>Unrelated global units</small></div>
            </div>
            <div class="gp-col gp-dom">
              <div class="gp-tag dom">★ Dominant U.S. Path (Related Div.)</div>
              <div class="gp-node dom"><b>3. Divisional Structure</b><small>Product / Market divisions (M-Form)</small></div>
              <div class="gp-arrow dom">↓ <span>Intl expansion</span></div>
              <div class="gp-node dom"><b>4. International Structures</b><small>Intl Div · Geo Area · WW Product · WW Matrix</small></div>
            </div>
            <div class="gp-col">
              <div class="gp-tag">Vertical Integration</div>
              <div class="gp-node alt2"><b>Functional (Integrated)</b><small>High volume · Single core line</small></div>
              <div class="gp-arrow">↓ <span>Intl expansion</span></div>
              <div class="gp-node alt2"><b>Worldwide Functional</b><small>Global functional scale</small></div>
            </div>
          </div>
        </div>
        <p class="caption">Exhibit 10.1 — Dominant Growth Patterns of Large Corporations (Galbraith &amp; Kazanjian)</p>`,
      tables: [
        { title: "How Strategy Drives Structural Shifts (Exhibit 10.1 Summary)",
          headers: ["Strategic Shift", "Resulting Structure", "Core Reason"],
          rows: [
            ["Initial startup / narrow line", "<strong>Simple Structure</strong>", "Informal direct supervision is fastest and cheapest"],
            ["Sales growth &amp; higher volume", "<strong>Functional Structure</strong>", "Owner needs specialists (marketing, engineering, accounting)"],
            ["Related product/market diversification", "<strong>Divisional Structure</strong>", "Separates strategic vs. operating control by product/market"],
            ["Unrelated (conglomerate) diversification", "<strong>Holding Company</strong>", "Little synergy across units → high autonomy &amp; financial controls"],
            ["Major foreign expansion", "<strong>International Structures</strong>", "Matches foreign sales %, product diversity &amp; global/local strategy"]
          ] }
      ],
      example: {
        title: "Applied case: How Pfizer’s Existing Structure Enabled Its COVID-19 Vaccine (Spotlight 10.2)",
        context: "When COVID-19 hit in 2020, Pfizer had to invent, test, and manufacture a brand-new mRNA vaccine in months rather than years.",
        steps: [
          "<strong>Structure enables strategy:</strong> Because Pfizer already operated a <em>decentralized drug-development structure</em> and competitive proposal culture, its top scientists swiftly proposed partnering with <strong>BioNTech</strong> without turf wars.",
          "<strong>Financial &amp; structural independence:</strong> Pfizer invested hundreds of millions in parallel manufacturing without taking federal money — avoiding bureaucratic agency delays that slowed Moderna."
        ],
        takeaway: "Don’t assume strategy alone dictates structure — an agile, decentralized existing structure unlocks rapid strategic moves impossible inside rigid hierarchies."
      },
      examTip: "Memorize the dominant U.S. corporate growth path in Exhibit 10.1: <strong>Simple → Functional → Divisional → International Structures</strong> — and remember that the strategy–structure link is <em>two-way</em> (existing structure constrains and enables strategy)."
    },

    /* ---------------------------------------------------------------- T2 */
    {
      id: "t2", lo: "LO 10-2", short: "Simple & Functional",
      title: "Traditional Structures: Simple & Functional Organizations",
      summary: `Traditional structures begin with the <strong>simple organizational structure</strong> — the oldest and most common form, used by small firms (roughly 15 or fewer employees) where an owner-manager directs nearly everything informally. Once volume and complexity outgrow one person’s expertise, firms transition to a <strong>functional organizational structure</strong> (Exhibit 10.2) that pools specialists into departments like production, engineering, marketing, R&amp;D, HR, and accounting. Functional structures deliver deep specialist efficiency and centralized control, but often breed rigid <strong>stove pipes (silos)</strong> that choke cross-departmental communication and overload top executives.`,
      keyPoints: [
        "<strong>Simple Organizational Structure:</strong> Single or narrow product line; owner-manager makes nearly all decisions via direct supervision; highly centralized, little task specialization, few rules, informal rewards (sometimes hires a day-to-day manager).",
        "<strong>Simple Structure Trade-offs:</strong> <em>Pros</em> — informal, flexible, fosters creativity and individualism. <em>Cons</em> — role ambiguity causes conflict/confusion; lack of rules invites self-interest or resource misuse; flat structure offers almost no upward career mobility (making it hard to recruit and retain top talent).",
        "<strong>Functional Organizational Structure (Exhibit 10.2):</strong> Triggered when a firm grows past ~15 employees and needs functional specialists (Production, Engineering, Marketing, R&amp;D, Personnel, Accounting). Ideal for a <em>single or closely related product</em>, high volume, and some vertical integration.",
        "<strong>Functional Advantages:</strong> (1) Pooling specialists strengthens coordination and control within each function, (2) centralized top decision-making preserves a company-wide perspective across functions, (3) efficient use of talent without duplicating departments across products, and (4) clear specialist career paths.",
        "<strong>Functional Disadvantage — “Stove Pipes” / “Silos” (MIT’s Edgar Schein):</strong> Shared departmental assumptions isolate units so they literally define words differently! Schein showed <em>“marketing”</em> means product development to engineers, market research to product managers, merchandising to salespeople, and constant disruptive design changes to manufacturing — causing managers to blame “personalities” instead of structural silos.",
        "<strong>Other Functional Drawbacks:</strong> Narrow, short-term functional goals clash (Sales wants wide customization, R&amp;D overdesigns for elegance, Manufacturing wants no-frills long runs); conflicts get pushed up and <em>overburden top executives</em> (no product-line managers); hard to set uniform performance metrics across production vs. R&amp;D or accounting."
      ],
      definitions: [
        { term: "Simple organizational structure", def: "The oldest, most common structure — used by small firms with narrow product lines where the owner-manager controls nearly all activities informally through direct supervision." },
        { term: "Functional organizational structure", def: "A centralized structure grouping the firm’s major activities into specialized functional departments (e.g., production, engineering, marketing, R&amp;D, HR, accounting) — best for single/closely related high-volume lines." },
        { term: "Stove pipes (silos)", def: "Isolated, self-contained functional departments with distinct assumptions, vocabularies, and goals that impede cross-departmental communication and coordination (highlighted by MIT’s Edgar Schein)." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-grid2">
            <div class="exb-org-card">
              <h4>Simple Structure (Startup)</h4>
              <div class="exb-org-lvl"><div class="exb-org-pill top">Owner-Manager</div></div>
              <div class="exb-org-line">↙ &nbsp; ↓ &nbsp; ↘</div>
              <div class="exb-org-lvl">
                <div class="exb-org-pill">Employee</div>
                <div class="exb-org-pill">Employee</div>
                <div class="exb-org-pill">Employee</div>
              </div>
              <p style="font-size:12px;color:var(--muted);text-align:center;margin:10px 0 0">Flat, informal, direct control (~≤15 staff)</p>
            </div>
            <div class="exb-org-card">
              <h4>Functional Structure (Exhibit 10.2)</h4>
              <div class="exb-org-lvl"><div class="exb-org-pill top">CEO / President</div></div>
              <div class="exb-org-line">↙ &nbsp; ↓ &nbsp; ↓ &nbsp; ↘</div>
              <div class="exb-org-lvl">
                <div class="exb-org-pill mid">Production</div>
                <div class="exb-org-pill mid">Marketing</div>
                <div class="exb-org-pill mid">R&amp;D</div>
                <div class="exb-org-pill mid">Finance</div>
              </div>
              <p style="font-size:12px;color:var(--muted);text-align:center;margin:10px 0 0">Grouped by specialty — efficient, but risks silos</p>
            </div>
          </div>
        </div>
        <p class="caption">Simple Structure vs. Functional Organizational Structure (Exhibit 10.2)</p>`,
      tables: [
        { title: "Simple vs. Functional Organizational Structures",
          headers: ["Dimension", "Simple Structure", "Functional Structure (Exhibit 10.2)"],
          rows: [
            ["<strong>Best Fit</strong>", "Very small firms (~≤15 staff), narrow line", "Growing firms, single/closely related product, high volume"],
            ["<strong>Decision Making</strong>", "Highly centralized in owner-manager", "Centralized at CEO/President coordinating functional VPs"],
            ["<strong>Key Strengths</strong>", "Informal, flexible, fosters creativity/individualism", "Pooled specialists, efficient talent use, org-wide top view, specialist career paths"],
            ["<strong>Key Weaknesses</strong>", "Role confusion, misuse of resources, no upward mobility", "<strong>Stove pipes/silos</strong>, narrow goals, overburdened CEO, uneven performance standards"]
          ] }
      ],
      example: {
        title: "Applied case: Edgar Schein’s “Marketing” Silo Clash in a Functional Firm",
        context: "Picture a growing functional manufacturer trying to launch a refreshed product line.",
        steps: [
          "<strong>Four departments, four incompatible goals:</strong> <em>Sales</em> demands dozens of custom models; <em>R&amp;D</em> over-engineers elegant tech; <em>Manufacturing</em> insists on standardized, no-frills long runs; <em>Product Management</em> wants extra market research.",
          "<strong>Escalation bottleneck:</strong> Because nobody owns the overall product P&amp;L except the CEO, every disagreement lands on the CEO’s desk — signaling it’s time to move beyond a purely functional structure."
        ],
        takeaway: "Functional structures maximize departmental efficiency, but once product lines multiply, silos and CEO bottlenecks force a shift to divisional or matrix designs."
      },
      examTip: "Remember <strong>Edgar Schein’s</strong> classic stove-pipe/silo quote on how engineers, product managers, salespeople, and manufacturing managers each define the word <em>“marketing”</em> differently."
    },

    /* ---------------------------------------------------------------- T3 */
    {
      id: "t3", lo: "LO 10-2", short: "Divisional, SBU, Holding & Matrix",
      title: "Divisional (SBU & Holding Company) and Matrix Structures",
      summary: `When a company diversifies across multiple products or markets, functional structures break down and firms adopt a <strong>divisional organizational structure</strong> (M-Form — pioneered by GM in the 1920s), creating semi-autonomous product/market divisions each housing its own functional departments. Very large firms refine divisionalization into either a <strong>strategic business unit (SBU) structure</strong> (for related businesses like ConAgra) or a <strong>holding company structure</strong> (for unrelated conglomerates like Berkshire Hathaway). Alternatively, firms seeking both functional specialization and product/market focus use a <strong>matrix organizational structure</strong> — though dual-reporting creates power struggles and slower decisions.`,
      keyPoints: [
        "<strong>Divisional Structure / M-Form (Exhibit 10.3 — pioneered by GM in the 1920s:</strong> Cadillac, Buick, Oldsmobile, Pontiac, Chevrolet + industrial divisions): Each autonomous division owns its own functional departments and is rewarded on net income, ROA, and revenue. <em>Pros:</em> separates strategic (HQ) from operating (division) control, fast market response, strong product focus, builds <strong>general managers</strong>, reduces functional friction. <em>Cons:</em> expensive functional duplication, zero-sum dysfunctional rivalry across divisions (blocking idea sharing), uneven corporate brand image, short-term quarterly-profit bias (cutting ads/maintenance/capex).",
        "<strong>Variant 1 — Strategic Business Unit (SBU) Structure:</strong> Groups divisions with similar products, markets, or tech into homogeneous profit-center SBUs (e.g., <strong>ConAgra</strong> grouped dozens of units into two primary SBUs: <em>commercial food service</em> &amp; <em>consumer foods</em>). <em>Pros:</em> manageable HQ span of control, faster decentralized response, captures related synergies within SBUs. <em>Cons:</em> hard to capture synergies <em>across</em> SBUs, extra management layer/overhead, HQ gets farther from frontline developments.",
        "<strong>Variant 2 — Holding Company (Conglomerate) Structure:</strong> Used for <strong>unrelated diversification</strong> where cross-unit synergy is low (<strong>Berkshire Hathaway</strong>, <strong>Loews</strong>). Tiny corporate staff, maximum divisional autonomy, reliance on financial controls &amp; incentives. <em>Pros:</em> low HQ overhead/fewer layers, high executive motivation &amp; speed. <em>Cons:</em> low HQ control, almost zero <strong>“bench strength”</strong> if key division leaders depart, weak HQ staff support to turn around struggling units.",
        "<strong>Matrix Organizational Structure (Exhibit 10.4):</strong> Combines functional departments with product/project or geographic lines — employees report to <strong>two bosses</strong> (e.g., functional manager + project/geographic manager). Used by <strong>Starbucks</strong> (product × global geography) and <strong>Cisco</strong> (permanent functional home + temporary project teams).",
        "<strong>Matrix Trade-offs (Exhibit 10.5):</strong> <em>Pros</em> — shares scarce specialists across projects without costly duplication, high market responsiveness &amp; flexibility, broadens professional development. <em>Cons</em> — dual-reporting uncertainty over accountability, intense power struggles over personnel/resources, complicated relationships, excessive reliance on teamwork/group processes diffusing responsibility and slowing decisions."
      ],
      definitions: [
        { term: "Divisional organizational structure", def: "Also called the multidivisional structure (M-Form); organizes a diversified firm into relatively autonomous product, project, or market divisions, each with its own functional departments, governed by a central corporate office." },
        { term: "Strategic business unit (SBU) structure", def: "A divisional variant grouping divisions with similar products, markets, or technologies into profit-center SBUs to keep HQ span of control manageable and capture related synergies (e.g., ConAgra)." },
        { term: "Holding company structure", def: "A conglomerate divisional variant for unrelated diversification (e.g., Berkshire Hathaway, Loews) featuring a very small corporate staff, maximum divisional autonomy, and reliance on financial controls." },
        { term: "Matrix organizational structure", def: "A hybrid structure combining functional and divisional (product/project or geographic) lines of authority so employees report simultaneously to two managers (e.g., Starbucks, Cisco)." },
        { term: "Bench strength", def: "Reserve of ready internal managerial talent at corporate headquarters able to step in quickly if a key divisional executive leaves — notably lacking in holding company structures." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-grid2">
            <div class="exb-org-card">
              <h4>Divisional / M-Form (Exhibit 10.3)</h4>
              <div class="exb-org-lvl"><div class="exb-org-pill top">Corporate HQ</div></div>
              <div class="exb-org-line">↙ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘</div>
              <div class="exb-org-lvl">
                <div class="exb-org-pill mid">Division A<br/><small>Own R&amp;D · Mfg · Mktg</small></div>
                <div class="exb-org-pill mid">Division B<br/><small>Own R&amp;D · Mfg · Mktg</small></div>
              </div>
              <p style="font-size:12px;color:var(--muted);text-align:center;margin:10px 0 0">Autonomous product/market profit centers (GM · SBU · Holding)</p>
            </div>
            <div class="exb-org-card">
              <h4>Matrix Structure (Exhibit 10.4)</h4>
              <div class="exb-org-lvl"><div class="exb-org-pill top">CEO</div></div>
              <div class="exb-org-line">Functional VPs (Columns) × Project / Region Mgrs (Rows)</div>
              <div class="exb-org-lvl">
                <div class="exb-org-pill mid">Eng · Mktg · Ops</div>
                <div class="exb-org-pill" style="border-color:var(--accent);background:var(--accent-soft)">⚡ Two Bosses<br/><small>Dual Reporting</small></div>
              </div>
              <p style="font-size:12px;color:var(--muted);text-align:center;margin:10px 0 0">Shares scarce specialists, but risks power struggles (Starbucks · Cisco)</p>
            </div>
          </div>
        </div>
        <p class="caption">Exhibits 10.3 &amp; 10.4 — Divisional (M-Form) vs. Matrix Dual-Reporting Structure</p>`,
      tables: [
        { title: "Exhibit 10.5 — Master Comparison: Functional vs. Divisional vs. Matrix",
          headers: ["Structure", "Core Advantages", "Core Disadvantages"],
          rows: [
            ["<strong>Functional</strong>", "Pooled specialists; centralized org-wide view; efficient talent use; clear specialist career paths", "Stove pipes/silos; narrow short-term focus; overburdened CEO; hard to set uniform standards"],
            ["<strong>Divisional (M-Form)</strong>", "Separates strategic vs. operating control; fast change response; clear product focus; builds general managers", "Costly functional duplication; dysfunctional zero-sum rivalry; uneven brand image; short-term quarterly bias"],
            ["<strong>Matrix</strong>", "Responsive cross-unit collaboration; shares scarce specialists; high flexibility; broadens career skills", "Dual-reporting ambiguity; intense power/resource struggles; complicated ties; slow group decision-making"]
          ] },
        { title: "Divisional Variants: SBU vs. Holding Company",
          headers: ["Feature", "SBU Structure (e.g., ConAgra)", "Holding Company (e.g., Berkshire, Loews)"],
          rows: [
            ["<strong>Diversification Strategy</strong>", "Related diversification (moderate–high similarity)", "Unrelated diversification (very little commonality)"],
            ["<strong>Corporate HQ Size &amp; Role</strong>", "Medium–large; extra SBU management layer", "Tiny HQ staff; minimal operational involvement"],
            ["<strong>Key Strength</strong>", "Manageable span of control + intra-SBU synergies", "Low corporate overhead + high divisional motivation/autonomy"],
            ["<strong>Key Weakness</strong>", "Hard to share across SBUs; HQ farther from divisions", "Low HQ control; lacks <strong>bench strength</strong>; hard to rescue failing units"]
          ] }
      ],
      example: {
        title: "Applied case: ConAgra (SBU) vs. Berkshire Hathaway (Holding) vs. Cisco (Matrix)",
        context: "Match each famous company’s structure directly to its corporate strategy.",
        steps: [
          "<strong>ConAgra (SBU):</strong> Dozens of food brands share grocery or restaurant channels → grouping them into 2 SBUs (commercial food service &amp; consumer foods) makes HQ planning manageable while capturing related synergies.",
          "<strong>Berkshire Hathaway (Holding Company):</strong> Owns totally unrelated insurers, railroads, candy, and carpet → tiny Omaha HQ grants extreme autonomy and avoids unnecessary corporate bureaucracy.",
          "<strong>Cisco (Matrix):</strong> Fast-changing tech requires flexible project teams without duplicating elite engineers → staff keep a permanent functional home while rotating onto temporary cross-functional projects."
        ],
        takeaway: "Every structure solves the previous structure’s weakness while introducing its own trade-off — pick the trade-off that hurts your strategy least."
      },
      examTip: "Be sure to distinguish <strong>SBU</strong> (related units grouped to share synergies, extra management layer — ConAgra) from <strong>Holding Company</strong> (unrelated units, tiny HQ, zero bench strength — Berkshire Hathaway, Loews)."
    },

    /* ---------------------------------------------------------------- T4 */
    {
      id: "t4", lo: "LO 10-3", short: "International & Born-Global",
      title: "International Organizational Structures & Global Startups",
      summary: `When a corporation expands overseas, its structural choice hinges on <strong>three major contingencies</strong>: the international strategy driving foreign operations (multidomestic vs. global), the degree of product diversity, and the firm’s dependence on foreign sales. Multidomestic firms typically evolve from an <strong>international division</strong> to a <strong>geographic-area division</strong> (and eventually a <strong>worldwide matrix</strong>), whereas efficiency-driven global firms adopt <strong>worldwide functional</strong> or <strong>worldwide product division</strong> structures. Meanwhile, a growing wave of <strong>global startups</strong> (“born global” firms like <strong>Logitech</strong> and Kenya’s <strong>BRCK</strong>) skip gradual domestic maturity altogether to source and sell worldwide from Day 1.`,
      keyPoints: [
        "<strong>Three International Structure Contingencies (LO 10-3):</strong> (1) Type of strategy driving foreign operations (multidomestic vs. global), (2) Level of product diversity, and (3) Extent of dependence on foreign sales.",
        "<strong>Multidomestic Structures (Political &amp; Cultural Responsiveness):</strong> Local managers get high autonomy. Start with an <strong>International Division</strong> (low foreign sales %); as foreign sales grow as a % of total sales, shift to a <strong>Geographic-Area Division Structure</strong>; when product AND market diversity both become high, shift to a <strong>Worldwide Matrix Structure</strong>.",
        "<strong>Global Structures (Economic Efficiency &amp; Homogeneous Market View):</strong> Managers focus on global efficiency with less local tailoring — choosing <strong>Worldwide Functional</strong> or <strong>Worldwide Product Division</strong> (depending on product diversity). If high diversity stems from unrelated foreign acquisitions, adopt a <strong>Worldwide Holding Company</strong>.",
        "<strong>Global Startups (“Born Global”):</strong> Seek competitive advantage from global resources and sales <em>from inception</em> — e.g., <strong>Logitech International</strong> (founded 1982 by a Swiss national &amp; two Italians; dual HQs in California &amp; Switzerland; R&amp;D/mfg in CA, Switzerland, Taiwan, and Ireland).",
        "<strong>Five Conditions Favoring a Global Startup:</strong> (1) Needed human talent is globally dispersed (Italy fine leather, Sweden ergonomics), (2) foreign financing is more suitable/patient (vs. shorter-horizon U.S. VCs), (3) specialized target customers sit worldwide, (4) preemptive global launch needed before foreign rivals imitate, and (5) high upfront R&amp;D requires global volume to recover costs (especially from small home nations). <em>Success keys:</em> internalize few core tasks &amp; outsource the rest, hire globally experienced managers, use low-cost boundaryless mechanisms.",
        "<strong>Strategy Spotlight 10.1 (BRCK — Kenyan Global Startup):</strong> Built a surge-resistant (up to 400V), 8-hour battery router after a 2013 Nairobi power surge fried 3,000+ routers (connects via ethernet, Wi-Fi, or cellular; 20 users; outdoor water-resistant <strong>SupaBRCK</strong> = 100 users). <strong>Flips the classic tech model:</strong> designs in a <em>developing country</em> (Nairobi HQ — 12 engineers with backup power), sources parts in Asia, manufactures in a <em>developed country</em> (Austin, Texas), and sells in <strong>50+ countries</strong> (<em>Fast Company</em> 2016 Innovation by Design, 2017 iF Design, 2016 ITU Global SME)."
      ],
      definitions: [
        { term: "International division structure", def: "An early multidomestic structure housing all foreign operations in one separate international division while domestic units stay intact — used when foreign sales are still a small share of total revenue." },
        { term: "Geographic-area division structure", def: "A multidomestic structure dividing global operations into autonomous regional/country divisions — adopted as foreign sales grow into a major share of total revenue." },
        { term: "Worldwide matrix structure", def: "An international structure combining global product divisions with geographic-area divisions — suited for multinationals with both high product diversity and high market/geographic diversity." },
        { term: "Worldwide functional structure", def: "A global efficiency structure organizing worldwide operations around centralized functional departments (e.g., global manufacturing, global R&amp;D) when product diversity is low." },
        { term: "Worldwide product division structure", def: "A global efficiency structure giving product divisions worldwide responsibility for their lines’ R&amp;D, manufacturing, and marketing to maximize global scale." },
        { term: "Global startup", def: "A “born global” business organization that, from inception, derives significant competitive advantage from using resources and selling outputs across multiple countries (e.g., Logitech, BRCK)." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-grid2">
            <div class="exb-org-card">
              <h4>Multidomestic Strategy (Local Fit)</h4>
              <div class="exb-node p" style="margin-bottom:6px"><b>Low Foreign Sales %</b><small>→ International Division</small></div>
              <div class="exb-org-line">↓ Foreign sales grow</div>
              <div class="exb-node t" style="margin-bottom:6px"><b>High Foreign Sales %</b><small>→ Geographic-Area Division</small></div>
              <div class="exb-org-line">↓ High product + market diversity</div>
              <div class="exb-node a"><b>High Product &amp; Geo Diversity</b><small>→ Worldwide Matrix</small></div>
            </div>
            <div class="exb-org-card">
              <h4>Global Strategy (Efficiency &amp; Scale)</h4>
              <div class="exb-node p" style="margin-bottom:6px"><b>Narrow Product Line</b><small>→ Worldwide Functional Structure</small></div>
              <div class="exb-org-line">↓ Multiple product lines</div>
              <div class="exb-node t" style="margin-bottom:6px"><b>Diverse Product Lines</b><small>→ Worldwide Product Division</small></div>
              <div class="exb-org-line">↓ Unrelated foreign acquisitions</div>
              <div class="exb-node"><b>Unrelated Conglomerate</b><small>→ Worldwide Holding Company</small></div>
            </div>
          </div>
        </div>
        <p class="caption">International Strategy–Structure Fit Flowchart (LO 10-3)</p>`,
      tables: [
        { title: "Matching International Strategy &amp; Contingencies to Structure (LO 10-3)",
          headers: ["International Structure", "Strategic Driver", "When to Use"],
          rows: [
            ["<strong>International Division</strong>", "Multidomestic (local fit)", "Early foreign expansion; low foreign sales %"],
            ["<strong>Geographic-Area Division</strong>", "Multidomestic (local fit)", "High foreign sales %; strong need for local autonomy"],
            ["<strong>Worldwide Matrix</strong>", "Transnational / High Complexity", "Both high product diversity AND high geographic diversity"],
            ["<strong>Worldwide Functional</strong>", "Global (efficiency)", "Strong cost/scale focus; narrow product line"],
            ["<strong>Worldwide Product Division</strong>", "Global (efficiency)", "Strong global efficiency focus across distinct product lines"],
            ["<strong>Worldwide Holding Company</strong>", "Unrelated Global", "High diversity from unrelated foreign acquisitions (minimal integration)"]
          ] }
      ],
      example: {
        title: "Applied case: How Kenya’s BRCK Flipped the Global Startup Playbook (Spotlight 10.1)",
        context: "Conventional tech firms design products in Silicon Valley and manufacture them in low-wage developing nations.",
        steps: [
          "<strong>Design where the pain lives:</strong> BRCK’s 12 engineers work in Nairobi, Kenya — experiencing power outages and 400V surges firsthand to invent a rugged 8-hour battery router (and 100-user outdoor SupaBRCK).",
          "<strong>Global value-chain optimization:</strong> BRCK sources components in Asia, manufactures in <strong>Austin, Texas</strong> (developed country!), and sells to schools, clinics, and SMBs in <strong>50+ countries</strong>."
        ],
        takeaway: "Modern global startups treat nation-state borders as irrelevant — placing design, sourcing, and assembly wherever each capability shines best."
      },
      examTip: "Memorize the <strong>3 international contingencies</strong> (strategy type, product diversity, foreign-sales dependence) and the progression for multidomestic firms: <strong>International Division → Geographic-Area Division → Worldwide Matrix</strong>."
    },

    /* ---------------------------------------------------------------- T5 */
    {
      id: "t5", lo: "LO 10-4", short: "Barrier-Free Organizations",
      title: "Boundaryless Design 1: The Barrier-Free Organization",
      summary: `<strong>Boundaryless organizational designs</strong> do <em>not</em> mean chaotic “anything goes” firms — they make internal and external boundaries more <strong>open and permeable</strong> to complement traditional structures. The first type, the <strong>barrier-free organization</strong>, breaks down bureaucratic “that’s not my job” walls across departments, hierarchies, customers, external <em>workforce ecosystems</em>, and even competitors. Powered by small, empowered agile teams, AI scaling structures (IOE → COE → FOE), and evidence-backed hybrid work, barrier-free firms speed innovation — yet fail quickly without strong top leadership, high trust, and democratic management skills.`,
      keyPoints: [
        "<strong>Barrier-free mindset:</strong> Replaces rigid territorial turf fights (“That’s not my job,” transfer-pricing wars) with fluid roles, trust, shared goals, and investment in leveraging <em>all</em> employees’ talents (shifting from executive development to full organizational development).",
        "<strong>Strategy Spotlight 10.3 (Workforce Ecosystems):</strong> Redefines “workforce” to include employees PLUS contractors, gig workers, app developers, and AI systems. Enabled by <em>integration architectures</em> (uniting HR + IT + procurement), unified <em>talent marketplaces</em>, and governance (structure, politics, culture) — e.g., <strong>Novartis</strong> integrates 100,000+ employees &amp; 50,000 external contributors; <strong>NASA</strong> runs a unified internal/external talent marketplace.",
        "<strong>Teams &amp; Agile Methodology (Jeffrey Pfeffer, <em>The Human Equation</em>):</strong> Teams deliver 3 advantages — (1) substitute peer-based control for hierarchy, (2) boost creative problem-solving via tacit knowledge sharing, and (3) eliminate layers of supervisory watchers. Software-born <strong>agile methodology</strong> (since 2001) now drives mainstream corporate innovation.",
        "<strong>Six Prescriptions for Creative, Agile Teams:</strong> (1) <em>Keep teams small</em> (<strong>Jeff Bezos’s two-pizza rule</strong>), (2) <em>Staff with top performers</em> (don’t hoard stars in line silos), (3) <em>Fully fund upfront</em> (avoid corporate-approval delays), (4) <em>Empower team to spend budget</em> (fast hiring/contracting), (5) <em>Hold accountable</em> to measurable outcomes, and (6) <em>Have an engaged manager</em> (attending daily “stand-up” meetings to link to org goals).",
        "<strong>Strategy Spotlight 10.4 (Scaling AI — IOE → COE → FOE):</strong> Agile teams spark AI in <strong>Islands of Experimentation (IOE)</strong> (fast proof-of-concepts, but siloed) → scale via corporate <strong>Center of Excellence (COE)</strong> (centralized AI know-how &amp; data, but less tuned to unit nuances) → mature into a <strong>Federation of Expertise (FOE)</strong> (embedding COE standards inside agile business units). Example: <strong>Securitas</strong> progressed from local IOE risk models → COE blending incident reports + weather/demographics → FOE real-time client-site risk app.",
        "<strong>Permeable External Boundaries (Customers &amp; Even Competitors!):</strong> <strong>IBM</strong> embeds staff directly inside customer/research partner <strong>Mayo Clinic</strong> (early aneurysm detection &amp; EHR personalized treatment); fierce rivals <strong>Coca-Cola and PepsiCo</strong> cooperate on eco-friendly vending-machine refrigerants.",
        "<strong>Insights from Research 10.1 (Bloom, Han &amp; Liang, 2024 — <em>Nature</em>):</strong> Large randomized hybrid-work experiment (2 days/wk WFH) at a Chinese tech firm cut employee quit rates by <strong>33%</strong> (biggest gains for non-managers, women, and long commuters) with <em>zero harm</em> to performance reviews, promotions, or code written — and converted skeptical managers after firsthand experience.",
        "<strong>Risks &amp; Exhibit 10.6:</strong> <strong>Puritan-Bennett’s</strong> product dev time <em>more than doubled</em> after adopting teams (weak top commitment, high team turnover, infrequent meetings). Rigidly trained managers often struggle with democratic teamwork."
      ],
      definitions: [
        { term: "Boundaryless organizational designs", def: "Modern organizational designs (barrier-free, modular, and virtual) that complement traditional structures by making internal and external boundaries more open and permeable to speed knowledge flow and agility." },
        { term: "Barrier-free organization", def: "A boundaryless design that bridges internal and external differences in culture, function, and goals — using agile teams, workforce ecosystems, and partner ties to boost cooperation and innovation." },
        { term: "Workforce ecosystem", def: "An expanded view of a firm’s workforce encompassing both internal employees and external contributors (contractors, gig workers, app developers, and AI systems) coordinated through integration architectures and talent marketplaces (e.g., Novartis, NASA)." },
        { term: "Agile methodology", def: "An innovation approach originating in software development (since 2001) that relies on small, self-managing, fast-iterating cross-functional teams to adapt quickly in volatile markets." }
      ],
      tables: [
        { title: "Exhibit 10.6 — Pros and Cons of Barrier-Free Structures",
          headers: ["Pros", "Cons"],
          rows: [
            ["Leverages the talents of all employees", "Difficult to overcome political and authority boundaries inside &amp; outside the firm"],
            ["Enhances cooperation, coordination &amp; info sharing across units &amp; external stakeholders", "Lacks strong leadership and common vision → coordination problems (e.g., Puritan-Bennett)"],
            ["Quicker response to market changes through single-goal focus", "Time-consuming and difficult-to-manage democratic processes"],
            ["Coordinated win–win initiatives with suppliers, customers &amp; rivals (IBM/Mayo, Coke/Pepsi)", "Lacks high levels of trust, which can impede performance"]
          ] },
        { title: "Three AI Organizational Maturity Phases (Spotlight 10.4 — Securitas)",
          headers: ["Phase", "How It Works", "Strength vs. Limitation"],
          rows: [
            ["<strong>1. Island of Experimentation (IOE)</strong>", "Small agile unit teams build rapid AI prototypes", "Fast quick wins, but siloed &amp; misaligned with company strategy"],
            ["<strong>2. Center of Excellence (COE)</strong>", "Central corporate hub standardizes AI &amp; data access", "Strategic alignment &amp; scale, but struggles with unique unit needs"],
            ["<strong>3. Federation of Expertise (FOE)</strong>", "COE standards &amp; talent embedded inside business units", "<strong>Best of both:</strong> consistent data/know-how + nimble unit execution"]
          ] }
      ],
      example: {
        title: "Applied case: Securitas Scaling AI (IOE → COE → FOE) vs. Puritan-Bennett’s Team Failure",
        context: "Contrast well-governed barrier-free agility against poorly supported teamwork.",
        steps: [
          "<strong>Securitas (Structured scaling):</strong> Started with agile IOE risk models, built a COE combining proprietary security reports with weather/demographic data, and embedded standardized AI into an FOE powering a real-time client risk app.",
          "<strong>Puritan-Bennett (Uncommitted transition):</strong> Adopted team management without top-executive backing, regular meetings, or stable team membership — causing product development time to <em>more than double</em>."
        ],
        takeaway: "Barrier-free teams aren’t magic on their own — they thrive only with small size, full upfront funding, accountability, engaged managers, and structured scaling."
      },
      examTip: "Memorize <strong>Jeff Bezos’s two-pizza rule</strong>, the <strong>IOE → COE → FOE</strong> AI maturity sequence (Securitas), and <strong>Bloom et al.’s (2024)</strong> hybrid-work finding: 2 days/wk WFH cut quits by <strong>33%</strong> with zero drop in performance or promotions."
    },

    /* ---------------------------------------------------------------- T6 */
    {
      id: "t6", lo: "LO 10-4", short: "Modular & Virtual Designs",
      title: "Boundaryless Designs 2 & 3: Modular & Virtual Organizations",
      summary: `While barrier-free organizations focus on permeability everywhere, <strong>modular</strong> and <strong>virtual organizations</strong> center on seamless external partnerships. A <strong>modular organization</strong> acts as a central hub that outsources non-core functions to best-in-class suppliers while retaining <em>full strategic control</em> over core competencies (like Adidas or Honda) — though over-outsourcing can erode critical skills and control, forcing <strong>vertical reintegration</strong> (like Boeing buying Spirit AeroSystems in 2024). By contrast, a <strong>virtual organization</strong> links independent companies into an evolving network where each partner brings its core strengths, <em>shares strategic control</em>, and accepts interdependent destinies.`,
      keyPoints: [
        "<strong>Modular Organization (Exhibit 10.7):</strong> Uses value-chain analysis to decide what to keep in-house (core competencies) vs. outsource (non-vital functions: parts, logistics, accounting). <strong>Adidas</strong> keeps design &amp; marketing in-house while contracting <strong>400+ independent factories in ~45 countries</strong> (Honda keeps engine tech in-house). <em>3 advantages:</em> (1) lower costs, no idle capacity, fast retooling without tech lock-in; (2) focus scarce capital on core R&amp;D/sales; (3) accelerate learning from specialized suppliers.",
        "<strong>Preconditions &amp; Three Strategic Risks of Modular Outsourcing:</strong> Requires trustworthy, dedicated vendors AND picking the right core skills to keep. <strong>3 risks:</strong> (1) <em>loss of critical skills</em> or developing wrong skills, (2) <em>loss of cross-functional skills</em> (normally built through internal department interaction), and (3) <em>loss of control over a supplier</em> (key vendor can hold the firm hostage).",
        "<strong>Strategy Spotlight 10.5 (Boeing’s Vertical Reintegration — 2024):</strong> Mid-2000s Boeing outsourced ~<strong>70%</strong> of 787 design/mfg and spun off fuselage maker <strong>Spirit AeroSystems (2005)</strong> → severe quality defects, delays, and safety crises. In <strong>2024</strong>, Boeing reversed course and <strong>acquired Spirit AeroSystems</strong> — shifting back from an <em>assembler</em> to a <em>manufacturer</em>. Other reintegrators: <strong>GM</strong> building EV battery plants, <strong>Airbus</strong> reintegrating critical production, and <strong>Ikea</strong> buying containerships for logistics resilience.",
        "<strong>Virtual Organization (Exhibit 10.8):</strong> A continually evolving network of independent companies (suppliers, customers, even competitors) pooling core competencies to create a <em>“best of everything”</em> organization — “being in effect, but not actually so.” Ideal for merging technologies (computing + telecom), fast-shrinking product life cycles, and seamless global travel (airline alliances); PC industry uses temporary alliances while autos use stable long-term alliances. Firms can also form <em>internal virtual organizations</em> (flexible client teams at ad agencies).",
        "<strong>Crucial Modular vs. Virtual Distinction:</strong> In a <strong>Modular</strong> organization, the focal hub retains <strong>full strategic control</strong> and plugs/unplugs outside suppliers. In a <strong>Virtual</strong> organization, participating firms <strong>give up part of their strategic control</strong> and accept <strong>interdependent destinies</strong> under a collective strategy."
      ],
      definitions: [
        { term: "Modular organization", def: "A boundaryless hub-and-spoke design that outsources non-vital value-chain functions to best-in-class outside suppliers while retaining full strategic control over core competencies (e.g., Adidas)." },
        { term: "Virtual organization", def: "A continually evolving network of independent companies (suppliers, customers, competitors) pooling core competencies to share skills, costs, and market access — giving up part of their strategic control and accepting interdependent destinies." },
        { term: "Vertical reintegration", def: "Bringing previously outsourced core production or logistics activities back in-house to restore quality oversight and supply-chain resilience (e.g., Boeing acquiring Spirit AeroSystems in 2024; GM battery plants; Ikea ships)." }
      ],
      tables: [
        { title: "Exhibits 10.7 &amp; 10.8 — Modular vs. Virtual Organizations Side by Side",
          headers: ["Dimension", "Modular Organization (Ex. 10.7)", "Virtual Organization (Ex. 10.8)"],
          rows: [
            ["<strong>Core Logic</strong>", "Hub outsources non-core functions to best-in-class vendors", "Evolving alliance network pooling each partner’s core competencies (“best of everything”)"],
            ["<strong>Strategic Control</strong>", "<span class='hi'>Focal firm retains FULL strategic control</span>", "<span class='lo'>Shared control; interdependent destinies</span>"],
            ["<strong>Key Pros</strong>", "Focus talent/capital on core; best-in-class value chain; smaller capital outlay; partner learning", "Share costs &amp; skills; global market access; rapid responsiveness; accelerated organizational learning"],
            ["<strong>Key Cons</strong>", "Inhibits common vision; erodes core/cross-functional skills; hard to bring back in-house; supplier hold-up", "Blurred company boundaries; loss of operational &amp; strategic tech control; demands rare managerial skills"],
            ["<strong>Examples</strong>", "<strong>Adidas</strong> (400+ factories / 45 countries); Boeing 787 cautionary tale", "PC hardware/OS/software networks; global airline alliances; ad-agency internal virtual teams"]
          ] }
      ],
      example: {
        title: "Applied case: Why Adidas Thrived as a Modular Firm While Boeing Reintegrated",
        context: "Both Adidas and Boeing adopted modular outsourcing — yet achieved polar opposite results.",
        steps: [
          "<strong>Adidas (Smart Modularity):</strong> Kept its true core competencies (design &amp; marketing) firmly in-house and outsourced standardized, easily monitored shoe assembly to 400+ flexible factories.",
          "<strong>Boeing (Over-Outsourcing Core Systems):</strong> Outsourced ~70% of 787 design/mfg including complex fuselages (Spirit AeroSystems) and batteries — losing critical engineering oversight, cross-functional integration, and quality control until it had to buy Spirit AeroSystems back in 2024."
        ],
        takeaway: "Outsource non-vital activities where best-in-class vendors excel — NEVER outsource complex, tightly coupled core engineering that defines safety and competitive advantage."
      },
      examTip: "Exam favorite: what is the <strong>#1 structural difference</strong> between a Modular and a Virtual organization? <strong>Modular retains full strategic control</strong> at the hub; <strong>Virtual shares control and accepts interdependent destinies</strong>."
    },

    /* ---------------------------------------------------------------- T7 */
    {
      id: "t7", lo: "LO 10-4", short: "Making Boundaryless Work",
      title: "Making Boundaryless Organizations Work: Coordination & Relationships",
      summary: `In practice, top-performing companies rarely rely on a single pure structure — they blend outsourcing, alliances, and permeable internal boundaries into a hybrid design. Making boundaryless structures actually deliver requires two deliberate disciplines: (1) deploying four coordination mechanisms — <strong>common culture and shared values</strong>, <strong>horizontal organizational structures</strong>, <strong>communications/IT</strong>, and upgraded <strong>HR practices</strong> — and (2) carefully weighing the <strong>three benefits and three hidden costs of relational systems</strong> so social ties don’t lock the firm into suboptimal decisions.`,
      keyPoints: [
        "<strong>Hybrid reality:</strong> Most firms combine designs — outsourcing non-core tasks (modular), forming tech/market alliances (virtual), and dismantling internal walls (barrier-free) alongside traditional controls.",
        "<strong>Teamwork accountability shift:</strong> <strong>Douglas K. Smith</strong> (<em>The Wisdom of Teams</em>): <em>“A completely diverse group must agree on a goal, put the notion of individual accountability aside… Most of all, they must learn that if the team fails, it’s everyone’s fault.”</em>",
        "<strong>Four Coordination &amp; Integration Mechanisms:</strong> (1) <strong>Common culture &amp; shared values</strong> — cheaper and often stronger than bureaucracy (<strong>Zappos’ Tony Hsieh</strong>: 10 formalized core values; <em>“what matters is that you have them and that you align the organization around them”</em>); (2) <strong>Horizontal organizational structures</strong> — group related units under common management with job rotation, cross-training, and interdivisional task groups; (3) <strong>Communications &amp; IT</strong> — internal social networks &amp; collaboration platforms; (4) <strong>Human resource practices</strong> — attracting, developing, and upgrading worker/manager skills for reengineered processes.",
        "<strong>Relational Systems — Three Primary Benefits:</strong> (1) Dramatically cut internal <strong>agency costs</strong> (social norms reduce costly monitoring, rules, and policing), (2) reduce external <strong>transaction costs</strong> with suppliers/customers (trust replaces exhaustive contracts), and (3) promote <strong>win–win</strong> shared ownership over narrow self-interest.",
        "<strong>Relational Systems — Three Substantial Costs:</strong> (1) <strong>Suboptimal lock-in effects</strong> (loyalty to employees/partners blocks economically needed reorganizations or exits in fast-moving markets), (2) <strong>Ad hoc power-driven conflict resolution</strong> (without formal rules, inherent power decides tough disputes), and (3) <strong>Social capital distorting opportunities</strong> (well-connected insiders/suppliers get leadership roles or contracts over better new talent/ideas).",
        "<strong>Optimal balance:</strong> Integrate formal structure/rewards with relational ties — tailoring the mix by unit (e.g., stronger traditional controls in <strong>accounting</strong>; stronger relational emphasis in <strong>new product development</strong>)."
      ],
      definitions: [
        { term: "Horizontal organizational structures", def: "Structures that group similar or related business units under common management control — using consistent training, job rotation, cross-training, and interdivisional task groups to exploit synergies and build shared purpose." },
        { term: "Suboptimal lock-in effects", def: "A hidden cost of strong relational systems in which concern for protecting existing employee or partner relationships outweighs economic logic, preventing necessary exits or reorganizations." }
      ],
      tables: [
        { title: "Relational Systems in Boundaryless Firms — 3 Benefits vs. 3 Costs",
          headers: ["Three Benefits of Relational Systems", "Three Costs of Relational Systems"],
          rows: [
            ["<strong>1. Lower internal agency costs:</strong> social norms replace heavy rules &amp; monitoring", "<strong>1. Suboptimal lock-in effects:</strong> loyalty blocks needed reorganizations or partner exits"],
            ["<strong>2. Lower external transaction costs:</strong> partner trust cuts exhaustive contract drafting", "<strong>2. Ad hoc power conflicts:</strong> without formal rules, raw personal/firm power decides disputes"],
            ["<strong>3. Win–win orientation:</strong> shared ownership encourages mutual-benefit problem solving", "<strong>3. Social-capital bias:</strong> connections beat merit, shutting out fresh talent &amp; innovative suppliers"]
          ] },
        { title: "Four Mechanisms for Coordinating Boundaryless Organizations",
          headers: ["Mechanism", "How It Integrates People &amp; Units"],
          rows: [
            ["<strong>1. Common Culture &amp; Shared Values</strong>", "Aligns behavior cheaply without rigid bureaucracy (e.g., <strong>Zappos’ 10 core values</strong>)"],
            ["<strong>2. Horizontal Organizational Structures</strong>", "Groups related units; enables job rotation, cross-training &amp; interdivisional committees"],
            ["<strong>3. Communications &amp; IT</strong>", "Internal social networks &amp; collaborative platforms bridge geographic and unit silos"],
            ["<strong>4. Human Resource Practices</strong>", "Upgrades employee and manager skills to thrive in reengineered, high-IT workflows"]
          ] }
      ],
      example: {
        title: "Applied case: Blending Formal &amp; Relational Controls Inside One Corporation",
        context: "Should every department in a modern boundaryless company drop formal rules and run purely on relationships?",
        steps: [
          "<strong>Accounting &amp; Compliance Unit:</strong> Needs clear traditional rules, audit trails, and formal accountability — ad hoc power negotiations or lock-in loyalty would invite financial disaster.",
          "<strong>New Product Development (NPD) Unit:</strong> Thrives on relational trust, Zappos-style shared values, horizontal cross-training, and win–win collaboration to speed creative breakthroughs."
        ],
        takeaway: "Smart executives never choose blindly between hierarchy and relationships — they tailor formal oversight and relational trust to each unit’s mission."
      },
      examTip: "Memorize the exact <strong>3 benefits</strong> (lower agency costs, lower transaction costs, win–win) and <strong>3 costs</strong> (suboptimal lock-in, ad hoc power-driven conflicts, social-capital bias) of relational systems!"
    },

    /* ---------------------------------------------------------------- T8 */
    {
      id: "t8", lo: "LO 10-5", short: "Ambidextrous Designs",
      title: "Creating Ambidextrous Organizational Designs",
      summary: `Every established firm faces an enduring paradox: it must maintain <strong>alignment</strong> (efficiently exploiting today’s assets and short-term value) while simultaneously building <strong>adaptability</strong> (proactively exploring breakthrough innovations for tomorrow). Over-emphasizing adaptability crushes short-term profits; over-emphasizing alignment leaves the firm blindsided by disruption. Landmark research by <strong>Charles O’Reilly and Michael Tushman</strong> across 35 breakthrough initiatives proved that <strong>ambidextrous organizational designs</strong> — housing breakthrough projects in structurally independent units linked tightly at the senior-executive level — beat every alternative on <em>both</em> breakthrough innovation and core business performance.`,
      keyPoints: [
        "<strong>The Ambidexterity Paradox:</strong> <strong>Adaptability</strong> = exploring new opportunities and modifying product-market scope in volatile markets (too much → low short-term profitability); <strong>Alignment</strong> = integrating and coordinating current operations for short-term efficiency (too much → misses future breakthroughs). <strong>Ambidextrous organizations</strong> excel at both simultaneously.",
        "<strong>O’Reilly &amp; Tushman’s Landmark Study:</strong> Tracked <strong>35 attempts to launch breakthrough innovations</strong> across <strong>15 business units in 9 industries</strong> — measuring both (a) breakthrough commercial/learning success and (b) existing core-business performance.",
        "<strong>Four Organizational Designs Tested:</strong> (1) <em>Functional structures</em> (7 projects — fully inside regular hierarchy), (2) <em>Cross-functional teams</em> (9 projects — inside org, outside regular mgmt hierarchy), (3) <em>Unsupported teams</em> (4 projects — independent units totally outside established org &amp; hierarchy), and (4) <em>Ambidextrous organizations</em> (15 projects — structurally independent breakthrough units with their own processes, structures, and cultures, yet <strong>integrated into the existing senior management team</strong>).",
        "<strong>Decisive Winner:</strong> <strong>Ambidextrous designs outperformed all three alternatives on BOTH dimensions</strong> — launching breakthrough innovations (adaptability) AND improving existing core-business performance (alignment).",
        "<strong>Why Ambidextrous Designs Win — “Cross-Fertilization Without Cross-Contamination”:</strong> (1) Clear, compelling senior-management vision consistently communicated, (2) tight senior-level integration lets new units tap core <em>cash, talent, and expertise</em>, (3) company-wide reward systems incentivize sharing across old and new units, (4) structural separation prevents “business as usual” from crushing the new unit’s culture/processes, and (5) core units stay shielded from launch distractions so they keep refining existing products and serving customers."
      ],
      definitions: [
        { term: "Adaptability", def: "A firm’s capability to explore new opportunities, anticipate volatile market shifts, and proactively modify its product-market scope to prosper tomorrow." },
        { term: "Alignment", def: "A clear sense of how value is created in the short term and how existing assets, competencies, and activities are tightly integrated and coordinated for today’s efficiency." },
        { term: "Ambidextrous organizational designs", def: "Structures enabling a firm to simultaneously achieve alignment (incremental efficiency) and adaptability (breakthrough innovation) by placing breakthrough ventures in structurally independent units integrated tightly at the senior management level." }
      ],
      formulas: [
        { name: "The Ambidextrous Formula (O’Reilly & Tushman)", formula: "Structural Separation (Distinct Processes & Cultures)  +  Senior Executive Integration (Vision, Cash, Talent & Shared Rewards)  =  Cross-Fertilization WITHOUT Cross-Contamination", explain: "Gives new ventures startup freedom + corporate muscle while shielding the core business from distraction." }
      ],
      visual: `
        <div class="amb-wrap">
          <div class="amb-top">
            <b>Senior Management Team (Tight Integration)</b>
            <small>Clear compelling vision · Shared company-wide rewards · Transfers cash, talent &amp; expertise</small>
          </div>
          <div class="amb-links"><span>↙ Shielded &amp; Funded</span><span>Shielded &amp; Focused ↘</span></div>
          <div class="amb-pair">
            <div class="amb-box left">
              <div class="amb-pill">EXPLOIT TODAY</div>
              <b>Existing Core Business (Alignment)</b>
              <p>Traditional structure, operational efficiency, incremental improvements, serving current customers without launch distractions.</p>
            </div>
            <div class="amb-box right">
              <div class="amb-pill">EXPLORE TOMORROW</div>
              <b>Independent Breakthrough Unit (Adaptability)</b>
              <p>Own processes, agile structure &amp; entrepreneurial culture — protected from “business as usual” while tapping core resources.</p>
            </div>
          </div>
          <div class="amb-foot"><strong>O’Reilly &amp; Tushman (35 initiatives / 9 industries):</strong> Outperformed Functional (7), Cross-Functional (9) &amp; Unsupported Teams (4) on <em>BOTH</em> breakthrough innovation and existing business performance.</div>
        </div>
        <p class="caption">Ambidextrous Organizational Architecture — “Cross-Fertilization Without Cross-Contamination”</p>`,
      tables: [
        { title: "O’Reilly &amp; Tushman’s Four Breakthrough Designs (35 Initiatives, 15 Units, 9 Industries)",
          headers: ["Design Tested (Count)", "How It Was Structured", "Performance Limitation / Result"],
          rows: [
            ["<strong>Functional Structure (7)</strong>", "Completely inside regular hierarchy &amp; departments", "“Business as usual” &amp; silos stifle breakthrough ideas"],
            ["<strong>Cross-Functional Teams (9)</strong>", "Inside established org, outside regular mgmt hierarchy", "Lacks full structural independence &amp; executive clout"],
            ["<strong>Unsupported Teams (4)</strong>", "Totally independent outside established org &amp; hierarchy", "Cut off from core cash, talent, expertise &amp; distribution"],
            ["<strong>Ambidextrous Design (15)</strong>", "Structurally independent units integrated at senior-mgmt level", "<span class='hi'>Winner on BOTH breakthrough success AND core performance</span>"]
          ] }
      ],
      example: {
        title: "Applied case: Why “Unsupported” Skunkworks Lose to Ambidextrous Designs",
        context: "Suppose an established firm wants to build a disruptive AI product without slowing down its core cash cow.",
        steps: [
          "<strong>If placed inside the Functional core:</strong> Short-term quarterly quotas and rigid routines suffocate the breakthrough (“cross-contamination”).",
          "<strong>If spun off as an Unsupported team:</strong> The startup has freedom, but lacks access to the parent’s customer relationships, capital, and deep technical talent.",
          "<strong>If structured Ambidextrously:</strong> The breakthrough unit keeps its own agile culture and processes, while senior executives (backed by company-wide rewards) channel funding, talent, and distribution from the core — achieving <em>cross-fertilization without cross-contamination</em>."
        ],
        takeaway: "True ambidexterity isn’t choosing between startup agility and corporate scale — it’s separating daily operations while uniting leadership at the top."
      },
      examTip: "Memorize the exact phrase explaining why ambidextrous organizations win: <strong>“cross-fertilization without cross-contamination”</strong> — structurally separate units (own processes/cultures) tightly integrated at the <strong>senior management level</strong>."
    }
  ],

  extraFlashcards: [
    { topic: "t1", front: "Boeing 787 Dreamliner Opening Case (Modular Failure)", back: "Composite skin cut fuel 20% (900+ pre-flight orders), but outsourcing detailed design/mfg to ~50 suppliers across 4 continents caused weak oversight (Jim Albaugh), ~$1B buyout of Vought fuselage unit, nose/fuselage mismatch, 3-yr delay, billions over budget, and 2013 lithium-ion battery grounding." },
    { topic: "t1", front: "Dominant Growth Pattern of Large U.S. Corporations (Exhibit 10.1)", back: "Simple Structure → (growth) → Functional Structure → (related diversification) → Divisional Structure → (international expansion) → International Structures." },
    { topic: "t1", front: "Spotlight 10.2: How Pfizer’s Structure Sped Up the COVID-19 Vaccine", back: "CEO Albert Bourla’s competitive resource-funding culture + existing decentralized drug-development structure eased BioNTech collaboration; 170-yr safety heritage; self-funded global plants (declined federal money to avoid agency delays Moderna faced)." },
    { topic: "t2", front: "MIT’s Edgar Schein on Functional “Stove Pipes / Silos”", back: "Different functions hold different shared assumptions: “marketing” means product dev to engineers, market research to product managers, merchandising to sales, and constant disruptive design changes to manufacturing." },
    { topic: "t3", front: "General Motors (1920s) — Organizational Milestone", back: "Among the very first firms to adopt the Divisional (M-Form) structure: 5 car divisions (Cadillac, Buick, Oldsmobile, Pontiac, Chevrolet) plus industrial divisions." },
    { topic: "t3", front: "ConAgra vs. Berkshire Hathaway / Loews (Divisional Variants)", back: "ConAgra = SBU Structure (2 primary SBUs: commercial food service & consumer foods to capture related synergies). Berkshire Hathaway & Loews = Holding Company (unrelated diversification, tiny HQ, high autonomy, lacks “bench strength”)." },
    { topic: "t3", front: "Starbucks & Cisco — Matrix Structure Examples", back: "Starbucks combines global product lines with geographic regions; Cisco keeps workers in a permanent functional home while assigning them to temporary cross-functional project teams." },
    { topic: "t4", front: "3 Major Contingencies Driving International Structure (LO 10-3)", back: "1) Type of strategy driving foreign operations (multidomestic vs. global), 2) Level of product diversity, 3) Extent of dependence on foreign sales." },
    { topic: "t4", front: "Multidomestic vs. Global International Structures", back: "Multidomestic: International Division (low foreign sales %) → Geographic-Area Division (high foreign sales %) → Worldwide Matrix (high product & market diversity).\nGlobal: Worldwide Functional or Worldwide Product Division (plus Worldwide Holding for unrelated foreign acquisitions)." },
    { topic: "t4", front: "5 Conditions Favoring a Global Startup (e.g., Logitech 1982)", back: "1) Globally dispersed talent (Italy leather, Sweden ergonomics), 2) Better/more patient foreign capital, 3) Global specialized customers, 4) Preemptive entry to block fast imitation, 5) High upfront R&D needing global scale (small home market)." },
    { topic: "t4", front: "Spotlight 10.1: Kenyan Global Startup BRCK", back: "400V surge-resistant, 8-hr battery router (SupaBRCK outdoor = 100 users) after 2013 Nairobi surge fried 3,000+ routers. Flipped classic model: designs in Kenya (developing), parts from Asia, manufactures in Austin, Texas (developed), sold in 50+ countries." },
    { topic: "t5", front: "Spotlight 10.3: Workforce Ecosystems (Novartis & NASA)", back: "Workforce = employees + contractors, gig workers, app devs, and AI. Needs integration architectures (HR+IT+procurement), talent marketplaces, and governance. Novartis integrates 100K employees + 50K externals; NASA runs a unified talent marketplace." },
    { topic: "t5", front: "Jeffrey Pfeffer’s 3 Advantages of Teams (The Human Equation)", back: "1) Peer-based control substitutes for hierarchical control, 2) Sharing tacit knowledge sparks creative brainstorming, 3) Eliminates costly layers of managers watching managers." },
    { topic: "t5", front: "6 Prescriptions for Creative, Agile Teams (incl. Bezos Rule)", back: "1) Keep small (Jeff Bezos’s two-pizza rule), 2) Staff with top performers, 3) Fully fund upfront, 4) Empower team to spend budget, 5) Hold accountable to clear measurable goals, 6) Engaged manager (daily stand-up meetings)." },
    { topic: "t5", front: "Spotlight 10.4: Three AI Maturity Phases (Securitas)", back: "1) Island of Experimentation (IOE: agile quick wins, siloed) → 2) Center of Excellence (COE: centralized AI & data, less nimble) → 3) Federation of Expertise (FOE: COE know-how embedded in agile units — Securitas real-time risk app)." },
    { topic: "t5", front: "Barrier-Free External Ties: IBM/Mayo & Coke/Pepsi", back: "IBM places staff at customer/research partner Mayo Clinic (aneurysm detection, EHR data mining). Intense rivals Coca-Cola and PepsiCo cooperate to develop eco-friendly vending-machine refrigerants." },
    { topic: "t5", front: "Insights from Research 10.1 (Bloom, Han & Liang, 2024 — Nature)", back: "Randomized 2-day/wk hybrid WFH experiment at a Chinese tech firm: 33% lower quit rate (biggest gains for non-managers, women, long commuters), ZERO drop in performance reviews, promotions, or code written; skeptical managers turned positive." },
    { topic: "t5", front: "Puritan-Bennett — Barrier-Free Team Failure", back: "Respiratory equipment maker’s product dev time MORE THAN DOUBLED after adopting team management — caused by weak top-management commitment, high team turnover, and infrequent meetings." },
    { topic: "t6", front: "Adidas & Honda — Modular Core Competence Discipline", back: "Adidas outsources manufacturing to 400+ independent factories in ~45 countries while keeping design & marketing in-house; Honda keeps engine technology in-house." },
    { topic: "t6", front: "3 Strategic Risks of Modular Outsourcing", back: "1) Loss of critical skills or developing the wrong skills, 2) Loss of cross-functional skills normally built via internal department interaction, 3) Loss of control over a supplier (being held hostage)." },
    { topic: "t6", front: "Spotlight 10.5: Boeing Vertical Reintegration (2024) & Peers", back: "After outsourcing ~70% of 787 and spinning off Spirit AeroSystems (2005), Boeing acquired Spirit in 2024 to regain quality/core control (assembler → manufacturer). Peers: GM (EV battery plants), Airbus (reintegrating production), Ikea (buying containerships)." },
    { topic: "t6", front: "Key Difference: Modular vs. Virtual Organization", back: "Modular: central hub retains FULL strategic control while outsourcing non-core tasks.\nVirtual: independent partners pool core strengths, GIVE UP part of their strategic control, and accept interdependent destinies." },
    { topic: "t7", front: "4 Mechanisms to Coordinate Boundaryless Organizations", back: "1) Common culture & shared values (Zappos’ Tony Hsieh: 10 core values), 2) Horizontal organizational structures (job rotation, cross-training, task groups), 3) Communications & IT, 4) Human resource practices." },
    { topic: "t7", front: "Relational Systems: 3 Benefits vs. 3 Costs", back: "Benefits: cut agency costs, cut transaction costs, foster win–win.\nCosts: suboptimal lock-in effects, ad hoc power-driven conflicts, social-capital bias blocking fresh talent/suppliers." },
    { topic: "t8", front: "O’Reilly & Tushman Study (35 Breakthroughs, 15 Units, 9 Industries)", back: "Tested Functional (7), Cross-Functional (9), Unsupported Teams (4), and Ambidextrous Designs (15). Ambidextrous won on BOTH breakthrough innovation AND core business performance via “cross-fertilization without cross-contamination.”" },
    { topic: "t8", front: "Issue for Debate: Flattening Structures (Tata Motors & Tesla)", back: "Tata cut 12 → 6 layers; Tesla flattened to speed communication (93% of polled firms planned flattening). Pros: faster decisions, autonomy, lower admin cost, short feedback loops. Cons: managers spend 80%–90% of day communicating (interaction fatigue), lost middle-manager negotiators, fewer promotions (DeLong & Vijayaraghavan)." }
  ],

  quiz: [
    { topic: "t1", q: "Why did Boeing’s modular outsourcing of the 787 Dreamliner (~50 suppliers on 4 continents) result in a 3-year delay and billions in overruns?", options: ["Commercial airlines rejected composite airframes over maintenance costs", "Boeing outsourced core engineering without adequate oversight", "Boeing retained 100% of Dreamliner assembly inside Seattle plants", "Lightweight composite fuselages increased fuel burn by 20 percent"], answer: 1, explain: "Giving away core engineering control without oversight forced Boeing to buy Vought’s fuselage unit ($1B), co-locate suppliers for 6 months, and weather 2013 battery groundings." },
    { topic: "t1", q: "According to Exhibit 10.1 (Galbraith & Kazanjian), what is the DOMINANT growth path for large U.S. corporations?", options: ["Simple → Holding Company → Functional → Worldwide Matrix", "Simple → Functional → Divisional → International Structures", "Matrix → Simple → Functional → Holding Company", "Divisional → Simple → Worldwide Functional → SBU"], answer: 1, explain: "Growing U.S. firms typically evolve from Simple → Functional → Divisional (related diversification) → International Structures." },
    { topic: "t1", q: "A pharma company’s existing decentralized R&D structure and competitive internal funding culture allow its scientists to quickly partner with a biotech firm and deliver a breakthrough vaccine in record time. What principle does this illustrate?", options: ["Existing organizational structure has zero effect on strategy", "Structure and strategy influence each other two ways", "Only diversified holding companies can commercialize vaccines", "Rigid centralized functional silos consistently move fastest"], answer: 1, explain: "While structure generally follows strategy, existing structures are slow to change and actively enable or constrain what strategies a firm can execute (e.g., Pfizer + BioNTech)." },
    { topic: "t2", q: "Which disadvantage is most characteristic of a SIMPLE organizational structure?", options: ["Costly duplication of functional departments across divisions", "Role ambiguity, loose rules, and limited upward mobility", "Dual-reporting power struggles between functional and product bosses", "Excessive corporate headquarters staff inflating administrative overhead"], answer: 1, explain: "Simple structures are informal and flat, which fosters creativity but causes role confusion and makes recruiting/retaining ambitious talent difficult." },
    { topic: "t2", q: "MIT professor Edgar Schein observed that “marketing” means product development to engineers, market research to product managers, merchandising to sales, and disruptive design changes to manufacturing. Which structural flaw does this illustrate?", options: ["Suboptimal relational lock-in effects", "Functional stove pipes (silos)", "Holding company lack of bench strength", "Matrix dual-reporting ambiguity"], answer: 1, explain: "Functional departments develop isolated assumptions and vocabularies (“stove pipes/silos”) that impede cross-functional communication." },
    { topic: "t2", q: "Why do functional organizational structures often overburden top executives as product complexity rises?", options: ["Functional department heads refuse to hire technical specialists", "Cross-unit conflicts escalate straight to the CEO", "Functional structures forbid any centralized executive control", "Every frontline employee reports to two competing bosses"], answer: 1, explain: "Without product-line general managers, disagreements among sales, R&D, and manufacturing escalate directly to top executives." },
    { topic: "t3", q: "A rapidly growing appliance maker expands from one product line into five distinct consumer brands, and functional silos begin slowing down product decisions and overloading the CEO. Which structure best solves this?", options: ["Informal simple organizational structure", "Divisional (M-Form) structure", "Strict centralized functional structure", "Pure holding company with zero staff"], answer: 1, explain: "A Divisional (M-Form) structure (pioneered by GM in the 1920s) gives each product/market division its own functional teams, separating strategic from operating control." },
    { topic: "t3", q: "How does an SBU structure (e.g., ConAgra) differ from a Holding Company structure (e.g., Berkshire Hathaway, Loews)?", options: ["SBUs house unrelated conglomerates; holding companies link related units", "SBUs capture related synergies; holding companies run unrelated units", "Holding companies forbid financial targets, while SBUs enforce strict audits", "SBUs never operate as profit centers, unlike autonomous holding subsidiaries"], answer: 1, explain: "SBUs exploit related synergies across similar units; Holding Companies run unrelated conglomerates with tiny HQ staff and low corporate overhead." },
    { topic: "t3", q: "What is a major risk of a Holding Company structure when a key divisional executive unexpectedly leaves?", options: ["Excessive corporate middle managers fight over the vacant position", "A tiny HQ lacks “bench strength” to replace leaders or fix units", "Cross-divisional synergies become overly rigid and bureaucratic", "Centralized functional silos halt plant-level production"], answer: 1, explain: "Holding companies save on HQ overhead, but lack internal managerial bench strength and staff support to rescue struggling divisions." },
    { topic: "t3", q: "In a MATRIX organizational structure (e.g., Starbucks, Cisco), what is the primary structural trade-off?", options: ["Zero cross-unit collaboration vs. minimal administrative overhead", "Shared specialists and flexibility vs. dual-reporting conflicts", "Rapid upward promotion paths vs. zero technical specialization", "Complete divisional autonomy vs. zero shared functional talent"], answer: 1, explain: "Matrix structures avoid functional duplication and boost collaboration, but reporting to two bosses creates accountability confusion and resource conflicts." },
    { topic: "t4", q: "Which three contingencies primarily determine the best organizational structure for a firm’s international operations (LO 10-3)?", options: ["Company age, stock market valuation, and executive tenure", "Foreign strategy, product diversity, and foreign sales %", "Corporate tax rate, currency volatility, and average plant size", "Patent portfolio size, domestic share, and total headcount"], answer: 1, explain: "International structure aligns with foreign strategy (multidomestic vs. global), product diversity, and foreign sales %." },
    { topic: "t4", q: "As a multidomestic firm’s foreign sales grow into a much larger percentage of total revenue, it typically transitions from an International Division to a:", options: ["Informal domestic simple structure", "Geographic-area division structure", "Worldwide functional division structure", "Unrelated holding company structure"], answer: 1, explain: "Multidomestic firms shift from International Division → Geographic-Area Division (higher foreign sales %) → Worldwide Matrix (high product & market diversity)." },
    { topic: "t4", q: "A young hardware startup designs rugged routers in Kenya, sources components in Asia, manufactures in Texas, and sells in 50+ countries from inception. What type of organization is this?", options: ["A traditional domestic functional organization", "A global startup (“born global” firm)", "A diversified conglomerate holding company", "A mature geographic-area division"], answer: 1, explain: "Global startups (like BRCK and Logitech) source inputs, talent, and customers internationally from inception rather than waiting years to expand abroad." },
    { topic: "t4", q: "Which of the following is NOT one of the five conditions making a “born global” startup advantageous from Day 1?", options: ["Required talent is globally dispersed (e.g., Italian leather, Swedish ergonomics)", "Foreign investors offer more patient capital than short-horizon domestic VCs", "Preemptive global entry is needed to beat rapid imitation & recover high upfront R&D", "The startup has abundant domestic cash and zero international competition"], answer: 3, explain: "Global startups face higher coordination costs, so going global from inception makes sense when talent, capital, customers, imitation speed, or upfront R&D scale demand it." },
    { topic: "t5", q: "What does the term “boundaryless organization” actually mean in strategic management?", options: ["Eliminating all formal rules, hierarchy, and management oversight", "Making internal and external boundaries open and permeable", "Removing every supervisory manager across all corporate units", "Operating purely in-house with zero external vendor ties"], answer: 1, explain: "Boundaryless designs don’t erase structure — they make internal and external boundaries permeable to speed knowledge flow and cooperation." },
    { topic: "t5", q: "In Strategy Spotlight 10.3, Novartis (100,000+ employees + 50,000 external contributors) and NASA illustrate which barrier-free concept?", options: ["Unrelated holding company structures with tiny headquarters", "Integrated workforce ecosystems and talent marketplaces", "Centralized worldwide functional and product structures", "Unsupported spin-off teams cut off from parent resources"], answer: 1, explain: "Workforce ecosystems holistically coordinate employees, contractors, gig workers, developers, and AI across traditional silos." },
    { topic: "t5", q: "According to Jeffrey Pfeffer (The Human Equation), which is NOT one of the three primary advantages of teams in barrier-free organizations?", options: ["Peer-based control substitutes for hierarchical control", "Tacit knowledge sharing sparks more creative problem-solving", "Removing layers of supervisory watchers reduces overhead", "Guaranteed speed even without top-management support"], answer: 3, explain: "As Puritan-Bennett showed (dev time doubled), teams fail without top commitment, stable membership, and regular meetings." },
    { topic: "t5", q: "In Strategy Spotlight 10.4 (Securitas), what is the correct progression of the three AI organizational maturity phases?", options: ["Federation of Expertise (FOE) → Center of Excellence (COE) → Island of Experimentation (IOE)", "Island of Experimentation (IOE) → Center of Excellence (COE) → Federation of Expertise (FOE)", "Center of Excellence (COE) → Island of Experimentation (IOE) → Federation of Expertise (FOE)", "Island of Experimentation (IOE) → Federation of Expertise (FOE) → Center of Excellence (COE)"], answer: 1, explain: "Agile units spark IOE prototypes → COE centralizes AI/data strategically → FOE embeds COE standards inside nimble business units." },
    { topic: "t5", q: "What did Bloom, Han & Liang’s (2024, Nature) randomized hybrid-work experiment (2 days/wk WFH — Insights 10.1) reveal?", options: ["Employee productivity dropped 20% and promotion rates stalled", "Quit rates fell 33% with no drop in reviews or output", "Managers grew more opposed to remote work after the trial", "Only senior executives saw measurable retention benefits"], answer: 1, explain: "Hybrid work boosted retention (−33% quits) and satisfaction without hurting productivity or career advancement." },
    { topic: "t6", q: "What is the CORE structural difference between a Modular organization and a Virtual organization?", options: ["Modular firms keep all production strictly inside company plants", "Modular hubs keep full control; virtual partners share control", "Virtual networks operate solely in apparel and consumer retail", "Modular hubs must form new joint-venture legal entities abroad"], answer: 1, explain: "Modular hubs plug/unplug non-core suppliers while keeping strategic control (Adidas); Virtual networks share control and destinies." },
    { topic: "t6", q: "Adidas contracting 400+ independent factories in ~45 countries while keeping design and marketing in-house is a classic example of:", options: ["A functional structure", "A modular organization", "A holding company", "Vertical reintegration"], answer: 1, explain: "Adidas acts as a central hub focusing scarce capital on core design/marketing while outsourcing non-core manufacturing." },
    { topic: "t6", q: "Why did Boeing acquire former spinoff Spirit AeroSystems in 2024 (Spotlight 10.5), alongside GM building EV battery plants and Ikea buying containerships?", options: ["Transitioning toward a decentralized virtual network", "Vertical reintegration to regain quality and control", "Outsourcing remaining manufacturing to lower fixed costs", "Adopting an informal simple organizational structure"], answer: 1, explain: "Excessive outsourcing (~70% of 787) eroded Boeing’s quality control and coordination, driving vertical reintegration back from assembler to manufacturer." },
    { topic: "t6", q: "Which of the following is one of the THREE strategic risks of modular outsourcing?", options: ["Bloated internal middle management and redundant plant staff", "Loss of core skills, cross-unit learning, and vendor control", "Loss of access to specialized external supplier technology", "Higher upfront capital outlays for company-owned factories"], answer: 1, explain: "Over-outsourcing strips away core component skills, internal cross-functional learning, and bargaining leverage over vital vendors." },
    { topic: "t7", q: "Zappos founder Tony Hsieh formalized 10 core values, noting that aligning the entire organization around shared values is vital. Which coordination mechanism is this?", options: ["Common culture and shared values", "Holding company financial controls", "Worldwide product divisions", "Unsupported teams"], answer: 0, explain: "Common culture and shared values provide cheaper, more flexible strategic control in boundaryless organizations than rigid rules." },
    { topic: "t7", q: "When strong loyalty to existing employees or suppliers stops a firm from making economically vital reorganizations or exits in a fast-changing market, it suffers from:", options: ["Internal agency cost savings", "Suboptimal lock-in effects", "Ambidextrous cross-fertilization", "Horizontal divisional synergy"], answer: 1, explain: "Relational systems cut agency and transaction costs, but risk suboptimal lock-in, ad hoc power-driven conflicts, and social-capital bias." },
    { topic: "t7", q: "How should a corporation balance traditional formal structures with relational systems across different departments?", options: ["Replace all formal accounting audits with informal social trust", "Tailor formal controls and relational trust by department", "Prohibit informal cross-unit relationships across all divisions", "Rely on ad hoc personal influence to resolve all unit disputes"], answer: 1, explain: "Combining formal structure/rewards with tailored relational trust captures relational benefits while curbing lock-in and bias." },
    { topic: "t8", q: "What happens if an organization focuses TOO heavily on Adaptability vs. TOO heavily on Alignment?", options: ["Excess adaptability lifts near-term profit; excess alignment sparks breakthroughs", "Excess adaptability hurts near-term profit; excess alignment misses innovation", "Maximizing both simultaneously eliminates all short-term resource trade-offs", "Neither capability measurably influences long-term corporate performance"], answer: 1, explain: "Ambidextrous firms balance alignment (short-term efficiency/exploitation) with adaptability (long-term exploration)." },
    { topic: "t8", q: "In O’Reilly & Tushman’s study of 35 breakthrough initiatives across 15 business units and 9 industries, how were the 15 winning AMBIDEXTROUS projects structured?", options: ["Embedded directly inside existing functional departments", "Spun out as unsupported teams cut off from senior executives", "Separate units integrated at the senior management level", "Structured as a holding company with zero shared corporate vision"], answer: 2, explain: "Structural separation prevents “business as usual” contamination, while senior-level integration shares cash, talent, vision, and rewards." },
    { topic: "t8", q: "What phrase captures WHY ambidextrous designs outperformed Functional, Cross-Functional, and Unsupported teams on BOTH breakthrough and core metrics?", options: ["“Functional stove pipes and departmental silos”", "“Cross-fertilization without cross-contamination”", "“Independent spin-off without parent interference”", "“Small two-pizza teams with zero senior integration”"], answer: 1, explain: "New units tap core cash/talent/expertise (cross-fertilization) without core bureaucracy crushing their culture or distracting the core (no cross-contamination)." },
    { topic: "t8", q: "In the Issue for Debate on flattening hierarchies (Tata Motors cutting 12 → 6 layers; Tesla), what unexpected cost did studies find for remaining managers in flat organizations?", options: ["Remaining managers experienced idle downtime with little oversight work", "Managers faced interaction fatigue and fewer promotion paths", "Total corporate administrative overhead tripled within two quarters", "Frontline workers ended up reporting to too many competing bosses"], answer: 1, explain: "Harvard’s DeLong & Vijayaraghavan also warn that cutting veteran middle managers removes a steadying influence that prevents impulsive top/bottom decisions." }
  ],

  exercises: [
    {
      id: "ex-ch10-trad", type: "drill", title: "Traditional Organizational Structures Classifier (LO 10-2)",
      intro: "Classify each company or structural trait into its exact traditional structure.",
      options: ["Simple", "Functional", "Divisional (M-Form)", "SBU", "Holding Company", "Matrix"],
      items: [
        { text: "Small startup (~≤15 staff); owner-manager directs informally; few rules; almost no upward mobility", answer: "Simple" },
        { text: "Grouped by Production, Engineering, Marketing, R&amp;D; prone to <strong>Edgar Schein’s “stove pipes/silos”</strong>", answer: "Functional" },
        { text: "Pioneered by <strong>GM (1920s)</strong>; autonomous product divisions with own functional teams; builds general managers", answer: "Divisional (M-Form)" },
        { text: "<strong>ConAgra</strong> grouping dozens of units into 2 profit-center clusters (food service &amp; consumer foods)", answer: "SBU" },
        { text: "<strong>Berkshire Hathaway &amp; Loews</strong> — unrelated conglomerate, tiny HQ, high autonomy, lacks “bench strength”", answer: "Holding Company" },
        { text: "<strong>Starbucks &amp; Cisco</strong> — dual reporting to two managers; shares scarce specialists but risks power struggles", answer: "Matrix" },
        { text: "Overburdens top executives because there are no product-line managers to resolve inter-departmental conflicts", answer: "Functional" },
        { text: "High risk of dysfunctional zero-sum competition across divisions and short-term quarterly-profit bias", answer: "Divisional (M-Form)" }
      ]
    },
    {
      id: "ex-ch10-intl", type: "drill", title: "International Structures & Global Startups Matcher (LO 10-3)",
      intro: "Match each international scenario to its best organizational form.",
      options: ["International Division", "Geographic-Area Division", "Worldwide Matrix", "Worldwide Functional / Product Div.", "Worldwide Holding Company", "Global Startup"],
      items: [
        { text: "Multidomestic firm just starting overseas with a small share of foreign sales", answer: "International Division" },
        { text: "Multidomestic firm whose foreign sales now represent a very high share of total revenue", answer: "Geographic-Area Division" },
        { text: "Multinational facing BOTH high product diversity AND high geographic/market diversity", answer: "Worldwide Matrix" },
        { text: "Global efficiency-driven firm treating world markets as homogeneous to maximize scale", answer: "Worldwide Functional / Product Div." },
        { text: "Firm with high diversity from unrelated international acquisitions needing minimal integration", answer: "Worldwide Holding Company" },
        { text: "<strong>Logitech (1982)</strong> and Kenya’s <strong>BRCK</strong> — sourcing and selling globally from Day 1", answer: "Global Startup" }
      ]
    },
    {
      id: "ex-ch10-bnd", type: "drill", title: "Boundaryless Designs Sorter: Barrier-Free, Modular, or Virtual? (LO 10-4)",
      intro: "Classify each company or structural characteristic into its exact boundaryless design.",
      options: ["Barrier-Free", "Modular", "Virtual"],
      items: [
        { text: "<strong>Adidas</strong> keeping design &amp; marketing in-house while contracting 400+ factories across ~45 countries", answer: "Modular" },
        { text: "<strong>Novartis &amp; NASA</strong> managing employees, contractors, gig workers &amp; AI in unified workforce ecosystems", answer: "Barrier-Free" },
        { text: "Independent PC hardware, OS, and software firms pooling core skills and accepting <em>interdependent destinies</em>", answer: "Virtual" },
        { text: "<strong>IBM + Mayo Clinic</strong> staff co-location &amp; <strong>Coca-Cola + PepsiCo</strong> co-developing green refrigerants", answer: "Barrier-Free" },
        { text: "Focal hub outsources non-vital activities while retaining <strong>full strategic control</strong> over core competencies", answer: "Modular" },
        { text: "Global airline alliances pooling routes for seamless travel while sharing operational/strategic control", answer: "Virtual" },
        { text: "<strong>Securitas</strong> scaling agile AI teams from IOE → COE → FOE across internal units", answer: "Barrier-Free" },
        { text: "<strong>Boeing 787</strong> outsourcing ~70% of design/mfg (later reversed via 2024 vertical reintegration of Spirit)", answer: "Modular" }
      ]
    },
    {
      id: "ex-ch10-rel", type: "drill", title: "Relational Systems: Benefit or Hidden Cost? (LO 10-4)",
      intro: "Classify each outcome of relying heavily on relationships and social norms in a boundaryless firm.",
      options: ["Relational Benefit", "Relational Hidden Cost"],
      items: [
        { text: "Dramatically cuts internal <strong>agency costs</strong> (social norms reduce costly monitoring &amp; rules)", answer: "Relational Benefit" },
        { text: "<strong>Suboptimal lock-in effects:</strong> loyalty blocks economically needed reorganizations or exits", answer: "Relational Hidden Cost" },
        { text: "Cuts external <strong>transaction costs</strong> because trusted partners need less exhaustive contracting", answer: "Relational Benefit" },
        { text: "Without formal rules, tough disputes are settled by <strong>ad hoc negotiations &amp; raw power</strong>", answer: "Relational Hidden Cost" },
        { text: "Shared ownership encourages <strong>win–win</strong> problem solving over narrow self-interest", answer: "Relational Benefit" },
        { text: "<strong>Social-capital bias:</strong> well-connected insiders/vendors beat superior new talent or innovative suppliers", answer: "Relational Hidden Cost" }
      ]
    },
    {
      id: "ex-ch10-amb", type: "drill", title: "Ambidextrous Designs & Breakthrough Structures Classifier (LO 10-5)",
      intro: "Classify each concept into <strong>Alignment</strong>, <strong>Adaptability</strong>, <strong>Ambidextrous Design</strong>, or <strong>Failed Breakthrough Trap</strong>.",
      options: ["Alignment", "Adaptability", "Ambidextrous Design", "Failed Breakthrough Trap"],
      items: [
        { text: "Exploiting current assets and tightly coordinating short-term operations for efficiency", answer: "Alignment" },
        { text: "Proactively exploring new opportunities and modifying product-market scope in volatile markets", answer: "Adaptability" },
        { text: "Structurally independent breakthrough unit tightly integrated at the senior management level", answer: "Ambidextrous Design" },
        { text: "Placing a breakthrough venture inside existing functional silos where “business as usual” smothers it", answer: "Failed Breakthrough Trap" },
        { text: "Spinning off an “unsupported team” completely cut off from parent cash, talent, and distribution", answer: "Failed Breakthrough Trap" },
        { text: "Achieving <strong>cross-fertilization without cross-contamination</strong> via shared senior vision &amp; company-wide rewards", answer: "Ambidextrous Design" }
      ]
    },
    {
      id: "ex-ch10-flat", type: "case", title: "Issue for Debate: Flattening Organizational Structures (Tata Motors & Tesla)",
      scenario: `<p><strong>Tata Motors</strong> cut half its management layers (<strong>12 → 6 levels</strong>) and <strong>Tesla</strong> flattened its structure “to improve communication” — joining <strong>93%</strong> of polled firms planning to flatten hierarchies. Proponents highlight speed, team autonomy, lower overhead, and shorter feedback loops to top leaders. Critics warn that remaining managers spend <strong>80%–90%</strong> of their day communicating (<em>interaction fatigue</em>), inter-unit friction rises without middle-manager negotiators, promotion ladders vanish, and Harvard’s <strong>Thomas DeLong &amp; Vineeta Vijayaraghavan</strong> emphasize that veteran middle managers are a steadying operational influence guarding against impulsive decisions from top or bottom.</p>`,
      questions: [
        { q: "1. Do the benefits of flattening generally outweigh the costs — and how does this connect to Chapter 10’s designs?", model: "Flattening is <strong>contingent, not universally superior</strong>. Benefits (speed, autonomy, lower admin cost, closer executive market sightlines) dominate only when paired with Chapter 10’s boundaryless enablers: strong <em>common culture/values</em> (Zappos), <em>peer-controlled small agile teams</em> (Bezos’s two-pizza rule), and <em>collaborative IT</em>. Without those supports, simply firing middle managers causes 80%–90% communication overload (interaction fatigue), inter-unit conflict, and lost institutional wisdom." },
        { q: "2. Which industries or firms benefit most from flattening — and where does it NOT make sense?", model: "<strong>Best fit for flattening:</strong> fast-moving, knowledge-intensive, innovation-driven firms (software, AI startups, agile NPD units) where speed and autonomy drive value. <strong>Poor fit for flattening:</strong> high-reliability, heavily regulated, safety-critical, or massive multi-division operations (commercial aviation assembly like Boeing, nuclear/pharma compliance, complex global supply chains) where middle managers’ operational oversight, cross-unit negotiation, and steadying judgment prevent catastrophic errors." }
      ]
    },
    {
      id: "ex-ch10-boeing", type: "case", title: "Applied Case: Boeing 787 Outsourcing (Opening Case) → Spirit Reintegration (Spotlight 10.5)",
      scenario: `<p>In the mid-2000s, Boeing shifted to a modular design for the 787 Dreamliner — outsourcing ~70% of design/mfg to ~50 suppliers on 4 continents and spinning off Spirit AeroSystems (2005). After 3-year delays, $1B Vought buyout, nose/fuselage gaps, 2013 battery groundings, and ongoing quality woes, Boeing acquired Spirit AeroSystems back in 2024.</p>`,
      questions: [
        { q: "1. Why does modular outsourcing work brilliantly for Adidas (400+ factories) yet backfire so severely for Boeing?", model: "Adidas outsources <strong>non-core, standardized, loosely coupled manufacturing</strong> while keeping core design &amp; marketing in-house — so switching factories is fast and errors are low-stakes. Commercial aircraft components (fuselages, avionics, lithium-ion batteries) are <strong>tightly coupled, safety-critical, complex engineering systems</strong>. Outsourcing ~70% stripped Boeing of critical oversight and <em>cross-functional skills</em>, turning minor supplier flaws into multi-year delays and safety groundings." },
        { q: "2. What lessons should Boeing apply to future aircraft programs using Chapter 10’s principles?", model: "1) Use the value chain to keep <strong>core systems engineering, integration, and critical airframe structures</strong> in-house (as its 2024 Spirit vertical reintegration begins); 2) Never combine “too many firsts all at once” (new composite tech + new build model + untested global subcontractors); 3) Where suppliers are used, enforce strict direct oversight (no blind sub-tier subcontracting) and blend formal quality controls with barrier-free co-location and IT integration." }
      ]
    },
    {
      id: "ex-ch10-review", type: "case", title: "Summary Review Questions (All 8 from the Textbook)",
      scenario: "<p>Practice answering all eight end-of-chapter review questions before revealing the model answers.</p>",
      questions: [
        { q: "1. Why is it important for managers to carefully consider the type of organizational structure that they use to implement their strategies?", model: "Organizational structure links tasks, technologies, and people — balancing task division with integration and shaping information flows and accountability. A mismatched structure (e.g., functional silos in a diversified firm, or Boeing over-outsourcing core 787 engineering) causes delays, turf wars, and strategic failure. Moreover, once built, structure is expensive to change and actively shapes future strategy formulation (as Pfizer’s decentralized R&amp;D enabled its COVID-19 vaccine)." },
        { q: "2. Briefly trace the dominant growth pattern of major corporations from simple structure to functional structure to divisional structure. Discuss the relationship between a firm’s strategy and its structure.", model: "Per Exhibit 10.1 (Galbraith &amp; Kazanjian), small firms start with a <strong>Simple</strong> structure; revenue/headcount growth demands specialists → <strong>Functional</strong> structure; related diversification demands product/market focus → <strong>Divisional</strong> structure (or <em>Holding Company</em> for unrelated diversification); global expansion leads to <strong>International Structures</strong>. While <em>structure follows strategy</em>, the relationship is two-way: entrenched structures are costly to alter and influence what strategies managers can realistically formulate." },
        { q: "3. What are the relative advantages and disadvantages of the types of organizational structure—simple, functional, divisional, matrix—discussed in the chapter?", model: "<strong>Simple:</strong> <em>Pros</em> — informal, flexible, creative; <em>Cons</em> — role confusion, resource misuse, no career ladder. <strong>Functional:</strong> <em>Pros</em> — pooled specialists, centralized org-wide view, talent efficiency; <em>Cons</em> — stove pipes/silos (Schein), narrow focus, overburdened CEO, uneven standards. <strong>Divisional (M-Form / SBU / Holding):</strong> <em>Pros</em> — separates strategic &amp; operating control, fast response, builds general managers; <em>Cons</em> — costly duplication, zero-sum division rivalry, uneven brand image, short-term profit focus (Holding lacks bench strength). <strong>Matrix:</strong> <em>Pros</em> — shares scarce specialists, flexible, broadens skills; <em>Cons</em> — dual-reporting ambiguity, power struggles, slow group decisions." },
        { q: "4. When a firm expands its operations into foreign markets, what are the three most important factors to take into account in deciding what type of structure is most appropriate? What are the types of international structures discussed in the text, and what are the relationships between strategy and structure?", model: "<strong>Three contingencies:</strong> (1) type of foreign strategy (multidomestic vs. global), (2) level of product diversity, and (3) extent of foreign-sales dependence. <strong>Strategy–structure fit:</strong> <em>Multidomestic</em> firms (local responsiveness) use <strong>International Division</strong> (low foreign sales %) → <strong>Geographic-Area Division</strong> (high foreign sales %) → <strong>Worldwide Matrix</strong> (high product &amp; market diversity). <em>Global</em> firms (efficiency) use <strong>Worldwide Functional</strong> or <strong>Worldwide Product Division</strong> (plus <strong>Worldwide Holding Company</strong> for unrelated foreign acquisitions)." },
        { q: "5. Briefly describe the three different types of boundaryless organizations: barrier-free, modular, and virtual.", model: "<strong>Barrier-free:</strong> makes internal and external boundaries permeable across functions, hierarchies, workforce ecosystems (Novartis, NASA), customers (IBM/Mayo), and even competitors (Coke/Pepsi) using agile teams. <strong>Modular:</strong> a central hub outsources non-vital value-chain functions to best-in-class suppliers while retaining <em>full strategic control</em> over core competencies (Adidas). <strong>Virtual:</strong> an evolving network of independent companies pooling core strengths (“best of everything”) while <em>sharing strategic control</em> and accepting interdependent destinies." },
        { q: "6. What are some of the key attributes of effective groups? Ineffective groups?", model: "<strong>Effective groups/teams:</strong> small size (Bezos’s two-pizza rule), staffed with top performers, fully funded upfront, empowered to spend budgets without red tape, held accountable to clear measurable goals, supported by an engaged manager (e.g., daily stand-ups), strong peer control, tacit-knowledge brainstorming (Pfeffer), shared collective accountability (Douglas K. Smith: “if the team fails, it’s everyone’s fault”), and high trust. <strong>Ineffective groups:</strong> too large (breaks into factions), weak top-management commitment, high member turnover, infrequent meetings (Puritan-Bennett), rigidly hierarchical managers unable to adopt participative styles, and low trust." },
        { q: "7. What are the advantages and disadvantages of the three types of boundaryless organizations: barrier-free, modular, and virtual?", model: "<strong>Barrier-free (Ex. 10.6):</strong> <em>Pros</em> — leverages all talent, boosts cross-unit/external sharing, faster response, win–win ties; <em>Cons</em> — hard to overcome political/authority walls, weak vision/leadership causes coordination woes, slow democratic processes, trust gaps. <strong>Modular (Ex. 10.7):</strong> <em>Pros</em> — focuses talent/capital on core, full strategic control, best-in-class value chain, partner learning; <em>Cons</em> — weaker common vision, erodes core &amp; cross-functional skills, hard to reintegrate, supplier hold-up (Boeing 787). <strong>Virtual (Ex. 10.8):</strong> <em>Pros</em> — shares costs/skills, global access, speed, “best of everything” learning; <em>Cons</em> — blurred boundaries, lost operational &amp; strategic tech control, requires rare managerial skills." },
        { q: "8. When are ambidextrous organizational designs necessary? What are some of their key attributes?", model: "Necessary whenever an established firm must simultaneously achieve <strong>alignment</strong> (short-term efficiency in core operations) and <strong>adaptability</strong> (breakthrough innovation in volatile markets). <strong>Key attributes (O’Reilly &amp; Tushman):</strong> breakthrough units are <em>structurally independent</em> with their own processes, structures, and cultures (preventing “business as usual” contamination and shielding the core from distraction), yet <em>tightly integrated at the senior management level</em> via a compelling shared vision, company-wide rewards, and transfer of core cash, talent, and expertise (“cross-fertilization without cross-contamination”)." }
      ]
    }
  ],

  careerTips: [
    { title: "Become a boundary-spanner inside your organization", text: "Even in a traditional functional or divisional company, proactively collaborate across departments and build external partner ties — boundaryless behavior multiplies your visibility and human capital." },
    { title: "Strengthen and align with shared team culture", text: "Assess whether your unit has a strong or weak culture (like Zappos’ 10 core values), contribute constructively to team norms, and notice how leaders respond to improvement ideas." },
    { title: "Cultivate personal ambidexterity", text: "Practice both <strong>alignment</strong> (delivering reliable excellence in today’s role) and <strong>adaptability</strong> (learning emerging tools like AI and volunteering for exploratory projects) so you stay indispensable as markets shift." }
  ]
});
