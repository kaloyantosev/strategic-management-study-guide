/* Chapter 2 — Analyzing the External Environment of the Firm
   Source: Dess et al., Strategic Management: Text & Cases (McGraw Hill) */
window.STUDY_CHAPTERS = window.STUDY_CHAPTERS || [];
window.STUDY_CHAPTERS.push({
  id: "ch2",
  number: 2,
  title: "Analyzing the External Environment of the Firm",
  tagline: "Spot threats and opportunities outside the firm before your rivals do — then use the right tools to size up your industry.",

  objectives: [
    { code: "LO 2-1", text: "Understand the importance of developing forecasts of the business environment.", topics: ["t1"] },
    { code: "LO 2-2", text: "Explain why environmental scanning, environmental monitoring, and collecting competitive intelligence are critical inputs to forecasting.", topics: ["t2"] },
    { code: "LO 2-3", text: "Explain why scenario planning is a useful technique for firms competing in industries characterized by unpredictability and change.", topics: ["t3", "t4"] },
    { code: "LO 2-4", text: "Recognize the impact of the general environment on a firm’s strategies and performance.", topics: ["t5", "t6"] },
    { code: "LO 2-5", text: "Explain how forces in the competitive environment can affect profitability, and how a firm can improve its competitive position by increasing its power vis-à-vis these forces.", topics: ["t7", "t8", "t9", "t10"] },
    { code: "LO 2-6", text: "Understand the concept of strategic groups and their strategy and performance implications.", topics: ["t11"] }
  ],

  bigPicture: `
    <p>Chapter 2 looks <strong>outside</strong> the firm. Think of the external environment as two circles around the company:</p>
    <div class="layers">
      <div class="layer outer"><span>General environment</span><small>Demographic · Sociocultural · Political/Legal · Technological · Economic · Global (+ AI as a fundamental shift)</small>
        <div class="layer inner"><span>Competitive (industry) environment</span><small>Porter’s five forces · Strategic groups · Value net</small>
          <div class="layer core"><span>The Firm</span></div>
        </div>
      </div>
    </div>
    <p>To see what’s coming, managers use <strong>scanning, monitoring, and competitive intelligence</strong> → <strong>forecasting</strong> → <strong>scenario analysis</strong> and <strong>SWOT</strong>. Then they analyze the industry with the <strong>five forces</strong> and <strong>strategic groups</strong>.</p>`,

  openingCase: {
    title: "Learning from Mistakes: Intel",
    html: `<p>Intel led the semiconductor industry for decades as an <strong>integrated chip manufacturer</strong> (it both designed and produced CPUs — central processing units — for PCs and servers). In 2021, new CEO <strong>Pat Gelsinger</strong> bet heavily on <strong>contract manufacturing</strong> (making chips designed by other companies) to catch up with TSMC and Samsung.</p>
    <p>Two problems: (1) Intel underestimated the complexity and demand of contract manufacturing (failed acquisition talks with GlobalFoundries, technical missteps, slow execution). (2) Meanwhile, the <strong>AI revolution</strong> created massive demand for <strong>GPUs</strong> (graphics processing units) — a market dominated by <strong>Nvidia</strong>. Intel’s costs rose, its stock fell, it became a takeover target (e.g., by Qualcomm), and the board pushed Gelsinger to retire in late 2024.</p>
    <p class="lesson"><strong>Lesson:</strong> Align strategy with <em>external market trends</em> and invest in promising market opportunities.</p>`
  },

  topics: [
    /* ---------------------------------------------------------------- T1 */
    {
      id: "t1", lo: "LO 2-1", short: "Why the Environment Matters",
      title: "Why the External Environment Matters & Perceptual Acuity",
      summary: `Companies don’t operate in a vacuum — changes outside the firm (new technologies, customer shifts, new rivals) can make a once-great strategy obsolete. Every manager carries a set of assumptions about the industry, the customers, and the competition; Peter Drucker called these the <strong>“theory of the business.”</strong> When those assumptions drift away from reality, strategy goes astray. The best leaders build <strong>perceptual acuity</strong> — the ability to sense change early — so they can act before competitors do.`,
      keyPoints: [
        "Successful managers must recognize <strong>opportunities</strong> and <strong>threats</strong> in the firm’s external environment.",
        "Focusing <em>only</em> on internal efficiency can turn a firm into “the world’s most efficient producer of buggy whips, typewriters, or carbon paper.”",
        "<strong>Hamel & Prahalad:</strong> every manager carries biases, assumptions, and presuppositions about the industry, how money is made, who the competitors and customers are (and aren’t).",
        "<strong>Drucker’s “theory of the business”</strong> = these interrelated assumptions. A strategy goes astray when assumptions are <em>incorrect</em> or <em>internally inconsistent</em>.",
        "Warren Buffett: “Beware of past performance ‘proofs.’ If history books were the key to riches, the Forbes 400 would consist of librarians.”",
        "<strong>Perceptual acuity</strong> (Ram Charan) = “the ability to sense what is coming before the fog clears” — e.g., Ted Turner seeing 24-hour news and creating CNN.",
        "CEOs improve perceptual acuity by constantly meeting people: informal sessions with outsiders every eight weeks, quarterly meetings with CEOs of noncompeting firms, and inviting outsiders to critique strategy in board sessions.",
        "Fallen giants (Blockbuster, Toys “R” Us, Sears) and Apple’s cancelled car project show the cost of losing touch with the environment."
      ],
      definitions: [
        { term: "External environment", def: "Everything outside the firm that can affect its strategy and performance — the general environment and the competitive (industry) environment." },
        { term: "Opportunity", def: "An external condition the firm can take advantage of to improve performance." },
        { term: "Threat", def: "An external condition that could harm the firm’s performance if not addressed." },
        { term: "Theory of the business", def: "Peter Drucker’s label for the interrelated set of assumptions managers hold about their industry, customers, competitors, and how the firm makes money." },
        { term: "Perceptual acuity", def: "The ability to sense what is coming before the fog clears (Ram Charan) — picking up anomalies and early warning signals of threats or opportunities." }
      ],
      formulas: [
        { name: "Strategy fit check", formula: "Good strategy = Firm’s assumptions ≈ External reality", explain: "When the gap between management’s frame of reference and the actual business situation grows, a once-good strategy fails." }
      ],
      tables: [
        { title: "How high-performing CEOs sharpen perceptual acuity (Charan’s examples)",
          headers: ["Practice", "How often / who", "Why it works"],
          rows: [
            ["Informal “what’s new in the world” session", "Half a day every 8 weeks with critical people + outsiders", "Looks beyond the industry lens — trends in one industry may hit others later"],
            ["Peer CEO exchange", "4×/year with ~4 CEOs of large, <em>noncompeting</em>, diverse global firms", "Multiple perspectives; CEO returns and throws “hand grenades” to shake up thinking"],
            ["Outsiders critique strategy", "During board strategy sessions", "Tests the “hinge assumptions”; revealed a missed opportunity, not just risk"]
          ] }
      ],
      example: {
        title: "Applied case: Intel misses the AI wave",
        context: "Use the opening case to practice diagnosing a broken “theory of the business.”",
        steps: [
          "<strong>Old assumption:</strong> Controlling the whole chip process (design + manufacturing of CPUs) is a lasting competitive advantage.",
          "<strong>New bet:</strong> Contract manufacturing will let Intel catch TSMC and Samsung — but Intel underestimated its complexity and market demand.",
          "<strong>Missed external signal:</strong> AI systems need GPUs, not CPUs. Nvidia captured the demand; its stock soared while Intel’s fell.",
          "<strong>Consequence:</strong> Rising costs, layoffs, dividend cuts, takeover interest (Qualcomm), and the CEO’s forced retirement in late 2024.",
          "<strong>Diagnosis:</strong> Management’s frame of reference was out of touch with the technological segment of the environment — low perceptual acuity."
        ],
        takeaway: "Strategy must be aligned with external trends. Internal excellence (efficient manufacturing) cannot save a firm that misreads where the market is going."
      },
      examTip: "If an exam question describes a once-successful firm that collapsed, link it to <strong>outdated assumptions (theory of the business)</strong> and a lack of <strong>perceptual acuity / environmental scanning</strong>."
    },

    /* ---------------------------------------------------------------- T2 */
    {
      id: "t2", lo: "LO 2-2", short: "Scanning, Monitoring & CI",
      title: "Scanning, Monitoring, Competitive Intelligence & Forecasting",
      summary: `Firms become environmentally aware through three processes. <strong>Scanning</strong> is the wide-angle radar that looks for new changes; <strong>monitoring</strong> tracks specific trends already spotted; <strong>competitive intelligence</strong> focuses on rivals. Together they feed <strong>environmental forecasting</strong> — making plausible projections about how the environment will change — so the firm can act proactively instead of reactively.`,
      keyPoints: [
        "<strong>Environmental scanning</strong>: surveillance of the external environment to <em>predict</em> changes and <em>detect</em> changes already underway — before patterns are obvious and before competitors notice. Otherwise the firm is forced into a reactive mode.",
        "Spotting trends needs a <strong>big-picture + small-picture</strong> view: know your business and customers <em>and</em> watch what’s happening around you. Industry leaders can be barometers (e.g., P&G’s premium sales like Olay signal consumer spending).",
        "<strong>Environmental monitoring</strong>: tracks the <em>evolution</em> of trends, sequences of events, or streams of activities — to judge how dramatically they are changing the competitive landscape.",
        "Firms monitor specific indicators (e.g., Motel 6: budget-room supply and room rate vs. CPI; Pier 1: net disposable income, consumer confidence, housing starts).",
        "<strong>Competitive intelligence (CI)</strong>: defining and understanding the industry and identifying rivals’ strengths and weaknesses → avoid surprises, anticipate moves, decrease response time (e.g., banks track rivals’ loan rates; airlines change hundreds of fares daily).",
        "CI must stay <strong>ethical</strong>: United Technologies’ Code of Ethics gives five self-check questions (coercion, being where you shouldn’t, evasive techniques, misleading people, circumventing security).",
        "Caution: don’t track traditional rivals so closely that you ignore <strong>new competitors</strong> and broad changes (Drucker: noncustomers, other technologies, unserved markets) — e.g., Sleep HealthCenters.",
        "<strong>Environmental forecasting</strong>: plausible projections about the <em>direction, scope, speed, and intensity</em> of change. Danger: treating uncertainty as simply present or absent and ignoring gray areas."
      ],
      definitions: [
        { term: "Environmental scanning", def: "Surveillance of a firm’s external environment to predict environmental changes and detect changes already underway." },
        { term: "Environmental monitoring", def: "A firm’s analysis of the external environment that tracks the evolution of environmental trends, sequences of events, or streams of activities." },
        { term: "Competitive intelligence (CI)", def: "A firm’s activities of collecting and interpreting data on competitors, defining and understanding the industry, and identifying competitors’ strengths and weaknesses." },
        { term: "Environmental forecasting", def: "The development of plausible projections about the direction, scope, speed, and intensity of environmental change." },
        { term: "Reactive mode", def: "Responding to changes only after they happen (the opposite of being proactive) — what happens when a firm fails to scan." }
      ],
      formulas: [
        { name: "Exhibit 2.1 — Inputs to forecasting", formula: "Scanning + Monitoring + Competitive Intelligence → Environmental Forecasting", explain: "Forecasts then feed scenario analysis and SWOT analysis, which inform strategy." },
        { name: "Four dimensions of a forecast", formula: "Forecast = Direction + Scope + Speed + Intensity of change", explain: "Example questions: How long until a new technology reaches the market? Will social concern become legislation? Will lifestyle trends continue?" }
      ],
      visual: `
        <div class="flow">
          <div class="flow-col">
            <div class="flow-box a">Environmental Scanning<small>Wide radar: what’s new?</small></div>
            <div class="flow-box b">Environmental Monitoring<small>Track known trends</small></div>
            <div class="flow-box c">Competitive Intelligence<small>Focus on rivals</small></div>
          </div>
          <div class="flow-arrow">➜</div>
          <div class="flow-box d big">Environmental Forecasting<small>Direction · Scope · Speed · Intensity</small></div>
          <div class="flow-arrow">➜</div>
          <div class="flow-col">
            <div class="flow-box e">Scenario Analysis</div>
            <div class="flow-box e">SWOT Analysis</div>
          </div>
        </div>
        <p class="caption">Based on Exhibit 2.1 — Inputs to Forecasting</p>`,
      tables: [
        { title: "Compare the four processes",
          headers: ["Process", "Key question", "Scope", "Textbook example"],
          rows: [
            ["<strong>Scanning</strong>", "What changes are emerging or already underway?", "Broad, exploratory", "P&G premium sales (Olay) as a barometer of consumer spending"],
            ["<strong>Monitoring</strong>", "How is this known trend evolving?", "Narrow, specific indicators", "Motel 6 tracks budget-room supply and room rate vs. CPI"],
            ["<strong>Competitive intelligence</strong>", "What are rivals doing, and what are their strengths/weaknesses?", "Competitors", "Banks track rivals’ home/auto loan and CD rates; airlines adjust fares daily"],
            ["<strong>Forecasting</strong>", "Where is the environment heading, how fast, how strongly?", "Future projections", "Motel 6 predicting future budget-room supply to avoid overbuilding"]
          ] },
        { title: "Indicators executives monitor",
          headers: ["Company", "Indicators monitored"],
          rows: [
            ["Motel 6", "Number of rooms in the U.S. budget segment; difference between average daily room rate and the consumer price index (CPI)"],
            ["Pier 1 Imports", "Net disposable income (NDI), consumer confidence index, housing starts"],
            ["Johnson & Johnson (medical products)", "% of GDP spent on health care, number of active hospital beds, size and power of purchasing agents (buyer concentration)"]
          ] },
        { title: "Websites used for competitive intelligence",
          headers: ["Site", "What it reveals"],
          rows: [
            ["Quora", "Q&A site where industry insiders share technical information"],
            ["iSpionage", "The ad words companies are buying — hints of new campaigns"],
            ["YouTube", "Interviews with executives at trade shows"]
          ] },
        { title: "Ethical CI — United Technologies’ five self-check questions",
          headers: ["#", "Ask yourself…", "Red-flag example"],
          rows: [
            ["1", "Did I coerce someone to share information?", "Threatening a supplier that future business depends on sharing competitor info"],
            ["2", "Am I in a place I should not be?", "A field rep wandering outside permitted areas of a customer’s facility"],
            ["3", "Is my technique evasive?", "Sifting through trash; electronic “snooping” devices aimed at a rival’s facility"],
            ["4", "Did I mislead someone into thinking sharing was required or protected?", "Posing as a government official"],
            ["5", "Did I evade or circumvent a system meant to protect information?", "Getting around security controls"]
          ] }
      ],
      example: {
        title: "Applied case: Sleep HealthCenters ignores a new kind of competitor",
        context: "A specialized medical lab that diagnosed sleep disorders (e.g., apnea) through expensive overnight clinic stays.",
        table: { headers: ["Year", "What happened"], rows: [
          ["1997", "Founded; revenue ≈ $10 million; expands to 24+ locations"],
          ["2010", "Revenue reaches $30 million"],
          ["2011", "Wearable home monitors give the same results at ~⅓ the price (and better readings at home). Revenue falls; 20% of locations close"],
          ["2012", "Insurers decide to cover the cheaper home option → firm abruptly closes"]
        ] },
        steps: [
          "<strong>Scanning</strong> should have detected the rapid price/performance improvement of wearable monitoring devices (technological segment).",
          "<strong>Monitoring</strong> should have tracked the cost curve and insurer attitudes once the trend was spotted.",
          "<strong>CI</strong> focused only on other sleep clinics would have missed it — the threat came from a <em>new</em> type of competitor (a substitute).",
          "<strong>Forecasting</strong> the speed of change mattered: the shift happened “gradually at first and then suddenly.”"
        ],
        takeaway: "Watch noncustomers, other technologies, and unserved markets (Drucker) — not just your traditional rivals."
      },
      examTip: "Know the difference: <strong>scanning = detect</strong>, <strong>monitoring = track</strong>, <strong>CI = competitors</strong>, <strong>forecasting = project</strong>. Exams love asking which process a scenario describes."
    },

    /* ---------------------------------------------------------------- T3 */
    {
      id: "t3", lo: "LO 2-3", short: "Scenario Analysis",
      title: "Scenario Analysis (Scenario Planning)",
      summary: `Forecasts are often wrong — even experts have badly misjudged personal computers, cell phones, the Internet, and the iPhone. <strong>Scenario analysis</strong> handles this uncertainty by building several possible futures instead of betting on one prediction. Experts from different disciplines combine their views on how society, the economy, politics, and technology might evolve. It does <em>not</em> just extend past trends, which makes it especially useful in unpredictable, fast-changing industries.`,
      keyPoints: [
        "<strong>Scenario analysis</strong> is an in-depth approach to forecasting that projects several <em>possible</em> future events.",
        "It draws on many disciplines: economics, psychology, sociology, and demographics.",
        "It usually starts with participants discussing how societal trends, economics, politics, and technology may affect an issue.",
        "It does <strong>not</strong> rely on <strong>extrapolation</strong> of historical trends — it explores developments that may only be loosely connected to the past.",
        "Famous bad predictions: Ken Olsen (Digital Equipment, 1977): “no reason for individuals to have a computer in their home”; McKinsey (early 1980s) predicted &lt;1 million U.S. cell users by 2000 — actual ≈ 100 million.",
        "Jason Zweig (WSJ): “Humans don’t want accuracy; they want assurance.” Kenneth Arrow’s weather-forecast story: the general knew forecasts were no good but “needs them for planning purposes.”",
        "Typical method: pick <strong>two key uncertain variables</strong> → build a <strong>2×2 matrix</strong> of four futures → plan a strategic response for each (PPG Industries)."
      ],
      definitions: [
        { term: "Scenario analysis", def: "An in-depth approach to environmental forecasting that involves experts’ detailed assessments of societal trends, economics, politics, technology, or other dimensions of the external environment to project several possible future events." },
        { term: "Extrapolation", def: "Projecting the future by simply extending past trends forward — scenario analysis deliberately avoids relying on this." },
        { term: "Key uncertainty (driving variable)", def: "A factor that strongly affects the firm but whose future direction is unclear (for PPG: energy cost and emerging-market growth)." }
      ],
      formulas: [
        { name: "Scenario matrix", formula: "2 key uncertainties × 2 possible states each = 4 scenarios", explain: "Best case, worst case, and two mixed cases — each gets its own strategic response." }
      ],
      visual: `
        <div class="matrix2x2">
          <div class="mx-ylabel">Cost of energy</div>
          <div class="mx-grid">
            <div class="mx-head"></div><div class="mx-head">Growth in emerging markets: <strong>fast & strong</strong></div><div class="mx-head">Growth: <strong>weak & slow</strong></div>
            <div class="mx-side">Moderate & stable</div>
            <div class="mx-cell good"><b>Best case</b>Success depends on having the <em>resources to pursue new opportunities</em>.</div>
            <div class="mx-cell mid"><b>Mixed #2</b>Most viable: <em>capture market share with new products</em>.</div>
            <div class="mx-side">High / volatile</div>
            <div class="mx-cell mid"><b>Mixed #1</b>Success depends on <em>more efficient processes</em>.</div>
            <div class="mx-cell bad"><b>Worst case</b>Calls for a <em>complete change in strategic direction</em>.</div>
          </div>
        </div>
        <p class="caption">PPG Industries’ four scenarios (paints, coatings, glass — energy-intensive manufacturing)</p>`,
      tables: [
        { title: "Forecasting vs. scenario analysis",
          headers: ["", "Traditional forecasting", "Scenario analysis"],
          rows: [
            ["Output", "One “most likely” projection", "Several plausible futures"],
            ["Basis", "Often extrapolates historical trends", "Explores developments only loosely tied to the past"],
            ["Who", "Often analysts/specialists", "Experts from many disciplines"],
            ["Best for", "Stable, predictable industries", "Industries with unpredictability and change"],
            ["Risk", "Underestimating uncertainty (seeing it as present/absent)", "Takes more time and judgment"]
          ] },
        { title: "Famous (wrong) predictions",
          headers: ["Year", "Prediction", "Who"],
          rows: [
            ["1977", "“There is no reason for individuals to have a computer in their home.”", "Ken Olsen, Digital Equipment"],
            ["1981", "“Cellular phones will absolutely not replace local wire systems.”", "Marty Cooper, inventor"],
            ["1995", "The Internet will “catastrophically collapse” in 1996.", "Robert Metcalfe, 3Com founder"],
            ["1997", "“Apple is already dead.”", "Nathan Myhrvold, former Microsoft CTO"],
            ["2005", "“There’s just not that many videos I want to watch.”", "Steve Chen, YouTube co-founder"],
            ["2007", "“No chance that the iPhone is going to get significant market share.”", "Steve Ballmer, Microsoft"]
          ] }
      ],
      example: {
        title: "Worked example: PPG Industries’ scenario plan",
        context: "PPG (Pittsburgh; paints, coatings, chemicals, glass, fiberglass) has paid dividends every year since 1899. Its operations are energy-intensive and it seeks growth abroad.",
        steps: [
          "<strong>Step 1 — Choose two key uncertainties:</strong> (a) the cost of energy, (b) the extent of growth opportunity in emerging markets.",
          "<strong>Step 2 — Define two states for each:</strong> energy = moderate & stable vs. high/volatile; growth = fast & strong vs. weak & slow.",
          "<strong>Step 3 — Build four scenarios</strong> (see the 2×2 matrix above).",
          "<strong>Step 4 — Plan a response for each:</strong> Best → have resources to pursue new opportunities. Worst → complete change in strategic direction. High growth + volatile energy → more efficient processes. Stable energy + weak growth → capture market share with new products.",
          "<strong>Step 5 — Watch the signposts:</strong> keep monitoring energy prices and emerging-market data to see which scenario is unfolding."
        ],
        takeaway: "Scenario planning doesn’t try to predict the one right future — it prepares the firm to respond quickly to whichever future arrives."
      },
      examTip: "Remember the phrase <strong>“does not rely on extrapolation of historical trends.”</strong> If asked why scenario planning suits unpredictable industries, mention multiple futures, multidisciplinary experts, and readiness to respond."
    },

    /* ---------------------------------------------------------------- T4 */
    {
      id: "t4", lo: "LO 2-3", short: "SWOT Analysis",
      title: "SWOT Analysis",
      summary: `<strong>SWOT</strong> (Strengths, Weaknesses, Opportunities, Threats) is one of the most basic tools for analyzing a firm and its industry. Strengths and weaknesses are <strong>internal</strong> (inside the firm, relative to competitors); opportunities and threats are <strong>external</strong> (in the general or competitive environment). It provides the “raw material” — a basic list of conditions — that helps a firm build a strategy matching its internal capabilities to its environment. Analysis matters, but so do intuition and judgment.`,
      keyPoints: [
        "An <strong>industry</strong> is a set of firms that produce similar products or services, sell to similar customers, and use similar methods of production.",
        "<strong>S & W = internal</strong>: where the firm excels (strengths) or lags relative to competitors (weaknesses).",
        "<strong>O & T = external</strong>: conditions in the general <em>or</em> competitive environment. The same trend can be an opportunity for one firm and a threat for another (fitness trend: threat to tobacco, opportunity for health clubs).",
        "Strategy should: <strong>build on strengths</strong>, <strong>remedy or work around weaknesses</strong>, <strong>take advantage of opportunities</strong>, and <strong>protect against threats</strong>.",
        "Why SWOT is popular: (1) forces managers to consider internal and external factors together; (2) emphasis on O & T makes firms proactive; (3) raises awareness of strategy as a match between environment and internal S & W; (4) conceptually simple without sacrificing rigor.",
        "Intuition & judgment still matter: Steve Jobs did no market research for the iPad — “It isn’t the consumers’ job to know what they want” — relying on “connecting the dots.”",
        "SWOT applies to individuals too: evaluate your career strengths, weaknesses, opportunities, and threats."
      ],
      definitions: [
        { term: "SWOT analysis", def: "A framework for analyzing a company’s internal and external environments; stands for strengths, weaknesses, opportunities, and threats." },
        { term: "Industry", def: "A group of firms that produce similar goods or services, sell to similar customers, and use similar methods of production." },
        { term: "Internal factors", def: "Conditions inside the firm — its strengths and weaknesses relative to competitors." },
        { term: "External factors", def: "Conditions outside the firm — opportunities and threats in the general or competitive environment." }
      ],
      formulas: [
        { name: "SWOT logic", formula: "Strategy = Build on S + Fix/avoid W + Exploit O + Defend vs. T", explain: "SWOT itself is a list (“raw material”); the strategy comes from matching the internal items to the external ones." }
      ],
      visual: `
        <div class="swot">
          <div class="swot-label top-left">Helpful</div><div class="swot-label top-right">Harmful</div>
          <div class="swot-cell s"><b>S — Strengths</b><small>Internal · where the firm excels</small></div>
          <div class="swot-cell w"><b>W — Weaknesses</b><small>Internal · where it lacks vs. rivals</small></div>
          <div class="swot-cell o"><b>O — Opportunities</b><small>External · general or competitive env.</small></div>
          <div class="swot-cell t"><b>T — Threats</b><small>External · general or competitive env.</small></div>
        </div>`,
      tables: [
        { title: "Going further (optional): turning SWOT into strategy (TOWS)",
          caption: "Not required by the chapter text, but a common way professors ask you to <em>use</em> a SWOT.",
          headers: ["", "Opportunities", "Threats"],
          rows: [
            ["<strong>Strengths</strong>", "<strong>S-O:</strong> use strengths to seize opportunities", "<strong>S-T:</strong> use strengths to defend against threats"],
            ["<strong>Weaknesses</strong>", "<strong>W-O:</strong> fix weaknesses by exploiting opportunities", "<strong>W-T:</strong> minimize weaknesses and avoid threats"]
          ] }
      ],
      example: {
        title: "Worked example: A SWOT for Apple using facts from this chapter",
        table: { headers: ["Strengths (internal)", "Weaknesses (internal)", "Opportunities (external)", "Threats (external)"], rows: [
          ["Reputation for <strong>data privacy</strong> (App Tracking Transparency; only ~4% of users allow tracking)", "Ambitious <strong>car project ended abruptly</strong> due to lack of clear goals and direction", "Customers increasingly concerned about privacy; regulations (EU GDPR 2018, California CCPA 2020)", "Tariffs and trade wars between major economies (global/political segments)"],
          ["Apple Watch <strong>cleared by FDA</strong> as a medical device (can take an ECG)", "", "<strong>Physiolytics</strong> & wearable medical monitoring; an aging population", "Rivals copying features; fast technological change (“technology moves faster than management”)"]
        ] },
        steps: [
          "<strong>S-O move:</strong> Use the privacy reputation and FDA-cleared Watch to expand health services for privacy-conscious and older customers.",
          "<strong>W-O lesson:</strong> Set clear goals before entering new markets (avoid repeating the car-project mistake).",
          "<strong>S-T move:</strong> A trusted brand helps defend against copycats."
        ],
        takeaway: "Always keep S/W internal and O/T external — mixing them up is the #1 SWOT mistake on exams."
      },
      examTip: "Classic trick question: “A competitor launches a new product” is an <strong>external threat</strong>, not a weakness. “Our outdated IT system” is an <strong>internal weakness</strong>, not a threat."
    },

    /* ---------------------------------------------------------------- T5 */
    {
      id: "t5", lo: "LO 2-4", short: "The General Environment",
      title: "The General Environment: Six Segments",
      summary: `The <strong>general environment</strong> consists of broad factors outside the industry — usually beyond a firm’s control — that can dramatically affect strategy. The textbook divides it into six segments: <strong>demographic, sociocultural, political/legal, technological, economic, and global</strong>. The same trend can help one industry and hurt another, and the segments are interrelated (a change in one often triggers change in another). Managers must assess how each trend affects <em>their</em> industry specifically.`,
      keyPoints: [
        "Six segments — mnemonic <strong>“Don’t Spend Profits Too Early, Genius”</strong>: <strong>D</strong>emographic, <strong>S</strong>ociocultural, <strong>P</strong>olitical/legal, <strong>T</strong>echnological, <strong>E</strong>conomic, <strong>G</strong>lobal.",
        "<strong>Demographic</strong> = most easily understood and quantifiable; e.g., adults 55+ will be 24% of the U.S. workforce by 2033 (vs. 15% in 2003); 73% of pre-retirees 50+ expect to work in retirement.",
        "<strong>Sociocultural</strong> = values, beliefs, lifestyles; e.g., women in the workforce — 1.3 million women-owned U.S. firms (≈22% of employer firms), $2.1 trillion revenue, 11.4 million employees (2022).",
        "<strong>Political/legal</strong> = laws, regulation, taxes; e.g., Sarbanes-Oxley (2002) raised accountability of auditors/executives/lawyers; H-1B visa cap of 65,000 (+20,000 for U.S. master’s grads) vs. 483,927 petitions in 2023.",
        "<strong>Technological</strong> = innovation & knowledge; e.g., nanotechnology, physiolytics (wearables + data feedback), data “more valuable than oil,” but privacy trends threaten data-based business models.",
        "<strong>Economic</strong> = interest rates, unemployment, CPI, GDP, net disposable income, stock markets (Dow Jones Industrial Average, 30 large firms). Rate hikes hurt home construction but barely affect groceries/prescription drugs.",
        "<strong>Global</strong> = currency exchange rates, global trade, emergence of China/India, trade blocs (USMCA, EU, ASEAN), GATT. Offers larger markets and production factors but also political, social, economic risks.",
        "<strong>Segments are related</strong>: aging population (demographic) → tax policy for benefits (economic); IT productivity (technological) → lower inflation (economic). Effects <strong>vary across industries</strong> (drug-import law: good for drugstores, bad for U.S. drug makers)."
      ],
      definitions: [
        { term: "General environment", def: "Factors external to an industry, and usually beyond a firm’s control, that affect a firm’s strategy." },
        { term: "Demographic segment", def: "Genetic and observable characteristics of a population, including levels of health, education, age, gender, race, ethnicity, income, and geographic distribution." },
        { term: "Sociocultural segment", def: "The values, beliefs, and lifestyles of a society." },
        { term: "Political/legal segment", def: "How a society creates and exercises power, including rules, laws, and taxation policies." },
        { term: "Technological segment", def: "Innovation and the state of knowledge in industrial engineering, applied sciences, and pure science; and their interaction with society." },
        { term: "Economic segment", def: "Characteristics of the economy, including national income and monetary conditions." },
        { term: "Global segment", def: "Influences from foreign countries, including foreign market opportunities, foreign-based competition, and expanded capital markets." },
        { term: "Nanotechnology", def: "Science at one-billionth of a meter (≈10 hydrogen atoms in a row), where materials display startling new properties." },
        { term: "Physiolytics", def: "Linking wearable computing devices with data analysis and quantified feedback to improve performance (e.g., Nike+ shoe sensors, Apple Watch ECG)." },
        { term: "Tariff", def: "A tax on imported goods; raises the price of foreign products to protect domestic industries." }
      ],
      formulas: [
        { name: "Mnemonic", formula: "D · S · P · T · E · G", explain: "“Don’t Spend Profits Too Early, Genius.” (Many courses call a similar list PESTEL; this textbook uses these six segments.)" },
        { name: "Trend impact rule", formula: "Same trend → (+) for some industries, (0) for others, (−) for others", explain: "Never say a trend is simply “good” or “bad” — specify which industry." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-grid3">
            <div class="exb-node p"><b>1. Demographic</b><small>Age, income, location, ethnicity</small></div>
            <div class="exb-node t"><b>2. Sociocultural</b><small>Values, lifestyles, health &amp; work norms</small></div>
            <div class="exb-node a"><b>3. Political / Legal</b><small>Laws, regulations, taxes, tariffs</small></div>
            <div class="exb-node a"><b>4. Technological</b><small>AI, biotech, R&amp;D, digital disruption</small></div>
            <div class="exb-node p"><b>5. Economic</b><small>Interest rates, inflation, GDP, jobs</small></div>
            <div class="exb-node t"><b>6. Global</b><small>Exchange rates, emerging markets, geopolitics</small></div>
          </div>
          <div class="exb-org-line">↓ All 6 General Environment segments shape ↓</div>
          <div class="exb-node solid" style="max-width:460px;margin:0 auto"><b>Competitive Environment (Five Forces) → The Firm</b><small>Same macro trend can be (+), (0), or (−) depending on the industry</small></div>
        </div>
        <p class="caption">Exhibit 2.2 — Six Segments of the General Environment (PESTEL / D-S-P-T-E-G) Surrounding the Firm</p>`,
      tables: [
        { title: "The six segments at a glance (Exhibit 2.2 + text examples)",
          headers: ["Segment", "What it covers", "Key trends & events (Exhibit 2.2)"],
          rows: [
            ["<strong>Demographic</strong>", "Population characteristics (age, ethnicity, income, location)", "Aging population; rising affluence; changing ethnic composition; geographic distribution of population; greater disparities in income levels"],
            ["<strong>Sociocultural</strong>", "Values, beliefs, lifestyles", "More women in the workforce; increase in temporary workers; greater concern for health & fitness; greater concern for environment; postponement of having children"],
            ["<strong>Political/Legal</strong>", "Laws, regulation, taxation, power", "Tort reform; Americans with Disabilities Act (ADA); deregulation of utilities; Sarbanes-Oxley (2002) & Dodd-Frank (2010); Affordable Care Act; Glass-Steagall repeal (1999); minimum wage"],
            ["<strong>Technological</strong>", "Innovation and state of knowledge", "Genetic engineering; 3D printing; pollution/global warming; Artificial Intelligence; nanotechnology; big data analytics"],
            ["<strong>Economic</strong>", "National income and monetary conditions", "Interest rates; unemployment rates; consumer price index; trends in GDP; stock market valuations; national debt"],
            ["<strong>Global</strong>", "Foreign influences", "Changes in global trade; currency exchange rates; emergence of Indian & Chinese economies; trade blocs (USMCA, EU, ASEAN); influence of WTO, UN, World Bank; terrorism risk"]
          ] },
        { title: "Exhibit 2.3 — Same trend, different industries",
          headers: ["Segment", "Trend / event", "Industry", "Impact"],
          rows: [
            ["Demographic", "Aging population", "Health care", "<span class='pos'>Positive</span>"],
            ["", "", "Baby products", "<span class='neg'>Negative</span>"],
            ["", "Rising affluence", "Brokerage services", "<span class='pos'>Positive</span>"],
            ["", "", "Fast foods", "<span class='neg'>Negative</span>"],
            ["", "", "Upscale pets & supplies", "<span class='pos'>Positive</span>"],
            ["Sociocultural", "More women in the workforce", "Business clothing", "<span class='pos'>Positive</span>"],
            ["", "", "Basic food staples", "<span class='neg'>Negative</span>"],
            ["", "Greater concern for health & fitness", "Home exercise equipment", "<span class='pos'>Positive</span>"],
            ["", "", "Meat products", "<span class='neg'>Negative</span>"],
            ["Political/legal", "Tort reform", "Legal services", "<span class='neg'>Negative</span>"],
            ["", "", "Auto manufacturing", "<span class='pos'>Positive</span>"],
            ["", "Americans with Disabilities Act", "Retail", "<span class='neg'>Negative</span>"],
            ["", "", "Elevator, escalator & ramp makers", "<span class='pos'>Positive</span>"],
            ["Technological", "Genetic engineering", "Pharmaceutical", "<span class='pos'>Positive</span>"],
            ["", "", "Publishing", "<span class='neu'>Neutral</span>"],
            ["", "Pollution / global warming", "Engineering services", "<span class='pos'>Positive</span>"],
            ["", "", "Petroleum", "<span class='neg'>Negative</span>"],
            ["Economic", "Interest rate decreases", "Residential construction", "<span class='pos'>Positive</span>"],
            ["", "", "Most common grocery products", "<span class='neu'>Neutral</span>"],
            ["Global", "Increasing global trade", "Shipping", "<span class='pos'>Positive</span>"],
            ["", "", "Personal service", "<span class='neu'>Neutral</span>"]
          ] },
        { title: "Dominic Barton (McKinsey): four challenges worrying CEOs",
          headers: ["Challenge", "Related segment"],
          rows: [
            ["Geopolitical tensions replacing decades of political stability", "Political/legal, Global"],
            ["Technology moving several times faster than management", "Technological"],
            ["Cybersecurity — protecting computer systems and networks", "Technological, Political/legal"],
            ["Shifting economic power: 2+ billion new middle-class customers in 15 years, many in Asia & Africa", "Economic, Demographic, Global"]
          ] }
      ],
      deepDive: `
        <h4>Strategy Spotlight 2.1 — Politics start green trade wars (Political/Legal + Global)</h4>
        <p>The U.S. and EU use economic policy to build “green” industries like electric vehicles (EVs). Tariffs raise the price of imported EVs so domestic ones look more attractive.</p>
        <table class="mini"><thead><tr><th>Who</th><th>Tariff on Chinese products</th></tr></thead><tbody>
          <tr><td>EU</td><td>Up to <strong>45%</strong> on EVs (to counter “injurious” Chinese subsidies)</td></tr>
          <tr><td>U.S. (Biden)</td><td><strong>100%</strong> EVs · <strong>50%</strong> solar cells · <strong>25%</strong> EV lithium-ion batteries</td></tr>
        </tbody></table>
        <p><strong>Pros:</strong> breathing room for domestic producers. <strong>Cons:</strong> retaliation/trade wars, higher short-term costs (e.g., Ford), and less pressure to innovate — executives may lobby for tariffs instead of competing. Companies also act on environmental concerns directly (Starbucks strawless lid ≈ 1 billion fewer straws/year; Burger King biodegradable straws; Hyatt straws only on request).</p>
        <h4>Strategy Spotlight 2.2 — Data privacy as competitive advantage at Apple (Technological + Sociocultural)</h4>
        <p>Apple turned a sociocultural trend (privacy concern) into an advantage: Safari blocks third-party <strong>cookies</strong> (tiny text files that let ad networks like Google Ads track users); iOS <strong>App Tracking Transparency</strong> asks permission before apps track you. Tim Cook calls privacy a “fundamental human right.” Only <strong>4%</strong> of iPhone users allow tracking — a threat to data-hungry apps like Facebook and Instagram, and a proactive response to GDPR (2018) and CCPA (2020).</p>`,
      example: {
        title: "Applied case: How one trend ripples through several segments — EV tariffs",
        steps: [
          "<strong>Political/legal:</strong> Governments impose tariffs (EU up to 45%, U.S. 100% on Chinese EVs) and subsidize domestic EV production.",
          "<strong>Global:</strong> China may retaliate → trade wars; exchange of goods across borders shrinks.",
          "<strong>Economic:</strong> Imported EVs cost more; domestic automakers like Ford face higher short-term costs (EV losses topped $100,000 per car at one point).",
          "<strong>Technological:</strong> Less foreign competition may slow domestic innovation if firms lobby instead of innovate.",
          "<strong>Sociocultural:</strong> Concern for the environment drives demand for green products in the first place.",
          "<strong>Industry impact varies:</strong> positive for protected domestic EV makers in the short run; negative for Chinese exporters and for consumers who face higher prices."
        ],
        takeaway: "Segments interact. A good answer traces how a trend in one segment creates effects in others, and states which industries win or lose."
      },
      examTip: "For “describe a change in one segment for an industry that interests you,” use this structure: <strong>Segment → Specific trend → Impact on industry (+/0/−) → Strategic response.</strong>"
    },

    /* ---------------------------------------------------------------- T6 */
    {
      id: "t6", lo: "LO 2-4", short: "AI: A Fundamental Shift",
      title: "Artificial Intelligence: A Fundamental Shift in the External Environment",
      summary: `<strong>Artificial intelligence (AI)</strong> is digital technology that can simulate human-like thinking, learning, and problem-solving. It powers products (Alexa, Tesla Autopilot, robo-advisors), changes customer behavior (social media), and reshapes business models through personalization (a form of differentiation) and efficiency (a better cost position). <strong>Generative AI</strong> (like ChatGPT) creates text, audio, and video and could add over $4 trillion to the global economy. AI runs on data, so firms in the <strong>digital economy</strong> are best positioned — and executives now build strategy <em>with</em> AI, not just <em>for</em> AI.`,
      keyPoints: [
        "AI applications: speech recognition (Amazon Alexa), autonomous driving (Tesla Autopilot), investment management (robo-advisors like Wealthfront).",
        "AI is used to <strong>influence customer behavior</strong> (Facebook) — with unintended consequences: misinformation, polarization, cyberbullying (especially for young users).",
        "<strong>GenAI</strong>: McKinsey estimates AI could add <strong>$4+ trillion</strong> to the global economy and raise productivity by up to <strong>40%</strong>. Andrew Ng calls AI the “<strong>new electricity</strong>.”",
        "AI reshapes business models two ways: <strong>personalized services (differentiation)</strong> and <strong>operational efficiency (cost position)</strong>.",
        "<strong>Healthcare</strong> is disrupted because of abundant data (health records, wearables, imaging) and high inefficiency — e.g., AI detecting tumors in scans, drug discovery.",
        "Functional areas: marketing copy (Copy.ai), smarter 24/7 chatbots; <strong>Concentrix</strong> agents in the Philippines handle ~30 calls by lunchtime with AI vs. a full 8-hour shift without; 80%+ of Philippine customer-service workers use AI.",
        "AI’s foundation is <strong>data analytics (“Big Data”)</strong>, fueled by the <strong>Digital Economy</strong>. Firms lacking digital assets may need to digitize first.",
        "In the corner office: AI helps define <strong>KPIs</strong> and solve open-ended strategic problems — executives create a strategy <strong>with</strong> AI, not just a strategy <strong>for</strong> AI. Adoption needs trust, education, pilot programs, feedback loops (Samar Khan, TripAI)."
      ],
      definitions: [
        { term: "Artificial intelligence (AI)", def: "Digital technology and machines that can simulate human-like thinking, learning, and problem-solving." },
        { term: "Generative AI (GenAI)", def: "A form of AI (e.g., ChatGPT) that creates new text, audio, and video with unprecedented efficiency and accuracy." },
        { term: "Data analytics (Big Data)", def: "The process of examining large data sets to uncover patterns and insights; the basis for training AI." },
        { term: "Digital Economy", def: "Economic activity organized through digital computing technologies and online interactions, which lets firms collect large data sets on customers, suppliers, and employees." },
        { term: "Predictive machine learning", def: "A form of AI that learns from past behavior to predict future preferences (e.g., TikTok predicting which videos you’ll like)." },
        { term: "Key performance indicator (KPI)", def: "A measurable metric executives monitor to track progress toward strategic goals; AI increasingly helps define and optimize KPIs." },
        { term: "Large language model (LLM)", def: "An AI model trained on massive amounts of text that powers GenAI tools and AI agents." }
      ],
      formulas: [
        { name: "AI value chain", formula: "Digital Economy → Data (Big Data) → AI models → Personalization + Efficiency → Competitive advantage", explain: "No data, no AI: firms without digital assets must invest in digitizing." },
        { name: "Two ways AI creates advantage", formula: "AI = Differentiation (personalized services) + Lower cost (operational efficiency)", explain: "Links directly to the business-level strategies you’ll study later." }
      ],
      tables: [
        { title: "Where AI is changing business",
          headers: ["Area", "Example from the text", "Effect"],
          rows: [
            ["Products", "Alexa, Tesla Autopilot, Wealthfront robo-advisors", "New AI-powered offerings"],
            ["Customer behavior", "Facebook, TikTok feeds", "Shapes purchasing, information use, socializing"],
            ["Healthcare", "Radiology image analysis, drug discovery", "Faster, sometimes better diagnosis; efficiency"],
            ["Marketing", "Copy.ai generates marketing copy & social posts", "Faster content production"],
            ["Customer service", "Concentrix (100,000 workers in the Philippines)", "Same calls done by lunchtime instead of full shift"],
            ["Supply chain", "Walmart demand forecasting (Spotlight 2.4)", "Lower inventory costs, less supplier power"],
            ["Top management", "AI-defined KPIs, strategic problem-solving", "Strategy made <em>with</em> AI"],
            ["Sustainability", "TripAI: emissions tracking, fuel optimization, fewer contrails", "Greener, cheaper operations in aviation"]
          ] },
        { title: "Insights from Executives 2.1 — Samar Khan (TripAI Technologies)",
          headers: ["Question", "His key message"],
          rows: [
            ["AI & strategic decisions", "Real-time data + predictive analytics → informed decisions, anticipate risks (iAviaSafe analyzes flight & maintenance data)"],
            ["AI & carbon-intensive industries", "Cut emissions, optimize fuel, AI flight planning reduces contrails, sustainable aviation fuel (SAF) adoption"],
            ["Making adoption easier", "Trust, education, collaboration; clear communication; pilot programs with measurable outcomes; feedback loops; training"],
            ["Building usable AI", "User-centric: balance sophistication with simplicity; keep refining with user feedback"],
            ["Future", "GenAI, AI agents, LLMs → automation, efficiency, personalization, new jobs"]
          ] }
      ],
      example: {
        title: "Applied case: Strategy Spotlight 2.3 — AI powers TikTok",
        context: "In 2024, TikTok was downloaded almost 1 billion times and had about 1.8 billion monthly active users. Google (YouTube Shorts) and Facebook (Instagram Reels) copied it.",
        steps: [
          "<strong>Source of advantage:</strong> Not just short videos — <strong>predictive machine learning</strong> predicts what users will like (sometimes before they know it) from likes, interactions, and searches.",
          "<strong>New revenue:</strong> ByteDance sells its AI tech to other firms — competing with Amazon and Microsoft and hedging against TikTok’s popularity plateauing.",
          "<strong>Political/legal threat:</strong> National-security and data-privacy concerns → a 2025 U.S. Supreme Court case upheld a ban enacted by Congress.",
          "<strong>Sociocultural threat:</strong> Accusations of social-media addiction (“dopamine hit”); TikTok responded with videos encouraging users to take a break.",
          "<strong>Competitive threat:</strong> Imitation by Google and Facebook (rivalry)."
        ],
        takeaway: "AI can be a powerful source of competitive advantage, but it also creates stakeholder, legal, and ethical challenges that are part of the external environment."
      },
      examTip: "Remember the chain <strong>Digital Economy → Data analytics → AI</strong>, and the two business-model effects: <strong>personalization (differentiation)</strong> and <strong>efficiency (cost)</strong>."
    },

    /* ---------------------------------------------------------------- T7 */
    {
      id: "t7", lo: "LO 2-5", short: "Five Forces & New Entrants",
      title: "Porter’s Five Forces & the Threat of New Entrants",
      summary: `The <strong>competitive environment</strong> (also called the task or industry environment) includes competitors (existing and potential), customers, and suppliers. Michael Porter’s <strong>five forces model</strong> is the most widely used tool for analyzing it: the stronger the forces, the lower the industry’s profit potential. The first force, the <strong>threat of new entrants</strong>, is the chance that newcomers will erode incumbents’ profits — it is low when <strong>barriers to entry</strong> are high and/or newcomers expect sharp retaliation.`,
      keyPoints: [
        "Five forces: (1) threat of new entrants, (2) bargaining power of buyers, (3) bargaining power of suppliers, (4) threat of substitutes, (5) intensity of rivalry. Together they determine an industry’s <strong>profit potential</strong>.",
        "Why managers use it: decide whether to <strong>exit</strong> an industry, justify <strong>increasing or decreasing resource commitments</strong>, and find ways to <strong>improve the firm’s position</strong> against each force.",
        "Potential competitors include a supplier considering <strong>forward integration</strong> (automaker buying a rental-car company) or a firm from another industry with a more efficient technology.",
        "Hotel example: Airbnb offers more rooms than Marriott; online travel agencies take a hefty cut; price-comparison sites limit rate increases; 2018 supply outpaced demand.",
        "Threat of entry depends on <strong>barriers to entry</strong> + <strong>expected retaliation</strong> from incumbents.",
        "Six barriers: <strong>economies of scale, product differentiation, capital requirements, switching costs, access to distribution channels, cost disadvantages independent of scale</strong> (proprietary products, favorable access to raw materials, government subsidies, favorable government policies).",
        "Managers often <strong>overestimate</strong> entry barriers: in the “era of <strong>Lego Innovation</strong>” (Geoff Colvin), newcomers combine widely available components and software (MIT Media Lab robots powered by Android phones)."
      ],
      definitions: [
        { term: "Competitive environment", def: "Factors that pertain to an industry and affect a firm’s strategies — competitors (existing or potential), customers, and suppliers. Also called the task or industry environment." },
        { term: "Porter’s five forces model", def: "A tool for examining the industry-level competitive environment, especially the ability of firms in that industry to set prices and minimize costs." },
        { term: "Threat of new entrants", def: "The possibility that the profits of established firms in the industry may be eroded by new competitors." },
        { term: "Barriers to entry", def: "Conditions that make it difficult or costly for new firms to enter an industry." },
        { term: "Economies of scale", def: "Decreases in cost per unit as absolute output per period increases (spreading production costs over more units)." },
        { term: "Product differentiation", def: "The degree to which a product has strong brand identification and customer loyalty — forces entrants to spend heavily to overcome loyalty." },
        { term: "Capital requirements", def: "The need to invest large financial resources to compete — especially risky or unrecoverable up-front advertising or R&D." },
        { term: "Switching cost", def: "One-time costs that a buyer faces when switching from one supplier to another." },
        { term: "Access to distribution channels", def: "A barrier created by the entrant’s need to secure shelf space or distribution for its product." },
        { term: "Cost disadvantages independent of scale", def: "Incumbent advantages not related to size: proprietary products, favorable access to raw materials, government subsidies, favorable government policies." },
        { term: "Forward integration", def: "A firm moving downstream toward its customers (e.g., a supplier starting to do what its buyers do)." },
        { term: "Lego Innovation", def: "Creating valuable new products by imaginatively combining widely available components and software — lowers entry barriers." }
      ],
      formulas: [
        { name: "Industry profit potential", formula: "Stronger forces ⇒ Lower average industry profitability", explain: "Each strong force takes away part of the value the industry creates." },
        { name: "Threat of entry", formula: "Threat of entry = f(Entry barriers ↓, Expected retaliation ↓)", explain: "High barriers and/or expected sharp retaliation ⇒ LOW threat of entry." },
        { name: "Economies of scale (average cost)", formula: "Average cost per unit = (Total fixed costs ÷ Units produced) + Variable cost per unit", explain: "As volume rises, fixed costs are spread over more units, so cost per unit falls." }
      ],
      visual: `
        <div class="fiveforces">
          <div class="ff top">Threat of New Entrants</div>
          <div class="ff left">Bargaining Power of Suppliers</div>
          <div class="ff center">Rivalry Among Existing Competitors</div>
          <div class="ff right">Bargaining Power of Buyers</div>
          <div class="ff bottom">Threat of Substitute Products & Services</div>
          <span class="ffa a1">⬇</span><span class="ffa a2">➡</span><span class="ffa a3">⬅</span><span class="ffa a4">⬆</span>
        </div>
        <p class="caption">Exhibit 2.4 — Porter’s Five Forces Model of Industry Competition</p>`,
      tables: [
        { title: "The six barriers to entry",
          headers: ["Barrier", "How it deters entry", "Quick example"],
          rows: [
            ["Economies of scale", "Entrant must come in at large scale (risk retaliation) or small scale (cost disadvantage) — both undesirable", "Auto or steel manufacturing"],
            ["Product differentiation", "Entrant must spend heavily to overcome brand loyalty", "Coca-Cola, Apple"],
            ["Capital requirements", "Large, risky, unrecoverable up-front investment (ads, R&D)", "Pharmaceuticals, airlines"],
            ["Switching costs", "Buyers face one-time costs to switch suppliers", "Enterprise software, phone ecosystems"],
            ["Access to distribution channels", "Entrant must win shelf space/distribution", "New snack brand getting into supermarkets"],
            ["Cost disadvantages independent of scale", "Proprietary products, raw-material access, subsidies, favorable policies", "Patented drug; mine owner"]
          ] },
        { title: "Exhibit 2.5 (part) — Threat of new entrants is HIGH when…",
          headers: ["Factor", "Level"],
          rows: [
            ["Economies of scale are", "<span class='lo'>Low</span>"],
            ["Product differentiation is", "<span class='lo'>Low</span>"],
            ["Capital requirements are", "<span class='lo'>Low</span>"],
            ["Switching costs are", "<span class='lo'>Low</span>"],
            ["Incumbent’s control of distribution channels is", "<span class='lo'>Low</span>"],
            ["Incumbent’s proprietary knowledge is", "<span class='lo'>Low</span>"],
            ["Incumbent’s access to raw materials is", "<span class='lo'>Low</span>"],
            ["Incumbent’s access to government subsidies is", "<span class='lo'>Low</span>"]
          ] }
      ],
      example: {
        title: "Worked example: Why economies of scale scare off entrants",
        context: "Making electric scooters requires a factory with fixed costs of $10,000,000 per year. Each scooter costs $50 in materials and labor (variable cost).",
        table: { headers: ["Firm", "Units/year", "Fixed cost per unit", "Variable cost", "Average cost per unit"], rows: [
          ["Incumbent", "1,000,000", "$10,000,000 ÷ 1,000,000 = $10", "$50", "<strong>$60</strong>"],
          ["Small entrant", "100,000", "$10,000,000 ÷ 100,000 = $100", "$50", "<strong>$150</strong>"]
        ] },
        steps: [
          "If the market price is $90, the incumbent earns $30 per unit; the small entrant <strong>loses $60</strong> per unit.",
          "Option A — enter at large scale: needs massive capital and invites <strong>sharp retaliation</strong> (price cuts) from the incumbent.",
          "Option B — enter small: accept a <strong>cost disadvantage</strong>.",
          "Both options are undesirable ⇒ economies of scale are a strong barrier ⇒ <strong>threat of new entrants is low</strong>."
        ],
        takeaway: "When economies of scale are HIGH, the threat of entry is LOW (and vice versa). The same inverse logic applies to every entry barrier."
      },
      examTip: "Watch the direction: every entry barrier works <strong>inversely</strong>. High barriers ⇒ <strong>low</strong> threat of entry. In Exhibit 2.5, every row for “threat of new entrants is high” is <strong>Low</strong>."
    },

    /* ---------------------------------------------------------------- T8 */
    {
      id: "t8", lo: "LO 2-5", short: "Buyer & Supplier Power",
      title: "Bargaining Power of Buyers & Suppliers",
      summary: `<strong>Buyers</strong> squeeze an industry by forcing prices down, demanding higher quality or more service, and playing competitors against each other. <strong>Suppliers</strong> squeeze an industry by raising prices or lowering the quality of what they sell. The conditions that make each powerful are mirror images: concentration, few alternatives, switching costs, importance of the product, and a credible threat to integrate (backward for buyers, forward for suppliers). Firms can shift the balance — e.g., by aggregating buyers or using AI to reduce dependence on suppliers.`,
      keyPoints: [
        "<strong>Buyer group is powerful when:</strong> (1) it is concentrated or buys large volumes relative to seller sales; (2) products are standard/undifferentiated; (3) it faces few switching costs; (4) it earns low profits; (5) it poses a credible threat of <strong>backward integration</strong>; (6) the industry’s product is unimportant to the quality of the buyer’s products.",
        "Large-volume buyers are especially powerful in industries with <strong>high fixed costs</strong> (e.g., steel).",
        "Third parties can increase buyer power: <strong>FreeMarkets Online</strong> (now SAP Ariba) aggregated industrial buyers in online auctions — most saved 15%+, some up to 50%.",
        "<strong>Supplier group is powerful when:</strong> (1) dominated by a few firms and more concentrated than the industry it sells to; (2) no substitutes; (3) the industry is not an important customer; (4) its product is an important input; (5) its products are differentiated or create switching costs; (6) it poses a credible threat of <strong>forward integration</strong>.",
        "<strong>Delta Pride Catfish:</strong> ~120 catfish farmers formed a cooperative, raised $4.5M and built their own processing plant (forward integration). ConAgra’s share fell 35% → 11%; Delta Pride reached 40%+ of the U.S. market within 10 years.",
        "<strong>Walmart (Spotlight 2.4)</strong> uses AI (real-time sales, social media trends, weather, website searches) to forecast demand and track supplier performance — reducing supplier bargaining power."
      ],
      definitions: [
        { term: "Bargaining power of buyers", def: "The threat that buyers may force down prices, bargain for higher quality or more services, and play competitors against each other." },
        { term: "Bargaining power of suppliers", def: "The threat that suppliers may raise prices or reduce the quality of purchased goods and services." },
        { term: "Backward integration", def: "A firm moving upstream to produce its own inputs (a buyer starting to make what it used to buy)." },
        { term: "Forward integration", def: "A firm moving downstream toward the customer (a supplier starting to do what its buyers do)." },
        { term: "Concentration", def: "The degree to which a few firms account for a large share of sales or purchases in a market." },
        { term: "Commodity (undifferentiated product)", def: "A standard product where buyers see little difference between sellers, so choice is based on price (e.g., grain)." }
      ],
      formulas: [
        { name: "Mirror rule", formula: "What makes buyers strong ⇔ the reverse makes suppliers strong", explain: "Concentration, differentiation, switching costs, integration threats, and importance flip depending on whose side you’re on." },
        { name: "Quantify buyer price sensitivity (Porter)", formula: "Buyer price sensitivity ↑ as (Industry’s product cost ÷ Buyer’s total cost) ↑", explain: "If your product is a big share of the buyer’s costs, the buyer will bargain hard." }
      ],
      tables: [
        { title: "Buyers vs. suppliers — the mirror image",
          headers: ["Factor", "BUYER power is high when…", "SUPPLIER power is high when…"],
          rows: [
            ["Concentration", "Buyers are concentrated / buy large volumes", "Suppliers are few and more concentrated than the buying industry"],
            ["Differentiation", "Industry’s products are standard/undifferentiated", "Supplier’s products are differentiated"],
            ["Switching costs", "Buyer faces few switching costs", "Buyer faces high switching costs"],
            ["Integration threat", "Credible threat of backward integration by buyers", "Credible threat of forward integration by suppliers"],
            ["Importance", "Industry’s product is unimportant to buyer’s quality", "Supplier’s product is an important input to buyer"],
            ["Other", "Buyer earns low profits (more price-sensitive)", "No substitutes; the industry is not an important customer of the supplier"]
          ] },
        { title: "Exhibit 2.5 (part) — Power of buyers / suppliers is HIGH when…",
          headers: ["Power of BUYERS is high when…", "Level", "Power of SUPPLIERS is high when…", "Level"],
          rows: [
            ["Concentration of buyers relative to suppliers is", "<span class='hi'>High</span>", "Concentration relative to buyer industry is", "<span class='hi'>High</span>"],
            ["Switching costs are", "<span class='lo'>Low</span>", "Availability of substitute products is", "<span class='lo'>Low</span>"],
            ["Product differentiation of suppliers is", "<span class='lo'>Low</span>", "Importance of customer to the supplier is", "<span class='lo'>Low</span>"],
            ["Threat of backward integration by buyers is", "<span class='hi'>High</span>", "Differentiation of supplier’s products/services is", "<span class='hi'>High</span>"],
            ["Extent of buyer’s profits is", "<span class='lo'>Low</span>", "Switching costs of the buyer are", "<span class='hi'>High</span>"],
            ["Importance of supplier’s input to quality of buyer’s final product is", "<span class='lo'>Low</span>", "Threat of forward integration by the supplier is", "<span class='hi'>High</span>"]
          ] }
      ],
      example: {
        title: "Applied case: Delta Pride Catfish — suppliers fight back with forward integration",
        table: { headers: ["Step", "What happened"], rows: [
          ["Setup", "Mississippi catfish farmers (suppliers) sold their harvest to processors run by big agribusinesses (ConAgra, Farm Fresh)."],
          ["Squeeze", "Demand grew and farmers raised output, but processors held back on expanding capacity, hoping for higher retail prices."],
          ["Response", "About 120 farmers formed the cooperative <strong>Delta Pride</strong>, raised <strong>$4.5 million</strong>, and built their own processing plant."],
          ["Result", "ConAgra’s share dropped from <strong>35% to 11%</strong>; Farm Fresh’s fell by over 20%. Within 10 years Delta Pride held <strong>40%+</strong> of the U.S. catfish market."]
        ] },
        steps: [
          "Which force? <strong>Bargaining power of suppliers</strong>.",
          "Which condition made them powerful? A <strong>credible threat of forward integration</strong> — which they actually carried out.",
          "Contrast — <strong>Walmart</strong> (buyer) uses AI forecasting and an expanded supplier network to <em>reduce</em> supplier power."
        ],
        takeaway: "Power isn’t fixed: suppliers and buyers can change the balance through integration, aggregation, or better information (AI)."
      },
      examTip: "Backward vs. forward: <strong>buyers integrate backward</strong> (toward inputs), <strong>suppliers integrate forward</strong> (toward customers). Think of the supply chain flowing <em>forward</em> to the end customer."
    },

    /* ---------------------------------------------------------------- T9 */
    {
      id: "t9", lo: "LO 2-5", short: "Substitutes & Rivalry",
      title: "Threat of Substitutes & Intensity of Rivalry",
      summary: `<strong>Substitutes</strong> are products from <em>other</em> industries that perform the same function (videoconferencing instead of business travel). They put a <strong>ceiling on prices</strong>: the better their price/performance, the tighter the lid on industry profits. <strong>Rivalry</strong> is the competition among existing firms through price cuts, advertising, new products, and service. Rivalry is most intense when there are many or equal competitors, slow growth, high fixed costs, little differentiation, lumpy capacity additions, and high exit barriers.`,
      keyPoints: [
        "<strong>Substitutes</strong> come from other industries and perform the same function — identifying them may lead managers into businesses seemingly far removed (airlines vs. video cameras/videoconferencing).",
        "Threat of substitutes is high when the substitute’s <strong>price–performance ratio</strong> is attractive and improving quickly, and when the substitute is differentiated.",
        "<strong>Rivalry tactics:</strong> price competition, advertising battles, product introductions, better customer service or warranties.",
        "<strong>Price competition</strong> is highly destabilizing (rivals match cuts → lower profits for all); <strong>advertising battles</strong> can expand overall demand and differentiation for everyone.",
        "Rivalry is intense with: <strong>numerous or equally balanced competitors</strong>; <strong>slow industry growth</strong>; <strong>high fixed or storage costs</strong>; <strong>lack of differentiation or switching costs</strong>; <strong>capacity added in large increments</strong>; <strong>high exit barriers</strong>.",
        "<strong>Exit barriers</strong>: specialized assets, fixed costs of exit, strategic interrelationships, emotional barriers, government and social pressures.",
        "U.S. grocery: European discounters <strong>Aldi & Lidl</strong> (narrow range, private labels) undercut Kroger and Albertsons; Kroger shifts to non-price competition (dining options, in-store pickup) and adds private labels."
      ],
      definitions: [
        { term: "Substitute products and services", def: "Products and services outside the industry that serve the same customer needs as the industry’s products and services." },
        { term: "Threat of substitute products and services", def: "The threat of limiting the potential returns of an industry by placing a ceiling on the prices that firms can profitably charge without losing too many customers to substitutes." },
        { term: "Price–performance ratio", def: "What a product delivers relative to its price; the more attractive (and faster improving) for a substitute, the bigger the threat." },
        { term: "Intensity of rivalry among competitors", def: "The threat that customers will switch their business to competitors within the industry." },
        { term: "Exit barriers", def: "Economic, strategic, and emotional factors that keep firms competing even when earning low or negative returns." },
        { term: "Mavericks", def: "Firms in crowded industries that believe they can make competitive moves without being noticed — increasing rivalry." },
        { term: "Private label", def: "Store-brand products sold under a retailer’s own name (e.g., Aldi’s brands)." }
      ],
      formulas: [
        { name: "Price ceiling from substitutes", formula: "Max industry price ≈ Price at which customers switch to the substitute", explain: "Better substitute price/performance ⇒ lower ceiling ⇒ lower industry profits." },
        { name: "Rivalry drivers (memory hook)", formula: "“NSF-DCE”: Numerous · Slow growth · Fixed costs · Differentiation lacking · Capacity jumps · Exit barriers", explain: "Six conditions that make rivalry intense." }
      ],
      tables: [
        { title: "Why each factor intensifies rivalry",
          headers: ["Factor", "Why it increases rivalry"],
          rows: [
            ["Numerous or equally balanced competitors", "Many firms → mavericks; equal firms have resources for sustained retaliation"],
            ["Slow industry growth", "Growth must come from taking rivals’ market share"],
            ["High fixed or storage costs", "Pressure to fill capacity → excess capacity → escalating price cuts"],
            ["Lack of differentiation or switching costs", "Product seen as commodity → choice based on price and service"],
            ["Capacity augmented in large increments", "Big capacity additions disrupt the supply/demand balance"],
            ["High exit barriers", "Firms stay and fight even with low or negative returns"]
          ] },
        { title: "Exhibit 2.5 (part) — Substitutes & rivalry are HIGH when…",
          headers: ["Threat of SUBSTITUTES is high when…", "Level", "Intensity of RIVALRY is high when…", "Level"],
          rows: [
            ["Differentiation of the substitute product is", "<span class='hi'>High</span>", "Number of competitors is", "<span class='hi'>High</span>"],
            ["Rate of improvement in price–performance of substitute is", "<span class='hi'>High</span>", "Industry growth rate is", "<span class='lo'>Low</span>"],
            ["", "", "Fixed costs are", "<span class='hi'>High</span>"],
            ["", "", "Storage costs are", "<span class='hi'>High</span>"],
            ["", "", "Product differentiation is", "<span class='lo'>Low</span>"],
            ["", "", "Switching costs are", "<span class='lo'>Low</span>"],
            ["", "", "Exit barriers are", "<span class='hi'>High</span>"],
            ["", "", "Strategic stakes are", "<span class='hi'>High</span>"]
          ] },
        { title: "Substitute vs. rival — don’t confuse them",
          headers: ["", "Rival (same industry)", "Substitute (different industry)"],
          rows: [
            ["Business travel (airline)", "Another airline", "Videoconferencing"],
            ["Overnight sleep clinic", "Another sleep clinic", "Wearable home monitoring device"],
            ["Coffee shop", "Another coffee shop", "Energy drinks / home espresso machine"],
            ["Movie theater", "Another theater chain", "Streaming services"]
          ] }
      ],
      example: {
        title: "Applied case: Cut-throat rivalry in U.S. grocery",
        steps: [
          "<strong>Trigger:</strong> Entry of European discounters Aldi and Lidl (also a <em>new-entrant</em> force).",
          "<strong>Their model:</strong> narrow product range + private-label products ⇒ very low costs ⇒ undercut Kroger and Albertsons on price.",
          "<strong>Rivalry factors present:</strong> groceries are near-commodities (low differentiation), low switching costs for shoppers, slow growth, many competitors.",
          "<strong>Effect:</strong> grocers can’t raise prices to cover inflation or fund technology upgrades.",
          "<strong>Incumbent response:</strong> Kroger shifts to <em>non-price</em> competition (dining options, in-store pickup of online orders) and copies Aldi by adding more private labels."
        ],
        takeaway: "When rivalry is price-based, everyone’s profits fall. Smart firms try to move competition to non-price dimensions (differentiation)."
      },
      examTip: "A substitute is from a <strong>different industry</strong> but meets the <strong>same need</strong>. If the product is the same kind sold by another firm, it’s <strong>rivalry</strong>, not a substitute."
    },

    /* ---------------------------------------------------------------- T10 */
    {
      id: "t10", lo: "LO 2-5", short: "Caveats & the Value Net",
      title: "Using Industry Analysis: Caveats, Complements & the Value Net",
      summary: `Five-forces analysis is powerful but has limits. A low-profit industry can still be very profitable for a firm with a smart strategy; the model assumes a <strong>zero-sum game</strong> and can overlook win–win relationships; and it is <strong>static</strong> while industries constantly change. The <strong>value net</strong> (Brandenburger & Nalebuff) extends the model by adding <strong>complementors</strong> — firms whose products make yours more valuable. Porter adds that good analysis uses the right time frame and quantifies the forces.`,
      keyPoints: [
        "<strong>Caveat 1 — Don’t always avoid low-profit industries.</strong> WellPoint (Blue Cross of California) lost $160M in 1986; CEO Leonard Schaeffer targeted “money-losing” individuals & small firms and led the industry in profitability by the early 1990s (2024: $175B revenue, $6B net income).",
        "<strong>Caveat 2 — Zero-sum assumption.</strong> Treating suppliers/customers as opponents overlooks win–win relationships (e.g., better just-in-time inventory). GM became suppliers’ least-favorite automaker (2014), so suppliers brought hot new technology to other carmakers first.",
        "<strong>Caveat 3 — Static analysis.</strong> Industries keep changing; this led to use of <strong>game theory</strong> and the <strong>value net</strong>.",
        "<strong>Value net:</strong> vertical = suppliers & customers (firm transacts with them); horizontal = substitutes & complementors (firm interacts with them but may not transact).",
        "<strong>Complementors</strong> are the value net’s most important contribution: hardware needs software; consoles need games.",
        "<strong>Nintendo</strong> (early 1990s): security chip + licensing games to outside developers for royalties ⇒ sell consoles near cost ⇒ more market share ⇒ more games sold ⇒ more royalties.",
        "<strong>Porter’s two critical issues:</strong> (1) choose the right <strong>time frame</strong> — the full business cycle (usually 3–5 years; a decade+ for mining) and focus on <em>average</em> profitability; (2) <strong>quantify</strong> the forces rather than listing qualitative factors.",
        "The goal is <em>not</em> to label an industry attractive/unattractive but to understand the <strong>root causes of profitability</strong>."
      ],
      definitions: [
        { term: "Zero-sum game", def: "A situation in which multiple players interact, and winners win only by taking from other players." },
        { term: "Value net", def: "Brandenburger & Nalebuff’s extension of five forces showing all players (customers, suppliers, substitutes, complementors) and how their interactions affect a firm’s ability to create and capture value." },
        { term: "Complements", def: "Products or services that have an impact on the value of a firm’s products or services (e.g., software for hardware)." },
        { term: "Complementors", def: "The firms that produce complements." },
        { term: "Game theory", def: "The study of strategic interaction among players; used to build a more dynamic view of competition than the static five forces." },
        { term: "Just-in-time (JIT) inventory", def: "A system where inputs arrive exactly when needed, which requires close, trusting supplier relationships." },
        { term: "Static analysis", def: "Analysis that captures a snapshot at one point in time and doesn’t account for ongoing change." }
      ],
      formulas: [
        { name: "Right time horizon (Porter)", formula: "Time frame = Full business cycle (usually 3–5 years; 10+ years for long-lead industries like mining)", explain: "Focus on average profitability over the period, not any single year." },
        { name: "Quantifying the forces (Porter)", formula: "• % of buyer’s total cost from the industry’s product → buyer price sensitivity\n• % of industry sales needed to run a plant at efficient scale → entry barriers\n• Buyer’s switching cost → inducement an entrant/rival must offer", explain: "Numbers beat lists of qualitative factors." },
        { name: "Complementor flywheel (Nintendo)", formula: "Royalties ↑ → Console price ↓ → Market share ↑ → Games sold ↑ → Royalties ↑", explain: "Complements reinforce each other." }
      ],
      visual: `
        <div class="valuenet">
          <div class="vn top">Customers</div>
          <span class="vn-arr va1">↕</span>
          <div class="vn left">Substitutes</div>
          <span class="vn-arr ha1">↔</span>
          <div class="vn center">The Company</div>
          <span class="vn-arr ha2">↔</span>
          <div class="vn right">Complementors</div>
          <span class="vn-arr va2">↕</span>
          <div class="vn bottom">Suppliers</div>
          <div class="vn-note v">Vertical axis:<br><b>direct transactions</b></div>
          <div class="vn-note h">Horizontal axis:<br><b>interact</b> (may not transact)</div>
        </div>
        <p class="caption">Exhibit 2.6 — The Value Net (Brandenburger & Nalebuff)</p>`,
      tables: [
        { title: "Three caveats of five-forces analysis",
          headers: ["Caveat", "The problem", "Example / fix"],
          rows: [
            ["1. Low-profit industries", "Avoiding them can miss opportunities", "WellPoint turned “money-losing” individual & small-firm insurance into industry-leading profits"],
            ["2. Zero-sum assumption", "Ignores win–win relationships with suppliers & customers", "GM’s heavy-handed supplier dealings → suppliers gave new tech to rivals first; JIT needs trust"],
            ["3. Static analysis", "Industries and strategies constantly change", "Game theory; Brandenburger & Nalebuff’s value net"]
          ] },
        { title: "Five forces vs. value net",
          headers: ["", "Five forces", "Value net"],
          rows: [
            ["View of others", "Mostly as threats to profits", "As players who can also add value"],
            ["Players", "Entrants, buyers, suppliers, substitutes, rivals", "Customers, suppliers, substitutes, <strong>complementors</strong>"],
            ["Nature", "Static, zero-sum tendency", "Dynamic, game-theoretic, allows win–win"]
          ] }
      ],
      example: {
        title: "Applied case: Nintendo manages its complementors",
        steps: [
          "<strong>Problem:</strong> Consoles are worthless without games, and games need consoles — classic complements.",
          "<strong>Move 1:</strong> Built a <strong>security chip</strong> into the hardware so only authorized games would run.",
          "<strong>Move 2:</strong> Licensed outside firms to develop games, collecting a <strong>royalty</strong> on every copy sold.",
          "<strong>Move 3:</strong> Royalty income let Nintendo sell consoles <strong>close to cost</strong>.",
          "<strong>Result:</strong> Cheap consoles → bigger installed base → more games sold → more royalties (a self-reinforcing cycle)."
        ],
        takeaway: "Complementors are partners, not threats. Managing them well can create more value than squeezing every force (the zero-sum trap)."
      },
      examTip: "For “limitations of five-forces analysis,” list all <strong>three caveats</strong> and mention the <strong>value net / complementors</strong> as the extension."
    },

    /* ---------------------------------------------------------------- T11 */
    {
      id: "t11", lo: "LO 2-6", short: "Strategic Groups",
      title: "Strategic Groups within Industries",
      summary: `Not every firm in an industry competes head-to-head. <strong>Strategic groups</strong> are clusters of firms within an industry that follow similar strategies — and rivalry is greatest <em>within</em> a group (Target worries about Walmart, not Nordstrom). Analysts map groups using two meaningful dimensions such as price/quality and product-line breadth. Strategic group maps reveal <strong>mobility barriers</strong>, weak “stuck-in-the-middle” firms, where groups are heading, and how industry trends affect each group.`,
      keyPoints: [
        "Two unassailable assumptions: <strong>(1) no two firms are totally different, and (2) no two firms are exactly the same.</strong>",
        "<strong>Rivalry tends to be greater among firms that are alike</strong> (Mercedes vs. BMW, not Hyundai).",
        "Mapping dimensions: breadth of product & geographic scope, price/quality, degree of vertical integration, type of distribution (dealers, mass merchandisers, private label). Choose dimensions that <strong>vary</strong> across firms (don’t pick one where everyone is similar).",
        "<strong>Value 1 — Mobility barriers:</strong> identify factors protecting a group (chainsaws: technology, brand image, servicing-dealer network protect the high-quality/dealer group).",
        "<strong>Value 2 — Marginal groups:</strong> spot firms with tenuous positions who may exit or move (JCPenney and Sears “stuck in the middle” between Walmart and Neiman Marcus).",
        "<strong>Value 3 — Future directions:</strong> arrows show where groups are moving; if all move the same way → volatility and intense competition (minivans and SUVs).",
        "<strong>Value 4 — Trend implications:</strong> e.g., an interest-rate spike hurts low-price brands (Chevrolet Spark buyers are price-sensitive) more than high-price ones (Porsche).",
        "Groups can migrate if willing to commit resources: Hyundai’s <strong>Genesis</strong> (2015) moved upscale; <strong>Audi Q3</strong> (2014) and <strong>BMW 1-series</strong> moved down. A new ultra-low-price group is forming (Geely, Chery QQ ≈ $4,100; Tata Tiago ≈ $6,000)."
      ],
      definitions: [
        { term: "Strategic groups", def: "Clusters of firms that share similar strategies within an industry." },
        { term: "Mobility barriers", def: "Factors that deter the movement of firms from one strategic position (group) to another." },
        { term: "Stuck in the middle", def: "A firm that is neither a low-cost/discount player nor a premium/differentiated player and so has a tenuous position (e.g., JCPenney, Sears)." },
        { term: "Strategic group map", def: "A two-dimensional chart plotting firms on key strategic dimensions to reveal clusters, gaps, and movement." },
        { term: "Vertical integration", def: "The extent to which a firm owns stages of its supply chain (from raw materials to distribution) — one possible mapping dimension." }
      ],
      formulas: [
        { name: "Rivalry rule", formula: "Strategic similarity ↑ ⇒ Rivalry ↑", explain: "Competition is more intense within a strategic group than between groups." },
        { name: "Four uses of strategic groups", formula: "Mobility barriers · Marginal players · Future direction · Trend implications", explain: "Memory hook: “M-M-F-T.”" }
      ],
      visual: `
        <div class="sgmap">
          <div class="sg-axis-y"><span>Low</span><span>Price</span><span>High</span></div>
          <div class="sg-plot">
            <div class="sg g1" style="left:6%;top:5%;width:24%;height:22%"><b>Luxury, narrow</b>Ferrari, Lamborghini, Porsche</div>
            <div class="sg g2" style="left:36%;top:16%;width:26%;height:26%"><b>High price, avg. breadth</b>Tesla, Lexus, Mercedes, BMW, Audi</div>
            <div class="sg g3" style="left:64%;top:32%;width:33%;height:42%"><b>Broad line, multiple price points</b>Toyota, Ford, GM, Chrysler, Honda, Nissan</div>
            <div class="sg g4" style="left:21%;top:57%;width:23%;height:21%"><b>Low price, narrow</b>Hyundai, Kia</div>
            <div class="sg g5" style="left:4%;top:77%;width:24%;height:20%"><b>Emerging ultra-low</b>Chery, Geely, Tata Motors</div>
          </div>
          <div class="sg-axis-x"><span>Low</span><span>Breadth of Product Line →</span><span>High</span></div>
        </div>
        <p class="caption">Illustrative map based on Exhibit 2.7 — The World Automobile Industry: Strategic Groups (members illustrative, not exhaustive)</p>`,
      tables: [
        { title: "Strategic groups in the world auto industry (Exhibit 2.7)",
          headers: ["Group", "Position", "Examples", "Notes"],
          rows: [
            ["1", "Very high price/quality, very narrow product line", "Ferrari, Lamborghini", "Cars well over $100,000 (Ferrari Roma ≈ $279,000; Lamborghini Huracán EVO ≈ $320,000); exclusive clientele; little rivalry from other groups"],
            ["2", "High price/quality, average breadth", "Mercedes, BMW", "Compete closely with each other"],
            ["3", "Broad range, multiple price points", "Ford, GM (Chevrolet), Toyota", "From low end (Ford Focus) to high end (Chevrolet Corvette)"],
            ["4", "Low price/quality, narrow market", "Hyundai, Kia", "Limit competition by pricing very low"],
            ["5 (emerging)", "Ultra-low price, lower-left corner", "Geely, Chery (China), Tata (India)", "Chery QQ ≈ $4,100; Tata Tiago ≈ $6,000"]
          ] },
        { title: "Movement across groups (overcoming mobility barriers)",
          headers: ["Firm", "Move", "Direction"],
          rows: [
            ["Hyundai", "Genesis luxury brand (2015) — now competes with Lexus", "Upscale ↑"],
            ["Audi", "Q3 SUV (2014)", "Down-market ↓"],
            ["BMW", "1-series", "Down-market ↓ — competes with Ford, GM, Toyota"]
          ] }
      ],
      example: {
        title: "Worked example: Reading a strategic group map",
        context: "Use the auto industry map above to answer typical exam questions.",
        steps: [
          "<strong>Who is Mercedes’ closest rival?</strong> BMW — same group (high price, average breadth). Rivalry is highest within a group.",
          "<strong>What protects the luxury group?</strong> Mobility barriers: brand image, exclusivity, engineering/technology — very hard for Kia to copy.",
          "<strong>Who is vulnerable?</strong> Firms stuck between groups (in retail: JCPenney, Sears).",
          "<strong>Where is competition heading?</strong> Hyundai moving up (Genesis) and Audi/BMW moving down (Q3, 1-series) ⇒ groups converging ⇒ more intense rivalry.",
          "<strong>Trend test:</strong> Interest rates spike ⇒ low-price group (price-sensitive buyers) hit harder than luxury group."
        ],
        takeaway: "A strategic group map turns a whole industry into a picture of who really competes with whom, and how that might change."
      },
      examTip: "When choosing map dimensions, they must <strong>differ across firms</strong> and shouldn’t be highly correlated. Know all <strong>four values</strong> of strategic group analysis."
    }
  ],

  /* Extra flashcards beyond the definitions (which are auto-added) */
  extraFlashcards: [
    { topic: "t5", front: "Name the six segments of the general environment.", back: "Demographic, Sociocultural, Political/legal, Technological, Economic, Global — “Don’t Spend Profits Too Early, Genius.”" },
    { topic: "t7", front: "Name Porter’s five forces.", back: "1) Threat of new entrants 2) Bargaining power of buyers 3) Bargaining power of suppliers 4) Threat of substitutes 5) Intensity of rivalry." },
    { topic: "t7", front: "List the six barriers to entry.", back: "Economies of scale, product differentiation, capital requirements, switching costs, access to distribution channels, cost disadvantages independent of scale." },
    { topic: "t7", front: "What are the four ‘cost disadvantages independent of scale’?", back: "Proprietary products, favorable access to raw materials, government subsidies, favorable government policies." },
    { topic: "t8", front: "Six conditions that make BUYERS powerful", back: "Concentrated/large volume; standard products; few switching costs; low profits; credible backward integration; industry’s product unimportant to buyer’s quality." },
    { topic: "t8", front: "Six conditions that make SUPPLIERS powerful", back: "Few & more concentrated; no substitutes; industry not an important customer; important input; differentiated/switching costs; credible forward integration." },
    { topic: "t9", front: "Six factors that intensify rivalry", back: "Numerous/equal competitors; slow growth; high fixed or storage costs; lack of differentiation/switching costs; capacity added in large increments; high exit barriers." },
    { topic: "t9", front: "Examples of exit barriers", back: "Specialized assets, fixed costs of exit, strategic interrelationships, emotional barriers, government and social pressures." },
    { topic: "t10", front: "Three caveats of five-forces analysis", back: "1) Don’t always avoid low-profit industries (WellPoint) 2) It assumes a zero-sum game (GM suppliers) 3) It’s static (→ game theory, value net)." },
    { topic: "t10", front: "Porter’s two critical issues for good industry analysis", back: "1) Choose the appropriate time frame (full business cycle, 3–5 yrs) 2) Rigorously quantify the five forces." },
    { topic: "t11", front: "Four values of strategic group analysis", back: "Identify mobility barriers; identify marginal groups; chart future directions; think through implications of industry trends." },
    { topic: "t11", front: "Two unassailable assumptions in industry analysis", back: "No two firms are totally different, and no two firms are exactly the same." },
    { topic: "t4", front: "Four reasons SWOT is popular", back: "Considers internal & external together; makes firms proactive; shows strategy as a match between environment and S/W; simple yet rigorous." },
    { topic: "t4", front: "What must a strategy do according to SWOT logic?", back: "Build on strengths, remedy or work around weaknesses, take advantage of opportunities, protect against threats." },
    { topic: "t2", front: "Scanning vs. monitoring?", back: "Scanning = broad surveillance to detect new/emerging changes. Monitoring = tracking the evolution of trends already identified." },
    { topic: "t3", front: "PPG’s two key scenario variables", back: "Cost of energy and the extent of growth opportunity in emerging markets." },
    { topic: "t6", front: "Two ways AI reshapes business models", back: "Personalized services (differentiation) and improved operational efficiency (cost position)." },
    { topic: "t8", front: "Delta Pride Catfish illustrates…", back: "Supplier power through forward integration — 120 farmers built their own processing plant; ConAgra’s share fell 35% → 11%." },
    { topic: "t10", front: "Nintendo illustrates…", back: "Managing complementors: security chip + royalties from game developers let it sell consoles near cost." },
    { topic: "t2", front: "Sleep HealthCenters illustrates…", back: "Ignoring new competitors/technologies: cheap wearable home monitors (⅓ the price) wiped out an overnight-clinic business by 2012." },
    { topic: "t1", front: "Intel (opening case) illustrates…", back: "Failure to align strategy with external trends — bet on contract manufacturing while AI drove demand for Nvidia’s GPUs." }
  ],

  quiz: [
    { topic: "t2", q: "A hotel chain regularly tracks the number of budget rooms being built and the gap between room rates and the CPI. This is an example of:", options: ["Environmental scanning", "Environmental monitoring", "Industry scenario analysis", "External SWOT assessment"], answer: 1, explain: "Monitoring tracks the evolution of specific, already-identified trends using indicators (this is Motel 6’s example)." },
    { topic: "t2", q: "Which process involves surveillance of the external environment to predict changes and detect changes already underway, before competitors notice?", options: ["Competitive intelligence", "Environmental forecasting", "Environmental scanning", "Perceptual acuity"], answer: 2, explain: "Scanning is the broad ‘radar’ that alerts the firm to critical trends before they form a discernible pattern." },
    { topic: "t2", q: "Environmental forecasting involves plausible projections about all of the following dimensions of change EXCEPT:", options: ["Direction of change", "Speed of change", "Intensity of change", "Profitability"], answer: 3, explain: "Forecasting covers direction, scope, speed, and intensity of environmental change." },
    { topic: "t2", q: "According to United Technologies’ CI guidelines, which activity is a red flag?", options: ["Reading a rival’s annual report", "Watching executive interviews on YouTube", "Sifting through a competitor’s trash", "Tracking rivals’ advertised loan rates"], answer: 2, explain: "Evasive techniques like sifting through trash or electronic snooping are unethical CI." },
    { topic: "t1", q: "Ram Charan defines “the ability to sense what is coming before the fog clears” as:", options: ["Competitive intelligence", "Perceptual acuity", "Theory of the business", "Environmental forecasting"], answer: 1, explain: "Perceptual acuity — e.g., Ted Turner foreseeing 24-hour news (CNN)." },
    { topic: "t3", q: "What distinguishes scenario analysis from simple forecasting?", options: ["It relies strictly on extrapolating historical trends", "It produces a single most-likely numerical prediction", "It explores multiple futures with multidisciplinary input", "It evaluates only direct competitors within the industry"], answer: 2, explain: "Scenario analysis does NOT rely on extrapolation; it explores multiple possible futures with experts from many disciplines." },
    { topic: "t3", q: "A manufacturer builds one strategic plan for a future with high energy costs and weak growth (requiring a complete strategic pivot) and another plan for booming growth. This practice is called:", options: ["Simple trend extrapolation", "Scenario analysis", "Competitive intelligence", "SWOT listing"], answer: 1, explain: "Scenario analysis prepares distinct strategic responses for multiple plausible future worlds (e.g., PPG’s best- vs. worst-case energy/growth scenarios)." },
    { topic: "t4", q: "In a SWOT analysis, a rising national concern with fitness would be classified for a health-club chain as:", options: ["A competitive strength", "A structural weakness", "An opportunity", "A market threat"], answer: 2, explain: "It’s an external condition that benefits health clubs (but is a threat to tobacco firms)." },
    { topic: "t4", q: "Which is NOT a reason the textbook gives for SWOT’s popularity?", options: ["It considers internal and external factors simultaneously", "It encourages firms to act proactively", "It produces precise financial forecasts", "It is simple without sacrificing analytical rigor"], answer: 2, explain: "SWOT provides ‘raw material’ (a list of conditions), not financial forecasts." },
    { topic: "t5", q: "The Sarbanes-Oxley Act of 2002 belongs to which segment of the general environment?", options: ["Economic segment", "Sociocultural trends", "Political/legal", "Global segment"], answer: 2, explain: "It is legislation increasing accountability of auditors, executives, and lawyers." },
    { topic: "t5", q: "Which segment is described as the most easily understood and quantifiable?", options: ["Demographic", "Technological", "Sociocultural", "Economic"], answer: 0, explain: "Demographics (age, ethnicity, income, location) are the most easily quantified." },
    { topic: "t5", q: "Per Exhibit 2.3, decreasing interest rates have what effect on most common grocery products?", options: ["Strongly positive", "Negative", "Neutral", "Highly variable by region"], answer: 2, explain: "Positive for residential construction, but neutral for necessities like groceries." },
    { topic: "t5", q: "Greater concern for health and fitness is a trend in which segment?", options: ["Demographic", "Sociocultural", "Technological", "Economic"], answer: 1, explain: "It reflects values, beliefs, and lifestyles → sociocultural." },
    { topic: "t6", q: "According to the text, the basis for AI is:", options: ["International tariffs and trade blocs", "Data analytics in the digital economy", "Traditional manufacturing scale economies", "Multidisciplinary scenario planning"], answer: 1, explain: "Firms already using digital technologies have the data needed to train AI models." },
    { topic: "t6", q: "AI reshapes business models mainly by enabling:", options: ["Higher trade tariffs and lower corporate taxes", "Personalized services and operational efficiency", "Vertical forward and backward supply integration", "Lower buyer switching costs across all industries"], answer: 1, explain: "Personalization = differentiation; efficiency = better cost position." },
    { topic: "t7", q: "The threat of new entrants is HIGH when:", options: ["Economies of scale are high", "Capital requirements are high", "Switching costs are low", "Incumbents control distribution channels"], answer: 2, explain: "All barriers work inversely; low switching costs make it easy for buyers to try a newcomer." },
    { topic: "t7", q: "An entrant must either enter at large scale and risk retaliation or enter small and accept a cost disadvantage. Which barrier is this?", options: ["Product differentiation", "Economies of scale", "Switching costs", "Access to distribution"], answer: 1, explain: "This is the textbook description of economies of scale as a barrier." },
    { topic: "t7", q: "Geoff Colvin’s “era of Lego Innovation” suggests that:", options: ["Traditional entry barriers are rising in most sectors", "New products can be built from existing components", "Established toy companies hold strong buyer power", "Only large incumbent firms can fund true innovation"], answer: 1, explain: "Combining existing components/software (e.g., Android-powered robots) lowers entry barriers." },
    { topic: "t8", q: "Buyers are MOST powerful when:", options: ["The industry’s products are highly differentiated", "Buyers earn consistently high operating profits", "Buyers can credibly threaten backward integration", "Buyers face substantial switching costs overall"], answer: 2, explain: "A credible backward-integration threat lets buyers secure concessions." },
    { topic: "t8", q: "Catfish farmers forming Delta Pride and building their own processing plant is an example of:", options: ["Backward integration by buyers", "Forward integration by suppliers", "A new substitute product offering", "A competing strategic group move"], answer: 1, explain: "The farmers (suppliers) moved downstream into processing — forward integration." },
    { topic: "t8", q: "Supplier power is HIGH when:", options: ["The buying industry is a key customer of the supplier", "Many close substitutes are readily available to buyers", "The supplier’s product is a critical input for buyers", "The supplier group is highly fragmented across regions"], answer: 2, explain: "Important inputs give suppliers leverage." },
    { topic: "t9", q: "For the airline industry, videoconferencing is best described as:", options: ["A rival", "A complement", "A substitute", "A supplier"], answer: 2, explain: "It’s from another industry and performs the same function (business meetings without travel)." },
    { topic: "t9", q: "Which factor would REDUCE the intensity of rivalry?", options: ["Sluggish overall industry growth", "High structural exit barriers", "Strong product differentiation", "High fixed production costs"], answer: 2, explain: "Differentiation reduces price-based competition; the others intensify rivalry." },
    { topic: "t9", q: "Which form of rivalry is described as highly destabilizing to industry profitability?", options: ["Advertising battles", "Price competition", "Improved warranties", "New product introductions"], answer: 1, explain: "Rivals easily match price cuts, lowering profits for all." },
    { topic: "t10", q: "Which is a criticism of five-forces analysis?", options: ["It overstates the role of complementors", "It implicitly assumes a zero-sum game", "It is overly dynamic for long-term planning", "It ignores the bargaining power of suppliers"], answer: 1, explain: "It can overlook win–win relationships with suppliers and customers." },
    { topic: "t10", q: "In the value net, which players sit on the HORIZONTAL dimension?", options: ["Direct suppliers and customers", "Substitutes and complementors", "Existing rivals and new entrants", "Industrial buyers and regulators"], answer: 1, explain: "Horizontal = substitutes & complementors (interact, may not transact). Vertical = suppliers & customers (transact)." },
    { topic: "t10", q: "Porter recommends an industry-analysis time horizon of:", options: ["A single fiscal quarter ahead", "The most recent operating year", "A full 3–5 year business cycle", "A fixed twenty-year projection"], answer: 2, explain: "Focus on average profitability over the full cycle (longer for industries like mining)." },
    { topic: "t11", q: "Why are strategic groups important?", options: ["Rivalry is strongest among similar firms", "They replace traditional five-forces analysis", "They prove all industry rivals are identical", "They directly quantify overall buyer power"], answer: 0, explain: "Firms in the same group compete most directly (Mercedes vs. BMW)." },
    { topic: "t11", q: "Factors that deter firms from moving from one strategic group to another are called:", options: ["Industry entry barriers", "Industry exit barriers", "Mobility barriers", "Buyer switching costs"], answer: 2, explain: "Mobility barriers protect groups (e.g., technology, brand image, dealer networks in chainsaws)." },
    { topic: "t11", q: "Which would be a POOR dimension for a strategic group map?", options: ["Price/quality where rivals vary widely", "Product-line breadth across diverse firms", "R&D intensity when firms match each other", "Distribution channels that differ by rival"], answer: 2, explain: "Dimensions must reflect variety; if all firms are similar on it, it won’t separate groups." },
    { topic: "t11", q: "JCPenney and Sears struggled because they were:", options: ["Positioned inside the luxury strategic group", "Stuck in the middle of discount and upscale", "Protected by formidable mobility barriers", "Acting as direct complementors to Walmart"], answer: 1, explain: "They were neither aggressive discounters (Walmart) nor prestigious upscale players (Neiman Marcus)." }
  ],

  exercises: [
    {
      id: "ex-checklist", type: "drill", title: "Exhibit 2.5 Drill: High or Low?",
      intro: "For each statement, choose whether the factor must be <strong>High</strong> or <strong>Low</strong> for the force to be strong. This is the most-tested table in the chapter.",
      options: ["High", "Low"],
      items: [
        { text: "Threat of NEW ENTRANTS is high when economies of scale are…", answer: "Low" },
        { text: "Threat of NEW ENTRANTS is high when product differentiation is…", answer: "Low" },
        { text: "Threat of NEW ENTRANTS is high when capital requirements are…", answer: "Low" },
        { text: "Threat of NEW ENTRANTS is high when switching costs are…", answer: "Low" },
        { text: "Threat of NEW ENTRANTS is high when incumbents’ control of distribution channels is…", answer: "Low" },
        { text: "Threat of NEW ENTRANTS is high when incumbents’ access to government subsidies is…", answer: "Low" },
        { text: "Power of BUYERS is high when concentration of buyers relative to suppliers is…", answer: "High" },
        { text: "Power of BUYERS is high when switching costs are…", answer: "Low" },
        { text: "Power of BUYERS is high when product differentiation of suppliers is…", answer: "Low" },
        { text: "Power of BUYERS is high when the threat of backward integration by buyers is…", answer: "High" },
        { text: "Power of BUYERS is high when the extent of buyers’ profits is…", answer: "Low" },
        { text: "Power of BUYERS is high when importance of the supplier’s input to the quality of the buyer’s product is…", answer: "Low" },
        { text: "Power of SUPPLIERS is high when their concentration relative to the buyer industry is…", answer: "High" },
        { text: "Power of SUPPLIERS is high when availability of substitute products is…", answer: "Low" },
        { text: "Power of SUPPLIERS is high when importance of the customer to the supplier is…", answer: "Low" },
        { text: "Power of SUPPLIERS is high when differentiation of the supplier’s products is…", answer: "High" },
        { text: "Power of SUPPLIERS is high when switching costs of the buyer are…", answer: "High" },
        { text: "Power of SUPPLIERS is high when the threat of forward integration by the supplier is…", answer: "High" },
        { text: "Threat of SUBSTITUTES is high when differentiation of the substitute product is…", answer: "High" },
        { text: "Threat of SUBSTITUTES is high when the rate of improvement in the substitute’s price–performance is…", answer: "High" },
        { text: "RIVALRY is intense when the number of competitors is…", answer: "High" },
        { text: "RIVALRY is intense when the industry growth rate is…", answer: "Low" },
        { text: "RIVALRY is intense when fixed costs are…", answer: "High" },
        { text: "RIVALRY is intense when storage costs are…", answer: "High" },
        { text: "RIVALRY is intense when product differentiation is…", answer: "Low" },
        { text: "RIVALRY is intense when switching costs are…", answer: "Low" },
        { text: "RIVALRY is intense when exit barriers are…", answer: "High" },
        { text: "RIVALRY is intense when strategic stakes are…", answer: "High" }
      ]
    },
    {
      id: "ex-segments", type: "drill", title: "Classify the Trend: Which Segment?",
      intro: "Assign each trend or event to its segment of the general environment.",
      options: ["Demographic", "Sociocultural", "Political/legal", "Technological", "Economic", "Global"],
      items: [
        { text: "Adults 55+ will make up 24% of the U.S. workforce by 2033", answer: "Demographic", explain: "Age structure of the population." },
        { text: "Greater concern for healthy diets and physical fitness", answer: "Sociocultural", explain: "Values and lifestyles." },
        { text: "Congress caps H-1B visas at 65,000 per year", answer: "Political/legal", explain: "Legislation." },
        { text: "Nanotechnology produces materials harder than diamonds", answer: "Technological" },
        { text: "The Federal Reserve raises interest rates", answer: "Economic" },
        { text: "Emergence of the Chinese and Indian economies", answer: "Global" },
        { text: "More women in the workforce and dual-income families", answer: "Sociocultural" },
        { text: "Currency exchange rates shift sharply", answer: "Global" },
        { text: "Rising consumer price index (inflation)", answer: "Economic" },
        { text: "Changing ethnic composition of the population", answer: "Demographic" },
        { text: "Americans with Disabilities Act (ADA)", answer: "Political/legal" },
        { text: "3D printing and big data analytics", answer: "Technological" },
        { text: "Trade agreements among regional blocs (USMCA, EU, ASEAN)", answer: "Global" },
        { text: "Greater disparities in income levels", answer: "Demographic" },
        { text: "Postponement of having children", answer: "Sociocultural" },
        { text: "Tort reform", answer: "Political/legal" }
      ]
    },
    {
      id: "ex-impact", type: "drill", title: "Exhibit 2.3 Drill: Positive, Neutral, or Negative?",
      intro: "How does each general-environment trend affect the named industry?",
      options: ["Positive", "Neutral", "Negative"],
      items: [
        { text: "Aging population → Health care", answer: "Positive" },
        { text: "Aging population → Baby products", answer: "Negative" },
        { text: "Rising affluence → Brokerage services", answer: "Positive" },
        { text: "Rising affluence → Fast foods", answer: "Negative", explain: "People can afford pricier restaurants, and labor competition rises." },
        { text: "More women in the workforce → Business clothing", answer: "Positive" },
        { text: "More women in the workforce → Basic food staples", answer: "Negative", explain: "Less time to cook at home." },
        { text: "Greater concern for health & fitness → Meat products", answer: "Negative" },
        { text: "Tort reform → Legal services", answer: "Negative" },
        { text: "Tort reform → Auto manufacturing", answer: "Positive" },
        { text: "Americans with Disabilities Act → Retail", answer: "Negative" },
        { text: "Americans with Disabilities Act → Elevator & ramp manufacturers", answer: "Positive" },
        { text: "Genetic engineering → Publishing", answer: "Neutral" },
        { text: "Pollution/global warming → Petroleum", answer: "Negative" },
        { text: "Interest rate decreases → Residential construction", answer: "Positive" },
        { text: "Interest rate decreases → Common grocery products", answer: "Neutral" },
        { text: "Increasing global trade → Shipping", answer: "Positive" },
        { text: "Increasing global trade → Personal services", answer: "Neutral" }
      ]
    },
    {
      id: "ex-swot", type: "drill", title: "SWOT Sort: “FreshBite Meal Kits”",
      intro: "FreshBite is a mid-sized meal-kit delivery company. Sort each fact into Strength, Weakness, Opportunity, or Threat. Remember: S/W = internal, O/T = external.",
      options: ["Strength", "Weakness", "Opportunity", "Threat"],
      items: [
        { text: "FreshBite’s recipes win awards and its brand is well loved", answer: "Strength" },
        { text: "Its delivery software is outdated and crashes during peak hours", answer: "Weakness" },
        { text: "More dual-income families have less time to cook", answer: "Opportunity", explain: "External sociocultural trend that increases demand." },
        { text: "Supermarkets are launching cheaper private-label meal kits", answer: "Threat", explain: "External competitive move — not a weakness." },
        { text: "FreshBite owns a proprietary AI that personalizes menus", answer: "Strength" },
        { text: "Its packaging costs are 20% higher than rivals’", answer: "Weakness" },
        { text: "Rising interest rates and inflation reduce discretionary spending", answer: "Threat" },
        { text: "Growing concern for healthy diets", answer: "Opportunity" },
        { text: "High employee turnover in its warehouses", answer: "Weakness" },
        { text: "New regulations may require costly food-labeling changes", answer: "Threat" },
        { text: "Expansion into neighboring countries with a growing middle class", answer: "Opportunity" },
        { text: "Strong relationships with local organic farms", answer: "Strength" }
      ]
    },
    {
      id: "ex-forces-id", type: "drill", title: "Which Force Is It?",
      intro: "Identify the competitive force each situation mainly illustrates.",
      options: ["New entrants", "Buyer power", "Supplier power", "Substitutes", "Rivalry"],
      items: [
        { text: "Aldi and Lidl enter the U.S. grocery market with low-cost private labels", answer: "New entrants", explain: "They are newcomers (this also intensifies rivalry)." },
        { text: "FreeMarkets lets industrial buyers run online auctions, saving 15–50%", answer: "Buyer power" },
        { text: "Catfish farmers build their own processing plant", answer: "Supplier power" },
        { text: "Businesses replace flights with videoconferencing", answer: "Substitutes" },
        { text: "Major airlines change hundreds of fares daily in response to each other", answer: "Rivalry" },
        { text: "Online travel agencies take a hefty cut of hotel bookings", answer: "Buyer power", explain: "Intermediaries/channels buying on behalf of customers squeeze hotel margins." },
        { text: "Wearable home monitors replace overnight sleep-clinic stays", answer: "Substitutes" },
        { text: "Only one company makes a critical chip that all phone makers need", answer: "Supplier power" },
        { text: "Steel firms with high fixed costs cut prices to fill excess capacity", answer: "Rivalry" },
        { text: "An automaker considers buying a rental-car company", answer: "New entrants", explain: "A potential competitor via forward integration into rental cars." }
      ]
    },
    {
      id: "ex-groups", type: "drill", title: "Strategic Group Placement (Auto Industry)",
      intro: "Place each automaker or move into the right strategic group from Exhibit 2.7.",
      options: ["Luxury, narrow", "High price, avg. breadth", "Broad line, multiple prices", "Low price, narrow", "Emerging ultra-low"],
      items: [
        { text: "Ferrari", answer: "Luxury, narrow" },
        { text: "BMW", answer: "High price, avg. breadth" },
        { text: "Ford", answer: "Broad line, multiple prices" },
        { text: "Kia", answer: "Low price, narrow" },
        { text: "Tata Motors", answer: "Emerging ultra-low" },
        { text: "Mercedes", answer: "High price, avg. breadth" },
        { text: "Lamborghini", answer: "Luxury, narrow" },
        { text: "Toyota", answer: "Broad line, multiple prices" },
        { text: "Chery", answer: "Emerging ultra-low" },
        { text: "Hyundai (before Genesis)", answer: "Low price, narrow" }
      ]
    },
    {
      id: "ex-case-forces", type: "case", title: "Mini-Case: Five Forces in the Food-Delivery App Industry",
      scenario: `<p>Food-delivery apps (like DoorDash or Uber Eats) connect restaurants, couriers, and hungry customers. Consider these facts:</p>
        <ul>
          <li>Three large apps hold most of the market; they fight with constant promo codes and fee discounts.</li>
          <li>Customers can install a second app in seconds and compare prices.</li>
          <li>Restaurants can join several apps; big chains are building their own ordering apps and delivery fleets.</li>
          <li>Couriers are gig workers who can switch apps instantly; some cities are passing laws raising courier pay.</li>
          <li>Customers can also cook at home, pick up food themselves, or buy grocery meal kits.</li>
          <li>Building a national courier network and brand requires billions in marketing and subsidies; growth has slowed in mature markets.</li>
        </ul>`,
      questions: [
        { q: "Rate the <strong>threat of new entrants</strong> and justify.", model: "<strong>Low–moderate.</strong> Huge capital requirements (billions for marketing/subsidies), network effects and economies of scale act as barriers. But the app technology itself is easy to copy (“Lego Innovation”), and big chains entering with their own apps are potential entrants." },
        { q: "Rate the <strong>bargaining power of buyers</strong> (customers and restaurants).", model: "<strong>High.</strong> Customers face near-zero switching costs and compare prices easily; the service is fairly undifferentiated. Large restaurant chains are concentrated buyers with a credible threat of <em>backward integration</em> (own apps and fleets)." },
        { q: "Rate the <strong>bargaining power of suppliers</strong> (couriers).", model: "<strong>Moderate and rising.</strong> Individual couriers are fragmented (weak), but they can switch apps instantly, and political/legal changes (pay laws) increase their effective power and the industry’s costs." },
        { q: "Rate the <strong>threat of substitutes</strong>.", model: "<strong>High.</strong> Cooking at home, picking up food, and meal kits all perform the same function (getting a meal) and are often cheaper — this caps the fees apps can charge." },
        { q: "Rate the <strong>intensity of rivalry</strong>.", model: "<strong>High.</strong> A few equally balanced competitors, slowing growth, low differentiation and switching costs, and price-based competition (promo codes) — the most destabilizing type." },
        { q: "Overall: what is the industry’s profit potential, and what could a firm do to improve its position?", model: "With four of five forces strong, average profitability is <strong>low</strong>. Moves: increase switching costs (subscriptions/loyalty programs), differentiate (speed, exclusive restaurant partners), use AI for efficient routing (cost), and build win–win restaurant partnerships rather than zero-sum fee squeezes (value net thinking)." }
      ]
    },
    {
      id: "ex-case-scenario", type: "case", title: "Mini-Case: Build a Scenario Matrix for an Airline",
      scenario: `<p>You are a strategist at a mid-sized airline. Two key uncertainties dominate the next 10 years: <strong>(A) jet fuel prices</strong> (low & stable vs. high & volatile) and <strong>(B) how much companies replace business travel with AI-powered virtual meetings</strong> (little vs. a lot).</p>`,
      questions: [
        { q: "Name the four scenarios in the 2×2 matrix.", model: "1) Low fuel + little virtual substitution (<strong>best case</strong>); 2) High fuel + heavy virtual substitution (<strong>worst case</strong>); 3) Low fuel + heavy substitution (mixed); 4) High fuel + little substitution (mixed)." },
        { q: "Suggest a strategic response for the best and worst cases.", model: "<strong>Best:</strong> invest in growth — new routes and premium business-class services; ensure you have the resources to seize opportunities. <strong>Worst:</strong> fundamental change in direction — shift to leisure travel, cut capacity, retire fuel-hungry planes, possibly partner or merge." },
        { q: "Suggest responses for the two mixed cases.", model: "<strong>Low fuel + heavy substitution:</strong> pivot marketing to leisure/visiting-friends travel and compete on price. <strong>High fuel + little substitution:</strong> focus on efficiency — fuel hedging, new fuel-efficient aircraft, AI flight planning (like TripAI)." },
        { q: "Why is this better than a single forecast?", model: "Scenario analysis doesn’t rely on extrapolating past trends; it prepares the airline for several plausible futures so it can respond quickly to whichever unfolds, and it avoids the danger of treating uncertainty as simply present or absent." }
      ]
    },
    {
      id: "ex-debate", type: "case", title: "Issue for Debate: Should Snacks Have Warning Labels?",
      scenario: `<p>Governments (including the U.S. FDA) are considering front-of-package warning labels for snacks high in sugar, sodium, and unhealthy fats. In Mexico, labels reduced intake of high-calorie snacks and pushed manufacturers to reformulate. Critics say labels stigmatize foods that are fine in moderation, may confuse consumers (e.g., whole-grain cereal with added sugar), and companies may find workarounds (Mexican firms designed identical front/back boxes and asked retailers to display the label-free side). Research suggests clear labels can cut sales of labeled products by up to 25%.</p>`,
      questions: [
        { q: "Which segment(s) of the general environment does this issue involve?", model: "<strong>Political/legal</strong> (FDA regulation), <strong>sociocultural</strong> (greater concern for health and healthy diets), and indirectly <strong>economic</strong> (sales impact)." },
        { q: "As a snack-company executive, would you support labels? Could they help your business?", model: "A strong answer weighs both sides: labels threaten sales (up to −25%) of unhealthy products, but proactive firms can turn the trend into an <strong>opportunity</strong> — reformulate products, launch healthier lines, and build trust (like Apple turned privacy into an advantage)." },
        { q: "Would you support lawsuits to avoid labels? Consider ethics and stakeholders.", model: "Lawsuits may delay regulation but risk reputational damage and conflict with public-health stakeholders. Workarounds like the Mexican box trick raise ethical concerns. A long-term view favors adapting rather than fighting a strong sociocultural trend." }
      ]
    },
    {
      id: "ex-review", type: "case", title: "Summary Review Questions (from the textbook)",
      scenario: "<p>Try answering each question out loud or in writing before revealing the model answer.</p>",
      questions: [
        { q: "1. Why must managers be aware of a firm’s external environment?", model: "To minimize threats and exploit opportunities. Focusing only on internal efficiency risks obsolescence (buggy whips); assumptions (theory of the business) can drift from reality. Effective managers proactively detect early warning signals (perceptual acuity) — e.g., Intel missed the AI/GPU shift." },
        { q: "2. What is gathering and analyzing competitive intelligence, and why is it important?", model: "CI = collecting and interpreting data on competitors, defining the industry, identifying rivals’ strengths and weaknesses. It helps the firm avoid surprises, anticipate rivals’ moves, and decrease response time. It must be done ethically and must not blind the firm to new competitors." },
        { q: "3. Discuss and describe the six elements of the general environment.", model: "Demographic (population traits), sociocultural (values, beliefs, lifestyles), political/legal (laws, regulation, taxes), technological (innovation, knowledge), economic (interest rates, GDP, CPI, unemployment), global (foreign markets, competition, trade, exchange rates)." },
        { q: "4. Select one element and describe changes in an industry that interests you.", model: "Use: Segment → Trend → Industry impact → Response. Example: Technological — AI customer-service tools let Concentrix agents handle a full shift’s calls by lunchtime → call-center industry must retrain staff and compete on AI capability." },
        { q: "5. How can the five forces be used to determine average expected profitability in an industry?", model: "Assess each force (entrants, buyers, suppliers, substitutes, rivalry). The stronger the forces collectively, the lower the industry’s average profit potential; weak forces mean higher potential. Quantify where possible and use a full business-cycle time frame." },
        { q: "6. What are some limitations (caveats) of five-forces analysis?", model: "(1) Low-profit industries can still be profitable for good strategies (WellPoint); (2) it assumes a zero-sum game and may ignore win–win relationships (GM’s suppliers); (3) it is static — extended by game theory and the value net (complementors)." },
        { q: "7. How are the general and industry environments related? How can this affect profitability?", model: "General-environment trends reshape the five forces: e.g., technology (wearables) created substitutes for sleep clinics; political tariffs reduce foreign entrants for EVs; AI lets Walmart reduce supplier power. So changes in the general environment can raise or lower an industry’s profitability." },
        { q: "8. Explain strategic groups. What are the performance implications?", model: "Clusters of firms with similar strategies within an industry. Rivalry is strongest within groups. They help identify mobility barriers, marginal (stuck-in-the-middle) firms, future directions, and the effect of trends on each group — all of which affect performance." }
      ]
    }
  ],

  careerTips: [
    { title: "Be an environmentally aware professional", text: "Scan, monitor, and gather intelligence (e.g., on LinkedIn) to find job opportunities and understand how employers’ expectations are changing." },
    { title: "Do a personal SWOT", text: "Periodically evaluate your strengths, weaknesses, opportunities, and threats — then work on your weaknesses." },
    { title: "Map the general environment to your career", text: "Pick 2–3 trends (technology change, aging population, minimum wage) and assess how they affect your career choices." },
    { title: "Five-forces before an interview", text: "Analyze the employer’s industry to sound knowledgeable — and to judge whether its long-term profit potential means good career opportunities." }
  ]
});
