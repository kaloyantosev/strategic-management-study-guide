/* Chapter 7 — International Strategy: Creating Value in Global Markets
   Source: Dess et al., Strategic Management: Text & Cases (McGraw Hill) */
window.STUDY_CHAPTERS = window.STUDY_CHAPTERS || [];
window.STUDY_CHAPTERS.push({
  id: "ch7",
  number: 7,
  title: "International Strategy",
  tagline: "How multinational firms evaluate national competitiveness, balance cost reduction against local adaptation, navigate political and cultural risks, and choose optimal foreign entry modes.",

  objectives: [
    { code: "LO 7-1", text: "Understand the importance of international expansion as a viable diversification strategy.", topics: ["t1"] },
    { code: "LO 7-2", text: "Identify the sources of national advantage; that is, why an industry in a given country is more (or less) successful than the same industry in another country.", topics: ["t2"] },
    { code: "LO 7-3", text: "Explain the motivations (or benefits) and the risks associated with international expansion, including the emerging trend for greater offshoring and outsourcing activity.", topics: ["t3", "t4", "t5"] },
    { code: "LO 7-4", text: "Explain the two opposing forces—cost reduction and adaptation to local markets—that firms face when entering international markets.", topics: ["t6"] },
    { code: "LO 7-5", text: "Identify the advantages and disadvantages associated with each of the four basic strategies: international, global, multidomestic, and transnational.", topics: ["t6", "t7"] },
    { code: "LO 7-6", text: "Understand the difference between regional companies and truly global companies.", topics: ["t8"] },
    { code: "LO 7-7", text: "Identify the four basic types of entry strategies and the relative benefits and risks associated with each of them.", topics: ["t9"] }
  ],

  bigPicture: `
    <p>International expansion is a powerful form of corporate diversification — but winning abroad requires mastering three connected layers of decisions:</p>
    <div class="layers">
      <div class="layer outer"><span>1. Assess National Advantage, Motives &amp; Risks (LO 7-1 to 7-3)</span><small>Porter’s Diamond · 6 Expansion Motives · Political/Economic/Currency/Mgmt Risks · Offshoring Hidden Costs</small>
        <div class="layer inner"><span>2. Balance Cost Reduction vs. Local Adaptation (LO 7-4 to 7-6)</span><small>International · Global · Multidomestic · Transnational · Regionalization &amp; Trading Blocs</small>
          <div class="layer core"><span>3. Pick Entry Mode &amp; Pace (LO 7-7)</span><small style="color:#e0e7ff;margin:4px 0 0">Export → License/Franchise → Alliance/JV → WOS</small></div>
        </div>
      </div>
    </div>
    <p>Success overseas demands matching your <strong>global strategy</strong> and <strong>entry mode</strong> to real national differences — not assuming “one size fits all.”</p>`,

  openingCase: {
    title: "Learning from Mistakes: Ford’s “World Car” Approach Falters in China",
    html: `<p>When Ford entered China in <strong>2001</strong>, it leaned on a standardized <strong>“world car”</strong> (global) strategy — selling similar models worldwide to capture design and manufacturing economies of scale. By <strong>2014</strong>, Ford peaked at <strong>#6 in China</strong> with nearly <strong>5% market share</strong>. Then sales plunged: by early <strong>2018</strong>, Ford sank to <strong>18th place</strong> and posted a rare Q1 financial loss in China.</p>
    <p><strong>What went wrong?</strong> China grew into the world’s largest auto market (and #1 EV market), and Chinese buyers demanded advanced Internet connectivity, top fuel economy, and electric vehicles tailored differently from North American or European tastes. Keeping engineering and design outside China left Ford out of touch — as the Chinese proverb warns, <em>“Distant water won’t quench your thirst.”</em></p>
    <p><strong>Ford’s pivot:</strong> Separated China from Asia-Pacific to report directly to Dearborn headquarters, hired local industry veteran <strong>Anning Chen</strong> (from Chery Jaguar Land Rover), and committed to launching <strong>50 new vehicles</strong> tailored to Chinese customers — accepting higher complexity to regain local relevance.</p>
    <p class="lesson"><strong>Lesson:</strong> Pure global standardization breaks down when a massive foreign market develops distinct, sophisticated customer demands.</p>`
  },

  topics: [
    /* ---------------------------------------------------------------- T1 */
    {
      id: "t1", lo: "LO 7-1", short: "Global Economy Overview",
      title: "Globalization & International Expansion as Diversification",
      summary: `<strong>Globalization</strong> — the spread of market capitalism and cross-border trade around the world — has transformed international expansion from an optional luxury into a survival requirement across industries like semiconductors, autos, aerospace, telecom, and consumer electronics. Rather than merely exporting finished goods, leading multinationals like <strong>GE</strong> scan the entire planet for specialized talent, suppliers, customers, and technologies. At the same time, rapid growth in emerging markets (now generating over half of global output) requires firms to adapt offerings for vastly different income distributions.`,
      keyPoints: [
        "<strong>Global scanning is mandatory for survival:</strong> In capital- and tech-intensive industries (semiconductors, autos, aircraft, telecom, computers, electronics), firms must continuously scan the globe for competitors, customers, talent, suppliers, and technology.",
        "<strong>GE’s global wind-turbine network (92-ton turbines):</strong> Uses 4 specialized R&amp;D hubs working together — <em>China</em> (microprocessors controlling blade pitch), <em>India / Bangalore</em> (mathematical models maximizing material efficiency), <em>U.S. / Niskayuna, NY</em> (power-systems design with researchers from 55 countries), and <em>Munich, Germany</em> (smart turbines calculating wind speed &amp; signaling nearby turbines).",
        "<strong>Shift toward emerging markets:</strong> Over <strong>half of world output</strong> now comes from emerging markets (collectively ~half of global GDP in 2024), driving living-standard convergence worldwide.",
        "<strong>Fortune Global 500 surge:</strong> The number of emerging-market corporations in the world’s 500 biggest companies jumped <strong>8×</strong> — from just <strong>20 in 1995 to 160 in 2024</strong>.",
        "<strong>Concrete market shifts:</strong> <strong>China</strong> surpassed the United States as the world’s largest automobile market in <strong>2009</strong>; while smartphone sales slowed in Western Europe (2021), they surged across Africa, Asia, and the Middle East.",
        "<strong>Income-inequality challenge:</strong> Developing nations exhibit much wider income distributions than wealthy economies, leaving billions below the poverty line even amid rapid GDP growth — forcing multinationals to redesign products and price points for lower-income buyers."
      ],
      definitions: [
        { term: "Globalization", def: "The rise and spread of market capitalism, cross-border trade, and economic interdependence around the world, creating vast opportunities and competitive threats for multinational firms." },
        { term: "World car approach", def: "A global standardization strategy (initially used by Ford in China) that sells largely identical vehicle models worldwide to maximize design and manufacturing economies of scale." }
      ],
      tables: [
        { title: "GE’s Globally Dispersed R&amp;D for 92-Ton Wind Turbines",
          headers: ["R&amp;D Hub Location", "Specialized Value-Chain Contribution"],
          rows: [
            ["<strong>China</strong>", "Microprocessors controlling wind-turbine blade pitch"],
            ["<strong>Bangalore, India</strong>", "Mathematical models maximizing turbine material efficiency"],
            ["<strong>Niskayuna, New York (U.S.)</strong>", "Power-systems design (researchers drawn from 55 countries)"],
            ["<strong>Munich, Germany</strong>", "Smart-turbine sensors calculating wind speed &amp; signaling neighbor turbines"]
          ] }
      ],
      example: {
        title: "Applied case: Emerging-Market Ascent &amp; Ford’s China Wake-Up Call",
        context: "Compare how global economic power shifted and why legacy Western playbooks fall short.",
        steps: [
          "<strong>Macro shift:</strong> Emerging-market firms in the Fortune Global 500 grew from <strong>20 (1995) to 160 (2024)</strong>, and China became the #1 auto market in 2009.",
          "<strong>Strategic consequence:</strong> When Ford treated China as a secondary outlet for Western “world cars” engineered abroad, it dropped from #6 (2014) to #18 (2018) — proving multinationals must build genuine local capability in major emerging markets."
        ],
        takeaway: "Globalization is no longer Western firms selling leftovers abroad; emerging markets are core engines of demand, innovation, and world-class rivals."
      },
      examTip: "Remember the headline globalization numbers: <strong>160 Fortune Global 500 firms</strong> from emerging markets in 2024 (up from 20 in 1995), <strong>~50% of global GDP</strong> from developing countries, and China becoming the #1 auto market in <strong>2009</strong>."
    },

    /* ---------------------------------------------------------------- T2 */
    {
      id: "t2", lo: "LO 7-2", short: "Porter’s National Diamond",
      title: "Porter’s Diamond of National Advantage",
      summary: `Why does Germany dominate luxury cars, Italy dominate fashion footwear, and India dominate software exports? Harvard’s Michael Porter (leading 30 researchers across 10 trading nations and 100+ industries) answered this with the <strong>diamond of national advantage</strong> — four mutually reinforcing home-country attributes: <strong>factor endowments</strong>, <strong>demand conditions</strong>, <strong>related and supporting industries</strong>, and <strong>firm strategy, structure, and rivalry</strong>. Porter’s overarching conclusion is striking: firms that win globally almost always survived <em>intensely competitive home markets</em> first, turning relentless local pressure into continuous innovation.`,
      keyPoints: [
        "<strong>Attribute 1 — Factor Endowments:</strong> Beyond inherited land/labor/capital, advanced nations <em>create</em> specialized, industry-specific factors (skilled engineers, communication/banking infrastructure) and deploy them rapidly. Scarcity can even spark advantage: <strong>Japan’s</strong> tiny landmass made warehouse space prohibitively expensive, pushing Japanese manufacturers to invent <strong>just-in-time (JIT) inventory</strong>.",
        "<strong>Attribute 2 — Demand Conditions:</strong> Sophisticated, demanding home buyers pressure firms to hit high standards, innovate faster, and anticipate future global needs — e.g., <strong>Denmark’s</strong> strong environmental awareness pushed Danish firms to become global export leaders in <strong>water pollution control equipment</strong>.",
        "<strong>Attribute 3 — Related &amp; Supporting Industries:</strong> World-class local suppliers deliver timely, cost-effective inputs, joint R&amp;D, and fast knowledge sharing — e.g., <strong>Italian footwear</strong> makers sit right beside leather suppliers, learning new textures, colors, and techniques at the prototype stage long before foreign rivals.",
        "<strong>Attribute 4 — Firm Strategy, Structure &amp; Rivalry (Strongest Predictor!):</strong> Among all four points of Porter’s diamond, <strong>intense domestic rivalry</strong> is perhaps the single strongest indicator of global success — e.g., fierce European grocery competition forced <strong>Aldi</strong> and <strong>Tesco</strong> to build ultra-lean supply chains that made them global powerhouses.",
        "<strong>Exhibit 7.1 &amp; Strategy Spotlight 7.1 (India’s Software Diamond):</strong> India’s software export industry reached <strong>~$199 billion in 2024</strong>, serving <strong>over half of the Fortune 500</strong> (TCS, Infosys, Wipro + <strong>800+</strong> competing firms).",
        "<strong>How India’s 4 diamond points interact:</strong> (1) <em>Factor endowments</em> — universities &amp; firms created the world’s <strong>#2 annual output of scientists &amp; engineers</strong> (behind U.S.) with strong English and competitive wages; (2) <em>Demand conditions</em> — because domestic demand was initially weaker (dashed arrows in Exhibit 7.1), sophisticated <strong>U.S., German, Danish &amp; SE Asian</strong> customers supplied demanding standards; (3) <em>Related/supporting</em> — plunging 1990s IT hardware prices let India <em>leapfrog</em> legacy tech alongside telecom reforms; (4) <em>Rivalry</em> — 800+ firms &amp; low entry barriers drove overseas expansion."
      ],
      definitions: [
        { term: "Diamond of national advantage", def: "Michael Porter’s four-attribute framework explaining why specific industries in a given nation achieve superior global competitiveness: factor endowments, demand conditions, related/supporting industries, and firm strategy, structure, and rivalry." },
        { term: "Factor endowments (national advantage)", def: "A nation’s position in factors of production — especially created, industry-specific skilled labor, knowledge pools, and infrastructure — and the speed/efficiency with which they are deployed." },
        { term: "Demand conditions (national advantage)", def: "The nature and sophistication of home-market consumer demand for an industry’s products or services, which pushes domestic firms to upgrade and innovate." },
        { term: "Related and supporting industries (national advantage)", def: "The presence or absence in a nation of internationally competitive supplier industries and related industries that provide efficient inputs, joint R&amp;D, and knowledge spillovers." },
        { term: "Firm strategy, structure, and rivalry (national advantage)", def: "National conditions governing how companies are created, organized, and managed, plus the intensity of domestic rivalry — the strongest predictor of global competitive success." }
      ],
      visual: `
        <div class="dia-wrap">
          <div class="dia-grid">
            <div class="dia-node top">
              <b>Firm Strategy, Structure &amp; Rivalry</b>
              <small>Strongest predictor of global success!<br/><em>India:</em> 800+ firms, low entry barriers (TCS, Infosys, Wipro)</small>
            </div>
            <div class="dia-node left">
              <b>Demand Conditions</b>
              <small>Sophisticated buyers push innovation<br/><em>India:</em> Strong <strong>U.S. / EU</strong> demand supplemented weaker domestic demand</small>
            </div>
            <div class="dia-center">
              <span>Porter’s<br/>Diamond</span>
              <small>Mutually reinforcing system</small>
            </div>
            <div class="dia-node right">
              <b>Factor Endowments</b>
              <small>Created specialized skills &amp; infrastructure<br/><em>India:</em> #2 scientists/engineers, English, rising wages</small>
            </div>
            <div class="dia-node bottom">
              <b>Related &amp; Supporting Industries</b>
              <small>Competitive suppliers &amp; clusters<br/><em>India:</em> Universities, telecom reforms, leapfrogged 1990s IT hardware</small>
            </div>
          </div>
          <div class="dia-foot"><strong>Classic Examples:</strong> Japan JIT (Factor scarcity) · Denmark water-pollution tech (Demand) · Italian leather/footwear (Supporting) · Aldi &amp; Tesco (Domestic rivalry)</div>
        </div>
        <p class="caption">Exhibit 7.1 — Porter’s Diamond of National Advantage Applied to India’s $199 Billion Software Export Industry</p>`,
      tables: [
        { title: "Porter’s Four Diamond Attributes — Summary &amp; Classic Examples",
          headers: ["Diamond Attribute", "Key Mechanism", "Classic National Example"],
          rows: [
            ["<strong>Factor Endowments</strong>", "Created specialized talent, infrastructure &amp; rapid deployment (even overcoming scarcity)", "<strong>Japan</strong> (scarce land → JIT inventory); <strong>India</strong> (#2 scientists/engineers)"],
            ["<strong>Demand Conditions</strong>", "Demanding buyers force higher quality &amp; early innovation", "<strong>Denmark</strong> (eco-conscious buyers → water pollution control leader)"],
            ["<strong>Related &amp; Supporting Industries</strong>", "Close supplier clusters spark joint R&amp;D &amp; early trend sensing", "<strong>Italy</strong> (footwear makers &amp; leather suppliers co-designing prototypes)"],
            ["<strong>Firm Strategy, Structure &amp; Rivalry</strong>", "Fierce domestic competition sharpens efficiency &amp; forces global expansion", "<strong>Europe</strong> grocery rivalry → <strong>Aldi</strong> &amp; <strong>Tesco</strong>; <strong>India</strong> 800+ IT firms"]
          ] }
      ],
      example: {
        title: "Applied case: How India Built a $199 Billion Software Export Powerhouse (Spotlight 7.1)",
        context: "Why did India — a developing economy — come to serve over half of the Fortune 500 in IT and software?",
        steps: [
          "<strong>Created factors:</strong> Universities and firms invested heavily in engineering education (now #2 globally) paired with widespread English fluency.",
          "<strong>Global demand substitution:</strong> Because early local IT demand was modest, demanding U.S., German, and Danish clients pushed Indian firms to build cutting-edge enterprise solutions.",
          "<strong>Hardware leapfrogging + fierce rivalry:</strong> Falling 1990s IT hardware costs let latecomer India skip outdated mainframes, while <strong>800+ local rivals</strong> forced giants like TCS, Infosys, and Wipro to stay relentless and expand abroad."
        ],
        takeaway: "National advantage isn’t inherited luck — it is engineered when created talent, demanding customers, strong ecosystems, and fierce domestic rivalry reinforce one another."
      },
      examTip: "If an exam question asks which single point of Porter’s diamond is the <strong>strongest indicator of global competitive success</strong>, the answer is <strong>intense domestic rivalry</strong> (Firm Strategy, Structure, and Rivalry)."
    },

    /* ---------------------------------------------------------------- T3 */
    {
      id: "t3", lo: "LO 7-3", short: "Expansion Motivations",
      title: "Six Motivations for International Expansion",
      summary: `<strong>Multinational firms</strong> expand across borders for six powerful strategic motivations: tapping massive overseas markets to capture economies of scale, exploiting cross-border <strong>arbitrage opportunities</strong>, extending mature product life cycles, optimizing the physical location of every value-chain activity, capturing cross-border learning that improves home performance, and pioneering <strong>reverse innovation</strong>. Together, these motivations let firms both cut costs and build stronger differentiation than purely domestic rivals.`,
      keyPoints: [
        "<strong>1. Increase Market Size &amp; Economies of Scale:</strong> World population passed <strong>8.2 billion (2025)</strong> with the U.S. under <strong>5%</strong>; in 2024, <strong>over half of Asia’s population</strong> was middle class or wealthier. Larger global volume amortizes massive fixed R&amp;D/production costs — e.g., <strong>Boeing</strong> jets, <strong>Microsoft</strong> Windows, and Hollywood blockbusters (<strong>70%</strong> of <em>Avengers: Endgame’s</em> $2.8B and <strong>70%</strong> of <em>Frozen’s</em> $1.3B box office came from overseas).",
        "<strong>2. Arbitrage Opportunities:</strong> Buying where inputs/capital are cheap and selling where prices are higher — across <em>any</em> value-chain stage (<strong>Walmart’s</strong> global sourcing; call centers in India, plants in China/Vietnam, R&amp;D in Europe; borrowing cheap capital globally to fund high-return projects; bulk supplier clout).",
        "<strong>3. Enhance a Product’s Growth Potential (Life-Cycle Extension):</strong> Revive products mature at home by expanding into faster-growing foreign markets — e.g., <strong>Coca-Cola</strong> and <strong>PepsiCo</strong> abroad; <strong>Procter &amp; Gamble</strong> relocated its global skin, cosmetics, and personal-care HQ from Cincinnati to <strong>Singapore</strong> to sit closer to booming Asia.",
        "<strong>4. Optimize Location of Value-Chain Activities (3 benefits):</strong> (a) <em>Performance enhancement</em> (differentiation) — <strong>Microsoft’s</strong> Cambridge, UK research lab; PwC <strong>Strategy&amp;</strong> survey of the 1,000 most innovative firms found spending <strong>60%+ of R&amp;D overseas</strong> yielded higher operating margins, ROA, and operating income growth; (b) <em>Cost reduction</em> (cost leadership) — <strong>Nike</strong> in China/Vietnam/Indonesia, <strong>Volkswagen</strong> in Chattanooga, TN (low labor + rail/river shipping); (c) <em>Risk reduction</em> — <strong>Ford</strong> &amp; <strong>Toyota</strong> spreading high-cost manufacturing across countries to hedge USD/JPY currency swings.",
        "<strong>5. Learning Opportunities:</strong> Exposure to foreign demands, R&amp;D, and practices lifts performance everywhere — <strong>L’Oréal</strong> acquired two U.S. firms specializing in Black/textured hair care, then built a new European division and expanded into Africa. Research shows overseas acquisitions boost <strong>home-market performance by +12% on average</strong>.",
        "<strong>6. Explore Reverse Innovation:</strong> Instead of building pricey products for rich home markets and tweaking them slightly for developing nations, firms like <strong>GE</strong> design ultra-cost-effective, functional products specifically for India/China — and then sell them successfully into <em>value segments of wealthy countries</em>."
      ],
      definitions: [
        { term: "Multinational firms", def: "Corporations that manage value-chain operations, production, marketing, or R&amp;D across multiple countries to capture global market, cost, and learning advantages." },
        { term: "Arbitrage opportunities", def: "Creating value by sourcing inputs, labor, technology, or financial capital where they are cheapest worldwide and selling outputs where they command higher prices." },
        { term: "Reverse innovation", def: "Developing affordable, functional products specifically to meet emerging-market needs (e.g., India, China) and subsequently introducing them into value-conscious segments of developed countries (e.g., GE)." }
      ],
      tables: [
        { title: "Six Motivations for International Expansion — Quick Reference",
          headers: ["Motivation", "Core Strategic Payoff", "Textbook Examples"],
          rows: [
            ["<strong>1. Market Size &amp; Scale</strong>", "Tap 95%+ non-U.S. population &amp; amortize fixed R&amp;D", "Boeing, Microsoft, <em>Avengers: Endgame</em> (70% overseas), <em>Frozen</em> (70%)"],
            ["<strong>2. Arbitrage</strong>", "Exploit factor-cost &amp; capital-cost gaps across borders", "<strong>Walmart</strong>; call centers (India), plants (Vietnam), R&amp;D (Europe)"],
            ["<strong>3. Extend Product Life Cycle</strong>", "Find high-growth demand for domestically mature items", "Coca-Cola, PepsiCo; <strong>P&amp;G</strong> moving skincare HQ to Singapore"],
            ["<strong>4. Optimize Value-Chain Location</strong>", "Performance enhancement, cost reduction, or currency-risk hedging", "<strong>Microsoft</strong> (Cambridge), <strong>Nike</strong> (Asia), <strong>VW</strong> (Chattanooga), <strong>Ford/Toyota</strong>"],
            ["<strong>5. Learning Opportunities</strong>", "Transfer foreign know-how home (+12% home boost)", "<strong>L’Oréal</strong> acquiring U.S. textured-hair firms → Europe &amp; Africa"],
            ["<strong>6. Reverse Innovation</strong>", "Build ultra-value products for emerging markets → export to rich nations", "<strong>GE</strong> affordable medical/industrial innovations"]
          ] }
      ],
      example: {
        title: "Applied case: L’Oréal’s Learning Loop &amp; P&amp;G’s Singapore Move",
        context: "International expansion creates far more than extra export volume — it reshapes innovation and organizational structure.",
        steps: [
          "<strong>Cross-border learning (L’Oréal):</strong> Buying two U.S. specialists taught French giant L’Oréal textured-hair science it lacked at home — fueling a brand-new European division and African expansion.",
          "<strong>Chasing growth centers (P&amp;G):</strong> Because Asian skincare demand dwarfed mature U.S. growth, P&amp;G physically relocated its global skincare/cosmetics headquarters from Cincinnati to <strong>Singapore</strong>."
        ],
        takeaway: "Top multinationals don’t just sell abroad — they move headquarters, R&amp;D (≥60% overseas for top innovators), and learning engines to where growth and talent live."
      },
      examTip: "Distinguish <strong>reverse innovation</strong> (innovate for emerging markets FIRST, then bring to wealthy value segments — GE) from traditional international diffusion (build for rich home market first, then tweak for abroad)."
    },

    /* ---------------------------------------------------------------- T4 */
    {
      id: "t4", lo: "LO 7-3", short: "International Risks",
      title: "Risks of International Expansion: Political, Economic, Currency & Management",
      summary: `International expansion brings four major categories of risk that can wipe out expected profits: <strong>political risk</strong> (instability, tariffs, weak <strong>rule of law</strong>), <strong>economic risk</strong> (weak IP protection and <strong>counterfeiting</strong>), <strong>currency risk</strong> (exchange-rate swings eroding overseas earnings), and <strong>management risk</strong> (cultural blunders and shifting generational workplace norms). Smart managers use country risk ratings (such as <em>Euromoney</em> and AM Best’s 1–5 scale in Exhibit 7.2), hedge currencies, localize sensitive messaging, and continuously adapt to geopolitical and generational shifts.`,
      keyPoints: [
        "<strong>Country Risk Ratings (Exhibit 7.2 — AM Best, Aug 2024; 1 = Lowest Risk, 5 = Highest Risk):</strong> Score <strong>1</strong> = Canada, Norway, U.S., Singapore; <strong>2</strong> = Hong Kong, South Korea; <strong>3</strong> = China; <strong>4</strong> = South Africa, Bahrain, Kazakhstan, Colombia; <strong>5</strong> = Russia, Argentina, Libya.",
        "<strong>Political Risk &amp; Geopolitics:</strong> Unrest, war, or terrorism (e.g., Egypt, Libya, Syria) destroy assets and halt payments. <strong>Strategy Spotlight 7.2 (China EV Exports):</strong> China overtook Japan as the #1 auto exporter in <strong>2023</strong>, splitting global auto markets over trade tensions. <strong>VW</strong> “silos” China-developed tech; <strong>Nissan</strong> found ~<strong>60%</strong> of countries don’t restrict Chinese cars (2024) and exports from China; <strong>Ford &amp; Tesla</strong> use China as an export hub for SE Asia &amp; Middle East; <strong>BYD &amp; Geely</strong> build local/regional plants for tariffed U.S./EU markets while exporting aggressively to Mexico, SE Asia, and the Middle East.",
        "<strong>Rule of Law Risk (Developing AND Developed Nations):</strong> In 2008, <strong>Renault</strong> paid $1B for 25% of Russia’s <strong>AvtoVAZ</strong>; in 2009, PM Vladimir Putin threatened dilution unless Renault injected more aid — because Russian courts couldn’t protect its claim, Renault had to transfer <strong>$300M+</strong> in tech/expertise. Even the <strong>U.S.</strong> fell outside the top 10 in the <strong>2024 IMD World Competitiveness Ranking</strong> (ranking <strong>#34</strong> in government efficiency); <strong>84%</strong> of surveyed Harvard Business School alumni execs recently chose foreign locations for new operations.",
        "<strong>Economic Risk &amp; Counterfeiting:</strong> Weak IP laws cost firms like <strong>Microsoft</strong> billions in piracy (China, Eastern Europe). <strong>Counterfeiting</strong> (ICC estimate: <strong>&gt;$1.79 trillion by 2030</strong>, &gt;2% of world output; ICC’s Jeffrey Hardy) now spans chemicals, pharmaceuticals, and aircraft parts — a Univ. of Florida study found <strong>25%</strong> of pesticides in parts of Europe are counterfeit (often toxic).",
        "<strong>Currency Risk:</strong> A stronger U.S. dollar hurts U.S. exporters (goods look pricier abroad) AND shrinks translated overseas profits — e.g., a U.S. firm earning a <strong>20% profit in euros</strong> in Italy sees its entire profit wiped out in dollars if the euro depreciates <strong>20%</strong> against the dollar (firms use financial hedging).",
        "<strong>Management Risk (Culture &amp; Shifting Values):</strong> Cultural symbols run deep — <strong>Coca-Cola</strong> turned Italy/world landmarks into Coke bottles fine, but turning Greece’s Parthenon (“holy rock”) into Coke bottles sparked national outrage and forced an apology.",
        "<strong>Strategy Spotlight 7.3 (Gen Z vs. China’s “996” Culture — Baidu):</strong> China’s “996” tech schedule (9 a.m.–9 p.m., 6 days/wk) sparked Gen Z burnout and “lying flat” / “letting it rot” movements. When <strong>Baidu</strong> PR VP <strong>Qu Jing</strong> posted viral videos saying <em>“I’m not your mom”</em> and <em>“I only care about your results,”</em> public backlash knocked Baidu’s stock down <strong>&gt;4%</strong>, forcing Baidu to fire her and pledge workplace reform."
      ],
      definitions: [
        { term: "Political risk", def: "Threats to a firm’s foreign operations from social unrest, military conflict, trade restrictions/tariffs, arbitrary government interference, or absence of the rule of law." },
        { term: "Rule of law", def: "The consistent, uniform, and impartial enforcement of established legal rules — whose absence leads to arbitrary government decisions and unenforceable ownership claims (e.g., Renault–AvtoVAZ)." },
        { term: "Economic risk", def: "Financial threats in foreign markets including weak enforcement of intellectual property rights, piracy, counterfeiting, and macroeconomic instability." },
        { term: "Counterfeiting", def: "A direct theft of intellectual property rights through unauthorized imitation of products — projected by ICC to exceed $1.79 trillion by 2030 across luxury goods, pharma, chemicals, and aircraft parts." },
        { term: "Currency risk", def: "The risk that fluctuations in foreign exchange rates will increase production costs, make exports less competitive, or shrink the home-currency value of overseas profits." },
        { term: "Management risk", def: "Challenges managers face responding to foreign differences in culture, customs, language, income levels, distribution systems, and evolving workplace/generational values." }
      ],
      formulas: [
        { name: "Currency Translation Impact", formula: "Home-Currency Profit ≈ Foreign-Currency Profit %  +  % Change in Foreign Currency vs. Home Currency", explain: "Example: +20% euro profit in Italy + (−20% euro depreciation vs. USD) = 0% USD profit!" }
      ],
      tables: [
        { title: "Exhibit 7.2 — Sample AM Best Country Risk Ratings (Aug 14, 2024; 1 = Low, 5 = High)",
          headers: ["Risk Tier", "Countries", "Economic / Political / Financial Snapshot"],
          rows: [
            ["<span class='hi'>1 (Lowest)</span>", "Canada, Norway, United States, Singapore", "All 1s for Canada; U.S. political = 2; Norway/Singapore economic = 2"],
            ["<strong>2 (Low)</strong>", "Hong Kong, South Korea", "HK political = 3, financial = 1; South Korea economic = 1, pol/fin = 2"],
            ["<strong>3 (Moderate)</strong>", "China", "Economic = 2, Political = 3, Financial = 3"],
            ["<strong>4 (High)</strong>", "South Africa, Bahrain, Kazakhstan, Colombia", "Economic = 4 across all; Political 3–4; Financial 3–4"],
            ["<span class='lo'>5 (Highest)</span>", "Russia, Argentina, Libya", "5s across nearly every dimension (Argentina political = 4)"]
          ] },
        { title: "Four Major Categories of International Risk",
          headers: ["Risk Type", "Core Threat", "Textbook Case"],
          rows: [
            ["<strong>Political Risk</strong>", "Conflict, tariffs, weak rule of law", "Renault–AvtoVAZ ($300M+ forced tech transfer); China EV tariffs (VW, BYD)"],
            ["<strong>Economic Risk</strong>", "Weak IP enforcement, piracy, counterfeiting", "Microsoft piracy; ICC $1.79T counterfeit goods; 25% fake EU pesticides"],
            ["<strong>Currency Risk</strong>", "FX swings wiping out overseas earnings", "U.S. firm’s 20% Italian euro profit erased by 20% euro drop"],
            ["<strong>Management Risk</strong>", "Cultural blunders &amp; shifting workforce values", "Coca-Cola Parthenon ad apology; Baidu VP Qu Jing (&gt;4% stock drop)"]
          ] }
      ],
      example: {
        title: "Applied case: Auto Giants Adapting to China EV Geopolitical Risk (Spotlight 7.2)",
        context: "China became the #1 auto exporter in 2023 on EV leadership, triggering tariffs in the U.S. and EU while other regions welcome Chinese cars.",
        steps: [
          "<strong>Western/Japanese responses:</strong> <strong>VW</strong> silos China-developed tech to contain geopolitical fallout; <strong>Nissan</strong> (noting ~60% of nations don’t restrict Chinese cars), <strong>Ford</strong>, and <strong>Tesla</strong> use China’s low-cost EV ecosystem as an export hub strictly for welcoming markets (SE Asia, Middle East).",
          "<strong>Chinese responses:</strong> <strong>BYD</strong> and <strong>Geely</strong> jump over U.S./EU tariffs by building local/regional factories while aggressively exporting directly to Mexico, SE Asia, and the Middle East."
        ],
        takeaway: "Geopolitical risk doesn’t force total retreat — leading multinationals regionalize hubs and ring-fence sensitive tech."
      },
      examTip: "Be sure you know the exact mechanics of <strong>currency appreciation</strong>: a stronger U.S. dollar hurts U.S. exporters <em>and</em> lowers dollar-translated profits of U.S. overseas branches."
    },

    /* ---------------------------------------------------------------- T5 */
    {
      id: "t5", lo: "LO 7-3", short: "Outsourcing & Offshoring",
      title: "Global Dispersion of Value Chains: Outsourcing & Offshoring",
      summary: `Falling transport and digital-coordination costs have shattered the old model of keeping an entire value chain in one country — today even a single “U.S. car” generates only <strong>37%</strong> of its production value inside the United States. Managers disperse activities worldwide through <strong>outsourcing</strong> (hiring an outside firm, domestic or foreign) and <strong>offshoring</strong> (moving an activity to a foreign country, in-house or outsourced) across both manufacturing and white-collar services. Yet offshoring’s visible wage savings are frequently overwhelmed by <strong>seven hidden costs</strong> and fragile global supply chains, causing <strong>56%</strong> of offshoring firms in an AMR study to see total costs <em>rise</em>.`,
      keyPoints: [
        "<strong>Globalized value chains (WTO U.S. car breakdown):</strong> 30% Korea (assembly) + 17.5% Japan (components/tech) + 7.5% Germany (design) + 4% Taiwan/Singapore (minor parts) + 2.5% UK (marketing/ads) + 1.5% Ireland/Barbados (data processing) = only <strong>37% U.S. production value</strong>! Similarly, <strong>Nike</strong> does R&amp;D/ads in the U.S., manufacturing in China/Indonesia/Vietnam, and sales globally.",
        "<strong>Outsourcing vs. Offshoring (often paired, NOT identical):</strong> <strong>Outsourcing</strong> = contracting an external firm (domestic OR foreign) to do a task; <strong>Offshoring</strong> = shifting an activity abroad (either to your own foreign subsidiary — like <strong>Microsoft &amp; Intel</strong> R&amp;D labs in India — or to a foreign supplier).",
        "<strong>Rise of white-collar service offshoring (since mid-1990s):</strong> Previously services seemed non-offshorable (“you can’t separate barber and client”); today <strong>Bangalore, India</strong> prepares U.S. tax returns, and U.S.-trained radiologists in India read U.S. hospital chest X-rays and CT scans at <strong>half the cost</strong>, tapping vast science/engineering pools in India, China, and Singapore.",
        "<strong>The Offshoring Reality Check:</strong> An <strong>AMR Research</strong> study found <strong>56%</strong> of firms moving production offshore saw total costs <em>increase</em>; a separate study found <strong>70%</strong> of managers said sourcing in China cost more than initially estimated.",
        "<strong>Seven Hidden Costs of Offshoring:</strong> (1) <em>Total wage costs</em> (lower worker productivity requires more hours/staff), (2) <em>Indirect costs</em> (extra training, supervision, scrap, rework, security), (3) <em>Increased inventory</em> (longer transit ties up working capital), (4) <em>Reduced market responsiveness</em> (long supply lines cause brand damage &amp; obsolete clearance discounts), (5) <em>Coordination costs</em> (R&amp;D/mfg split hurts innovation; cross-timezone overtime), (6) <em>Weak IP protection</em> (lost trade secrets), and (7) <em>Wage inflation</em> (Chinese provincial minimum wages surged <strong>~170% between 2009 and 2024</strong>; UT Arlington’s Roger Meiners).",
        "<strong>Supply-Chain Disruption Risk:</strong> Over-reliance on one or a few countries exposes firms to trade wars and global shocks — <strong>GEP</strong> found COVID-19 supply-chain disruptions cut 2020 revenues of U.S. and European global firms by <strong>6% to 20%</strong>, making supply-chain resilience an executive priority."
      ],
      definitions: [
        { term: "Outsourcing", def: "Using an external firm (either domestic or foreign) to perform value-creating activities that were previously — or could be — performed in-house." },
        { term: "Offshoring", def: "Shifting a value-creating activity from a domestic location to a foreign country (either within a company-owned foreign facility, such as Microsoft R&amp;D in India, or via a foreign supplier)." }
      ],
      tables: [
        { title: "Outsourcing vs. Offshoring — Clean 2×2 Distinction",
          headers: ["Who Does the Work?", "Domestic Location", "Foreign Location (Offshoring)"],
          rows: [
            ["<strong>In-House (Own Employees)</strong>", "Traditional domestic operations", "<strong>Captive Offshoring</strong> (e.g., Microsoft &amp; Intel R&amp;D labs in India)"],
            ["<strong>External Firm (Outsourcing)</strong>", "Domestic outsourcing", "<strong>Offshore Outsourcing</strong> (e.g., Nike contracting factories in Vietnam/China)"]
          ] },
        { title: "Visible Savings vs. Seven Hidden Costs of Offshoring",
          headers: ["Immediately Visible Savings", "Hidden Costs That Emerge Over Time"],
          rows: [
            ["Lower hourly wage rates", "<strong>1. Total wage costs</strong> (lower productivity → more labor hours)"],
            ["Lower employee benefits", "<strong>2. Indirect costs</strong> (training, supervision, scrap, rework, security)"],
            ["Lower energy &amp; utility costs", "<strong>3. Increased inventory</strong> (capital tied up on long shipping routes)"],
            ["Lower regulatory costs", "<strong>4. Reduced market responsiveness</strong> (obsolescence &amp; steep markdowns)"],
            ["Lower local taxes", "<strong>5. Coordination costs</strong> (time-zone overtime; hampered R&amp;D-mfg innovation)"],
            ["—", "<strong>6. IP rights theft</strong> (losing trade secrets or costly safeguards)"],
            ["—", "<strong>7. Wage inflation</strong> (China provincial min. wages up ~170% in 2009–2024)"]
          ] }
      ],
      example: {
        title: "Applied case: Why 56% of Offshoring Firms Saw Costs Rise",
        context: "Managers frequently approve offshoring based solely on hourly wage spreadsheets — ignoring operational friction.",
        steps: [
          "<strong>Spreadsheet illusion:</strong> Low hourly wages, taxes, and energy costs show up on Day 1.",
          "<strong>Operational reality:</strong> Lower productivity, extra scrap/rework, long ocean transit inventory, missed fashion/tech cycles, cross-timezone coordination, Chinese wage inflation (+170%), and COVID-style supply shocks (6%–20% revenue losses) routinely erase the headline wage gap."
        ],
        takeaway: "Always compare <em>total landed &amp; risk-adjusted cost</em> — not just hourly wage rates — before moving operations offshore."
      },
      examTip: "Don’t mix up <strong>outsourcing</strong> (outside firm, anywhere) with <strong>offshoring</strong> (foreign location, in-house or outside). Also memorize the AMR stat (<strong>56%</strong> higher total costs) and China’s <strong>~170%</strong> minimum-wage surge (2009–2024)."
    },

    /* ---------------------------------------------------------------- T6 */
    {
      id: "t6", lo: "LO 7-4, 7-5", short: "Opposing Pressures: Intl & Global",
      title: "Two Opposing Pressures + International & Global Strategies",
      summary: `When competing globally, firms face two conflicting forces: <strong>pressures to reduce costs</strong> (pushing toward standardization and centralized scale) versus <strong>pressures for local adaptation</strong> (pushing toward tailored products, channels, and pricing). Although Theodore Levitt famously argued for pure global standardization, real-world evidence proves “one size fits all” rarely holds — leading to four basic strategies (Exhibit 7.3). When adaptation pressures are weak, firms choose either an <strong>international strategy</strong> (low cost &amp; low adaptation pressures — exporting home-grown core competencies) or a <strong>global strategy</strong> (high cost &amp; low adaptation pressures — maximizing global scale and uniform quality).`,
      keyPoints: [
        "<strong>Theodore Levitt’s 3 global-standardization assumptions — and why evidence refutes them:</strong> (1) <em>Homogeneous global needs?</em> Refuted: Nestlé sells French-bread ham/pineapple pizza in the UK and Coca-Cola sells <em>Georgia</em> tonic in Japan; (2) <em>Sacrifice features for low price?</em> Refuted: growing demand for features, quality, and service in PCs, appliances, banking, watches; (3) <em>Massive global scale requires one product?</em> Refuted: flexible factory automation achieves scale at lower volumes, manufacturing is only part of total cost, and value chains include marketing/distribution. (Rare exceptions: Boeing jets, classic Coke.)",
        "<strong>Exhibit 7.3 (Integration–Responsiveness 2×2):</strong> Maps <em>Pressures to Lower Costs</em> (vertical) × <em>Pressures for Local Adaptation</em> (horizontal) into 4 “pure” strategies: <strong>International</strong> (Low/Low), <strong>Global</strong> (High Cost / Low Adapt), <strong>Multidomestic</strong> (Low Cost / High Adapt), and <strong>Transnational</strong> (High/High). Note: real firms blend elements of each.",
        "<strong>International Strategy (Low Cost / Low Adapt — Exhibit 7.4):</strong> Diffuses centralized parent R&amp;D and core competencies abroad with minor local tweaks; country units have low autonomy. Extreme example: <strong>“orphan” drugs</strong> (Gaucher &amp; Fabry diseases — <strong>Genzyme</strong>, <strong>Oxford GlycoSciences</strong> — up to $100,000/yr per patient); post-WWII U.S. giants (<strong>McDonald’s</strong>, <strong>Kellogg</strong>).",
        "<strong>International Strategy Trade-offs:</strong> <em>Strengths</em> — leverages parent core competencies; lower costs from minimal tailoring. <em>Limitations</em> — poor local adaptation can alienate buyers; fails to disperse activities to optimal locations (unlike Nike); ignores innovations originating in foreign subsidiaries. Growing low-cost global rivalry makes it harder to sustain.",
        "<strong>Global Strategy (High Cost / Low Adapt — Exhibit 7.5):</strong> Centralized corporate control, standardized products, and manufacturing/R&amp;D concentrated in a few locations to maximize economies of scale and amortize huge R&amp;D — common in <strong>pharmaceuticals, semiconductors, jet aircraft</strong>, and enterprise software (<strong>Siebel Systems’ Tom Siebel</strong>: global clients like IBM, Zurich, Citicorp demand uniform quality &amp; licensing worldwide).",
        "<strong>Global Strategy Trade-offs:</strong> <em>Strengths</em> — strong cross-unit integration, high scale economies, uniform worldwide quality standards, easy innovation transfer. <em>Limitations</em> — weak local responsiveness (forgoes growth), single-facility vulnerability/dependence, higher shipping &amp; tariff costs, and geographic isolation from changing markets."
      ],
      definitions: [
        { term: "International strategy", def: "A strategy (low cost pressure, low local adaptation pressure) based on centralized R&amp;D and worldwide diffusion of the parent company’s core competencies with only minor local adaptations (e.g., orphan drugs, McDonald’s, Kellogg)." },
        { term: "Global strategy", def: "A strategy (high cost pressure, low local adaptation pressure) emphasizing centralized corporate control, standardized worldwide products, and concentrated operations in a few locations to maximize economies of scale and uniform quality (e.g., semiconductors, jet aircraft, pharma)." }
      ],
      visual: `
        <div class="ir-wrap">
          <div class="ir-top-axis">PRESSURES FOR LOCAL ADAPTATION →</div>
          <div class="ir-grid">
            <div class="ir-corner"></div>
            <div class="ir-col">Low Local Adaptation</div>
            <div class="ir-col">High Local Adaptation</div>

            <div class="ir-row">High Cost<br/>Pressure</div>
            <div class="ir-cell g-glob">
              <b>Global Strategy</b>
              <small>Centralized · Standardized · Scale &amp; uniform quality<br/><em>e.g., Semiconductors, Jets, Pharma, Siebel</em></small>
            </div>
            <div class="ir-cell g-trans">
              <b>Transnational Strategy</b>
              <small>Optimal locations · Two-way learning · Scale + Fit<br/><em>e.g., Nestlé, Panasonic (China)</em></small>
            </div>

            <div class="ir-row">Low Cost<br/>Pressure</div>
            <div class="ir-cell g-intl">
              <b>International Strategy</b>
              <small>Diffuse parent core competencies · Minor tweaks<br/><em>e.g., Orphan drugs (Genzyme), Kellogg</em></small>
            </div>
            <div class="ir-cell g-multi">
              <b>Multidomestic Strategy</b>
              <small>Decentralized · Heavy local tailoring &amp; pricing<br/><em>e.g., Kraft Oreos, Netflix local shows</em></small>
            </div>
          </div>
        </div>
        <p class="caption">Exhibit 7.3 — Opposing Pressures (Cost Reduction vs. Local Adaptation) and the Four Basic Global Strategies</p>`,
      tables: [
        { title: "Exhibits 7.4 &amp; 7.5 — International vs. Global Strategy Trade-Offs",
          headers: ["Strategy", "Strengths", "Limitations"],
          rows: [
            ["<strong>International (Ex. 7.4)</strong>", "• Leverages &amp; diffuses parent knowledge/core competencies<br/>• Lower costs from minimal tailoring", "• Limited local market adaptation<br/>• Misses optimal dispersed locations &amp; foreign-unit innovations"],
            ["<strong>Global (Ex. 7.5)</strong>", "• Strong integration across businesses<br/>• High economies of scale (lower costs)<br/>• Uniform worldwide quality standards", "• Limited local market adaptation<br/>• High dependence on a single facility<br/>• Higher tariffs &amp; transportation costs; market isolation"]
          ] }
      ],
      example: {
        title: "Applied case: Genzyme’s “Orphan Drugs” vs. Siebel Systems’ Global Clients",
        context: "See why two industries with low local-adaptation pressure still choose different strategies.",
        steps: [
          "<strong>International Strategy (Genzyme / Oxford GlycoSciences):</strong> Severe rare diseases (Gaucher, Fabry) affect only a few thousand patients worldwide who pay up to <strong>$100,000/yr</strong> — neither cost pressure nor local-taste adaptation pressure is high, so diffusing centralized R&amp;D works.",
          "<strong>Global Strategy (Siebel Systems / Oracle):</strong> Global accounts like IBM, Citicorp, and Zurich Financial expect identical software quality and licensing terms worldwide while demanding competitive scale pricing — making centralized Global standardization ideal."
        ],
        takeaway: "Use International only when you hold rare competencies facing weak cost rivals; shift to Global when high R&amp;D and price rivalry demand massive worldwide scale."
      },
      examTip: "Be crystal clear on the difference between <strong>International</strong> (Low Cost / Low Adapt — leverages home competencies) and <strong>Global</strong> (High Cost / Low Adapt — pursues strict scale economies and centralized efficiency)."
    },

    /* ---------------------------------------------------------------- T7 */
    {
      id: "t7", lo: "LO 7-5", short: "Multidomestic & Transnational",
      title: "Multidomestic & Transnational Strategies (Plus 4-Strategy Comparison)",
      summary: `When local tastes, languages, regulations, and distribution channels vary sharply across borders, firms turn to either a <strong>multidomestic strategy</strong> (decentralizing decisions to heavily customize products and pricing per country) or a <strong>transnational strategy</strong> (simultaneously pursuing global efficiency, local responsiveness, and worldwide two-way organizational learning). As <strong>Netflix’s</strong> localized hits and <strong>Panasonic’s</strong> China turnaround illustrate, winning multinationals carefully calibrate <em>which</em> value-chain activities to centralize upstream for scale and <em>which</em> to decentralize downstream near the consumer.`,
      keyPoints: [
        "<strong>Multidomestic Strategy (Low Cost / High Adapt — Exhibit 7.6):</strong> Decentralized country units tailor products, branding, and pricing to local markets. <strong>Kraft Heinz Oreos:</strong> green tea (China), chocolate &amp; peanut butter (Indonesia), banana &amp; dulce de leche (Argentina), less sweet (China), less bitter (India), wafer-stick shape. Localized Chinese brand names: Reebok → <em>Rui bu</em> (“quick steps”), Lay’s → <em>Le shi</em> (“happy things”), Coca-Cola → <em>Ke Kou Ke Le</em> (“tasty fun”).",
        "<strong>Strategy Spotlight 7.4 (Streaming Wars Go Local):</strong> Nearly <strong>90%</strong> of Netflix’s 4M new Q1 2021 customers came outside the U.S./Canada, and ~<strong>50%</strong> of new content is produced abroad. Co-CEO <strong>Ted Sarandos</strong>: <em>“the more authentically local they are, the more likely they are to play around the world”</em> — proven by Korea’s <em>Squid Game</em> (#1 in 90 countries), prompting Netflix to invest <strong>$1B in Korean content</strong>. <strong>Disney+</strong> launched 50 intl projects (25% of pipeline) and <strong>Amazon Prime Video</strong> doubled local-language content every year since 2017.",
        "<strong>Multidomestic Risks &amp; Challenges:</strong> (1) Higher cost structure / lost scale (<strong>P&amp;G</strong> tried standardizing European diapers to cut cost, then had to add navel-covering diapers back for Italian mothers), (2) <em>Backfiring adaptation</em> (<strong>TGI Fridays</strong> added <em>kimchi</em> in South Korea — flopped because Koreans visited TGI Fridays wanting an authentic <em>American</em> experience!), (3) <em>Evolving optimal adaptation</em> (over-adaptation hurts as global media/travel converge tastes, while digital goods like music can grow even more localized), and (4) hard to transfer knowledge across autonomous subsidiaries.",
        "<strong>Transnational Strategy (High Cost / High Adapt — Exhibit 7.7):</strong> Optimizes <em>efficiency, local responsiveness, and worldwide organizational learning</em> by locating every value-chain activity where it performs best — neither fully centralized (Global) nor fully dispersed (Multidomestic).",
        "<strong>Nestlé’s Decentralization Rule (Former Chair Peter Brabeck):</strong> <em>Decentralize downstream primary activities</em> closest to consumers (branding, pricing, marketing, service, product adaptation) while <em>centralizing upstream primary &amp; support activities</em> (production, logistics, supply chain, IT, procurement) to capture scale economies.",
        "<strong>Strategy Spotlight 7.5 (Panasonic Moves Global → Transnational in China):</strong> After local rival <strong>Haier</strong> outcompeted Panasonic’s Japan-designed standardized goods in China, Panasonic built a <strong>China Lifestyle Research Center</strong> (later expanded to Europe &amp; India) using <strong>5 pillars</strong>: (1) <em>Dedicated unit</em> bridging local insight &amp; Japan R&amp;D, (2) <em>On-the-ground mission</em> (data interpretation → viable product proposals using standard global parts), (3) <em>Develop core local staff</em> (1 year of fieldwork/proposal coaching), (4) <em>Extend reach</em> (frequent HQ engineer contact), and (5) <em>Strengthen local authority</em> — unlocking <strong>two-way Japan ⇄ China knowledge flow</strong>.",
        "<strong>Transnational Risks:</strong> (1) Picking an optimal location doesn’t guarantee quality/productivity automatically — managers must execute (e.g., <strong>Ford in Mexico</strong> uses selective hiring &amp; low turnover to justify heavy training, achieving <em>both</em> lower wages AND higher productivity than U.S. plants!), and (2) <strong>knowledge transfer is NOT automatic</strong> across geographic, linguistic, and cultural barriers — firms must build formal sharing mechanisms."
      ],
      definitions: [
        { term: "Multidomestic strategy", def: "A decentralized strategy (low cost pressure, high local adaptation pressure) that differentiates products, branding, and pricing country by country to match local tastes, regulations, and channels (e.g., Kraft Oreos, localized streaming)." },
        { term: "Transnational strategy", def: "An integrated strategy (high cost pressure, high local adaptation pressure) that optimizes efficiency, local responsiveness, and worldwide two-way organizational learning by placing each value-chain activity in its optimal location (e.g., Nestlé, Panasonic)." }
      ],
      formulas: [
        { name: "Nestlé’s Transnational Value-Chain Split (Peter Brabeck)", formula: "Upstream & Support (Production, Logistics, Procurement, IT) → CENTRALIZE for Scale\nDownstream (Branding, Pricing, Marketing, Service) → DECENTRALIZE for Local Fit", explain: "Captures global size benefits without losing local consumer relevance." }
      ],
      tables: [
        { title: "Exhibits 7.6 &amp; 7.7 — Multidomestic vs. Transnational Trade-Offs",
          headers: ["Strategy", "Strengths", "Limitations"],
          rows: [
            ["<strong>Multidomestic (Ex. 7.6)</strong>", "• Adapts products &amp; services to local markets<br/>• Detects attractive local niches to boost revenue", "• Loses cost savings from economies of scale<br/>• Harder to transfer knowledge across countries<br/>• Risk of “over adaptation” (TGI Fridays kimchi)"],
            ["<strong>Transnational (Ex. 7.7)</strong>", "• Achieves economies of scale<br/>• Adapts to local markets<br/>• Places activities in optimal global locations<br/>• Increases two-way knowledge flows &amp; learning", "• Hard to manage optimal location cost &amp; quality (needs strong ops like Ford Mexico)<br/>• Managerial difficulty fostering cross-border knowledge transfer"]
          ] },
        { title: "Master Comparison — All Four Global Strategies (LO 7-5)",
          headers: ["Strategy", "Cost / Adapt Pressures", "Decision Structure", "Knowledge Flow", "Signature Examples"],
          rows: [
            ["<strong>International</strong>", "Low / Low", "Centralized R&amp;D, minor tweaks", "One-way (HQ → Abroad)", "Genzyme (orphan drugs), Kellogg"],
            ["<strong>Global</strong>", "High / Low", "Highly centralized", "One-way (HQ → World)", "Semiconductors, Boeing, Siebel"],
            ["<strong>Multidomestic</strong>", "Low / High", "Decentralized by country", "Siloed within countries", "Kraft Oreos, Netflix local shows"],
            ["<strong>Transnational</strong>", "High / High", "Upstream central / Downstream local", "<strong>Two-way worldwide</strong>", "Nestlé, Panasonic (China Center)"]
          ] }
      ],
      example: {
        title: "Applied case: TGI Fridays’ Kimchi Backfire vs. Panasonic’s Two-Way Learning",
        context: "Why does blind localization fail while balanced transnational learning wins?",
        steps: [
          "<strong>Over-adaptation trap (TGI Fridays in South Korea):</strong> Adding local kimchi dishes violated the exact reason Korean diners visited TGI Fridays — they wanted an authentic “visit to the United States.”",
          "<strong>Transnational balance (Panasonic in China):</strong> By training local researchers for a year to interpret hidden Chinese lifestyle needs while collaborating closely with Japanese HQ engineers on shared global parts, Panasonic both defeated local rivals like Haier AND exported China-born ideas back to Japan and the world."
        ],
        takeaway: "Adapt what customers genuinely value locally (like P&amp;G’s Italian diapers or Panasonic’s Chinese lifestyle features), keep brand essence intact, and share winning innovations across borders."
      },
      examTip: "Memorize <strong>Nestlé’s Peter Brabeck rule</strong> (centralize upstream/support; decentralize downstream near the consumer) and <strong>TGI Fridays in South Korea</strong> as the textbook example of well-intentioned local adaptation backfiring."
    },

    /* ---------------------------------------------------------------- T8 */
    {
      id: "t8", lo: "LO 7-6", short: "Regionalization vs. Global",
      title: "Regionalization, Multidimensional Distance & Trading Blocs",
      summary: `Despite decades of talk about a “borderless” global economy, research by <strong>Alan Rugman and Alain Verbeke</strong> reveals that nearly all major multinationals are actually <em>regional</em> — not truly global. Simply counting foreign sales as a share of total sales is misleading because expanding next door (like U.S. → Canada or Germany → Austria) is far easier than crossing vast <strong>multidimensional distances</strong> of geography, culture, language, religion, and legal systems. Reinforced by <strong>trading blocs</strong> (EU, USMCA, ASEAN, MERCOSUR), natural cultural affinities, and emerging geopolitical coalitions like <strong>BRICS</strong>, regional economic integration continues to outpace full globalization.`,
      keyPoints: [
        "<strong>Why foreign-sales % is misleading:</strong> A U.S. firm selling in Canada, a Malaysian firm in Singapore, or a German firm in Austria is expanding into a similar neighbor — that is <strong>regionalization</strong>, not true globalization.",
        "<strong>Rugman &amp; Verbeke’s landmark study (World’s 500 Largest Firms):</strong> Defined a <em>truly global</em> firm as generating at least <strong>20% of sales in each of the three major economic regions</strong> (North America, Europe, and Asia). Only <strong>9 of the 500 largest firms</strong> met this bar! Even relaxing the rule to 20%+ in at least <em>two</em> regions (“biregional”) raised the count to only <strong>25 of 500</strong>.",
        "<strong>Distance still matters — and is multidimensional:</strong> True distance combines geography with culture, language, religion, economic development, legal/political systems, and infrastructure. Thus, even though Canada and Mexico are equally close geographically to the U.S., <strong>U.S.–Canada</strong> has far smaller true distance than <strong>U.S.–Mexico</strong>; <strong>U.S.–Australia</strong> is closer in true distance than miles imply; and <strong>U.S.–China</strong> multiplies geographic miles by massive cultural, linguistic, and legal distance.",
        "<strong>Trading Blocs accelerate regionalization:</strong> Regional trade agreements cut tariffs, taxes, and barriers among neighbors — including the <strong>European Union (EU)</strong>, <strong>USMCA</strong> (U.S.–Mexico–Canada Agreement), <strong>ASEAN</strong> (Southeast Asia), and <strong>MERCOSUR</strong> (South America).",
        "<strong>Natural cultural/historical regional blocs:</strong> Over <strong>30 countries</strong> from Algeria/Morocco to Oman/Yemen share Arabic and Islam; Central and South America (except Brazil) share Spanish, Catholicism, and shared history — creating natural affinity that lowers expansion risk.",
        "<strong>BRICS — Rising Emerging-Market Counterweight to G7:</strong> As of <strong>January 2025</strong>, BRICS includes <strong>10 members</strong> — <em>Brazil, China, Egypt, Ethiopia, India, Indonesia, Iran, Russia, South Africa, and the United Arab Emirates</em> — representing about <strong>half of the world’s population</strong> and about <strong>a quarter of the global economy</strong>. Despite political, demographic, and governance hurdles, BRICS poses a serious long-term contender to G7 economic dominance."
      ],
      definitions: [
        { term: "Regionalization", def: "Expanding and concentrating international operations within neighboring countries or a single economic region that share similar language, culture, legal systems, and customer preferences (far more common than true globalization)." },
        { term: "Trading blocs", def: "Groups of countries that sign regional agreements to promote trade among themselves by lowering tariffs, taxes, and trade restrictions (e.g., EU, USMCA, ASEAN, MERCOSUR)." },
        { term: "BRICS", def: "An expanding bloc of major emerging economies (10 members as of Jan 2025: Brazil, China, Egypt, Ethiopia, India, Indonesia, Iran, Russia, South Africa, UAE) accounting for ~50% of world population and ~25% of global GDP, acting as a counterweight to the G7." }
      ],
      formulas: [
        { name: "Rugman & Verbeke’s “Truly Global” Threshold", formula: "Truly Global Firm  ⇔  ≥ 20% Sales in North America  AND  ≥ 20% in Europe  AND  ≥ 20% in Asia", explain: "Only 9 of the world’s 500 largest firms met this standard (and only 25 met the relaxed 2-of-3 “biregional” standard)." }
      ],
      tables: [
        { title: "Major Trading Blocs &amp; International Groupings",
          headers: ["Bloc / Grouping", "Region / Membership", "Strategic Significance"],
          rows: [
            ["<strong>EU</strong>", "European Union", "Deepest regional economic integration &amp; single market"],
            ["<strong>USMCA</strong>", "United States, Mexico, Canada", "North American free-trade zone replacing NAFTA"],
            ["<strong>ASEAN</strong>", "Association of Southeast Asian Nations", "Rapidly growing Southeast Asian regional trade hub"],
            ["<strong>MERCOSUR</strong>", "South American trading bloc", "Lowers intra-regional trade barriers across South America"],
            ["<strong>BRICS (Jan 2025)</strong>", "10 emerging nations (Brazil, China, Egypt, Ethiopia, India, Indonesia, Iran, Russia, S. Africa, UAE)", "~50% of world population &amp; ~25% of global economy; counterweight to <strong>G7</strong>"]
          ] }
      ],
      example: {
        title: "Applied case: Comparing “True Distance” from the United States",
        context: "Why do U.S. multinationals expand far more easily into Canada or Australia than into Mexico or China?",
        steps: [
          "<strong>U.S. → Canada:</strong> Adjacent geographically AND shared English language, common-law legal roots, comparable GDP/infrastructure → lowest true distance.",
          "<strong>U.S. → Australia:</strong> Geographically far, yet shared language, culture, and legal institutions dramatically shrink true distance.",
          "<strong>U.S. → Mexico &amp; China:</strong> Mexico shares a border but differs in language, income, and legal systems; China combines geographic distance with distinct language, culture, and political/legal rules — multiplying risk."
        ],
        takeaway: "Don’t measure international expansion only in miles or raw foreign-sales percentages — evaluate multidimensional distance and regional bloc advantages."
      },
      examTip: "Memorize Rugman &amp; Verbeke’s exact numbers: <strong>≥20% sales</strong> in NA, Europe, and Asia → only <strong>9 of 500</strong> largest firms are truly global (<strong>25 of 500</strong> biregional). Also know BRICS’s <strong>10 members (Jan 2025)</strong> = ~50% population / ~25% global economy."
    },

    /* ---------------------------------------------------------------- T9 */
    {
      id: "t9", lo: "LO 7-7", short: "Entry Modes & Pace",
      title: "International Entry Modes & Optimal Pace of Global Expansion",
      summary: `When entering a foreign market, managers choose along a continuum of entry modes trading off <strong>investment &amp; risk</strong> against <strong>ownership &amp; control</strong> (Exhibit 7.8): <strong>exporting</strong>, <strong>licensing</strong>, <strong>franchising</strong>, <strong>strategic alliances</strong>, <strong>joint ventures</strong>, and <strong>wholly owned subsidiaries</strong>. Each mode carries distinct operational strengths and traps — from unreliable local export distributors and IP-stealing licensees to cultural translation blunders in wholly owned subsidiaries. Moreover, recent empirical research on 767 multinationals proves that <em>speed</em> must match distance: expand <strong>fast</strong> inside your home region, but <strong>slowly</strong> into distant inter-regional markets to avoid <em>time compression diseconomies</em>.`,
      keyPoints: [
        "<strong>Exhibit 7.8 Entry Mode Continuum (Low Risk/Control → High Risk/Control):</strong> Exporting → Licensing → Franchising → Strategic Alliance → Joint Venture → Wholly Owned Subsidiary. Many firms start small (“beachhead strategy”) and escalate commitment as they learn, though others jump directly to high-control modes.",
        "<strong>1. Exporting:</strong> Make at home, sell abroad — lowest investment/risk, but least local employment (disliked by host governments), limited product tailoring, and loss of marketing control. Study of <strong>250 cases</strong> using local distributors showed dismal results (most fired or bought out) — except winning distributors who (a) carried <em>complementary</em> (non-competing) lines and (b) acted as <em>true partners</em> sharing data and investing in training, IT, and ads.",
        "<strong>2. Licensing &amp; Franchising:</strong> Contractual IP rights for royalties/fees — low financial risk, local production. <em>Licensing</em> covers trademarks/patents/secrets (<strong>General Mills</strong> licenses <strong>Yoplait</strong> yogurt from French co-op <strong>Sodiaal</strong>; sports team logos). <em>Franchising</em> is broader and longer-term (<strong>400+ U.S. franchisers</strong> operate abroad — more than France, UK, Mexico &amp; Austria combined!). Risks: low control, forgone profits, licensee learning IP and becoming a rival (especially with weak IP laws), or brand tarnishing.",
        "<strong>3. Strategic Alliances &amp; Joint Ventures:</strong> JVs create a <em>new third-party legal entity</em> and are broader in scope than alliances. Benefits: share risk/profits, gain local tastes/legal/cultural know-how, diffuse tech. Risk controls: clear strategy &amp; capability roles, phased trust-building, unifying culture, and formal codification (<strong>Hewlett-Packard</strong> built a <strong>300-page alliance manual</strong> with <strong>60 tools &amp; templates</strong>, including an alliance termination checklist).",
        "<strong>4. Wholly Owned Subsidiary (100% Stock):</strong> Built via <em>acquisition</em> or a brand-new <em>greenfield venture</em>. Highest investment &amp; solo risk, yet highest return and total control (e.g., <strong>Intel</strong> builds identical chip plants globally from one blueprint). Mitigate local cultural/legal risks by hiring local talent — <strong>Wendy’s</strong> local German ad staff saved it from translating “old-fashioned” as <em>“outdated”</em> and “256 ways” as <em>“256 highways/roads”</em>!",
        "<strong>Insights from Research 7.1 (Kim, Wu, Schuler &amp; Hoskisson, 2020 — <em>JIBS</em>):</strong> Studied <strong>767 Chinese MNEs (2002–2014)</strong> using ROA. <em>Intra-regional entries</em> (East/South/SE Asia) achieved higher ROA via <strong>fast entry</strong> (exploiting regional familiarity). <em>Inter-regional entries</em> (North America/Europe) achieved higher ROA via <strong>slower entry</strong> because rushing into dissimilar regions triggers <strong>time compression diseconomies</strong> (squeezing learning into too little time ruins adaptation)."
      ],
      definitions: [
        { term: "Exporting", def: "Producing goods in one country to sell in another — the entry mode requiring the lowest resource investment and risk, but offering the least control and local tailoring." },
        { term: "Beachhead strategy", def: "A stepwise market-entry pattern in which a multinational begins with low-risk exporting and gradually escalates its local presence and investment as sales grow." },
        { term: "Licensing", def: "A contractual entry mode granting a foreign licensee the right to use a firm’s trademark, patent, trade secret, or IP in exchange for a royalty or fee (e.g., General Mills licensing Yoplait from Sodiaal)." },
        { term: "Franchising", def: "A broader, longer-term contractual entry mode granting a foreign franchisee the right to use an entire business system and brand in exchange for franchise fees (led globally by 400+ U.S. franchisers)." },
        { term: "Wholly owned subsidiary", def: "A foreign business in which a multinational owns 100% of the stock — established either by acquiring an existing local firm or building a new operation from scratch (greenfield venture)." },
        { term: "Greenfield venture", def: "Establishing a wholly owned foreign subsidiary by building an entirely new operation from the ground up rather than acquiring an existing local company." },
        { term: "Time compression diseconomies", def: "The drop in learning and adaptation effectiveness that occurs when a firm tries to squeeze complex foreign-market learning into too short a period — making slower entry superior in distant regions." }
      ],
      visual: `
        <div class="em-wrap">
          <div class="em-plot">
            <div class="em-yaxis"><span>Low</span><em>Investment &amp; Risk →</em><span>High</span></div>
            <div class="em-stairs">
              <div class="em-step s6"><b>6. Wholly Owned Subsidiary</b><small>100% control · Acquisition / Greenfield (Intel)</small></div>
              <div class="em-step s5"><b>5. Joint Venture</b><small>New 3rd-party equity entity · Shared risk/local know-how</small></div>
              <div class="em-step s4"><b>4. Strategic Alliance</b><small>Cooperative agreement · Smaller scope than JV (HP 60 tools)</small></div>
              <div class="em-step s3"><b>3. Franchising</b><small>Broader, longer-term system contract (400+ U.S. brands)</small></div>
              <div class="em-step s2"><b>2. Licensing</b><small>IP/trademark royalties (Yoplait / Sodiaal)</small></div>
              <div class="em-step s1"><b>1. Exporting</b><small>Lowest risk &amp; control · Beachhead strategy</small></div>
            </div>
          </div>
          <div class="em-xaxis"><span>Low</span><em>Degree of Ownership &amp; Control →</em><span>High</span></div>
        </div>
        <p class="caption">Exhibit 7.8 — Entry Modes Continuum: Trading Off Investment &amp; Risk vs. Ownership &amp; Control</p>`,
      tables: [
        { title: "Comparison of International Entry Modes (LO 7-7)",
          headers: ["Entry Mode", "Investment / Risk", "Control", "Key Benefit", "Key Risk / Limitation"],
          rows: [
            ["<strong>Exporting</strong>", "<span class='hi'>Lowest</span>", "<span class='lo'>Lowest</span>", "Minimal resource outlay; leverage local distributors", "Poor local tailoring; host-gov dislike; distributor failure (250-case study)"],
            ["<strong>Licensing / Franchising</strong>", "Low", "Low–Mod", "Royalty/fee revenue with low foreign capital risk", "Licensee copies IP &amp; becomes rival; shared revenue; brand damage"],
            ["<strong>Strategic Alliance / JV</strong>", "Moderate (Shared)", "Shared", "Share risk, costs, tech &amp; local cultural/legal insight", "Cross-purposes, low trust, cultural friction (needs manuals like HP’s)"],
            ["<strong>Wholly Owned Subsidiary</strong>", "<span class='lo'>Highest (Solo)</span>", "<span class='hi'>Highest (100%)</span>", "Maximum returns, IP protection &amp; tight quality control", "100% parent risk; steep capital cost; local cultural blunders (Wendy’s)"]
          ] }
      ],
      example: {
        title: "Applied case: Mixing Entry Speeds — Fast Near Home, Slow Far Away (Research 7.1)",
        context: "How should an expanding multinational schedule entries across both neighboring and distant regions?",
        steps: [
          "<strong>Intra-regional (Fast):</strong> Chinese MNEs entering nearby East, South, or Southeast Asia earned higher ROA by moving <em>quickly</em> — exploiting shared cultural/market familiarity before rivals reacted.",
          "<strong>Inter-regional (Slow):</strong> When those same MNEs entered distant North America or Europe, rushing caused <strong>time compression diseconomies</strong> — managers lacked time to learn dissimilar rules and adapt practices, hurting ROA. Measured, slower entry won."
        ],
        takeaway: "Optimal globalization isn’t “always fast” or “always slow” — match entry speed (and entry mode) to geographic and cultural distance."
      },
      examTip: "Memorize the exact 6-step order of Exhibit 7.8 (<strong>Exporting → Licensing → Franchising → Strategic Alliance → Joint Venture → Wholly Owned Subsidiary</strong>) and know <strong>time compression diseconomies</strong> from Insights from Research 7.1."
    }
  ],

  extraFlashcards: [
    { topic: "t1", front: "Ford’s China Opening Case (“World Car” Mistake)", back: "Peaked at #6 in China (2014, ~5% share) using standardized “world cars,” then plunged to #18 (2018) with Q1 China loss as Chinese buyers demanded EVs & connectivity. Pivoted by separating China unit, hiring Anning Chen, and planning 50 localized models." },
    { topic: "t1", front: "GE’s 4-Country Wind Turbine R&D Network (92-ton turbines)", back: "China (blade-pitch microprocessors), India/Bangalore (material-efficiency math models), U.S./Niskayuna NY (power-systems design, 55 nationalities), Munich/Germany (smart speed/sensor turbines)." },
    { topic: "t1", front: "Emerging Markets in the Global Economy (Key Stats)", back: "Fortune Global 500 emerging-market firms jumped from 20 (1995) to 160 (2024); developing countries ≈ 50% of global GDP (2024); China became #1 auto market in 2009." },
    { topic: "t2", front: "Strongest Single Predictor in Porter’s Diamond", back: "Intense domestic rivalry (Firm Strategy, Structure & Rivalry) — e.g., fierce European grocery rivalry forged Aldi and Tesco into global powerhouses." },
    { topic: "t2", front: "Classic Examples for Each Point of Porter’s Diamond", back: "Factor Endowments: Japan’s scarce land → JIT inventory.\nDemand Conditions: Denmark eco-demand → water pollution tech.\nRelated/Supporting: Italian leather & footwear clusters.\nRivalry: European grocery (Aldi, Tesco)." },
    { topic: "t2", front: "Spotlight 7.1 & Exhibit 7.1: India’s Software Diamond", back: "~$199B exports (2024), serves >50% of Fortune 500 (TCS, Infosys, Wipro + 800+ rivals). #2 annual scientists/engineers, English, U.S./EU demand substituting for weaker domestic demand, 1990s IT hardware leapfrogging." },
    { topic: "t3", front: "Global Scale & Box-Office Examples", back: "World pop >8.2B (2025, U.S. <5%); >50% of Asia middle class+ (2024). Overseas box office = 70% of Avengers: Endgame ($2.8B) and 70% of Frozen ($1.3B)." },
    { topic: "t3", front: "PwC Strategy& Study on Global R&D Location", back: "Across the world’s 1,000 most innovative companies, firms spending ≥60% of their R&D budgets overseas earned significantly higher operating margins, ROA, and operating income growth." },
    { topic: "t3", front: "L’Oréal & Overseas Acquisition Learning Stat", back: "L’Oréal bought 2 U.S. Black/textured hair-care firms → built Europe division & entered Africa. Research shows overseas acquisitions boost home-market performance by +12% on average." },
    { topic: "t4", front: "Exhibit 7.2 AM Best Country Risk Ratings (1=Low, 5=High)", back: "1 = Canada, Norway, U.S., Singapore; 2 = Hong Kong, South Korea; 3 = China; 4 = South Africa, Bahrain, Kazakhstan, Colombia; 5 = Russia, Argentina, Libya." },
    { topic: "t4", front: "Spotlight 7.2: China EV Exports & Geopolitical Risk", back: "China passed Japan as #1 car exporter (2023). VW silos China tech; Nissan (~60% nations open), Ford & Tesla use China to export to SE Asia/Middle East; BYD & Geely build local plants for U.S./EU tariffs." },
    { topic: "t4", front: "Rule of Law Examples: Renault–AvtoVAZ & U.S. IMD Ranking", back: "Renault paid $1B for 25% of Russia’s AvtoVAZ (2008); Putin threatened dilution → forced $300M+ tech transfer. U.S. dropped outside top 10 in 2024 IMD Competitiveness (#34 gov efficiency); 84% of surveyed HBS alumni chose foreign sites." },
    { topic: "t4", front: "Counterfeiting Stats (ICC & Univ. of Florida)", back: "ICC projects counterfeit goods >$1.79 trillion by 2030 (>2% of global output) — spanning pharma, chemicals, and aircraft parts. Univ. of Florida: 25% of pesticides in parts of Europe are counterfeit." },
    { topic: "t4", front: "Spotlight 7.3: Baidu, Qu Jing & China’s “996” Gen Z Clash", back: "“996” (9am–9pm, 6 days/wk) sparked “lying flat” / “letting it rot.” Baidu PR VP Qu Jing’s viral videos (“I’m not your mom”) caused >4% stock drop, her firing, and workplace reform pledges." },
    { topic: "t5", front: "WTO Breakdown of a “U.S. Car” Value Chain", back: "30% Korea (assembly), 17.5% Japan (components/tech), 7.5% Germany (design), 4% Taiwan/Singapore (minor parts), 2.5% UK (ads), 1.5% Ireland/Barbados (data) → only 37% generated in the U.S." },
    { topic: "t5", front: "Offshoring Cost Reality & China Wage Inflation", back: "AMR Research: 56% saw total costs INCREASE after offshoring; 70% said China sourcing cost more than estimated. Chinese provincial min. wages surged ~170% (2009–2024). GEP: COVID supply disruptions cut revenues 6%–20% (2020)." },
    { topic: "t5", front: "Seven Hidden Costs of Offshoring", back: "1) Total wage costs (lower productivity), 2) Indirect costs (training, scrap, rework, security), 3) Increased inventory, 4) Reduced market responsiveness/obsolescence, 5) Coordination costs, 6) Weak IP protection, 7) Wage inflation." },
    { topic: "t6", front: "Theodore Levitt’s 3 Assumptions (and Why They Fail)", back: "1) Homogeneous global needs (refuted: Nestlé UK pizza, Coke Georgia Japan), 2) Sacrifice features for low price (refuted: rising feature/quality demand), 3) Global scale needs one product (refuted: flexible automation + non-mfg costs)." },
    { topic: "t6", front: "Orphan Drugs (Genzyme, Oxford GlycoSciences) — Strategy", back: "International strategy (Low Cost / Low Adapt pressures): severe rare diseases (Gaucher, Fabry) with few patients paying up to $100,000/yr → central R&D diffused abroad with minimal tailoring." },
    { topic: "t7", front: "Kraft Heinz Oreos & Chinese Brand Localization", back: "Oreos: green tea (China), choc/PB (Indonesia), banana/dulce de leche (Argentina), less sweet (China), less bitter (India), wafer sticks. Names: Reebok = Rui bu (“quick steps”), Lay’s = Le shi (“happy things”), Coke = Ke Kou Ke Le (“tasty fun”)." },
    { topic: "t7", front: "Spotlight 7.4: Netflix, Disney+ & Amazon Local Content", back: "~90% of Netflix’s Q1 2021 4M new subs came outside U.S./Canada; ~50% new content made abroad; Squid Game (#1 in 90 countries) → $1B Korean investment; Disney+ 50 intl projects; Amazon doubled local shows yearly since 2017." },
    { topic: "t7", front: "Multidomestic Traps: P&G Diapers & TGI Fridays Kimchi", back: "P&G tried standardizing EU diapers for cost, then had to restore navel-covering design for Italian mothers. TGI Fridays added kimchi in South Korea — backfired because locals wanted an American experience." },
    { topic: "t7", front: "Spotlight 7.5: Panasonic’s 5 Transnational Pillars in China", back: "Vs. Haier: 1) Dedicated unit (China Lifestyle Research Center), 2) On-the-ground mission (data interpretation → global-parts proposals), 3) Core local staff (1-yr coaching), 4) Extend reach (Japan HQ ties), 5) Strengthen local authority → 2-way learning." },
    { topic: "t7", front: "Ford in Mexico — Transnational Factor Execution", back: "Higher local unemployment lets Ford hire selectively and low turnover justifies heavy training — delivering BOTH lower wage rates AND higher productivity than U.S. plants." },
    { topic: "t8", front: "Rugman & Verbeke Study: How Many Firms Are Truly Global?", back: "Requiring ≥20% sales in North America, Europe, and Asia: only 9 of the world’s 500 largest firms qualified! Relaxed to ≥20% in 2 of 3 regions (biregional): only 25 of 500." },
    { topic: "t8", front: "BRICS (Jan 2025) — Members & Global Weight", back: "10 members: Brazil, China, Egypt, Ethiopia, India, Indonesia, Iran, Russia, South Africa, UAE. ≈50% of world population and ≈25% of global economy; counterweight to G7." },
    { topic: "t9", front: "250-Case Exporting Distributor Study — What Makes Winners?", back: "Most local distributors failed (fired or bought). Successful distributors (1) carried complementary (non-competing) lines and (2) acted as business partners sharing info and investing in training, IT, and ads." },
    { topic: "t9", front: "Hewlett-Packard’s Alliance Codification & Wendy’s Germany", back: "HP built a 300-page alliance manual with 60 tools/templates (incl. termination checklist). Wendy’s hired local German ad staff, avoiding translating “old-fashioned” as “outdated” and “256 ways” as “256 highways.”" },
    { topic: "t9", front: "Insights from Research 7.1 (767 Chinese MNEs — Entry Pace)", back: "Kim et al. (2020, JIBS): Fast entry raised ROA in nearby intra-regional markets (East/South/SE Asia), whereas SLOWER entry beat fast entry in distant North America/Europe due to time compression diseconomies." },
    { topic: "t9", front: "Issue for Debate: Airbus & Political Favors", back: "14 factories across 6 EU nations → subsidized loans, state-airline deals, mega-cargo logistics leading to A380. In China (4/5 orders outside EU): 2018 certification delays forced +50% China assembly by 2020; avoids partnering with Comac yet faces IP transfer risk." }
  ],

  quiz: [
    { topic: "t1", q: "A Western automaker sells standardized “world cars” engineered at home into a fast-growing Asian market where buyers demand cutting-edge EVs and local connectivity, causing its market share to plunge. Which mistake does this illustrate?", options: ["Over-localizing components at the expense of global scale", "Failing to adapt products to local buyer preferences", "Pursuing excessive vertical integration in home-market assembly", "Entering through a local joint venture instead of direct exporting"], answer: 1, explain: "Relying on standardized home-market designs fails when foreign buyers have sophisticated, distinct local demands (as Ford experienced in China)." },
    { topic: "t1", q: "Why can multinational managers no longer treat emerging markets solely as low-cost factories?", options: ["Developing economies have largely phased out export manufacturing", "Emerging economies now drive ~50% of GDP and breed global rivals", "Developed nations have imposed blanket bans on low-cost imports", "Global exchange rates are fixed, eliminating wage-cost arbitrage"], answer: 1, explain: "Emerging markets are now both massive consumer markets and home to powerful global rivals (Fortune Global 500 emerging-market firms jumped from 20 to 160)." },
    { topic: "t2", q: "Among all four points of Porter’s diamond of national advantage, which is considered the STRONGEST single indicator of global competitive success?", options: ["Abundant inherited natural resources and climate", "Intense domestic rivalry among local firms", "Protective government tariffs and import quotas", "Low domestic wage rates and unionization levels"], answer: 1, explain: "Fierce domestic rivalry (e.g., European grocers Aldi & Tesco; 800+ Indian IT firms) forces relentless efficiency and innovation before going global." },
    { topic: "t2", q: "Japan’s tiny landmass made warehouse space prohibitively expensive, prompting Japanese firms to pioneer just-in-time (JIT) inventory. Which point of Porter’s diamond does this illustrate?", options: ["Sophisticated home-market demand conditions", "Created factor endowments from scarcity", "Clustered related and supporting industries", "Preferential regional trading bloc membership"], answer: 1, explain: "Advanced nations create specialized factor advantages — sometimes spurred directly by overcoming physical resource scarcity." },
    { topic: "t2", q: "Denmark’s environmentally conscious consumers spurred Danish firms to become global leaders in water pollution control equipment. Which diamond attribute is this?", options: ["Specialized factor endowments", "Home-market demand conditions", "Firm strategy and structure", "Related supporting industries"], answer: 1, explain: "Demanding, sophisticated home-market consumers force domestic companies to innovate and anticipate future global needs." },
    { topic: "t2", q: "In Exhibit 7.1 (India’s Software Diamond), why are the arrows from India’s domestic demand dashed while U.S. demand sits prominently on the left?", options: ["India lacked domestic software engineers and technical universities", "Demanding foreign clients drove Indian software innovation", "Foreign governments restricted software imports from South Asia", "Rising 1990s hardware costs blocked domestic IT adoption"], answer: 1, explain: "Demanding foreign clients in developed nations propelled India’s $199B software export sector to world-class standards." },
    { topic: "t3", q: "Why did Procter & Gamble relocate its global skin, cosmetics, and personal-care headquarters from Cincinnati to Singapore?", options: ["To shield domestic U.S. manufacturing profits from corporate taxes", "To pursue faster Asian growth as home demand matured", "To exploit Singapore’s status as the world’s largest consumer market", "To prepare its personal-care division for an immediate divestment"], answer: 1, explain: "International expansion extends growth potential for products maturing at home — over half of Asia was middle class or wealthier by 2024." },
    { topic: "t3", q: "GE designing ultra-low-cost, functional medical/industrial products specifically for India and China and then selling them in value segments of wealthy nations is called:", options: ["Global price arbitrage", "Reverse innovation", "International franchising", "Beachhead exporting"], answer: 1, explain: "Reverse innovation builds products for emerging markets first and later brings those frugal innovations into wealthy markets." },
    { topic: "t3", q: "A pharmaceutical company opens R&D labs in Boston, Zurich, and Singapore rather than keeping all scientists at its domestic headquarters. Which international expansion motivation does this primarily illustrate?", options: ["Eliminating foreign-exchange exposure across all global divisions", "Locating R&D in global hubs to tap specialized talent", "Retreating from mature home markets through regional franchising", "Removing any need to adapt products for local regulatory rules"], answer: 1, explain: "Dispersing R&D to world-class talent hubs boosts innovation and profitability (PwC Strategy& found firms spending ≥60% of R&D overseas achieved higher margins and ROA)." },
    { topic: "t3", q: "L’Oréal acquiring two U.S. firms specializing in Black/textured hair care and then building a European division and entering Africa illustrates which motivation?", options: ["Foreign-exchange hedging across European and African subsidiaries", "Cross-border learning and capability transfer", "Minimizing political exposure through passive licensing", "Standardized greenfield franchising in emerging markets"], answer: 1, explain: "Overseas acquisitions expose firms to new capabilities, lifting home-market performance by +12% on average." },
    { topic: "t4", q: "Renault paid $1B for 25% of Russia’s AvtoVAZ in 2008, then had to transfer $300M+ in tech when PM Putin threatened dilution because Russian courts wouldn’t protect its claim. This illustrates:", options: ["Foreign-exchange translation and currency risk", "Political risk and weak rule of law", "Reverse innovation in emerging markets", "Multidomestic over-adaptation to local tastes"], answer: 1, explain: "Weak rule of law allows arbitrary government intervention and leaves foreign ownership claims unenforceable." },
    { topic: "t4", q: "A U.S. company earns a 20% profit in euros at its Italian subsidiary, while the euro depreciates 20% against the U.S. dollar. What happens to that profit when converted into U.S. dollars?", options: ["It doubles to a 40% dollar gain", "It stays unchanged at 20% in USD", "It is completely wiped out", "It shrinks slightly to a 16% gain"], answer: 2, explain: "When the home currency appreciates 20% (foreign currency depreciates 20%), a 20% foreign-currency profit is completely erased upon translation." },
    { topic: "t4", q: "When a senior executive’s viral videos praising grueling 12-hour, 6-day workweeks spark fierce Gen Z backlash and a sharp stock drop, which international risk category is illustrated?", options: ["Foreign currency translation and repatriation risk", "Management risk from clashing cultural norms", "Economic risk from counterfeit goods and piracy", "Political risk from retaliatory import tariffs"], answer: 1, explain: "Management risk includes navigating shifting cultural and generational norms in host countries (as Baidu experienced in China)." },
    { topic: "t4", q: "When U.S. and EU tariffs target Chinese-made EVs, global automakers build local plants inside tariffed regions while exporting from China to welcoming markets in Southeast Asia and the Middle East. This is a response to:", options: ["Short-term currency arbitrage across regional bond markets", "Political and geopolitical risk reshaping value chains", "Reverse innovation of frugal EVs for wealthy consumers", "Time compression diseconomies in slow foreign entry"], answer: 1, explain: "Firms actively adapt production locations and export routes to manage tariffs and geopolitical tensions." },
    { topic: "t5", q: "An automaker designs engines in Germany, sources chips from Japan and Taiwan, assembles bodies in Korea, and markets the finished car in the United States. What strategic concept does this illustrate?", options: ["Pure domestic vertical integration across every manufacturing stage", "Global dispersion of value-chain activities", "Multidomestic over-adaptation to regional customer preferences", "Direct exporting through an exclusive host-country distributor"], answer: 1, explain: "Modern products combine globally dispersed value-chain activities across countries (in the WTO’s classic “U.S. car” breakdown, only 37% of value was generated inside the U.S.)." },
    { topic: "t5", q: "Microsoft and Intel operating their own company-owned R&D centers in India is specifically an example of:", options: ["Domestic third-party outsourcing", "Offshoring without outsourcing", "International service franchising", "Cross-border technology licensing"], answer: 1, explain: "Offshoring shifts an activity to a foreign country; because Microsoft/Intel own and staff those labs in-house, it is offshoring rather than outsourcing." },
    { topic: "t5", q: "Why do many companies that offshore production to low-wage countries end up seeing their TOTAL costs increase instead of decrease?", options: ["Offshoring eliminates domestic logistics while doubling air-freight fees", "Hidden productivity, rework, transit, and wage costs offset low pay", "Host-country regulators prohibit foreign plants from cutting unit costs", "Foreign manufacturing always requires an expensive 50/50 joint venture"], answer: 1, explain: "Evaluating only hourly wage rates ignores seven major hidden costs of offshoring (AMR Research found 56% of firms saw total costs rise)." },
    { topic: "t6", q: "Which of Theodore Levitt’s three assumptions for pure global standardization is refuted by Nestlé’s UK French-bread ham/pineapple pizza and Coca-Cola’s Georgia drink in Japan?", options: ["Customer needs are growing homogeneous worldwide", "Import tariffs and local regulations have disappeared worldwide", "Host governments universally prefer imports over local production", "Only small, agile firms possess the scale to standardize globally"], answer: 0, explain: "Local tastes remain stubbornly diverse across countries, refuting Levitt’s assumption of global demand homogeneity." },
    { topic: "t6", q: "“Orphan” drug makers like Genzyme (serving rare diseases at up to $100,000/yr with little need for local tailoring or price cutting) best fit which quadrant of Exhibit 7.3?", options: ["Global strategy", "International strategy", "Multidomestic strategy", "Transnational strategy"], answer: 1, explain: "Both cost-reduction pressure and local-adaptation pressure are low → International strategy." },
    { topic: "t6", q: "Which industries — requiring massive global volume to amortize high R&D with low local tailoring — most classically follow a GLOBAL strategy?", options: ["Independent neighborhood bakeries and personal hair salons", "Semiconductors, pharmaceuticals, and jet aircraft", "Regional supermarket chains and local convenience retailers", "Municipal daily newspapers and local broadcast stations"], answer: 1, explain: "High cost/R&D scale pressures combined with weak local-adaptation needs make Global strategy ideal." },
    { topic: "t7", q: "Why did TGI Fridays’ well-intentioned decision to add kimchi and Korean dishes to its South Korean menu backfire?", options: ["Local ingredients raised food costs above franchise price ceilings", "Diners expected an authentic American menu, not local dishes", "Local authorities restricted foreign casual-dining menu expansions", "Adding local entrees breached the master franchise agreement"], answer: 1, explain: "Multidomestic over-adaptation backfires when local buyers actually prize the brand’s foreign authenticity." },
    { topic: "t7", q: "According to former Nestlé Chairman Peter Brabeck, how should a transnational firm split centralization vs. decentralization across its value chain?", options: ["Centralize consumer branding and decentralize factory procurement", "Decentralize downstream marketing; centralize upstream scale", "Decentralize every value-chain function to country subsidiaries", "Centralize all pricing, branding, and R&D at global headquarters"], answer: 1, explain: "Centralizing upstream/support captures global scale, while decentralizing downstream delivers local consumer responsiveness." },
    { topic: "t7", q: "An electronics firm builds a local lifestyle research center in China so local teams adapt products to Chinese tastes while collaborating with Japan HQ engineers on global standardized components. Which international strategy is this?", options: ["Pure Global standardization strategy", "Transnational strategy", "Beachhead exporting strategy", "Cross-border technology licensing"], answer: 1, explain: "Transnational strategy pursues both cost efficiency and local responsiveness simultaneously while sharing learning across borders (e.g., Panasonic in China)." },
    { topic: "t7", q: "Why did Ford’s Mexican manufacturing plants achieve BOTH lower wage rates AND higher productivity than U.S. plants?", options: ["Host labor laws prohibited union work rules and training programs", "Selective hiring and low turnover justified heavy training", "Eliminating robotics allowed workers to assemble vehicles faster", "Mexican factories produced only a single standardized component"], answer: 1, explain: "Location alone doesn’t guarantee advantage — Ford realized it through selective hiring and sustained training." },
    { topic: "t8", q: "Why do the vast majority of the world’s largest multinationals generate most of their revenue within their own home region (North America, Europe, or Asia) rather than equally across the globe?", options: ["International trade treaties ban foreign direct investment outside home regions", "Geographic, cultural, and legal distance still favors regional strategies", "Global consumers universally boycott brands headquartered outside their region", "Regional trade blocs legally prohibit members from exporting to other triads"], answer: 1, explain: "Rugman & Verbeke found only 9 of the world’s 500 largest firms earned ≥20% of sales in all three triad regions — proving distance still matters." },
    { topic: "t8", q: "Even though Canada and Mexico are geographically equidistant from the U.S., why do U.S. firms expand more easily into Canada?", options: ["Canada requires no trade agreements or customs compliance for U.S. goods", "Closer cultural, legal, and economic alignment eases entry", "Mexico enforces European Union technical standards on U.S. subsidiaries", "Canada offers a larger total consumer population than Mexico"], answer: 1, explain: "True distance combines geography with culture, language, religion, legal systems, and economic/infrastructure development." },
    { topic: "t8", q: "Why do regional trade blocs (such as the EU, USMCA, and BRICS) matter strategically for multinational corporations?", options: ["They erase linguistic and cultural differences across every continent", "They alter regional tariffs, rules, and market access", "They outlaw wholly owned foreign direct investment by multinationals", "They require all foreign entrants to operate exclusively via licensing"], answer: 1, explain: "Regional blocs lower internal trade barriers while creating external policy/tariff dynamics that favor strong regional positioning." },
    { topic: "t9", q: "Which international entry mode involves the HIGHEST investment and risk — AND the HIGHEST degree of ownership and control (Exhibit 7.8)?", options: ["Direct or indirect exporting", "International patent licensing", "Equity joint venture partnership", "Wholly owned subsidiary"], answer: 3, explain: "Wholly owned subsidiaries (100% ownership via acquisition or greenfield) maximize control and potential return while placing 100% of investment and risk on the parent." },
    { topic: "t9", q: "In a study of 250 multinationals using local distributors for exporting, what two traits distinguished the few SUCCESSFUL distributors?", options: ["They represented rival brands while withholding local sales data", "They carried complementary lines and invested as true partners", "They charged 90% distribution margins and refused after-sales service", "They operated as state-owned monopolies protected by local quotas"], answer: 1, explain: "Win-win complementary partnerships beat adversarial short-term distributor relationships." },
    { topic: "t9", q: "Which major risk of licensing is especially severe in countries with weak intellectual property laws?", options: ["Excessive operational oversight costs borne by the licensor", "The licensee copies the IP and turns into a direct rival", "Massive upfront plant capital required from the licensor", "Host regulators banning all local production under contract"], answer: 1, explain: "Weak IP enforcement lets former licensees copy the technology and compete directly against the licensor." },
    { topic: "t9", q: "How did Wendy’s avoid advertising itself as “outdated” and promoting hamburgers prepared “256 highways” in Germany?", options: ["It relied solely on automated machine-translation software", "It hired local ad talent to catch translation blunders", "It exited European markets rather than adapting menus", "It ran identical English-language commercials nationwide"], answer: 1, explain: "Hiring local talent mitigates cultural and linguistic risks inside wholly owned foreign subsidiaries." },
    { topic: "t9", q: "In Kim et al.’s (2020) study of 767 Chinese MNEs (Insights from Research 7.1), why did SLOWER entry outperform fast entry in distant North America and Europe?", options: ["European regulators impose mandatory multi-year entry waiting periods", "Rushing triggers time compression diseconomies in distant hubs", "Chinese multinationals lacked sufficient capital for overseas expansion", "North American markets impose zero regulatory or cultural barriers"], answer: 1, explain: "Move fast in familiar intra-regional markets, but slow down in distant inter-regional markets to avoid time compression diseconomies." }
  ],

  exercises: [
    {
      id: "ex-ch7-dia", type: "drill", title: "Porter’s Diamond of National Advantage Sorter (LO 7-2)",
      intro: "Classify each national-competitiveness example into its exact attribute of Porter’s Diamond.",
      options: ["Factor Endowments", "Demand Conditions", "Related & Supporting Industries", "Firm Strategy, Structure & Rivalry"],
      items: [
        { text: "<strong>Japan’s</strong> scarce landmass made warehousing costly, spurring the invention of JIT inventory", answer: "Factor Endowments" },
        { text: "<strong>Denmark’s</strong> eco-conscious consumers drove domestic firms to lead the world in water pollution control equipment", answer: "Demand Conditions" },
        { text: "<strong>Italian footwear</strong> makers collaborate closely with nearby leather suppliers at the prototype stage", answer: "Related & Supporting Industries" },
        { text: "Fierce European grocery competition pushed <strong>Aldi</strong> and <strong>Tesco</strong> to become global efficiency leaders", answer: "Firm Strategy, Structure & Rivalry" },
        { text: "<strong>India</strong> produces the world’s #2 annual supply of scientists and engineers with strong English skills", answer: "Factor Endowments" },
        { text: "Over <strong>800 competing software firms</strong> in India force TCS, Infosys, and Wipro to expand globally", answer: "Firm Strategy, Structure & Rivalry" },
        { text: "Demanding <strong>U.S., German, and Danish</strong> IT clients pushed Indian software firms to cutting-edge solutions", answer: "Demand Conditions" },
        { text: "Plunging 1990s IT hardware prices and telecom reforms enabled India to leapfrog legacy tech", answer: "Related & Supporting Industries" }
      ]
    },
    {
      id: "ex-ch7-risk", type: "drill", title: "International Risks & Offshoring Diagnostic (LO 7-3)",
      intro: "Match each international setback to its exact risk category or hidden offshoring cost.",
      options: ["Political Risk / Rule of Law", "Economic Risk / Counterfeiting", "Currency Risk", "Management Risk", "Offshoring Hidden Cost"],
      items: [
        { text: "<strong>Renault</strong> forced to transfer $300M+ in tech after Putin threatened to dilute its AvtoVAZ stake", answer: "Political Risk / Rule of Law" },
        { text: "<strong>25%</strong> of pesticides in parts of Europe are fake/toxic; <strong>Microsoft</strong> loses billions to piracy", answer: "Economic Risk / Counterfeiting" },
        { text: "A <strong>20% euro depreciation</strong> completely erases a U.S. firm’s 20% euro profit in Italy", answer: "Currency Risk" },
        { text: "<strong>Coca-Cola</strong> sparks Greek outrage by turning the Parthenon’s marble columns into Coke bottles", answer: "Management Risk" },
        { text: "<strong>Baidu</strong> PR VP’s “I’m not your mom” videos clash with Gen Z values, dropping stock &gt;4%", answer: "Management Risk" },
        { text: "Chinese provincial minimum wages jump <strong>~170%</strong> (2009–2024) while long supply lines cause obsolescence", answer: "Offshoring Hidden Cost" },
        { text: "U.S./EU trade tariffs split global EV markets, forcing <strong>VW</strong> to silo China tech and <strong>BYD</strong> to build local plants", answer: "Political Risk / Rule of Law" },
        { text: "Lower worker productivity offshore forces more labor hours, extra supervision, scrap, and rework", answer: "Offshoring Hidden Cost" }
      ]
    },
    {
      id: "ex-ch7-strat", type: "drill", title: "Four Global Strategies Classifier (Exhibit 7.3 — LO 7-4 & 7-5)",
      intro: "Classify each company or industry scenario into its exact strategy on the Integration–Responsiveness matrix.",
      options: ["International Strategy", "Global Strategy", "Multidomestic Strategy", "Transnational Strategy"],
      items: [
        { text: "<strong>Genzyme</strong> selling $100K/yr “orphan” drugs globally with minimal local adaptation or price pressure", answer: "International Strategy" },
        { text: "<strong>Semiconductors, Boeing jets &amp; Siebel Systems</strong> — centralized scale, standardized products, uniform quality", answer: "Global Strategy" },
        { text: "<strong>Kraft Heinz</strong> tailoring Oreo flavors/sweetness/shapes for China, Indonesia, India, and Argentina", answer: "Multidomestic Strategy" },
        { text: "<strong>Nestlé</strong> centralizing production/logistics/IT while decentralizing branding, pricing, and local product adaptation", answer: "Transnational Strategy" },
        { text: "<strong>Netflix, Disney+ &amp; Amazon Prime</strong> investing billions in culturally specific Korean, Hindi, Japanese, and Brazilian shows", answer: "Multidomestic Strategy" },
        { text: "<strong>Panasonic’s China Lifestyle Research Center</strong> using global standard parts while enabling two-way Japan ⇄ China innovation", answer: "Transnational Strategy" },
        { text: "<strong>Kellogg &amp; post-WWII U.S. MNCs</strong> exporting centralized parent R&amp;D with only minor local tweaks", answer: "International Strategy" },
        { text: "<strong>Ford’s original “world car”</strong> push in China selling standardized models for maximum design/mfg scale", answer: "Global Strategy" }
      ]
    },
    {
      id: "ex-ch7-entry", type: "drill", title: "International Entry Modes Matcher (Exhibit 7.8 — LO 7-7)",
      intro: "Match each international entry scenario to its exact entry mode.",
      options: ["Exporting", "Licensing", "Franchising", "Strategic Alliance", "Joint Venture", "Wholly Owned Subsidiary"],
      items: [
        { text: "Lowest investment/risk “beachhead strategy” making goods at home and selling via foreign distributors", answer: "Exporting" },
        { text: "<strong>General Mills</strong> paying royalties to French co-op <strong>Sodiaal</strong> to make and sell Yoplait yogurt in the U.S.", answer: "Licensing" },
        { text: "Broader, longer-term system contract led worldwide by <strong>400+ U.S.</strong> restaurant/service brands", answer: "Franchising" },
        { text: "Cooperative partnership without creating a new legal entity (managed via <strong>HP’s 300-page, 60-tool manual</strong>)", answer: "Strategic Alliance" },
        { text: "Two firms from different countries contributing equity to form a <em>new third-party legal entity</em>", answer: "Joint Venture" },
        { text: "<strong>Intel</strong> building 100%-owned identical semiconductor fabs worldwide (greenfield venture)", answer: "Wholly Owned Subsidiary" },
        { text: "<strong>Wendy’s</strong> operating 100%-owned stores in Germany and hiring local ad talent to avoid translation errors", answer: "Wholly Owned Subsidiary" }
      ]
    },
    {
      id: "ex-ch7-pace", type: "drill", title: "Regionalization, Blocs & Entry Pace Sorter (LO 7-6 & 7-7)",
      intro: "Classify each concept into <strong>Regionalization / Distance</strong>, <strong>Trading Bloc / BRICS</strong>, <strong>Fast Intra-Regional Entry</strong>, or <strong>Slow Inter-Regional Entry</strong>.",
      options: ["Regionalization / Distance", "Trading Bloc / BRICS", "Fast Intra-Regional Entry", "Slow Inter-Regional Entry"],
      items: [
        { text: "<strong>Rugman &amp; Verbeke:</strong> only 9 of 500 largest firms earn ≥20% sales in NA, Europe, AND Asia", answer: "Regionalization / Distance" },
        { text: "<strong>USMCA, EU, ASEAN &amp; MERCOSUR</strong> easing tariffs and trade barriers among member nations", answer: "Trading Bloc / BRICS" },
        { text: "Chinese MNEs entering nearby East/Southeast Asia rapidly to exploit regional familiarity (higher ROA)", answer: "Fast Intra-Regional Entry" },
        { text: "Chinese MNEs pacing entry into distant North America/Europe to avoid <em>time compression diseconomies</em>", answer: "Slow Inter-Regional Entry" },
        { text: "<strong>10 emerging nations (Jan 2025)</strong> representing ~50% of world population and ~25% of global GDP vs. G7", answer: "Trading Bloc / BRICS" },
        { text: "U.S. firms finding Canada and Australia easier to enter than closer-or-similarly-placed Mexico or China", answer: "Regionalization / Distance" }
      ]
    },
    {
      id: "ex-ch7-airbus", type: "case", title: "Issue for Debate: Should Airbus Invest for Political Favors?",
      scenario: `<p>Founded in 1970 by European governments to rival Boeing, <strong>Airbus</strong> runs a sprawling web of <strong>14 factories across 6 European countries</strong> — located for political support rather than pure efficiency. Political backing gave Airbus subsidized bank loans, university tech transfers, state-airline deal-making prowess, and giant cargo-jet logistics that enabled the <strong>Airbus A380</strong>. Today, only <strong>1 in 5 orders</strong> comes from Europe. To win Chinese orders, Airbus built a plant in China — yet in 2018 Beijing delayed airworthiness certifications until Airbus agreed to expand China final-assembly capacity by <strong>+50% by 2020</strong>. Though Airbus avoids partnering directly with China’s state-run <strong>Comac</strong>, working with Chinese suppliers still risks technology leakage helping Beijing supply 10% of its domestic market with Chinese planes by 2025.</p>`,
      questions: [
        { q: "1. Should Airbus expand its investments and partnerships in China given rising Chinese competition (Comac) and IP risks?", model: "<strong>Arguments for cautious engagement:</strong> With 80% of orders outside Europe and China being a massive aviation growth market, total withdrawal cedes share to Boeing or Comac. <strong>Arguments against deeper concessions:</strong> Bowing to certification pressure (like the 2018 +50% expansion) invites escalating political extortion and accelerates forced technology transfer to local suppliers feeding Comac. Best strategic path: keep core next-gen R&amp;D/IP ring-fenced in Europe (similar to VW siloing tech in Spotlight 7.2), restrict China work strictly to final assembly of mature models, avoid direct JVs with Comac, and diversify growth into India, SE Asia, and Middle East." },
        { q: "2. Where else can Airbus leverage its distinctive capability in navigating political forces?", model: "Airbus’s rare institutional competence — managing multi-government consortia, offset agreements, state-owned airlines, and cross-border mega-logistics — can be leveraged in: (1) <strong>emerging state-backed aviation markets</strong> (India, Middle East, Africa, Latin America), (2) <strong>defense, space, and satellite consortia</strong> across allied democracies, and (3) <strong>green aviation / hydrogen-aircraft public-private partnerships</strong> requiring massive government R&amp;D subsidies and international regulatory standards." }
      ]
    },
    {
      id: "ex-ch7-ford", type: "case", title: "Applied Case: Fixing Ford in China & Comparing Entry Strategies",
      scenario: `<p>Recall Chapter 7’s opening case: Ford’s “world car” global strategy in China fell from #6 (2014) to #18 (2018). Ford responded by making China a stand-alone unit reporting to Dearborn, hiring local veteran Anning Chen, and committing to 50 new China-focused models.</p>`,
      questions: [
        { q: "1. Using Exhibit 7.3 and Spotlight 7.5 (Panasonic), how should Ford manage the tension between local Chinese tastes and cost reduction?", model: "Ford should move from a rigid <strong>Global strategy</strong> toward a <strong>Transnational strategy</strong> — following <strong>Nestlé’s</strong> and <strong>Panasonic’s</strong> playbook: keep standardized global vehicle platforms, powertrains, and procurement centralized for scale (upstream), while giving Anning Chen’s China unit dedicated local R&amp;D/lifestyle authority to customize software, EV connectivity, and styling (downstream) — and feed China’s world-leading EV innovations <em>back</em> into Ford’s global lineup (two-way learning)." },
        { q: "2. How should Ford compete against local Chinese EV leaders like BYD and Geely?", model: "1) Use local China R&amp;D &amp; partnerships to match Chinese speed in EV software/batteries (eliminating “distant water”); 2) Leverage China’s low-cost EV ecosystem as a regional export hub for welcoming markets like SE Asia and the Middle East (as noted in Spotlight 7.2); and 3) Differentiate on global brand heritage, safety/quality engineering, and distinctive vehicle segments (e.g., rugged SUVs/trucks) rather than fighting a pure domestic price war." }
      ]
    },
    {
      id: "ex-ch7-review", type: "case", title: "Summary Review Questions (All 6 from the Textbook)",
      scenario: "<p>Draft thorough answers to all six end-of-chapter review questions before revealing the model answers.</p>",
      questions: [
        { q: "1. What are some of the advantages and disadvantages associated with a firm’s expansion into international markets?", model: "<strong>Advantages (6 motives):</strong> larger market size &amp; scale economies (amortizing R&amp;D — Boeing, Hollywood 70% overseas), arbitrage opportunities (Walmart), extending mature product life cycles (Coke, P&amp;G Singapore), optimizing value-chain locations (performance/cost/FX hedging — Microsoft, Nike, VW), cross-border learning (L’Oréal; +12% home boost), and reverse innovation (GE). <strong>Disadvantages (risks):</strong> political risk &amp; weak rule of law (Renault–AvtoVAZ, EV tariffs), economic risk &amp; counterfeiting ($1.79T by 2030, Microsoft piracy), currency swings (20% euro wipeout), management/cultural clashes (Coke Parthenon, Baidu 996), and offshoring’s 7 hidden costs &amp; supply-chain disruptions (56% saw costs rise)." },
        { q: "2. What are the four factors described in Porter’s diamond of national advantage? How do the four factors explain why some industries in a given country are more successful than others?", model: "The four mutually reinforcing attributes are: (1) <strong>Factor endowments</strong> (created industry-specific talent/infrastructure — e.g., Japan’s JIT, India’s engineers), (2) <strong>Demand conditions</strong> (demanding local buyers forcing innovation — Denmark’s water-pollution tech), (3) <strong>Related and supporting industries</strong> (world-class local suppliers &amp; joint R&amp;D — Italian leather/footwear), and (4) <strong>Firm strategy, structure, and rivalry</strong> (domestic rivalry is the <em>strongest predictor</em> of global success — Aldi/Tesco, India’s 800+ software firms). When all four align, intense local pressure breeds relentless innovation that wins worldwide." },
        { q: "3. Explain the two opposing forces—cost reduction and adaptation to local markets—that firms must deal with when they go global.", model: "<strong>Cost-reduction pressure</strong> pushes firms to standardize products and centralize production in low-cost, high-scale locations to keep prices competitive. <strong>Local-adaptation pressure</strong> pulls in the opposite direction — requiring differentiated products, branding, pricing, HR, and channels to match each country’s distinct tastes, culture, income levels, and regulations — which raises costs. Balancing these opposing tensions determines which of the four global strategies fits best." },
        { q: "4. There are four basic strategies—international, global, multidomestic, and transnational. What are the advantages and disadvantages associated with each?", model: "<strong>International (Low/Low):</strong> <em>Pros</em> — diffuses parent competencies, low tailoring cost; <em>Cons</em> — weak local fit, misses optimal locations &amp; foreign innovations. <strong>Global (High Cost/Low Adapt):</strong> <em>Pros</em> — strong integration, scale economies, uniform quality; <em>Cons</em> — weak local fit, single-plant risk, high tariffs/transport. <strong>Multidomestic (Low Cost/High Adapt):</strong> <em>Pros</em> — strong local fit &amp; niche detection; <em>Cons</em> — lost scale economies, hard knowledge transfer, over-adaptation risk (TGI Fridays kimchi). <strong>Transnational (High/High):</strong> <em>Pros</em> — scale + local fit + optimal locations + two-way learning (Nestlé, Panasonic); <em>Cons</em> — tough to manage global location quality/productivity and foster cross-border knowledge transfer." },
        { q: "5. What is the basis of Alan Rugman’s argument that most multinationals are still more regional than global? What factors inhibit firms from becoming truly global?", model: "Rugman &amp; Verbeke defined a truly global firm as earning <strong>≥20% of sales in each of North America, Europe, and Asia</strong> — and found only <strong>9 of the world’s 500 largest firms</strong> qualified (only 25 earned ≥20% in 2 of 3 regions). Factors inhibiting full globalization: (1) <strong>multidimensional distance</strong> (geographic + cultural, linguistic, religious, legal/political, economic, infrastructure gaps), (2) <strong>regional trading blocs</strong> (EU, USMCA, ASEAN, MERCOSUR) accelerating intra-regional trade faster than global integration, and (3) centuries of <strong>shared regional cultural/historical affinity</strong> (e.g., Arabic/Islamic bloc, Spanish-speaking Latin America)." },
        { q: "6. Describe the basic entry strategies that firms have available when they enter international markets. What are the relative advantages and disadvantages of each?", model: "Forming a continuum from low risk/control to high risk/control (Exhibit 7.8): (1) <strong>Exporting:</strong> lowest investment/risk, but low control, poor tailoring, host-country dislike, high distributor failure; (2) <strong>Licensing &amp; Franchising:</strong> low capital risk &amp; royalty/fee income, but low control, shared revenue, risk of IP theft/future rival &amp; brand damage; (3) <strong>Strategic Alliances &amp; Joint Ventures:</strong> share risk/costs/tech &amp; gain local market/legal insight (JVs form new legal entity), but face cross-purposes, distrust, and cultural friction; (4) <strong>Wholly Owned Subsidiaries (acquisition or greenfield):</strong> 100% control, IP protection, and highest profit potential, but highest cost and 100% parent risk." }
      ]
    }
  ],

  careerTips: [
    { title: "Study your employer’s international strategy &amp; footprint", text: "Find out what share of your company’s revenue comes from abroad, which global strategy it uses, and what skills (supply chain, localization, compliance) can get you involved in international initiatives." },
    { title: "Future-proof your skills against outsourcing &amp; offshoring", text: "Because white-collar work (from coding to tax prep and radiology) can be offshored, invest in high-judgment, client-facing, cross-functional, and creative competencies that are hardest to automate or offshore." },
    { title: "Seek international assignments, study abroad &amp; languages", text: "Overseas internships, study-abroad semesters, foreign-language proficiency, and expat rotations are proven accelerators for senior leadership tracks at multinational corporations." },
    { title: "Build genuine cultural sensitivity to cut management risk", text: "Travel, read foreign news, watch international media, and collaborate with diverse peers — cultural fluency helps you spot local nuances (and avoid Wendy’s/Coca-Cola-style blunders) early." }
  ]
});
