/* Chapter 1 — Strategic Management: Creating Competitive Advantages
   Source: Dess et al., Strategic Management: Text & Cases (McGraw Hill) */
window.STUDY_CHAPTERS = window.STUDY_CHAPTERS || [];
window.STUDY_CHAPTERS.push({
  id: "ch1",
  number: 1,
  title: "Strategic Management: Creating Competitive Advantages",
  tagline: "What strategic management is, how intended and emergent strategies unfold, how governance, stakeholders, and ESG create shared value, and how empowerment plus a clear hierarchy of goals align the whole organization.",

  objectives: [
    { code: "LO 1-1", text: "Define strategic management and its four key attributes.", topics: ["t1", "t2"] },
    { code: "LO 1-2", text: "Understand the strategic management process and its three interrelated and principal activities.", topics: ["t3"] },
    { code: "LO 1-3", text: "Identify the vital role of corporate governance and stakeholder management, as well as how “symbiosis” can be achieved among an organization’s stakeholders.", topics: ["t4"] },
    { code: "LO 1-4", text: "Understand the importance of social responsibility, including environmental sustainability, and how it can enhance a corporation’s innovation strategy.", topics: ["t5"] },
    { code: "LO 1-5", text: "Recognize the need for greater empowerment throughout the organization.", topics: ["t6"] },
    { code: "LO 1-6", text: "Explain how an awareness of a hierarchy of strategic goals can help an organization achieve coherence in its strategic direction.", topics: ["t7", "t8"] }
  ],

  bigPicture: `
    <p>In a hyper-competitive world where S&amp;P 500 longevity has shrunk from <strong>33 years (1962)</strong> to a projected <strong>12 years (2027)</strong>, no firm can coast on past glory. Chapter 1 establishes the foundation for the entire course in three connected layers:</p>
    <div class="layers">
      <div class="layer outer"><span>1. Core Concept &amp; Process (LO 1-1 &amp; LO 1-2)</span><small>Leadership Views · 4 Key Attributes · Ambidexterity · Mintzberg’s Intended vs. Realized Strategy · Analysis ↔ Formulation ↔ Implementation</small>
        <div class="layer inner"><span>2. Governance, Stakeholders &amp; Sustainability (LO 1-3 &amp; LO 1-4)</span><small>Governance Triangle · Stakeholder Symbiosis (Win–Win) · 3 CSR Theaters · Triple Bottom Line · ESG &amp; Greenwashing</small>
          <div class="layer core"><span>3. Empowerment &amp; Strategic Direction (LO 1-5 &amp; LO 1-6)</span><small style="color:#e0e7ff;margin:4px 0 0">Growth Mindset · Hierarchy of Goals (Vision → Mission → Objectives) · Disciplined Growth</small></div>
        </div>
      </div>
    </div>
    <p>Every chapter that follows — external analysis (Ch. 2), internal resources &amp; intellectual capital (Ch. 3–4), business/corporate/international strategy (Ch. 5–7), and organizational design (Ch. 10) — plugs directly into this Chapter 1 blueprint.</p>`,

  openingCase: {
    title: "Learning from Mistakes: Apple’s Project Titan (Self-Driving Car, 2014–2024)",
    html: `<p>In 2014, <strong>Apple</strong> launched <strong>Project Titan</strong> to build a revolutionary autonomous electric vehicle. Inspired by the iconic VW microbus, early teams envisioned a <strong>Level 5</strong> fully self-driving lounge with club seating, no steering wheel or pedals, and even a prototype lacking front and rear windows — aiming to <em>“give people time back.”</em></p>
    <p><strong>What went wrong?</strong> Over a full decade, Apple poured an estimated <strong>$1 billion per year</strong> into Project Titan before abruptly canceling it in 2024. The initiative suffered from a <strong>lack of clear strategic goals and direction</strong>, cycling through five or more drastically different vehicle designs. Top executives fought over whether to build a conventional EV or pursue a Steve Jobs–style disruption, abandoned a potential <strong>Tesla</strong> buyout, and failed to land a partnership with <strong>Mercedes-Benz</strong>. Late in the decade, Apple scaled back to basic <strong>Level 2</strong> driver-assist features — entering a brutally low-margin automotive industry far outside its high-margin software/device core.</p>
    <p class="lesson"><strong>Lesson:</strong> Even the world’s richest, most admired tech giant can burn $10 billion when it lacks clear strategic goals, executive alignment, and realistic awareness of industry economics — proving former Sears chair Arthur Martinez’s warning: <em>“Today’s peacock is tomorrow’s feather duster.”</em></p>`
  },

  topics: [
    /* ---------------------------------------------------------------- T1 */
    {
      id: "t1", lo: "LO 1-1", short: "Leadership & Strategy Basics",
      title: "Disruption, Leadership Views & Defining Strategic Management",
      summary: `Modern competitive advantages are more fragile than ever — asset-light disruptors (Uber, Airbnb, Alibaba) and global rivals have slashed average S&amp;P 500 firm tenure by more than half. Scholars debate whether firm outcomes stem mainly from heroic leaders (the <strong>romantic view</strong>) or overwhelming industry forces (the <strong>external control view</strong>), though reality sits in the middle: proactive leaders still matter enormously. <strong>Strategic management</strong> goes far beyond day-to-day operational efficiency; it consists of the analyses, decisions, and actions a firm takes to be <em>strategically different</em> and build sustainable competitive advantages.`,
      keyPoints: [
        "<strong>Shrinking competitive longevity:</strong> Average S&amp;P 500 tenure dropped from <strong>33 years (1962)</strong> → <strong>24 years (2016)</strong> → forecast <strong>12 years (2027)</strong>. The top 4 market-cap firms in 2000 (GE, Exxon Mobil, Pfizer, Citigroup) were completely replaced by 2025’s tech top 5 (Microsoft, Apple, Nvidia, Amazon, Alphabet).",
        "<strong>Global &amp; asset-light disruption:</strong> Chinese companies on the Fortune Global 500 jumped from <strong>0 (1990)</strong> to <strong>128 (2024)</strong>. Asset-light disruptors scale without owning physical assets: <strong>Alibaba</strong> (no inventory), <strong>Airbnb</strong> (no real estate), and <strong>Uber</strong> (no cars), alongside “unicorns” backed by private equity and M&amp;A.",
        "<strong>Romantic view of leadership:</strong> Assumes the leader is the primary force behind organizational success or failure. Evidence: <strong>Steve Jobs</strong> grew Apple’s market cap by <strong>+$300 billion</strong> (1997–2011); when <strong>Kasper Rorsted</strong> left Henkel for Adidas, Henkel lost <strong>$2B</strong> while Adidas gained <strong>$1B</strong>; when 92-year-old <strong>Sumner Redstone</strong> stepped down at Viacom, Viacom jumped <strong>+$1.1B in 30 minutes</strong>.",
        "<strong>External control view of leadership:</strong> Assumes external macro and industry forces dominate firm performance regardless of leadership (e.g., <strong>Borders &amp; Waldenbooks</strong> overwhelmed by Amazon and e-books). Yet skilled CEOs can still steer through storms — e.g., <strong>Charles Needham</strong> at South Africa’s <strong>Metorex</strong> navigated an 80% stock drop, commodity crash, credit crisis, and DRC fighting by calmly verifying mines were far from combat and tapping South African bank relationships.",
        "<strong>Defining strategic management:</strong> Goes beyond <em>“incremental management”</em> (routine tweaks). Formally defined as <strong>the analyses, decisions, and actions an organization undertakes in order to create and sustain competitive advantages</strong>.",
        "<strong>Two fundamental strategy questions:</strong> (1) <em>How should we compete</em> to create competitive advantages (lower cost, differentiation, or both)? (2) <em>How can we sustain</em> those advantages so rivals cannot easily imitate or substitute them?",
        "<strong>Operational effectiveness ≠ Strategy (Michael Porter):</strong> <em>Operational effectiveness</em> means performing <strong>similar activities better</strong> than rivals (using TQM, JIT, benchmarking, business process reengineering, outsourcing). It is necessary but insufficient because rivals copy best practices quickly. <strong>Strategy</strong> means <strong>being different</strong> — performing different activities or similar activities in different ways (e.g., Apple, Amazon, IKEA)."
      ],
      definitions: [
        { term: "Romantic view of leadership", def: "Perspective that the leader is the key force determining an organization’s success or failure (crediting CEOs for triumphs and blaming them for crises)." },
        { term: "External control view of leadership", def: "Perspective that external forces — economic shifts, technology, rivals, regulation — are the primary determinants of a firm’s success or failure." },
        { term: "Strategic management", def: "The analyses, decisions, and actions an organization undertakes in order to create and sustain competitive advantages." },
        { term: "Strategies", def: "The ideas, decisions, and actions that enable a firm to succeed." },
        { term: "Competitive advantages", def: "A firm’s resources and capabilities that enable it to overcome the competitive forces in its industry and outperform rivals." },
        { term: "Operational effectiveness", def: "Performing similar business activities better than rivals (e.g., via TQM, JIT, benchmarking, outsourcing) — necessary for survival, but not sufficient for sustainable advantage." }
      ],
      formulas: [
        { name: "Strategic Management Equation", formula: "Strategic Management = Analyses + Decisions + Actions → Sustainable Competitive Advantage", explain: "Requires answering both HOW to compete (low cost / differentiation) and HOW to make the advantage unique, valuable, and hard to copy." }
      ],
      tables: [
        { title: "Operational Effectiveness vs. True Strategy",
          headers: ["Dimension", "Operational Effectiveness", "Strategy (Being Different)"],
          rows: [
            ["Core Goal", "Perform <strong>similar activities better</strong> than rivals", "Perform <strong>different activities</strong> or similar activities in <strong>different ways</strong>"],
            ["Typical Tools", "TQM, Just-in-Time (JIT), benchmarking, BPR, outsourcing", "Unique value proposition, tailored activity system, clear trade-offs"],
            ["Sustainability", "<strong>Low</strong> — rivals rapidly imitate best practices (competitive convergence)", "<strong>High</strong> — unique fit across activities is hard to copy or substitute"],
            ["Examples", "Cutting defect rates or adopting standard ERP software", "<strong>IKEA</strong> (flat-pack self-assembly), <strong>Apple</strong> (closed ecosystem), <strong>Amazon</strong>"]
          ] },
        { title: "Two Views of Leadership Compared",
          headers: ["Perspective", "Core Belief", "Textbook Evidence / Example"],
          rows: [
            ["<strong>Romantic View</strong>", "The CEO / leader drives success or failure", "Steve Jobs (+$300B at Apple); Kasper Rorsted (−$2B Henkel / +$1B Adidas); Sumner Redstone (+$1.1B Viacom exit)"],
            ["<strong>External Control View</strong>", "External macro &amp; industry forces overwhelm leaders", "Borders &amp; Waldenbooks destroyed by Amazon and e-books"],
            ["<strong>Balanced Reality</strong>", "External forces constrain, but proactive leaders still shape outcomes", "<strong>Charles Needham (Metorex)</strong> calmly steered through an 80% drop, credit freeze, and DRC conflict"]
          ] }
      ],
      example: {
        title: "Applied case: Charles Needham Navigating Crisis at Metorex",
        context: "South African copper/cobalt miner Metorex suffered an 80% share plunge during the global credit freeze, falling commodity prices, and armed conflict in the Democratic Republic of the Congo (DRC).",
        steps: [
          "<strong>External control pressure:</strong> Macro credit markets and geopolitical fighting were completely outside the CEO’s control.",
          "<strong>Proactive strategic leadership:</strong> Instead of panicking, CEO Charles Needham verified that combat was hundreds of miles from Metorex’s mines, reassured stakeholders, and leveraged longstanding relationships with South African banks to secure liquidity."
        ],
        takeaway: "On exams, reject extreme “all leader” or “all environment” answers — great leaders cannot erase external shocks, but they proactively adapt and outperform peers."
      },
      examTip: "If an exam case shows a company adopting TQM, outsourcing, or benchmarking to match rivals’ costs, label it <strong>operational effectiveness</strong> — NOT a sustainable strategy. True strategy requires choosing to be <em>different</em>."
    },

    /* ---------------------------------------------------------------- T2 */
    {
      id: "t2", lo: "LO 1-1", short: "4 Attributes & Ambidexterity",
      title: "Four Key Attributes, Leadership Paradoxes & Ambidexterity",
      summary: `Exhibit 1.1 defines four essential attributes of strategic management: aiming for overall organizational goals (not narrow department silos), balancing multiple stakeholders, managing short-term and long-term creative tension, and weighing <strong>effectiveness</strong> (“doing the right thing”) against <strong>efficiency</strong> (“doing things right”). Today’s leaders also face three enduring <strong>leadership paradoxes</strong> (innovation, globalization, obligation) and must cultivate <strong>ambidexterity</strong> — executing today’s core business while simultaneously adapting for tomorrow.`,
      keyPoints: [
        "<strong>Attribute 1 — Directed toward overall organizational goals (Exhibit 1.1):</strong> Avoids <em>individual/functional rationality</em> overriding <em>organizational rationality</em> (e.g., manufacturing wants long identical runs, marketing wants custom products, R&amp;D wants over-engineered tech). Former Yum! Brands CEO <strong>David Novak</strong>: <em>“act like you run the place… think about your piece and the total business.”</em>",
        "<strong>Attribute 2 — Includes multiple stakeholders in decision making:</strong> Maximizing short-term owner profits at the expense of employees, customers, suppliers, or communities triggers turnover, boycotts, and long-run decline.",
        "<strong>Attribute 3 — Incorporates both short-term and long-term perspectives:</strong> Peter Senge calls this <strong>creative tension</strong> — holding a bold long-term vision while delivering quarterly performance. Warning: in <strong>Andrew Winston’s</strong> (<em>The Big Pivot</em>) survey of <strong>400 CFOs</strong>, a majority would reject a guaranteed positive-NPV project if it hurt quarterly earnings, and <strong>80%</strong> would cut R&amp;D, advertising, and maintenance to hit short-term targets.",
        "<strong>Attribute 4 — Recognizes trade-offs between effectiveness and efficiency:</strong> <em>Effectiveness</em> = doing the right thing (meeting customer needs); <em>Efficiency</em> = doing things right (lowest resource cost). Former HP CEO <strong>Meg Whitman</strong>: <em>“Less than perfect strategy execution against the right strategy will probably work. A 100 percent execution against the wrong strategy won’t.”</em>",
        "<strong>Digitization vs. Digital Transformation:</strong> <em>Digitization</em> automates existing processes for operational efficiency (e.g., AI handling data entry). <em>Digital transformation</em> creates brand-new customer value propositions (e.g., <strong>Nike Running Coach</strong> app) — being the <em>“best digitized hotel in town”</em> still fails if <strong>Airbnb</strong> disrupts your entire model.",
        "<strong>Three Leadership Paradoxes (Wendy Smith et al., <em>HBR</em>):</strong> Leaders must hold competing demands simultaneously rather than picking one side: (1) <strong>Innovation paradox</strong> (today vs. tomorrow / stability vs. change), (2) <strong>Globalization paradox</strong> (sticking to boundaries vs. crossing them / global vs. local), (3) <strong>Obligation paradox</strong> (shareholders vs. broader stakeholders).",
        "<strong>Ambidexterity &amp; Strategy Spotlight 1.1 (Birkinshaw &amp; Gibson — 41 units in 10 MNCs):</strong> Ambidextrous individuals exhibit 4 behaviors: (1) stay alert to opportunities beyond their own job (computer sales manager building a software-module business case), (2) cooperate and combine efforts (Italy marketing manager launching a quarterly European forum), (3) act as internal network brokers (Canadian plant manager linking St. Louis’s $10M tape-plant plan to Manitoba’s regional manager), and (4) multitask across roles (coffee/tea ops manager building a vending-machine fault-reporting module)."
      ],
      definitions: [
        { term: "Stakeholders", def: "Individuals, groups, and organizations who have a stake in the success of the organization — including owners (shareholders), employees, customers, suppliers, creditors, governments, and communities." },
        { term: "Effectiveness", def: "Tailoring actions to the needs of an organization and its customers rather than wasting effort — “doing the right thing.”" },
        { term: "Efficiency", def: "Performing actions at a low cost relative to a benchmark — “doing things right.”" },
        { term: "Ambidexterity", def: "The challenge managers face of both aligning resources to take advantage of existing product markets AND proactively exploring new opportunities for tomorrow." },
        { term: "Digitization vs. Digital Transformation", def: "Digitization uses tech/AI to boost internal efficiency in current processes; digital transformation uses tech to reinvent the customer value proposition and business model." }
      ],
      tables: [
        { title: "Exhibit 1.1 — Four Key Attributes of Strategic Management",
          headers: ["Attribute", "Core Meaning", "Classic Trap if Ignored"],
          rows: [
            ["<strong>1. Overall Org Goals</strong>", "Optimize the whole firm, not one department", "Functional silos (Operations vs. Marketing vs. R&amp;D sub-optimization)"],
            ["<strong>2. Multiple Stakeholders</strong>", "Balance owners, staff, customers, suppliers, society", "Alienating employees or customers to squeeze short-term dividends"],
            ["<strong>3. Short-Term &amp; Long-Term</strong>", "Maintain Senge’s “creative tension”", "<strong>400-CFO trap:</strong> 80% cut R&amp;D, ads &amp; maintenance just to beat quarterly EPS"],
            ["<strong>4. Effectiveness vs. Efficiency</strong>", "Balance “doing the right thing” &amp; “doing things right”", "Perfect execution of the wrong strategy (Meg Whitman; digitized hotel vs. Airbnb)"]
          ] },
        { title: "Three Strategic Leadership Paradoxes (Smith et al., HBR)",
          headers: ["Paradox", "Competing Tension", "Strategic Management Mandate"],
          rows: [
            ["<strong>Innovation Paradox</strong>", "Today vs. Tomorrow (Stability vs. Change)", "Execute current core profitably while funding disruptive renewal"],
            ["<strong>Globalization Paradox</strong>", "Stick to Boundaries vs. Cross Boundaries", "Capture global scale while adapting to local markets and cultures"],
            ["<strong>Obligation Paradox</strong>", "Shareholders vs. Stakeholders", "Deliver strong financial returns while creating social/environmental value"]
          ] }
      ],
      example: {
        title: "Applied case: Birkinshaw &amp; Gibson’s Ambidextrous Managers (Spotlight 1.1)",
        context: "Researchers studied 41 business units across 10 multinationals to see how individual managers balance daily alignment with exploratory adaptability.",
        steps: [
          "<strong>Broker &amp; Multitasker in action:</strong> A Canadian plant manager heard St. Louis had a $10M tape-plant proposal and brokered a match with a Manitoba regional manager. Meanwhile, a coffee/tea operations manager wore a second hat to develop an automated vending-machine fault-reporting module.",
          "<strong>Six HBR habits to practice:</strong> Meet your core numbers first, help colleagues succeed, build peer support, bring solutions (not just complaints), practice transparency, and cultivate senior sponsors."
        ],
        takeaway: "Ambidexterity is not just a CEO structural decision (Ch. 10) — frontline managers practice it daily by delivering today’s metrics while spotting cross-unit opportunities."
      },
      examTip: "Remember the <strong>effectiveness vs. efficiency</strong> distinction cold: <em>Effectiveness</em> = doing the <strong>right thing</strong> (strategy/customer value); <em>Efficiency</em> = doing <strong>things right</strong> (low cost/digitization). Cutting R&amp;D to hit quarterly EPS violates Attribute 3 (short- vs. long-term)."
    },

    /* ---------------------------------------------------------------- T3 */
    {
      id: "t3", lo: "LO 1-2", short: "Strategic Mgmt Process",
      title: "The Strategic Management Process: Intended vs. Realized & Three Core Activities",
      summary: `Strategies rarely unfold exactly as written on paper. <strong>Henry Mintzberg</strong> showed that an organization’s <strong>realized strategy</strong> is a blend of its planned <strong>deliberate strategy</strong> and unplanned <strong>emergent strategy</strong> that arises as managers adapt to surprises (while parts of the original plan go <strong>unrealized</strong>). The strategic management process itself consists of three continuously interacting activities — <strong>Strategy Analysis</strong>, <strong>Strategy Formulation</strong>, and <strong>Strategy Implementation</strong> — that feed into each other with two-way arrows rather than a rigid one-way sequence.`,
      keyPoints: [
        "<strong>Mintzberg’s Intended vs. Realized Strategy (Exhibit 1.2):</strong> Leaders start with an <em>intended strategy</em>; the portion carried out becomes <em>deliberate strategy</em>, while abandoned parts become <em>unrealized strategy</em>. Unexpected market shifts trigger <em>emergent strategy</em>, and <strong>Realized Strategy = Deliberate + Emergent</strong>.",
        "<strong>Real-world emergent pivot — Superdry PLC:</strong> On Oct 15, 2018, British fashion brand Superdry’s shares plunged <strong>−21%</strong> after unseasonably hot weather crushed demand for its core cold-weather coats/hoodies (45% of sales). CEO <strong>Euan Sutherland</strong> responded with an emergent pivot into dresses, skirts, women’s tops, and athletic/sports products.",
        "<strong>Three Interdependent Activities (Exhibit 1.3):</strong> Drawn with <strong>two-way arrows</strong> because analysis, formulation, and implementation constantly overlap and loop back on one another.",
        "<strong>1. Strategy Analysis (Starting point):</strong> Examining strategic goals (Ch. 1), external environment (Ch. 2), internal resources/capabilities (Ch. 3), and intellectual assets (Ch. 4). Delta/Amtrak CEO <strong>Richard Anderson</strong> emphasized disciplined analysis before committing capital.",
        "<strong>2. Strategy Formulation (Choosing where &amp; how to compete):</strong> Crafting business-level (Ch. 5), corporate-level (Ch. 6), international (Ch. 7), and entrepreneurial (Ch. 8) strategies. FedEx founder <strong>Fred Smith</strong>: <em>“if you have a bad strategy, it’s all for naught.”</em>",
        "<strong>3. Strategy Implementation (Making strategy happen):</strong> Building strategic control &amp; corporate governance (Ch. 9 — <em>informational control</em> for environmental scanning + <em>behavioral control</em> via culture, rewards &amp; boundaries), organizational design (Ch. 10), ethical/learning leadership (Ch. 11), and corporate entrepreneurship (Ch. 12). TSMC founder <strong>Morris Chang</strong>: <em>“Without strategy, execution is aimless. Without execution, strategy is useless.”</em>",
        "<strong>Vikings GM Rick Spielman’s Football Analogy:</strong> Any quarterback can ace plays on a classroom whiteboard (formulation), but NFL winners must read shifting defenses in <strong>2.5 seconds on the field</strong> (real-time analysis + emergent execution).",
        "<strong>Insights from Executives 1.1 (Usman Ghani, Chairman of ConfluCore):</strong> Winning firms share 3 traits: <em>considered processes</em>, <em>systematic adaptability</em>, and <em>differentiation</em>. The #1 pitfall is failing to learn from both successes and failures (Borders, GE, Kodak, Sears). Ghani stresses <strong>confluence</strong> (dynamic integration at the core, like a sprinter’s muscles working in sync), the CEO as <em>“chief everything officer”</em> (Drucker’s orchestra conductor), integrating technology with soft/intangible factors, and living ethics daily rather than on paper (avoiding <strong>Wells Fargo</strong> and <strong>Enron</strong> failures)."
      ],
      definitions: [
        { term: "Intended strategy", def: "The strategic decisions and plans originally conceived by top managers before market realities intervene." },
        { term: "Deliberate strategy", def: "The part of an organization’s intended strategy that is actually executed as planned." },
        { term: "Unrealized strategy", def: "Parts of an organization’s intended strategy that are abandoned due to changing conditions, resource limits, or flawed assumptions." },
        { term: "Emergent strategy", def: "Unplanned strategic actions and pivots that arise organically in response to unexpected opportunities, threats, or frontline learning." },
        { term: "Realized strategy", def: "The actual strategy a firm ends up following — equal to Deliberate Strategy + Emergent Strategy." },
        { term: "Strategy analysis", def: "Study of a firm’s external and internal environments, strategic goals, and intellectual assets — the starting point of the strategic management process." },
        { term: "Strategy formulation", def: "Decisions by firms regarding investments, commitments, and how to compete at the business, corporate, international, and entrepreneurial levels." },
        { term: "Strategy implementation", def: "Actions taken to execute formulated strategies through strategic controls, corporate governance, organizational design, leadership, and culture." }
      ],
      formulas: [
        { name: "Mintzberg’s Realized Strategy Identity (Exhibit 1.2)", formula: "Realized Strategy = Deliberate Strategy + Emergent Strategy", explain: "Meanwhile, Intended Strategy = Deliberate Strategy + Unrealized Strategy." }
      ],
      visual: `
        <div class="mintz-wrap">
          <div class="mintz-grid">
            <div class="mintz-box intended">
              <b>Intended Strategy</b>
              <small>Original top-down plan</small>
            </div>
            <div class="mintz-split">
              <div class="mintz-branch top">
                <span class="mintz-arr">→</span>
                <div class="mintz-box delib"><b>Deliberate Strategy</b><small>Executed as planned</small></div>
                <span class="mintz-arr">→</span>
              </div>
              <div class="mintz-branch mid">
                <span class="mintz-arr down">↘</span>
                <div class="mintz-box unreal"><b>Unrealized Strategy</b><small>Abandoned / dropped</small></div>
              </div>
              <div class="mintz-branch bot">
                <span class="mintz-arr up">↗</span>
                <div class="mintz-box emerg"><b>Emergent Strategy</b><small>Unplanned adaptation (e.g., Superdry pivot)</small></div>
                <span class="mintz-arr">→</span>
              </div>
            </div>
            <div class="mintz-box realized">
              <b>Realized Strategy</b>
              <small>Actual strategy in market<br/>(Deliberate + Emergent)</small>
            </div>
          </div>
        </div>
        <p class="caption">Exhibit 1.2 — Intended, Deliberate, Unrealized, Emergent, and Realized Strategies (Adapted from Mintzberg &amp; Waters, 1985)</p>
        <div class="exb-box" style="margin-top:16px">
          <div class="exb-tri">
            <div class="exb-node solid exb-tri-top">
              <b>1. Strategy Analysis</b>
              <small>Strategic Goals (Ch. 1) · External (Ch. 2) · Internal (Ch. 3) · Intellectual Capital (Ch. 4)</small>
            </div>
            <div class="exb-tri-mid"><span>↙ ↗</span><span>↖ ↘</span></div>
            <div class="exb-node p">
              <b>2. Strategy Formulation</b>
              <small>Business (Ch. 5) · Corporate (Ch. 6) · International (Ch. 7) · Entrepreneurial (Ch. 8)</small>
            </div>
            <div class="exb-arr">⇄</div>
            <div class="exb-node t">
              <b>3. Strategy Implementation</b>
              <small>Controls &amp; Governance (Ch. 9) · Org Design (Ch. 10) · Leadership &amp; Culture (Ch. 11–12)</small>
            </div>
          </div>
        </div>
        <p class="caption">Exhibit 1.3 — The Strategic Management Process: Three Interdependent Activities Linked by Two-Way Arrows</p>`,
      tables: [
        { title: "Exhibit 1.3 — Three Interdependent Strategic Management Activities",
          headers: ["Activity", "Core Question Answered", "Course Chapters &amp; Key Components"],
          rows: [
            ["<strong>1. Strategy Analysis</strong>", "Where are we now &amp; what forces shape our arena?", "Strategic goals (Ch. 1), External environment (Ch. 2), Internal resources (Ch. 3), Intellectual capital (Ch. 4)"],
            ["<strong>2. Strategy Formulation</strong>", "Where &amp; how should we compete to win?", "Business-level (Ch. 5), Corporate-level (Ch. 6), International (Ch. 7), Entrepreneurial (Ch. 8)"],
            ["<strong>3. Strategy Implementation</strong>", "How do we organize, control &amp; execute it?", "Informational &amp; behavioral control + governance (Ch. 9), Org design (Ch. 10), Learning/ethical org (Ch. 11), Corporate entrepreneurship (Ch. 12)"]
          ] }
      ],
      example: {
        title: "Applied case: Superdry’s Emergent Pivot After a −21% Weather Shock",
        context: "British apparel brand Superdry built its intended strategy around cold-weather outerwear and hoodies (45% of revenue). An unusually hot autumn in 2018 triggered a 21% single-day stock crash.",
        steps: [
          "<strong>Unrealized portion:</strong> Original sales projections and inventory plans heavily weighted toward winter coats had to be scaled back.",
          "<strong>Emergent strategy:</strong> CEO Euan Sutherland rapidly expanded lightweight dresses, skirts, women’s tops, and athletic/sports lines — blending emergent product diversification with Superdry’s deliberate brand identity."
        ],
        takeaway: "Realized strategy is almost never 100% deliberate; strategic agility means sensing shocks early (informational control) and folding emergent pivots into the realized strategy."
      },
      examTip: "If an exam question asks whether Strategy Analysis, Formulation, and Implementation happen in strict linear order, say <strong>NO</strong> — Exhibit 1.3 connects all three with <strong>two-way arrows</strong> because implementation feedback constantly updates analysis and formulation."
    },

    /* ---------------------------------------------------------------- T4 */
    {
      id: "t4", lo: "LO 1-3", short: "Governance & Stakeholders",
      title: "Corporate Governance & Stakeholder Symbiosis",
      summary: `<strong>Corporate governance</strong> is the relationship among <strong>shareholders</strong>, <strong>management (CEO)</strong>, and the <strong>board of directors</strong> that determines a corporation’s direction and performance — and prevents scandals like Enron, Theranos, FTX, and Wells Fargo. Because businesses affect many groups beyond shareholders, <strong>stakeholder management</strong> addresses the claims of employees, customers, suppliers, creditors, governments, and communities. Rather than viewing stakeholder claims as a <strong>zero-sum</strong> tug-of-war, great strategists seek <strong>stakeholder symbiosis</strong> — creative solutions where multiple groups win together.`,
      keyPoints: [
        "<strong>Corporate Governance Triangle (Monks &amp; Minow — Exhibit 1.4):</strong> Links three core participants: (1) <strong>Shareholders (owners)</strong> who supply capital and elect the board, (2) <strong>Board of Directors</strong> who represent shareholders, monitor strategy, and hire/fire/reward executives, and (3) <strong>Management (CEO &amp; officers)</strong> who run daily operations.",
        "<strong>Why governance matters — public trust &amp; board gaps:</strong> High-profile scandals (<strong>Enron, Theranos, FTX, Wells Fargo</strong>) damaged trust: in a 25,000-person global survey, only <strong>52%</strong> held a favorable view of corporations, <strong>45%</strong> said corporations had too much government influence, and only <strong>9%</strong> in the U.S. ranked CEOs among the most respected. Worse, a <strong>McKinsey survey of 772 directors</strong> found only <strong>34%</strong> fully understood their firm’s strategy, <strong>22%</strong> knew how it created value, and <strong>16%</strong> had strong industry knowledge.",
        "<strong>Three internal governance mechanisms:</strong> (1) An <em>effective, engaged board of directors</em>, (2) <em>shareholder activism</em> (institutional investors pushing for accountability), and (3) <em>proper managerial rewards and incentives</em> aligning executive pay with long-term value.",
        "<strong>External governance controls:</strong> Independent <em>auditors</em>, <em>banks and analysts</em>, the <em>business press</em>, and the <em>threat of hostile takeovers</em> (market for corporate control).",
        "<strong>Stakeholder Management (Exhibit 1.5 — 7 key groups):</strong> Stockholders (dividends/appreciation), Employees (wages/benefits/safety/security), Suppliers (timely pay/ongoing orders), Creditors (interest/principal), Customers (value/warranties), Government (taxes/compliance), and Communities (jobs/good citizenship/clean environment).",
        "<strong>Limits of pure shareholder primacy:</strong> Former Chrysler vice chair <strong>Robert Lutz</strong> famously argued management’s sole duty is serving shareholders — yet ignoring other stakeholders backfires rapidly (e.g., <strong>Walmart</strong> faces constant scrutiny from unions, suppliers, regulators, and NGOs).",
        "<strong>Zero-sum vs. Stakeholder Symbiosis:</strong> A <em>zero-sum</em> view treats stakeholder gains as someone else’s loss (e.g., bitter labor strikes). <strong>Stakeholder symbiosis</strong> recognizes interdependence and designs innovations that benefit multiple stakeholders simultaneously — exemplified by <strong>Procter &amp; Gamble’s laundry detergent compaction</strong>."
      ],
      definitions: [
        { term: "Corporate governance", def: "The relationship among various participants (shareholders, management, and the board of directors) in determining the direction and performance of corporations." },
        { term: "Stakeholder management", def: "A firm’s strategy for recognizing and responding to the interests of all its salient stakeholders — not only shareholders." },
        { term: "Zero-sum", def: "A situation in which one stakeholder’s gain comes directly at another stakeholder’s expense (win–lose competition over a fixed pie)." },
        { term: "Stakeholder symbiosis", def: "Recognition that stakeholders are dependent upon each other for their success and well-being, creating win–win mutual benefits across groups." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-tri">
            <div class="exb-node solid exb-tri-top">
              <b>Shareholders (Owners)</b>
              <small>Supply capital · Elect board · Activism</small>
            </div>
            <div class="exb-tri-mid"><span>↙ ↗</span><span>↖ ↘</span></div>
            <div class="exb-node p">
              <b>Board of Directors</b>
              <small>Represent owners · Monitor strategy · Hire/fire/reward CEO</small>
            </div>
            <div class="exb-arr">⇄</div>
            <div class="exb-node a">
              <b>Management (CEO &amp; Officers)</b>
              <small>Formulate &amp; execute strategy · Run daily operations</small>
            </div>
          </div>
        </div>
        <p class="caption">Exhibit 1.4 — The Corporate Governance Triangle (Monks &amp; Minow): Three Interlocking Participants</p>`,
      tables: [
        { title: "Exhibit 1.5 — Organizational Stakeholders &amp; Their Core Claims",
          headers: ["Stakeholder Group", "Primary Nature of Claim"],
          rows: [
            ["<strong>Stockholders / Owners</strong>", "Dividends, capital appreciation, transparent governance"],
            ["<strong>Employees</strong>", "Fair wages, benefits, safe working conditions, job security"],
            ["<strong>Suppliers</strong>", "On-time payment, fair terms, ongoing business relationships"],
            ["<strong>Creditors</strong>", "Timely interest payments and repayment of principal"],
            ["<strong>Customers</strong>", "Product/service value, quality, safety, and warranties"],
            ["<strong>Government</strong>", "Tax payments and compliance with laws/regulations"],
            ["<strong>Communities</strong>", "Good corporate citizenship, local jobs, clean environment"]
          ] },
        { title: "Internal vs. External Corporate Governance Mechanisms",
          headers: ["Category", "Mechanisms", "How They Protect Value"],
          rows: [
            ["<strong>Internal Mechanisms</strong>", "1. Engaged Board of Directors<br/>2. Shareholder Activism<br/>3. Managerial Rewards &amp; Incentives", "Monitor CEO strategy, vote out underperformers, and tie pay to long-term performance"],
            ["<strong>External Controls</strong>", "Auditors, banks, financial analysts, business press, threat of takeovers", "Expose accounting/ethics failures and discipline underperforming management teams"]
          ] }
      ],
      example: {
        title: "Applied case: Stakeholder Symbiosis — Procter &amp; Gamble’s Detergent Compaction",
        context: "P&amp;G reformulated its liquid laundry detergents (Tide, Gain) into 2×–3× concentrated formulas in much smaller bottles.",
        steps: [
          "<strong>Customers &amp; Retailers win:</strong> Consumers get lighter, easier-to-carry-and-pour bottles; retailers like <strong>Walmart and Target</strong> earn higher sales per square foot of shelf space.",
          "<strong>Shippers, Wholesalers &amp; Environment win:</strong> Fewer trucks and less fuel are needed to move the same washes, warehouse space is freed up, and environmentalists celebrate dramatic cuts in plastic packaging and waste."
        ],
        takeaway: "When an exam asks how a firm can satisfy competing stakeholders without a zero-sum trade-off, cite <strong>stakeholder symbiosis</strong> (and P&amp;G’s compacted detergent as the textbook gold-standard example)."
      },
      examTip: "Watch for the <strong>McKinsey 772-director stat</strong> (only 34% fully comprehend strategy; 22% know how value is created) — it proves that merely <em>having</em> a board is not enough; boards must be actively engaged and informed."
    },

    /* ---------------------------------------------------------------- T5 */
    {
      id: "t5", lo: "LO 1-4", short: "CSR, Triple Bottom Line & ESG",
      title: "Social Responsibility, Triple Bottom Line, ESG & Sustainability ROI",
      summary: `<strong>Social responsibility (CSR)</strong> is the expectation that firms act in ways that benefit society beyond pure legal compliance. Rather than treating sustainability as mere charity, forward-looking companies practice CSR across <strong>three theaters</strong> — from philanthropy to operational efficiency to transforming the business model itself — and track performance via the <strong>triple bottom line</strong> (financial, social, environmental). Investors now pour trillions into <strong>ESG</strong> funds (classified as Shunners, Seekers, or Specialists), though regulators actively punish <strong>greenwashing</strong>.`,
      keyPoints: [
        "<strong>Three Theaters of CSR Practice:</strong> (1) <em>Philanthropy</em> (charitable giving/community donations, not profit-driven), (2) <em>Improving operational effectiveness</em> (cutting waste, energy, and emissions or improving employee healthcare/retention to lower costs), and (3) <em>Transforming the business model</em> (redesigning products/distribution to solve social problems profitably — e.g., <strong>Hindustan Unilever’s Project Shakti</strong>).",
        "<strong>Consumer demand for CSR:</strong> Polls show <strong>84%</strong> of consumers (Cone Communications) would switch brands to support a good cause, and <strong>79%</strong> (Hill &amp; Knowlton/Harris) factor corporate citizenship into buying decisions (with <strong>37%</strong> calling it important).",
        "<strong>Triple Bottom Line (3Ps — Profit, People, Planet):</strong> Assesses firm performance across <em>financial</em>, <em>social</em>, and <em>environmental</em> dimensions (practiced by Shell, NEC, P&amp;G). <strong>Andrew Winston</strong> notes S&amp;P 500 firms publishing sustainability reports surged from <strong>20% (2011)</strong> to <strong>98% (2022)</strong>; former Novo Nordisk CEO <strong>Lars Sorensen</strong> warned firms to anticipate future sustainability regulations early.",
        "<strong>ESG Investing &amp; Greenwashing:</strong> Roughly 50% of European and North American fund managers weigh <strong>ESG (Environmental, Social, Governance)</strong> factors heavily. However, deceptive sustainability claims — <strong>greenwashing</strong> — trigger harsh penalties: the SEC fined Deutsche Bank’s asset manager <strong>DWS Group $25 million</strong> after whistleblower <strong>Desiree Fixler</strong> exposed exaggerated ESG claims (forcing DWS to slash reported ESG assets by &gt;50%).",
        "<strong>Strategy Spotlight 1.2 (ESG Funds &amp; Jon Hale’s 3 Types):</strong> U.S. ESG assets reached <strong>$6.5 trillion (2024, ~12% of the U.S. market)</strong>; &gt;70% of fund managers expect continued growth; ESG funds beat traditional funds by <strong>&gt;4% in 2020</strong>; the EU enforces stricter disclosure rules than the U.S. Morningstar’s <strong>Jon Hale</strong> groups ESG funds into <strong>Shunners</strong> (exclude harmful industries), <strong>Seekers</strong> (pick top ESG performers / activist engagement), and <strong>Specialists</strong> (target niches like clean tech or women-friendly workplaces).",
        "<strong>Overcoming the 3 Sustainability ROI Hurdles:</strong> Traditional financial ROI formulas undervalue sustainability due to (1) <em>missing external data</em> (e.g., future carbon costs), (2) <em>intangible benefits</em> (brand goodwill, talent retention), and (3) <em>longer payback windows</em>. Leaders fix this with holistic rules: <strong>3M</strong> applies a lower hurdle rate to pollution-prevention projects, and <strong>IKEA</strong> uses a <strong>10–15 year</strong> payback window for green investments."
      ],
      definitions: [
        { term: "Social responsibility", def: "The expectation that businesses or individuals will strive to improve the overall welfare of society beyond maximizing shareholder profit." },
        { term: "Triple bottom line", def: "Assessment of a company’s performance across three dimensions: financial (profit), social (people), and environmental (planet)." },
        { term: "ESG (Environmental, Social, Governance)", def: "A framework used by investors and stakeholders to evaluate a firm’s environmental stewardship, social impact, and corporate governance practices." },
        { term: "Greenwashing", def: "Deceptive marketing or reporting spin that exaggerates or fabricates a company’s environmental or ESG credentials (e.g., DWS Group’s $25M SEC fine)." }
      ],
      tables: [
        { title: "Three Theaters of Corporate Social Responsibility (CSR)",
          headers: ["Theater", "Primary Mechanism", "Business Impact &amp; Example"],
          rows: [
            ["<strong>1. Philanthropy</strong>", "Cash donations, volunteering, community sponsorships", "Builds goodwill &amp; social license; not directly tied to core profit engine"],
            ["<strong>2. Operational Effectiveness</strong>", "Cut energy/water/waste; upgrade employee health &amp; safety", "Directly lowers operating costs and improves retention/productivity"],
            ["<strong>3. Business Model Transformation</strong>", "Reinvent products or distribution to solve social needs profitably", "<strong>Hindustan Unilever Project Shakti:</strong> 65,000+ village women → 2× income + <strong>$100M+</strong> revenue"]
          ] },
        { title: "Strategy Spotlight 1.2 — Morningstar’s 3 Types of ESG Funds (Jon Hale)",
          headers: ["ESG Fund Type", "Investment Approach", "Concrete Example"],
          rows: [
            ["<strong>Shunners</strong>", "Negative screening — exclude controversial sectors", "Screening out tobacco, fossil fuels, or weapons"],
            ["<strong>Seekers</strong>", "Positive selection — pick ESG leaders &amp; push activist change", "Investing in highest-rated ESG firms across industries"],
            ["<strong>Specialists</strong>", "Thematic focus on one specific social or green niche", "Funds focused solely on clean energy or women-friendly workplaces"]
          ] }
      ],
      example: {
        title: "Applied case: Hindustan Unilever’s Project Shakti (Theater 3 CSR)",
        context: "In rural India, traditional retail distribution could not reach thousands of remote villages, while rural households suffered from poor hygiene and low incomes.",
        steps: [
          "<strong>Business-model innovation:</strong> Hindustan Unilever recruited and trained <strong>65,000+ rural village women</strong> (providing microfinance and sales coaching) to sell soaps, detergents, and personal-care essentials door-to-door.",
          "<strong>Shared value outcome:</strong> Participating families <strong>doubled their household income</strong>, village public hygiene improved dramatically, and Unilever unlocked <strong>$100 million+ in new annual revenue</strong>."
        ],
        takeaway: "Theater 3 CSR proves social responsibility is not a cost center — when woven into the business model, it fuels innovation and profitable growth."
      },
      examTip: "If an exam scenario describes a firm using a longer payback period (like <strong>IKEA’s 10–15 years</strong>) or lower hurdle rate (like <strong>3M</strong>) to approve a green project, connect it directly to overcoming the <strong>3 Sustainability ROI hurdles</strong> (missing external data, intangibles, longer payback)."
    },

    /* ---------------------------------------------------------------- T6 */
    {
      id: "t6", lo: "LO 1-5", short: "Empowerment & Growth Mindset",
      title: "Empowerment & Strategic Leadership Throughout the Organization",
      summary: `In fast-changing markets, top executives cannot spot every threat or invent every breakthrough alone — a <strong>strategic management perspective</strong> must permeate the entire organization. Effective strategic change requires three complementary leadership roles: <strong>local line leaders</strong>, <strong>executive leaders</strong>, and <strong>internal networkers</strong>. Iconic transformations — from Virgin and Netflix to <strong>Satya Nadella’s “learn-it-all” growth mindset</strong> at Microsoft — show that empowering frontline talent unlocks massive innovation and market value.`,
      keyPoints: [
        "<strong>Why top-down command fails alone:</strong> Frontline employees closest to customers and technology often spot problems and breakthroughs long before headquarters does.",
        "<strong>Three Types of Leaders Needed for Strategic Change:</strong> (1) <strong>Local line leaders</strong> (significant profit-and-loss responsibility to test new ideas in real operations), (2) <strong>Executive leaders</strong> (champion ideas, build learning infrastructure, and define the domain for action), and (3) <strong>Internal networkers</strong> (little formal authority, but huge influence through conviction, clarity of ideas, and connecting innovators across silos).",
        "<strong>Richard Branson (Virgin Group):</strong> Cultivates an open-door empowerment culture where employees pitch bold ideas without fear of being punished for honest mistakes.",
        "<strong>Netflix’s empowerment model:</strong> Pairs high transparency and decentralized initiative with candid, direct feedback — trusting employees to act in the company’s best interest rather than following rigid rulebooks.",
        "<strong>Power of frontline voices — Peter Guber (Mandalay Entertainment):</strong> While producing <em>Gorillas in the Mist</em> (projected to be hugely expensive), a young intern suggested sending wildlife cinematographer <strong>Alan Root</strong> into the jungle first and writing the script around his real footage. The result: <strong>$20 million cost (half the original budget)</strong>, <strong>5 Oscar nominations</strong>, and <strong>2 Golden Globes</strong>.",
        "<strong>Strategy Spotlight 1.3 — Microsoft’s “Learn-It-All” Transformation:</strong> When <strong>Satya Nadella</strong> became CEO in 2014, Microsoft had a defensive, siloed <em>“know-it-all”</em> culture that missed cloud computing and mobile. Nadella adopted Stanford psychologist <strong>Carol Dweck’s “growth mindset”</strong> — telling employees to <em>“stay humble, stay hungry, exhibit a growth mindset.”</em> This shift fueled <strong>Azure</strong> cloud dominance, <strong>Microsoft Teams</strong>, and AI leadership (<strong>GitHub Copilot, Microsoft 365 AI</strong>), driving a <strong>10× increase in market value</strong>."
      ],
      definitions: [
        { term: "Local line leaders", def: "Managers with significant profit-and-loss (P&amp;L) responsibility who sponsor and test strategic initiatives in real business units." },
        { term: "Executive leaders", def: "Senior leaders who champion strategic ideas, create organizational learning infrastructure, and establish the domain for taking action." },
        { term: "Internal networkers", def: "Change agents with little formal positional authority whose power comes from the conviction and clarity of their ideas and their ability to connect people across units." },
        { term: "Growth mindset (“learn-it-all”)", def: "Carol Dweck’s concept (adopted by Microsoft CEO Satya Nadella) that abilities and strategy improve through curiosity, humility, experimentation, and learning — replacing a defensive “know-it-all” culture." }
      ],
      tables: [
        { title: "Three Complementary Leadership Roles for Strategic Empowerment",
          headers: ["Leader Type", "Source of Power / Role", "Primary Contribution to Strategy"],
          rows: [
            ["<strong>Local Line Leaders</strong>", "Formal P&amp;L accountability in operating units", "Sanction experiments and turn strategic ideas into revenue/results"],
            ["<strong>Executive Leaders</strong>", "Senior rank, resource allocation &amp; sponsorship", "Champion ideas, build learning infrastructure, set strategic domain"],
            ["<strong>Internal Networkers</strong>", "<em>No formal authority</em> — conviction &amp; clarity of ideas", "Diffuse best practices across silos and link local innovators together"]
          ] }
      ],
      example: {
        title: "Applied case: Satya Nadella’s “Learn-It-All” Turnaround at Microsoft (Spotlight 1.3)",
        context: "By 2014, Microsoft’s entrenched “know-it-all” culture rewarded defending Windows turf rather than learning from rivals, causing it to lag behind AWS in cloud computing.",
        steps: [
          "<strong>Cultural reset:</strong> Nadella embedded Carol Dweck’s <em>growth mindset</em> — rewarding curiosity, cross-unit collaboration, and learning from failure (“learn-it-all” beats “know-it-all”).",
          "<strong>Strategic payoff:</strong> Empowered teams embraced open cloud standards (Azure), scaled Microsoft Teams, and led enterprise generative AI (GitHub Copilot, M365 AI), multiplying Microsoft’s market value <strong>10×</strong>."
        ],
        takeaway: "Empowerment is not just “being nice” — replacing a defensive know-it-all hierarchy with a growth mindset directly unlocks strategic renewal and massive shareholder value."
      },
      examTip: "Be ready to distinguish <strong>internal networkers</strong> from local line and executive leaders: internal networkers have <strong>little formal authority</strong> — their influence comes from the <em>conviction and clarity of their ideas</em>."
    },

    /* ---------------------------------------------------------------- T7 */
    {
      id: "t7", lo: "LO 1-6", short: "Vision & Mission Statements",
      title: "Coherence in Strategic Direction: Hierarchy of Goals, Vision & Mission",
      summary: `Strategy collapses when employees do not know where the company is headed — an <strong>MIT Sloan study of 4,000+ managers</strong> revealed that only <strong>28%</strong> could name three of their firm’s top strategic priorities. To create coherence, organizations build a <strong>hierarchy of goals</strong> (Exhibit 1.6) cascading from a broad, inspiring, long-term <strong>vision</strong>, down to a competitive <strong>mission statement</strong>, and finally to concrete <strong>strategic objectives</strong>. Knowing what makes a vision fail — and how a mission differs from a vision — is a classic exam favorite.`,
      keyPoints: [
        "<strong>Why clear strategic direction is urgent:</strong> Former Ford CEO <strong>Alan Mulally</strong> emphasized rallying everyone around one shared mission. Clear direction serves three audiences: (1) <em>investors</em> (fund manager <strong>Aled Smith</strong> warned that ~<strong>80%</strong> of corporate presentations confuse strategy with mere objectives/ambitions), (2) <em>ESG/stakeholders</em>, and (3) <em>employees</em> (only <strong>28%</strong> of 4,000+ managers in an MIT Sloan study could list 3 top priorities!).",
        "<strong>Hierarchy of Goals Pyramid (Exhibit 1.6):</strong> Flows from <strong>Vision</strong> (top: <em>General</em>, <em>Long Time Horizon</em>) → <strong>Mission Statement</strong> (middle: purpose + basis of competition) → <strong>Strategic Objectives</strong> (base: <em>Specific</em>, <em>Short Time Horizon</em>).",
        "<strong>Organizational Vision:</strong> A <em>“massively inspiring, overarching, and long-term”</em> destination that evokes passion (e.g., <strong>Teach for America / Wendy Kopp</strong>, <strong>Microsoft’s</strong> founding <em>“A computer on every desk in every home,”</em> <strong>Medtronic</strong>, <strong>McDonald’s</strong>, <strong>Uber</strong>). In a 20-country survey, <strong>98%</strong> of executives called vision the #1 leadership trait, yet <strong>90%</strong> lacked confidence creating one.",
        "<strong>5 Reasons Visions Fail:</strong> (1) <em>The walk doesn’t match the talk</em> (leadership hypocrisy), (2) <em>Irrelevance</em> (created in a vacuum disconnected from reality), (3) <em>Not the “holy grail”</em> (treated as a magic cure-all without execution — former HP CEO <strong>Mark Hurd</strong>: <em>“Without execution, vision is just another word for hallucination”</em>), (4) <em>Too much focus leads to missed opportunities</em> (blinders to emerging markets), and (5) <em>An ideal future irreconciled with a hostile present</em> (ignoring today’s real constraints).",
        "<strong>Mission Statement (Exhibit 1.7 — Disney):</strong> Differs from vision by encompassing <strong>BOTH</strong> (1) the firm’s <em>purpose</em> AND (2) its <em>basis of competition and competitive advantage</em>. Incorporates key stakeholders and speaks primarily to <strong>employees</strong> (#1 audience).",
        "<strong>Profit in a Mission Statement &amp; Mission Evolution:</strong> Great missions rarely list “making a profit” as their sole purpose — profit is like <em>oxygen, food, and water</em> (necessary for life, not the point of life). Unlike an enduring vision, a <strong>mission statement can change</strong> when competitive conditions shift (examples: <strong>FedEx</strong>, <strong>Brinker International’s</strong> Chili’s / On the Border — 3 stars &amp; 8 golden flames)."
      ],
      definitions: [
        { term: "Hierarchy of goals", def: "Organizational goals ranging from, at the top, those that are less specific yet evoke powerful mental images (vision), through mission statements, down to highly specific and measurable strategic objectives." },
        { term: "Vision", def: "Organizational goal(s) that evoke(s) powerful and compelling mental images — massively inspiring, overarching, and long term." },
        { term: "Mission statement", def: "A set of organizational goals that includes BOTH the purpose of the organization, its scope of operations, AND the basis of its competition and competitive advantage." }
      ],
      visual: `
        <div class="pyr-wrap">
          <div class="pyr-axis left">
            <span>General</span>
            <div class="pyr-line"></div>
            <span>Specific</span>
          </div>
          <div class="pyr-stack">
            <div class="pyr-tier t-vis">
              <b>1. VISION</b>
              <small>Massively inspiring, overarching destination (Enduring)</small>
            </div>
            <div class="pyr-tier t-mis">
              <b>2. MISSION STATEMENT</b>
              <small>Purpose + Scope + Basis of Competitive Advantage (Adapts to competition)</small>
            </div>
            <div class="pyr-tier t-obj">
              <b>3. STRATEGIC OBJECTIVES</b>
              <small>Specific, Measurable, Timely Financial &amp; Nonfinancial Targets (MSART)</small>
            </div>
          </div>
          <div class="pyr-axis right">
            <span>Long Time<br/>Horizon</span>
            <div class="pyr-line"></div>
            <span>Short Time<br/>Horizon</span>
          </div>
        </div>
        <p class="caption">Exhibit 1.6 — A Hierarchy of Goals (General / Long Horizon at Top → Specific / Short Horizon at Base)</p>`,
      tables: [
        { title: "Vision vs. Mission Statement (Exhibit 1.7 — Walt Disney &amp; Key Differences)",
          headers: ["Dimension", "Organizational Vision", "Mission Statement"],
          rows: [
            ["<strong>Primary Role</strong>", "Inspire passion &amp; paint a bold long-term picture", "Define <strong>purpose + basis of competitive advantage</strong>"],
            ["<strong>Specificity &amp; Horizon</strong>", "General, overarching, long time horizon", "More specific, medium-to-long horizon, stakeholder-aware"],
            ["<strong>Stability Over Time</strong>", "Enduring — rarely changes once established", "<strong>Can change</strong> as competitive conditions shift"],
            ["<strong>Disney Example (Ex. 1.7)</strong>", "<em>“To be one of the world’s leading producers and providers of entertainment and information.”</em>", "<em>“To entertain, inform and inspire people around the globe through the power of unparalleled storytelling, reflecting the iconic brands, creative minds and innovative technologies that make ours the world’s premier entertainment company.”</em>"]
          ] },
        { title: "Five Classic Reasons Visions Fail",
          headers: ["Failure Mode", "What Happens in Practice"],
          rows: [
            ["<strong>1. Walk ≠ Talk</strong>", "Executives preach bold values while rewarding opposite behavior (destroys cynicism-free buy-in)"],
            ["<strong>2. Irrelevance</strong>", "Vision drafted in an executive ivory tower disconnected from customers and market realities"],
            ["<strong>3. “Holy Grail” Myth</strong>", "Managers treat a slogan as a magic wand without operational execution (Mark Hurd: <em>“hallucination”</em>)"],
            ["<strong>4. Too Much Focus</strong>", "Obsessing over one narrow vision blinds the firm to lucrative adjacent opportunities"],
            ["<strong>5. Ideal Future ≠ Present</strong>", "Painting a utopian future while ignoring a hostile, cash-strapped, or broken current reality"]
          ] }
      ],
      example: {
        title: "Applied case: Aled Smith’s “80% Strategy Confusion” &amp; MIT’s 28% Priority Gap",
        context: "Many companies publish glossy annual reports yet fail to align investors or their own middle managers.",
        steps: [
          "<strong>Investor confusion (Aled Smith):</strong> Roughly <strong>80%</strong> of corporate presentations mistake <em>objectives/ambitions</em> (“grow revenue 15%”) for an actual <em>strategy</em> (how we will compete differently to win).",
          "<strong>Internal confusion (MIT Sloan):</strong> Across 4,000+ managers, only <strong>28%</strong> could name three top company priorities — proving why the hierarchy of goals must cascade clearly from Vision → Mission → specific Objectives."
        ],
        takeaway: "Saying “we want to be #1” is an ambition, not a strategy. A coherent mission explicitly states the <em>basis of competitive advantage</em>."
      },
      examTip: "On multiple-choice or case exams, distinguish Vision vs. Mission with one crisp test: if it explicitly includes the <strong>basis of competition / competitive advantage</strong> (like Disney’s “unparalleled storytelling, iconic brands, and innovative technologies”), it is a <strong>Mission Statement</strong>."
    },

    /* ---------------------------------------------------------------- T8 */
    {
      id: "t8", lo: "LO 1-6", short: "Objectives & Strategic Growth",
      title: "Strategic Objectives (MSART) & Disciplined Strategic Growth",
      summary: `<strong>Strategic objectives</strong> translate a broad mission into concrete, measurable yardsticks with clear deadlines — spanning both <strong>financial</strong> (profitability, growth) and <strong>nonfinancial</strong> (innovation, sustainability, quality) targets (Exhibit 1.8). Effective objectives must satisfy five criteria — <strong>Measurable, Specific, Appropriate, Realistic, and Timely</strong> — without overwhelming managers with too many competing goals. Finally, firms must plan <strong>strategic growth</strong> deliberately by answering Gary Pisano’s three growth questions rather than chasing reckless expansion.`,
      keyPoints: [
        "<strong>Operationalizing the mission (Exhibit 1.8):</strong> Strategic objectives come in two vital categories — <strong>Financial objectives</strong> (e.g., <strong>P&amp;G</strong> organic sales/EPS growth, <strong>AutoNation</strong>, <strong>Fortune Brands</strong>) and <strong>Nonfinancial objectives</strong> (e.g., <strong>3M</strong> % of sales from new products, <strong>Varian Medical Systems</strong> cancer-treatment reach, <strong>PPG</strong> sustainable products).",
        "<strong>Five Criteria for Effective Strategic Objectives (MSART):</strong> Every strong objective must be (1) <strong>Measurable</strong> (at least one clear indicator), (2) <strong>Specific</strong> (clear message of what needs to be accomplished), (3) <strong>Appropriate</strong> (consistent with vision and mission), (4) <strong>Realistic</strong> (achievable stretch target, not fantasy), and (5) <strong>Timely</strong> (explicit time frame for completion).",
        "<strong>Four Benefits of Clear Strategic Objectives:</strong> (1) Channel employee effort toward common goals, (2) motivate and inspire higher performance, (3) reduce and resolve conflicts across departments, and (4) provide a fair yardstick for rewards and incentives.",
        "<strong>Critical Caveat — Too Many Objectives Kill Focus:</strong> <strong>Tony Petrucciani</strong> (CEO of <strong>Single Source Systems</strong>) set <strong>15 objectives</strong> for his team and missed his $8.1M revenue target by <strong>11%</strong>. When he narrowed focus to just a few top priorities, the firm surged past <strong>$10 million</strong>.",
        "<strong>Disciplined Strategic Growth (HBS Prof. Gary Pisano’s 3 Questions):</strong> Before expanding, leaders must answer: (1) <em>How fast</em> should we grow? (2) <em>Where</em> should we grow? (3) <em>How</em> should we grow?",
        "<strong>Strategy Spotlight 1.4 — Peloton vs. Pal’s Sudden Service:</strong> During COVID-19, <strong>Peloton</strong> chased reckless opportunistic growth, overbuilding capacity and suffering massive layoffs when demand normalized. By contrast, southeastern U.S. fast-food chain <strong>Pal’s Sudden Service</strong> grows deliberately at <strong>&lt;1 new store per year</strong>, applying lean manufacturing to achieve <strong>1 order error per 3,600 orders</strong> (vs. industry average of <strong>1 in 15</strong>!), rigorous manager selection, and performance pay — generating <strong>$2,500 revenue/sq ft vs. $650</strong> for rivals!"
      ],
      definitions: [
        { term: "Strategic objectives", def: "A set of organizational goals that are used to operationalize the mission statement and that are specific and cover a well-defined time frame." }
      ],
      formulas: [
        { name: "5 Criteria for Effective Strategic Objectives (MSART)", formula: "Measurable · Specific · Appropriate · Realistic · Timely", explain: "Warning: Even well-crafted objectives backfire if there are too many of them (Single Source Systems: 15 objectives → −11% miss; fewer focused priorities → $10M)." }
      ],
      tables: [
        { title: "Exhibit 1.8 — Financial vs. Nonfinancial Strategic Objectives",
          headers: ["Category", "What It Measures", "Textbook Examples"],
          rows: [
            ["<strong>Financial Objectives</strong>", "Revenue growth, EPS, ROE, cash flow, margins", "<strong>P&amp;G</strong> (organic sales &amp; core EPS growth), <strong>AutoNation</strong>, <strong>Fortune Brands</strong>"],
            ["<strong>Nonfinancial Objectives</strong>", "Innovation rate, customer quality, sustainability, social impact", "<strong>3M</strong> (% sales from new products), <strong>Varian Medical Systems</strong> (patients treated), <strong>PPG</strong> (sustainable coatings)"]
          ] },
        { title: "Strategy Spotlight 1.4 — Opportunistic vs. Disciplined Strategic Growth",
          headers: ["Metric / Approach", "Peloton (Opportunistic Growth)", "Pal’s Sudden Service (Disciplined Growth)"],
          rows: [
            ["<strong>Expansion Pace</strong>", "Rapid COVID-era over-expansion &amp; excess capacity", "<strong>&lt;1 new store/year</strong> (only when a certified manager is ready)"],
            ["<strong>Operational Excellence</strong>", "Supply/demand whiplash &amp; painful restructuring", "Lean manufacturing: <strong>1 error per 3,600 orders</strong> (vs. industry 1 in 15)"],
            ["<strong>Financial Outcome</strong>", "Severe stock collapse &amp; layoffs", "<strong>$2,500 revenue/sq ft</strong> (nearly 4× rivals’ <strong>$650/sq ft</strong>)"]
          ] }
      ],
      example: {
        title: "Applied case: Pal’s Sudden Service — Winning Through Slow, Disciplined Growth (Spotlight 1.4)",
        context: "Fast-food chains usually race to open hundreds of franchise locations as fast as possible, tolerating high turnover and an industry-average error rate of 1 mistake in every 15 orders.",
        steps: [
          "<strong>Answering Pisano’s 3 questions:</strong> Pal’s limits growth speed (<em>how fast</em>) to &lt;1 store/year, focuses on its southeastern U.S. footprint (<em>where</em>), and refuses to open a store until a rigorously vetted, lean-trained general manager is ready (<em>how</em>).",
          "<strong>Extraordinary payoff:</strong> With just <strong>1 error per 3,600 orders</strong> and strong performance pay, Pal’s achieves <strong>$2,500/sq ft</strong> vs. $650 for rivals — proving faster growth is not always better strategy."
        ],
        takeaway: "Use Pal’s Sudden Service vs. Peloton whenever an exam asks why disciplined, capability-matched growth beats rapid opportunistic expansion."
      },
      examTip: "If an exam gives you a vague goal like <em>“increase customer satisfaction soon”</em>, critique it using the <strong>5 MSART criteria</strong>: it is neither <strong>Measurable</strong> (no % target) nor <strong>Timely</strong> (no deadline)."
    }
  ],

  extraFlashcards: [
    { topic: "t1", front: "Apple’s Project Titan Opening Case (2014–2024)", back: "Spent est. $1B/year for a decade on a Level 5 self-driving car before canceling in 2024. Failed due to lack of clear strategic goals (5+ designs), executive infighting, failed Tesla/Mercedes talks, and low-margin auto economics." },
    { topic: "t1", front: "S&P 500 Shrinking Longevity & Global Disruption Stats", back: "Average S&P 500 tenure: 33 yrs (1962) → 24 yrs (2016) → forecast 12 yrs (2027). Fortune Global 500 Chinese firms: 0 (1990) → 128 (2024). Asset-light disruptors: Alibaba (no inventory), Airbnb (no real estate), Uber (no cars)." },
    { topic: "t1", front: "Romantic View Market Evidence (Jobs, Rorsted, Redstone)", back: "Steve Jobs grew Apple +$300B (1997–2011); Kasper Rorsted leaving Henkel for Adidas → Henkel −$2B, Adidas +$1B; Sumner Redstone stepping down at Viacom → Viacom +$1.1B in 30 minutes." },
    { topic: "t1", front: "External Control View vs. Charles Needham (Metorex)", back: "External control: Borders & Waldenbooks crushed by Amazon/e-books. Balanced reality: Charles Needham steered South Africa’s Metorex through an 80% stock drop, credit crisis, and DRC fighting by verifying mines were safe and tapping bank ties." },
    { topic: "t1", front: "Operational Effectiveness vs. True Strategy (Porter)", back: "Operational effectiveness = performing SIMILAR activities better (TQM, JIT, benchmarking, outsourcing) — quickly copied. Strategy = being DIFFERENT — performing different activities or similar activities differently (Apple, Amazon, IKEA)." },
    { topic: "t2", front: "Four Key Attributes of Strategic Management (Exhibit 1.1)", back: "1) Directed toward overall org goals (vs. functional silos), 2) Includes multiple stakeholders, 3) Incorporates short-term & long-term perspectives (creative tension), 4) Balances effectiveness (“doing the right thing”) & efficiency (“doing things right”)." },
    { topic: "t2", front: "Andrew Winston’s 400-CFO Survey (Short-Termism Trap)", back: "Majority of 400 CFOs would reject a guaranteed positive-NPV project if it hurt quarterly earnings, and 80% would cut R&D, advertising, and maintenance to hit short-term targets." },
    { topic: "t2", front: "Meg Whitman’s Strategy vs. Execution Rule", back: "“Less than perfect strategy execution against the right strategy will probably work. A 100 percent execution against the wrong strategy won’t.”" },
    { topic: "t2", front: "Digitization vs. Digital Transformation (Nike & Airbnb)", back: "Digitization automates existing tasks for efficiency (AI data entry). Digital transformation creates new customer value propositions (Nike Running Coach app; being the “best digitized hotel” fails when Airbnb enters)." },
    { topic: "t2", front: "Wendy Smith et al.’s 3 Strategic Leadership Paradoxes", back: "1) Innovation paradox (today vs. tomorrow), 2) Globalization paradox (global vs. local boundaries), 3) Obligation paradox (shareholders vs. stakeholders)." },
    { topic: "t2", front: "4 Behaviors of Ambidextrous Managers (Birkinshaw & Gibson, Spotlight 1.1)", back: "1) Alert to opportunities beyond own job, 2) Cooperative / combine efforts (Italy Europe forum), 3) Internal network brokers (Canadian plant mgr linking St. Louis $10M plan to Manitoba), 4) Multitaskers wearing >1 hat (vending-machine module)." },
    { topic: "t3", front: "Mintzberg’s Realized Strategy Equation (Exhibit 1.2)", back: "Realized Strategy = Deliberate Strategy + Emergent Strategy (while Intended Strategy = Deliberate Strategy + Unrealized Strategy)." },
    { topic: "t3", front: "Superdry PLC’s 2018 Emergent Pivot", back: "Unseasonably hot weather triggered a −21% share drop (cold-weather gear = 45% of sales). CEO Euan Sutherland pivoted emergently into dresses, skirts, women’s tops, and sports products." },
    { topic: "t3", front: "Three Interdependent Strategic Process Activities (Exhibit 1.3)", back: "1) Strategy Analysis (goals, external, internal, IC), 2) Strategy Formulation (business, corporate, intl, entrepreneurial), 3) Strategy Implementation (informational & behavioral control, org design, ethical leadership) — linked by two-way arrows." },
    { topic: "t3", front: "Morris Chang & Rick Spielman on Strategy + Execution", back: "TSMC founder Morris Chang: “Without strategy, execution is aimless. Without execution, strategy is useless.” Vikings GM Rick Spielman: whiteboard plays (formulation) fail unless the QB reads shifting defenses in 2.5 seconds on the field." },
    { topic: "t3", front: "Usman Ghani (ConfluCore — Insights from Executives 1.1)", back: "3 winning traits: considered processes, systematic adaptability, differentiation — unified via “confluence” (dynamic integration). Top pitfall: failing to learn from successes & failures (Borders, GE, Kodak, Sears)." },
    { topic: "t4", front: "Corporate Governance Triangle (Monks & Minow — Exhibit 1.4)", back: "Links 3 participants: 1) Shareholders (owners), 2) Board of Directors (elected monitors), and 3) Management (CEO & officers)." },
    { topic: "t4", front: "McKinsey Survey of 772 Corporate Directors", back: "Only 34% fully comprehended their firm’s strategy, only 22% completely knew how their firm created value, and only 16% had a strong understanding of their industry." },
    { topic: "t4", front: "Internal vs. External Corporate Governance Mechanisms", back: "Internal (3): engaged board of directors, shareholder activism, proper managerial rewards/incentives.\nExternal (5): auditors, banks, financial analysts, business press, threat of hostile takeovers." },
    { topic: "t4", front: "7 Organizational Stakeholder Groups (Exhibit 1.5)", back: "Stockholders, Employees, Suppliers, Creditors, Customers, Government, and Communities." },
    { topic: "t4", front: "P&G’s Laundry Detergent Compaction (Stakeholder Symbiosis)", back: "2–3× concentrated liquid detergent created win–win symbiosis: consumers (easier carry), retailers like Walmart/Target (more sales/sq ft), shippers (less fuel/space), and environmentalists (less plastic waste)." },
    { topic: "t5", front: "3 Theaters of CSR Practice + Hindustan Unilever Project Shakti", back: "1) Philanthropy (charity), 2) Operational effectiveness (cut waste/boost health), 3) Business model transformation — e.g., Project Shakti: 65,000+ village women → 2× household income + $100M+ revenue." },
    { topic: "t5", front: "Consumer CSR Polls & S&P 500 Triple Bottom Line Trend", back: "84% of consumers (Cone) would switch brands for a good cause; 79% (Hill & Knowlton) weigh citizenship. S&P 500 sustainability reports rose from 20% (2011) to 98% (2022)." },
    { topic: "t5", front: "Spotlight 1.2: ESG Funds ($6.5T) & Jon Hale’s 3 Types", back: "U.S. ESG assets = $6.5T (2024, ~12% of market); beat traditional funds by >4% in 2020. Morningstar’s 3 types: Shunners (exclude bad sectors), Seekers (pick ESG leaders / activist), Specialists (niche focus like clean tech)." },
    { topic: "t5", front: "Greenwashing Enforcement (DWS Group) & 3 Sustainability ROI Fixes", back: "SEC fined Deutsche Bank’s DWS Group $25M (whistleblower Desiree Fixler). 3 ROI hurdles (missing external data, intangibles, long payback) fixed by 3M (lower hurdle rate) and IKEA (10–15 yr payback)." },
    { topic: "t6", front: "Peter Guber’s Gorillas in the Mist Intern Story", back: "A young intern suggested sending cinematographer Alan Root into the jungle first and writing around real footage → $20M cost (half original budget), 5 Oscar nods, 2 Golden Globes." },
    { topic: "t6", front: "Spotlight 1.3: Satya Nadella’s “Learn-It-All” Turnaround at Microsoft", back: "Replaced Microsoft’s defensive “know-it-all” culture with Carol Dweck’s growth mindset (“stay humble, stay hungry”) → Azure cloud surge, Microsoft Teams, GitHub Copilot/AI leadership, 10× market value growth." },
    { topic: "t7", front: "MIT Sloan (28%) & Aled Smith (80%) Strategic Direction Stats", back: "MIT Sloan (4,000+ managers): only 28% could list 3 top company priorities. Aled Smith: ~80% of corporate presentations confuse strategy with mere objectives/ambitions." },
    { topic: "t7", front: "5 Reasons Organizational Visions Fail + Mark Hurd Quote", back: "1) Walk doesn’t match talk, 2) Irrelevance, 3) Treated as magic “holy grail” (Mark Hurd: “Without execution, vision is just another word for hallucination”), 4) Too much focus misses opportunities, 5) Ideal future irreconciled with hostile present." },
    { topic: "t7", front: "Vision vs. Mission Statement (Exhibit 1.7 Disney)", back: "Vision = enduring, general, inspiring. Mission = includes BOTH purpose AND basis of competition/competitive advantage (Disney: unparalleled storytelling, iconic brands, innovative tech), targets employees #1, and can adapt when competition shifts." },
    { topic: "t8", front: "5 Criteria for Strategic Objectives (MSART) & Single Source Systems", back: "Measurable, Specific, Appropriate, Realistic, Timely. Caveat: Single Source Systems set 15 objectives → missed $8.1M target by 11%; narrowed to a few top priorities → hit $10M." },
    { topic: "t8", front: "Gary Pisano’s 3 Growth Questions & Pal’s Sudden Service (Spotlight 1.4)", back: "Questions: How fast? Where? How? Pal’s opens <1 store/yr with lean ops → 1 error per 3,600 orders (vs. industry 1 in 15) and $2,500/sq ft vs. $650 for rivals (beating Peloton’s reckless COVID expansion)." },
    { topic: "t4", front: "Issue for Debate: Seventh Generation’s Grocery Strike Dilemma", back: "67,300 UFCW workers struck Albertsons/Ralphs/Vons. Crossing picket lines violated its 7-generation ethical mission (losing customer/staff trust); honoring the strike risked losing vital grocery shelf space." }
  ],

  quiz: [
    { topic: "t1", q: "A tech giant spends $1B/year for a decade cycling through five conflicting self-driving car designs with no clear strategic direction before canceling the project. Which lesson does this best illustrate?", options: ["Large cash reserves guarantee sustainable competitive advantage in emerging markets", "Without clear goals and realistic industry analysis, huge resources still fail", "Operational effectiveness consistently matters more than long-term strategic positioning", "External industry forces rarely disrupt well-funded incumbent technology firms"], answer: 1, explain: "Even massive resources fail without coherent strategic goals, alignment, and realistic awareness of industry economics (as seen in Apple’s Project Titan)." },
    { topic: "t1", q: "When Sumner Redstone stepped down at Viacom and shares jumped +$1.1B in 30 minutes, investors were reflecting which leadership perspective?", options: ["External control view of leadership", "Romantic view of leadership", "Stakeholder symbiosis perspective", "Emergent strategy adaptation"], answer: 1, explain: "The romantic view attributes dramatic swings in firm value directly to the top leader." },
    { topic: "t1", q: "Borders and Waldenbooks collapsing under the rise of Amazon and e-books is the textbook illustration of:", options: ["The romantic view of executive leadership", "The external control view of leadership", "Cross-industry stakeholder symbiosis", "Ambidextrous managerial behavior"], answer: 1, explain: "External industry and technological forces can overwhelm even experienced incumbents." },
    { topic: "t1", q: "Which statement best captures the difference between operational effectiveness and strategy?", options: ["Operational effectiveness focuses on unique positioning; strategy focuses on cutting costs", "Operational effectiveness does similar things better; strategy does things differently", "Operational effectiveness alone sustains advantage without needing strategic differentiation", "Operational effectiveness and strategy are interchangeable terms in modern management"], answer: 1, explain: "Michael Porter’s core insight: TQM/JIT/outsourcing (operational effectiveness) are easily copied; true strategy requires being different." },
    { topic: "t2", q: "Manufacturing wants long identical production runs while Marketing demands custom orders. Strategic management’s 1st attribute resolves this by prioritizing:", options: ["Individual and functional department rationality", "Overall organizational goals over functional silos", "Operational effectiveness over long-term strategy", "Short-term quarterly earnings over customer satisfaction"], answer: 1, explain: "Attribute 1 directs decisions toward overall organizational rationality rather than functional silos." },
    { topic: "t2", q: "In Andrew Winston’s survey of 400 CFOs, 80% admitted they would cut R&D, advertising, and maintenance to hit quarterly earnings. This violates which attribute of strategic management?", options: ["Directing decisions toward overall organizational goals", "Balancing both short-term and long-term perspectives", "Prioritizing operational effectiveness over differentiation", "Adopting a zero-sum view of stakeholder relationships"], answer: 1, explain: "Sacrificing long-term value creation to meet quarterly EPS destroys Senge’s creative tension (Attribute 3)." },
    { topic: "t2", q: "Former HP CEO Meg Whitman noted that 100% execution against the wrong strategy will fail. This highlights the priority of:", options: ["Prioritizing operational efficiency over effectiveness", "Choosing the right strategy alongside strong execution", "Internal process digitization over business model change", "Corporate philanthropy over core strategic positioning"], answer: 1, explain: "Effectiveness = doing the right thing (right strategy); efficiency = doing things right (execution cost)." },
    { topic: "t2", q: "A traditional hotel chain automates check-in kiosks with AI while losing market share to Airbnb. The hotel confused:", options: ["Strategy analysis with formal strategy formulation", "Digitization with true digital transformation", "Organizational vision with specific strategic objectives", "Deliberate planning with unrealized strategic initiatives"], answer: 1, explain: "Being the “best digitized hotel in town” improves efficiency, whereas digital transformation creates a new customer value proposition." },
    { topic: "t2", q: "Balancing shareholder return expectations against community and environmental demands is called the:", options: ["Innovation paradox", "Globalization paradox", "Obligation paradox", "Efficiency paradox"], answer: 2, explain: "Smith et al.’s three paradoxes: Innovation (today/tomorrow), Globalization (global/local), Obligation (shareholders/stakeholders)." },
    { topic: "t2", q: "A Canadian plant manager hears St. Louis needs a $10M tape plant and connects them to a Manitoba regional manager. Which ambidextrous behavior (Spotlight 1.1) is this?", options: ["Multitasking comfortably across functional hats", "Acting as an internal network broker", "Practicing external control leadership", "Negotiating zero-sum departmental trade-offs"], answer: 1, explain: "Birkinshaw & Gibson’s 3rd ambidextrous behavior: acting as brokers who build internal linkages across units." },
    { topic: "t3", q: "According to Mintzberg (Exhibit 1.2), a firm’s Realized Strategy equals:", options: ["Intended Strategy + Unrealized Strategy", "Deliberate Strategy + Emergent Strategy", "Unrealized Strategy − Emergent Strategy", "Intended Strategy + Vision Statement"], answer: 1, explain: "Realized Strategy = Deliberate Strategy (executed part of intended plan) + Emergent Strategy (unplanned adaptations)." },
    { topic: "t3", q: "After hot weather cut Superdry’s stock by 21%, CEO Euan Sutherland quickly launched dresses, skirts, and sports lines. This pivot is an example of:", options: ["Unrealized strategy", "Emergent strategy", "Operational effectiveness", "Greenwashing"], answer: 1, explain: "Unplanned strategic adjustments triggered by unexpected environmental shifts are emergent strategies." },
    { topic: "t3", q: "Why does Exhibit 1.3 connect Strategy Analysis, Formulation, and Implementation with two-way arrows?", options: ["Firms must finish all environmental analysis before beginning implementation", "The three activities are interdependent and continuously reshape each other", "Strategy implementation carries less strategic weight than formulation", "Only senior corporate executives participate in strategic analysis"], answer: 1, explain: "Strategic management is an ongoing, interactive loop — not a rigid one-way assembly line." },
    { topic: "t3", q: "Vikings GM Rick Spielman’s analogy of a quarterback reading shifting defenses in 2.5 seconds illustrates:", options: ["Formulation alone fails without real-time analysis and execution", "Operational effectiveness consistently beats strategic positioning", "Corporate boards of directors often lack deep industry knowledge", "Ambitious corporate visions fail without quarterly financial targets"], answer: 0, explain: "Like a quarterback on the field, managers must continuously sense shifts and adapt execution in real time." },
    { topic: "t4", q: "Which three participants form the Corporate Governance Triangle (Exhibit 1.4)?", options: ["Customers, Suppliers, Government", "Shareholders, Management (CEO), Board of Directors", "Local Line Leaders, Executive Leaders, Internal Networkers", "Shunners, Seekers, Specialists"], answer: 1, explain: "Monks & Minow’s corporate governance model links Shareholders, Management, and the Board of Directors." },
    { topic: "t4", q: "A company’s board of directors rubber-stamps the CEO’s risky acquisition without understanding the firm’s core value creation or industry dynamics. Which internal corporate governance mechanism failed?", options: ["Independent external financial auditor oversight", "An active, informed, and engaged board of directors", "The external threat of a hostile corporate takeover", "Zero-sum bargaining among competing stakeholder groups"], answer: 1, explain: "Merely having a board is not enough — effective governance requires engaged directors who deeply understand strategy and value creation (McKinsey found only 34% of directors fully comprehend their firm’s strategy)." },
    { topic: "t4", q: "Which of the following is an EXTERNAL corporate governance control?", options: ["Executive reward incentives aligned with long-term value", "Active board of directors oversight and strategic review", "Coordinated shareholder activism at annual meetings", "Hostile takeover threats and independent auditors"], answer: 3, explain: "Internal mechanisms = board, shareholder activism, executive incentives. External = auditors, banks, analysts, press, takeover threat." },
    { topic: "t4", q: "P&G’s 2×–3× compacted laundry detergent benefited consumers, Walmart/Target, shippers, and environmentalists simultaneously. This is the textbook example of:", options: ["Zero-sum competition", "Stakeholder symbiosis", "Greenwashing", "External control view"], answer: 1, explain: "Stakeholder symbiosis recognizes interdependence and designs win–win innovations across multiple stakeholder groups." },
    { topic: "t5", q: "Hindustan Unilever’s Project Shakti trained 65,000+ rural village women to sell soaps door-to-door, doubling household incomes and generating $100M+ revenue. Which CSR theater is this?", options: ["Theater 1: Philanthropy", "Theater 2: Improving operational effectiveness", "Theater 3: Transforming the business model", "Greenwashing"], answer: 2, explain: "Theater 3 redesigns the core business model to solve social needs profitably." },
    { topic: "t5", q: "The SEC fined Deutsche Bank’s DWS Group $25 million after a whistleblower exposed exaggerated ESG claims. This is an enforcement action against:", options: ["Stakeholder symbiosis", "Greenwashing", "Triple bottom line reporting", "Shunner investing"], answer: 1, explain: "Greenwashing is deceptive marketing/reporting that overstates environmental or ESG practices." },
    { topic: "t5", q: "An ESG mutual fund that invests exclusively in clean-energy startups or women-friendly workplaces is classified by Morningstar’s Jon Hale as a:", options: ["Shunner investor", "Seeker investor", "Specialist", "Symbiont investor"], answer: 2, explain: "Shunners exclude bad industries; Seekers pick top ESG performers; Specialists focus on a single thematic niche." },
    { topic: "t5", q: "IKEA uses a 10–15 year payback window and 3M uses a lower hurdle rate for pollution-prevention projects in order to:", options: ["Boost short-term quarterly earnings per share targets", "Prevent narrow ROI rules from blocking green projects", "Qualify automatically for inclusion in Shunner ESG funds", "Bypass formal corporate governance and board oversight"], answer: 1, explain: "Holistic investment rules prevent narrow short-term ROI formulas from killing high-value sustainability initiatives." },
    { topic: "t6", q: "In organization-wide empowerment (LO 1-5), which type of leader has little formal authority and derives influence from the conviction and clarity of their ideas?", options: ["Local line leader", "Senior executive leader", "Internal networker", "Board chairperson"], answer: 2, explain: "Internal networkers lack formal rank but diffuse ideas and link innovators across silos." },
    { topic: "t6", q: "Satya Nadella’s turnaround of Microsoft (10× market value growth) centered on replacing a “know-it-all” culture with:", options: ["A zero-sum internal divisional tournament", "A “learn-it-all” growth mindset culture", "Strict top-down command-and-control hierarchy", "Pure Theater 1 corporate philanthropy"], answer: 1, explain: "Spotlight 1.3: Nadella embedded a growth mindset (“stay humble, stay hungry”) that powered Azure, Teams, and AI." },
    { topic: "t6", q: "When a junior intern proposes a creative production approach that cuts a film’s budget in half and wins major awards, this best illustrates:", options: ["Strict top-down command-and-control hierarchy", "Empowering frontline employees across the firm", "An unavoidable zero-sum stakeholder conflict", "The external control view of firm leadership"], answer: 1, explain: "Empowering employees at every level unlocks creative insights that senior executives alone might miss (e.g., Mandalay Entertainment’s Gorillas in the Mist)." },
    { topic: "t7", q: "Middle managers across a firm’s marketing, operations, and R&D units pursue conflicting projects because they cannot identify the company’s top strategic priorities. What is the best strategic remedy?", options: ["Eliminate nonfinancial targets to simplify reporting", "Cascade a clear Hierarchy of Goals across all units", "Focus exclusively on unit-level operational efficiency", "Replace the current board of directors immediately"], answer: 1, explain: "Without a clear hierarchy of goals (MIT Sloan found only 28% of managers can name 3 top priorities), departments pull in opposite directions." },
    { topic: "t7", q: "In the Hierarchy of Goals (Exhibit 1.6), which tier sits at the TOP with the most general scope and longest time horizon?", options: ["Strategic Objectives", "Mission Statement", "Organizational Vision", "Operational Effectiveness"], answer: 2, explain: "Top = Vision (General, Long horizon) → Middle = Mission → Base = Strategic Objectives (Specific, Short horizon)." },
    { topic: "t7", q: "Former HP CEO Mark Hurd warned, “Without execution, vision is just another word for hallucination.” Which of the 5 vision failure reasons does this reflect?", options: ["Excessive focus leading to missed opportunities", "Treating vision as a cure-all without execution", "Total irrelevance to customer and employee needs", "An ideal future left irreconciled with the present"], answer: 1, explain: "A vision is not a magic cure-all (“holy grail”) — it must be backed by concrete execution." },
    { topic: "t7", q: "What key element appears in a strong Mission Statement that distinguishes it from a Vision?", options: ["Detailed short-term quarterly earnings and EPS targets", "The firm’s purpose and basis of competitive advantage", "Detailed operational budgets for each business unit", "A list of seven stakeholder groups and board members"], answer: 1, explain: "A mission statement encompasses BOTH organizational purpose AND the basis of competition/competitive advantage (e.g., Disney, Ex. 1.7)." },
    { topic: "t8", q: "A manager sets the goal: “Improve customer service soon.” Which MSART criteria does this objective clearly violate?", options: ["Appropriate and Realistic", "Measurable, Specific, and Timely", "Only Appropriate and Timely", "None — it already meets all criteria"], answer: 1, explain: "Strong objectives must be Measurable (numeric metric), Specific (exact target), Appropriate, Realistic, and Timely (clear deadline)." },
    { topic: "t8", q: "Tony Petrucciani (Single Source Systems) missed his $8.1M target by 11% after setting 15 objectives, then hit $10M after cutting back. What is the lesson?", options: ["Nonfinancial objectives should always be eliminated", "Too many competing objectives dilute managerial focus", "Financial targets fail to motivate frontline employees", "Broad organizational visions should replace objectives"], answer: 1, explain: "Focusing on a small set of vital priorities prevents managers from spreading effort too thin." },
    { topic: "t8", q: "A fast-food chain deliberately opens fewer than one store per year, refusing to expand until a lean-trained manager is ready, and achieves 1 error per 3,600 orders. This best illustrates:", options: ["Reckless opportunistic expansion into new regions", "Matching expansion pace to operational capabilities", "Pure emergent strategy without quality standards", "Maximizing short-term quarterly earnings per share"], answer: 1, explain: "Matching growth speed (“how fast, where, how”) to operational capabilities builds sustainable superior returns (e.g., Pal’s Sudden Service vs. Peloton)." }
  ],

  exercises: [
    {
      id: "ex-ch1-attr", type: "drill", title: "Leadership Views, 4 Attributes & Paradoxes Classifier (LO 1-1)",
      intro: "Classify each real-world scenario into the exact Chapter 1 concept it illustrates.",
      options: ["Romantic / External View", "Op. Effectiveness vs. Strategy", "4 Key Attributes Violation", "Leadership Paradox", "Ambidextrous Behavior"],
      items: [
        { text: "Viacom shares surge <strong>+$1.1B in 30 minutes</strong> when 92-year-old Sumner Redstone steps down", answer: "Romantic / External View" },
        { text: "<strong>80% of 400 CFOs</strong> admit they would cut R&amp;D, ads, and maintenance just to beat quarterly EPS", answer: "4 Key Attributes Violation" },
        { text: "A hotel automates check-in with AI (digitization) while <strong>Airbnb</strong> disrupts its entire business model", answer: "Op. Effectiveness vs. Strategy" },
        { text: "Canadian plant manager connects St. Louis’s $10M tape-plant plan with Manitoba’s regional manager", answer: "Ambidextrous Behavior" },
        { text: "Balancing shareholder profit demands against community and environmental claims (<em>Obligation</em>)", answer: "Leadership Paradox" },
        { text: "<strong>Borders &amp; Waldenbooks</strong> crushed by Amazon and e-books despite experienced retail leaders", answer: "Romantic / External View" },
        { text: "Operations pushes long identical runs while Marketing demands custom orders, hurting total firm profit", answer: "4 Key Attributes Violation" },
        { text: "<strong>IKEA</strong> choosing flat-pack self-assembly instead of merely copying rivals’ TQM/JIT practices", answer: "Op. Effectiveness vs. Strategy" }
      ]
    },
    {
      id: "ex-ch1-proc", type: "drill", title: "Mintzberg’s Strategy Types & Process Sorter (LO 1-2)",
      intro: "Match each scenario to the correct element of Mintzberg’s model or the Strategic Management Process.",
      options: ["Deliberate Strategy", "Unrealized Strategy", "Emergent Strategy", "Strategy Analysis", "Strategy Formulation", "Strategy Implementation"],
      items: [
        { text: "<strong>Superdry</strong> pivoting into dresses, skirts, and sports lines after hot weather triggered a −21% drop", answer: "Emergent Strategy" },
        { text: "Apple canceling <strong>Project Titan</strong> after a decade without ever shipping a self-driving car", answer: "Unrealized Strategy" },
        { text: "Scanning external industry forces (Ch. 2), internal resources (Ch. 3), and intellectual capital (Ch. 4)", answer: "Strategy Analysis" },
        { text: "Setting up <strong>informational &amp; behavioral controls</strong>, organizational design, and ethical leadership", answer: "Strategy Implementation" },
        { text: "The portion of a firm’s original 5-year plan that is actually executed on schedule", answer: "Deliberate Strategy" },
        { text: "Deciding whether to compete via low cost vs. differentiation (Ch. 5) or expand internationally (Ch. 7)", answer: "Strategy Formulation" }
      ]
    },
    {
      id: "ex-ch1-gov", type: "drill", title: "Corporate Governance & Stakeholder Management Matcher (LO 1-3)",
      intro: "Classify each item into the right governance or stakeholder category.",
      options: ["Internal Governance", "External Governance", "Zero-Sum View", "Stakeholder Symbiosis"],
      items: [
        { text: "<strong>P&amp;G’s compacted laundry detergent</strong> benefiting shoppers, Walmart, shippers, and the environment", answer: "Stakeholder Symbiosis" },
        { text: "Independent auditors, financial analysts, business press, and the threat of hostile takeovers", answer: "External Governance" },
        { text: "Engaged board of directors, shareholder activism, and executive incentive pay aligned with long-term value", answer: "Internal Governance" },
        { text: "Treating wage negotiations as a win–lose battle where every dollar to employees is a dollar stolen from owners", answer: "Zero-Sum View" },
        { text: "McKinsey finding that only 34% of 772 directors fully comprehend their company’s strategy", answer: "Internal Governance" }
      ]
    },
    {
      id: "ex-ch1-csr", type: "drill", title: "CSR Theaters, ESG Funds & Sustainability Classifier (LO 1-4)",
      intro: "Sort each example into its exact CSR Theater, ESG Fund Type, or Sustainability concept.",
      options: ["Theater 1: Philanthropy", "Theater 2: Op. Effectiveness", "Theater 3: Business Model", "ESG: Shunner / Seeker / Specialist", "Greenwashing / ROI Fix"],
      items: [
        { text: "<strong>Hindustan Unilever Project Shakti:</strong> 65,000+ village women → 2× income + $100M+ revenue", answer: "Theater 3: Business Model" },
        { text: "Cutting factory water/energy waste and improving employee wellness to lower operating costs", answer: "Theater 2: Op. Effectiveness" },
        { text: "SEC fining Deutsche Bank’s <strong>DWS Group $25M</strong> after whistleblower exposed inflated ESG assets", answer: "Greenwashing / ROI Fix" },
        { text: "Fund excluding tobacco and fossil-fuel stocks (<em>Shunner</em>) or focusing solely on clean tech (<em>Specialist</em>)", answer: "ESG: Shunner / Seeker / Specialist" },
        { text: "<strong>IKEA</strong> using a 10–15 year payback window and <strong>3M</strong> using a lower hurdle rate for green projects", answer: "Greenwashing / ROI Fix" },
        { text: "Donating cash to local food banks and sponsoring community youth sports with no profit link", answer: "Theater 1: Philanthropy" }
      ]
    },
    {
      id: "ex-ch1-goals", type: "drill", title: "Hierarchy of Goals & Vision/Objective Diagnostic (LO 1-6)",
      intro: "Identify whether each statement is a <strong>Vision</strong>, <strong>Mission Statement</strong>, <strong>Financial Objective</strong>, <strong>Nonfinancial Objective</strong>, or <strong>Vision/Goal Failure</strong>.",
      options: ["Vision", "Mission Statement", "Financial Objective", "Nonfinancial Objective", "Vision / Goal Failure"],
      items: [
        { text: "<strong>Microsoft (founding):</strong> “A computer on every desk in every home.”", answer: "Vision" },
        { text: "<strong>Disney (Ex. 1.7):</strong> “Entertain, inform and inspire… through unparalleled storytelling, iconic brands, creative minds and innovative technologies.”", answer: "Mission Statement" },
        { text: "<strong>3M:</strong> Generate a specific % of annual sales from newly introduced products (and <strong>PPG</strong> sustainable coatings)", answer: "Nonfinancial Objective" },
        { text: "<strong>Single Source Systems</strong> setting 15 competing objectives and missing its $8.1M target by 11%", answer: "Vision / Goal Failure" },
        { text: "<strong>P&amp;G:</strong> Achieve targeted annual organic sales growth and core EPS growth", answer: "Financial Objective" },
        { text: "Executives preaching integrity while secretly rewarding fake-account quotas (“walk doesn’t match talk”)", answer: "Vision / Goal Failure" }
      ]
    },
    {
      id: "ex-ch1-debate", type: "case", title: "Issue for Debate: Seventh Generation’s Grocery Strike Dilemma",
      scenario: `<p>Eco-friendly household-products maker <strong>Seventh Generation</strong> takes its name from the 14th-century Haudenosaunee Great Law (“in our every deliberation, we must consider the impact of our decisions on the next seven generations”). When <strong>67,300 UFCW grocery workers</strong> went on strike against major Southern California chains (<strong>Albertsons, Ralphs, and Vons</strong>), Seventh Generation faced an agonizing choice: continue delivering products across picket lines, or honor the strike and halt shipments to those retailers.</p>`,
      questions: [
        { q: "1. What stakeholder trade-offs did Seventh Generation face — and why couldn’t it easily achieve stakeholder symbiosis here?", model: "<strong>Crossing picket lines</strong> preserved vital supermarket shelf space, revenue, and retailer trust (shareholders, retailers, and shoppers wanting eco-products), but clashed sharply with Seventh Generation’s progressive mission and alienated union-sympathetic customers and employees. <strong>Honoring the strike</strong> protected mission authenticity and employee/activist loyalty, but risked permanent delisting by giant grocers. Unlike P&amp;G’s detergent compaction (win–win), a labor strike creates an acute short-term <strong>zero-sum</strong> conflict across salient stakeholders." },
        { q: "2. How should a mission-driven firm decide using Chapter 1’s frameworks (stakeholder management, mission coherence, and short- vs. long-term perspective)?", model: "1) Check <strong>mission coherence</strong> (Vision Failure #1: “walk must match talk” — if Seventh Generation’s entire competitive advantage rests on ethical trust, betraying its values destroys long-term brand equity). 2) Communicate transparently with both retailers and labor leaders to explore middle-ground solutions (e.g., temporary pause with clear commitment to return once settled, or supporting charitable relief for striking families) while explaining the long-term brand rationale to investors." }
      ]
    },
    {
      id: "ex-ch1-titan", type: "case", title: "Applied Case: Diagnosing Apple’s $10 Billion Project Titan Failure (Opening Case)",
      scenario: `<p>From 2014 to 2024, Apple invested roughly $1B/year into Project Titan to build a Level 5 autonomous car with no steering wheel, before cycling through 5+ designs, retreating to Level 2 driver assist, and abruptly canceling the project.</p>`,
      questions: [
        { q: "1. Which Chapter 1 strategic management principles did Project Titan violate?", model: "1) <strong>Coherence in Strategic Direction (LO 1-6):</strong> No stable mission or realistic MSART objectives — the team swung from a windowless Level 5 lounge to a basic Level 2 EV across 5+ designs. 2) <strong>Strategy Analysis (LO 1-2):</strong> Underestimated low-margin automotive economics and manufacturing complexity outside Apple’s core. 3) <strong>Effectiveness vs. Efficiency (LO 1-1):</strong> Pouring $1B/year into engineering without agreeing on the <em>right strategy</em> (Meg Whitman’s rule). 4) <strong>Unrealized Strategy (Mintzberg):</strong> The entire intended car strategy became unrealized." },
        { q: "2. Was canceling Project Titan in 2024 a sign of strategic weakness or disciplined strategic management?", model: "Canceling it — though painfully late — was ultimately <strong>disciplined strategic management</strong>. Persisting in a low-margin industry with no clear competitive advantage would have destroyed further shareholder value (violating Attribute 1 and Attribute 3). Reallocating those engineers toward high-margin <strong>generative AI</strong> and core ecosystem products better fits Apple’s resources and mission." }
      ]
    },
    {
      id: "ex-ch1-review", type: "case", title: "Summary Review Questions (All 7 from the Textbook)",
      scenario: "<p>Practice answering all seven end-of-chapter review questions before revealing the model answers.</p>",
      questions: [
        { q: "1. How is strategic management defined in the text, and what are its four key attributes?", model: "<strong>Definition:</strong> The analyses, decisions, and actions an organization undertakes in order to create and sustain competitive advantages. <strong>Four key attributes (Exhibit 1.1):</strong> (1) Directed toward overall organizational goals (avoiding functional silos), (2) Includes multiple stakeholders in decision making, (3) Incorporates both short-term and long-term perspectives (creative tension), and (4) Recognizes trade-offs between effectiveness (“doing the right thing”) and efficiency (“doing things right”)." },
        { q: "2. Briefly discuss the three key activities in the strategic management process. Why is it important for managers to recognize the interdependent nature of these activities?", model: "The three activities (Exhibit 1.3) are: (1) <strong>Strategy Analysis</strong> (goals, external &amp; internal environments, intellectual assets), (2) <strong>Strategy Formulation</strong> (business, corporate, international, and entrepreneurial strategies), and (3) <strong>Strategy Implementation</strong> (informational/behavioral controls, governance, org design, ethical/learning leadership). They are linked by <strong>two-way arrows</strong> because markets shift continuously — implementation insights and emergent surprises constantly reshape analysis and formulation." },
        { q: "3. Explain the concept of stakeholder management. Why shouldn’t managers be solely interested in stockholder management, that is, maximizing the returns for owners of the firm—its shareholders?", model: "<strong>Stakeholder management</strong> recognizes and addresses the claims of all salient groups (stockholders, employees, suppliers, creditors, customers, government, communities — Exhibit 1.5). Focusing solely on short-term shareholder returns alienates employees (turnover/low morale), angers customers (defections/boycotts), hurts supplier quality, and invites regulatory backlash (e.g., Walmart scrutiny). Instead, firms should pursue <strong>stakeholder symbiosis</strong> (win–win value creation like P&amp;G’s compacted detergent)." },
        { q: "4. How can “symbiosis” (i.e., interdependence, mutual benefit) be achieved among a firm’s stakeholders?", model: "By moving beyond a <strong>zero-sum</strong> (win–lose) mindset and designing operational or product innovations that create simultaneous benefits for multiple groups. For example, <strong>P&amp;G’s 2×–3× concentrated liquid detergent</strong> gave consumers easier-to-carry bottles, retailers (Walmart/Target) higher sales per square foot, shippers lower fuel/warehouse costs, and environmentalists dramatically less plastic waste." },
        { q: "5. Discuss the importance of social responsibility, including environmental sustainability, and how it can enhance a corporation’s innovation strategy.", model: "Social responsibility (CSR) and the <strong>triple bottom line</strong> (financial, social, environmental) meet rising consumer (84% switch for a cause) and investor ($6.5T U.S. ESG assets) expectations while preparing firms for future regulations. Beyond philanthropy (Theater 1) and cost-cutting efficiency (Theater 2), <strong>Theater 3 CSR transforms the business model</strong> — sparking profitable innovation such as <strong>Hindustan Unilever’s Project Shakti</strong> (65,000+ village women doubling incomes while adding $100M+ revenue) and motivating firms like 3M and IKEA to adopt holistic sustainability ROI rules." },
        { q: "6. Why does the firm need to have a greater strategic management perspective and empowerment in the strategic management process throughout the organization?", model: "In volatile, fast-moving markets, top executives cannot spot every opportunity or threat alone. Empowering employees across all levels — combining <strong>local line leaders</strong> (P&amp;L), <strong>executive leaders</strong> (champions/infrastructure), and <strong>internal networkers</strong> (idea connectors with no formal authority) — unlocks frontline breakthroughs (e.g., the <em>Gorillas in the Mist</em> intern halving budget to $20M, and Satya Nadella’s “learn-it-all” growth mindset driving 10× value at Microsoft)." },
        { q: "7. Explain how an awareness of a hierarchy of strategic goals can help an organization achieve coherence in its strategic direction.", model: "Only 28% of managers (MIT Sloan) can name three top company priorities. The <strong>Hierarchy of Goals (Exhibit 1.6)</strong> solves this by cascading from a broad, inspiring, long-term <strong>Vision</strong> (top), down to a <strong>Mission Statement</strong> (defining purpose + basis of competitive advantage), to specific, measurable, short-term <strong>Strategic Objectives</strong> (MSART financial &amp; nonfinancial targets). This alignment channels effort, motivates staff, resolves cross-department conflicts, and provides a fair yardstick for rewards." }
      ]
    }
  ],

  careerTips: [
    { title: "Think beyond your functional silo (organizational rationality)", text: "Follow former Yum! Brands CEO David Novak’s advice: understand how your role connects to the total business rather than optimizing only your own department." },
    { title: "Practice personal ambidexterity from Day 1", text: "Deliver reliably on today’s core metrics (alignment) while volunteering for cross-unit ideas, acting as an internal networker, and spotting emerging opportunities (adaptability)." },
    { title: "Adopt a “learn-it-all” growth mindset", text: "Emulate Satya Nadella’s Microsoft ethos — stay humble, stay hungry, ask curious questions, and learn from both successes and failures instead of acting like a defensive “know-it-all.”" },
    { title: "Look for win–win stakeholder symbiosis", text: "When pitching a project or budget request, frame how it helps customers, colleagues, and the broader organization — not just your own unit." },
    { title: "Align your personal goals with the company’s hierarchy of goals", text: "Read your employer’s vision, mission, and strategic objectives — and make sure your own deliverables are <strong>MSART</strong> (Measurable, Specific, Appropriate, Realistic, Timely) and focused on the top few priorities." }
  ]
});
