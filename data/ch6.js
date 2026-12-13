/* Chapter 6 — Corporate-Level Strategy: Creating Value Through Diversification
   Source: Dess et al., Strategic Management: Text & Cases (McGraw Hill) */
window.STUDY_CHAPTERS = window.STUDY_CHAPTERS || [];
window.STUDY_CHAPTERS.push({
  id: "ch6",
  number: 6,
  title: "Corporate-Level Strategy",
  tagline: "Deciding which businesses a corporation should compete in — and how to manage them via related/unrelated diversification, M&A, alliances, and internal ventures so the whole is worth more than the sum of its parts.",

  objectives: [
    { code: "LO 6-1", text: "Identify the reasons for the failure of many diversification efforts.", topics: ["t1"] },
    { code: "LO 6-2", text: "Explain how managers can create value through diversification initiatives.", topics: ["t1"] },
    { code: "LO 6-3", text: "Explain how corporations can use related diversification to achieve synergistic benefits through economies of scope and market power.", topics: ["t2", "t3"] },
    { code: "LO 6-4", text: "Explain how corporations can use unrelated diversification to attain synergistic benefits through corporate restructuring, parenting, and portfolio analysis.", topics: ["t4"] },
    { code: "LO 6-5", text: "Describe various means of engaging in diversification—mergers and acquisitions, joint ventures/strategic alliances, and internal development.", topics: ["t5", "t6", "t7", "t8"] },
    { code: "LO 6-6", text: "Identify managerial behaviors that can erode the creation of value.", topics: ["t9"] }
  ],

  bigPicture: `
    <p>While Chapter 5 asked <em>“How should we compete in one industry?”</em> (business-level strategy), Chapter 6 zooms out to <strong>corporate-level strategy</strong> — answering two overarching questions: <strong>(1) What businesses should we compete in?</strong> and <strong>(2) How should we manage them to create synergy?</strong></p>
    <div class="layers">
      <div class="layer outer"><span>1. Create Synergy: Related vs. Unrelated Diversification (LO 6-1 to 6-4)</span><small>Horizontal: Core Competencies, Shared Activities, Market Power · Hierarchical: Parenting, Restructuring, Portfolio Mgmt</small>
        <div class="layer inner"><span>2. Choose the Entry Vehicle (LO 6-5)</span><small>Mergers &amp; Acquisitions (+ Divestment) · Strategic Alliances &amp; Joint Ventures · Internal Development</small>
          <div class="layer core"><span>3. Guard Shareholder Value (LO 6-6)</span><small style="color:#e0e7ff;margin:4px 0 0">Check Growth Bias, Ego &amp; Antitakeover Traps</small></div>
        </div>
      </div>
    </div>
    <p>Because individual investors can diversify a stock portfolio almost for free, corporate diversification is justified <em>only</em> when it creates genuine <strong>synergy</strong> (<em>synergos</em> = “working together”).</p>`,

  openingCase: {
    title: "Learning from Mistakes: Walmart’s Costly Exit from Primary Healthcare",
    html: `<p>With over <strong>$650 billion</strong> in annual revenue, Walmart successfully diversified its ~5,000 stores into auto service, pharmacies, and eye clinics. In <strong>2019</strong>, it launched primary healthcare clinics aiming to reach <strong>4,000 clinics by 2029</strong> — offering $30 checkups, $25 teeth cleanings, and $1/minute mental-health counseling to its 150 million annual shoppers.</p>
    <p><strong>The sudden pullout (April 2024):</strong> After opening just <strong>51 clinics across five states</strong>, Walmart abruptly shut down every clinic within 90 days, citing an “unsustainable” business and “lack of profitability.”</p>
    <p><strong>Why Walmart’s model failed in healthcare:</strong> Walmart wins in retail through standardized routines and massive purchasing clout that squeezes suppliers. In healthcare, heavy government regulation and insurer paperwork blocked standardized clinic routines, care requires personalization, and Walmart could <em>not</em> squeeze its key “suppliers” — <strong>physicians (~$250,000/yr)</strong> and <strong>nurse practitioners (~$150,000/yr)</strong>.</p>
    <p class="lesson"><strong>Lesson:</strong> Core competencies don’t automatically transfer to every adjacent market. Even the world’s largest retailer will lose money if a new industry’s economics contradict its core operating model.</p>`
  },

  topics: [
    /* ---------------------------------------------------------------- T1 */
    {
      id: "t1", lo: "LO 6-1, 6-2", short: "Diversification & Synergy",
      title: "Diversification Failures, Synergy & Paths to Value Creation",
      summary: `<strong>Diversification</strong> — expanding a firm into new products, markets, or industries — is one of the highest-stakes corporate moves, yet research across <strong>100+ studies</strong> shows acquisitions fail to create shareholder value on average and <strong>33% to 50%</strong> are later divested. Because individual investors can diversify stock portfolios cheaply with near-zero fees while corporations pay 30%–40%+ takeover premiums, corporate diversification only makes sense when it creates real <strong>synergy</strong>. Corporations build synergy through two complementary paths: <strong>horizontal relationships</strong> (related diversification) and <strong>hierarchical relationships</strong> (unrelated diversification).`,
      keyPoints: [
        "<strong>Why many diversification efforts fail (LO 6-1):</strong> (1) paying an excessive takeover premium (e.g., <strong>Mars</strong> paid <strong>$36B — a 44% premium</strong> — for Kellanova in August 2024), (2) failing to integrate acquired activities into the corporate family, (3) undertaking moves easily imitated by rivals, and (4) pursuing executives’ power/prestige rather than shareholder returns.",
        "<strong>Sobering M&amp;A track record:</strong> A review of <strong>100+ studies</strong> found acquisitions do <em>not</em> create shareholder value on average, and <strong>33%–50%</strong> are later divested (“a corporate divorce rate comparable to marriage”).",
        "<strong>Exhibit 6.1 (Expensive M&amp;A Blunders):</strong> <strong>Sprint–Nextel</strong> (2005 → $31B charge in 2008, −76% stock by 2012; SoftBank stock fell 20% after buying Sprint); <strong>HP–Autonomy</strong> (wrote off $9B of $11B in 2012 — ~80% drop from accounting irregularities); <strong>Newell–Jarden</strong> ($22B in 2016 → $8B three years later); <strong>AT&amp;T–Time Warner</strong> ($85B in 2018 → spun off at $43B three years later).",
        "<strong>Diversification CAN create massive value (LO 6-2):</strong> Successful deals include <strong>BP’s</strong> purchases of Amoco and Arco, <strong>Exxon–Mobil</strong>, <strong>T-Mobile’s merger with Sprint</strong> (stock jumped <strong>+50%+</strong> in the next year by leveraging Sprint’s bandwidth for 5G rollout), and tech leaders Google, Apple, and Microsoft.",
        "<strong>The synergy test:</strong> Derived from Greek <em>synergos</em> (“working together”), synergy means combined businesses create more value together than as freestanding units — justifying premiums far above an individual investor’s near-zero brokerage fee.",
        "<strong>Related diversification (Horizontal relationships):</strong> Businesses share intangible core competencies, tangible activities (plants, distribution — e.g., <strong>Procter &amp; Gamble</strong>), or market power (pooled negotiating power &amp; vertical integration).",
        "<strong>Related linked vs. Related constrained:</strong> <em>Related linked</em> units share only a few resources (<strong>Nike</strong> shares its brand/Swoosh across units, little else); <em>related constrained</em> units share many resources (<strong>Polaris</strong> shares components, designs, plants, and distribution across snowmobiles, ATVs, and EVs — unlocking more value, but constraining unit autonomy because changes require negotiation).",
        "<strong>Unrelated diversification (Hierarchical relationships):</strong> Value comes vertically from the corporate office via parenting, restructuring, and portfolio management — and horizontal &amp; hierarchical benefits are <em>not</em> mutually exclusive."
      ],
      definitions: [
        { term: "Diversification", def: "The process of firms expanding their operations by entering new businesses, products, or markets." },
        { term: "Synergy", def: "From the Greek synergos (“working together”); occurs when two or more business units jointly create greater value than they could as freestanding entities." },
        { term: "Related linked diversification", def: "A form of related diversification in which business units share only a few resources or links (e.g., Nike sharing its brand and Swoosh logo across product divisions)." },
        { term: "Related constrained diversification", def: "A form of related diversification with extensive resource sharing across business units (e.g., Polaris sharing components, plants, and distribution), creating high synergy potential but limiting individual unit autonomy." }
      ],
      formulas: [
        { name: "The Corporate Diversification Test", formula: "Value(A + B Combined)  >  Value(A Alone) + Value(B Alone) + Acquisition Premium + Integration Costs", explain: "If combined synergy doesn’t exceed the typical 30%–40%+ takeover premium and integration costs, shareholders are better off diversifying their own portfolios." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-grid2">
            <div class="exb-org-card">
              <h4>Related Diversification (Horizontal Synergies)</h4>
              <div class="exb-node p" style="margin-bottom:8px"><b>1. Economies of Scope</b><small>Leveraging Core Competencies (3M) · Sharing Activities (Polaris)</small></div>
              <div class="exb-node t"><b>2. Market Power</b><small>Pooled Negotiating Power (ConAgra) · Vertical Integration (Shaw)</small></div>
            </div>
            <div class="exb-org-card">
              <h4>Unrelated Diversification (Financial / HQ Synergies)</h4>
              <div class="exb-node a" style="margin-bottom:8px"><b>3. Parenting &amp; Restructuring</b><small>HQ coaching/expertise (KKR) · Buy low, fix, sell high</small></div>
              <div class="exb-node"><b>4. Portfolio Management</b><small>Balance Cash Cows → Stars; divest Dogs (BCG Matrix)</small></div>
            </div>
          </div>
        </div>
        <p class="caption">Exhibit 6.2 — Creating Value Through Related vs. Unrelated Diversification</p>`,
      tables: [
        { title: "Exhibit 6.1 — Famous M&amp;A Blunders",
          headers: ["Deal &amp; Year", "What Happened", "Value Destroyed"],
          rows: [
            ["<strong>Sprint + Nextel (2005)</strong>", "Incompatible networks &amp; cultures; $31B merger charge (2008)", "Stock lost <strong>76%</strong> by 2012 (SoftBank dropped 20% upon buying Sprint)"],
            ["<strong>HP + Autonomy (2011–2012)</strong>", "Failed to catch serious accounting irregularities before buying", "Wrote off <strong>$9B of $11B</strong> (~80% value plunge)"],
            ["<strong>Newell + Jarden (2016)</strong>", "Struggled to integrate sprawling consumer-goods portfolios", "Combined value fell from <strong>$22B to $8B</strong> in 3 years"],
            ["<strong>AT&amp;T + Time Warner (2018)</strong>", "Fought DOJ to merge telecom &amp; media, then reversed course", "Paid <strong>$85B</strong>; spun off Time Warner at <strong>$43B</strong> 3 years later"]
          ] },
        { title: "Exhibit 6.2 — Six Ways Corporations Create Value via Diversification",
          headers: ["Type of Diversification", "Primary Mechanism", "Textbook Example"],
          rows: [
            ["<strong>Related: Economies of Scope</strong>", "Leveraging core competencies", "<strong>3M</strong> leveraging adhesives across auto, construction &amp; telecom"],
            ["<strong>Related: Economies of Scope</strong>", "Sharing activities", "<strong>Polaris</strong> sharing manufacturing, corporate R&amp;D &amp; staff across vehicle divisions"],
            ["<strong>Related: Market Power</strong>", "Pooled negotiating power", "<strong>ConAgra</strong> centrally buying massive packaging volumes for all food units"],
            ["<strong>Related: Market Power</strong>", "Vertical integration", "<strong>Shaw Industries</strong> making its own polypropylene carpet fiber"],
            ["<strong>Unrelated: Financial / Parenting</strong>", "Corporate restructuring &amp; parenting", "<strong>KKR Capstone</strong> in-house consultants advising owned firms on costs &amp; growth"],
            ["<strong>Unrelated: Financial / Parenting</strong>", "Portfolio management", "<strong>Novartis</strong> using portfolio tools for capital allocation &amp; manager rewards"]
          ] }
      ],
      example: {
        title: "Applied case: T-Mobile–Sprint (Success) vs. Walmart Healthcare (Failure)",
        context: "Compare a textbook horizontal synergy win against the chapter’s opening mistake.",
        steps: [
          "<strong>Why T-Mobile + Sprint won (+50% stock surge):</strong> Combining Sprint’s valuable mid-band spectrum directly strengthened T-Mobile’s core telecom competency, accelerating its nationwide <strong>5G rollout</strong> and scale economies.",
          "<strong>Why Walmart Health failed (51 clinics closed in 2024):</strong> Walmart assumed retail foot traffic (150M shoppers) and cost-squeezing skill would transfer to primary care — ignoring that doctors ($250K) and nurse practitioners ($150K) couldn’t be squeezed and healthcare regulations prevented standardized retail routines."
        ],
        takeaway: "True synergy requires matching your real core competencies to the target market’s economics — not assuming size alone wins."
      },
      examTip: "Be ready to contrast <strong>related linked</strong> (Nike — few shared links, more freedom) vs. <strong>related constrained</strong> (Polaris — many shared links, higher synergy potential but units must negotiate changes)."
    },

    /* ---------------------------------------------------------------- T2 */
    {
      id: "t2", lo: "LO 6-3", short: "Economies of Scope",
      title: "Related Diversification: Economies of Scope & Revenue Enhancement",
      summary: `In <strong>related diversification</strong>, business units collaborate horizontally to capture <strong>economies of scope</strong> — cost savings and revenue boosts earned by <strong>leveraging core competencies</strong> (intangible collective learning) and <strong>sharing activities</strong> (tangible facilities, channels, and sales forces). To create real value, a core competence must enhance customer value, link meaningfully across businesses, and be hard for rivals to imitate. Sharing activities often delivers reliable “hard synergies” and cross-selling revenue growth — yet managers must weigh coordination costs and the risk of compromising differentiation.`,
      keyPoints: [
        "<strong>Tree metaphor for Core Competencies:</strong> Trunk &amp; major limbs = <em>core products</em>; smaller branches = <em>business units</em>; leaves/fruit = <em>end products</em>; <strong>root system = core competencies</strong> (nourishment, glue binding units, engine of new growth). Judging rivals solely by end products misses their hidden roots.",
        "<strong>Core competencies in action:</strong> <strong>Casio</strong> combines miniaturization, microprocessor design, material science, and ultrathin precision castings across digital watches, card calculators, cameras, and pocket dictionaries.",
        "<strong>Three criteria for a value-creating Core Competence:</strong> (1) <em>Enhances competitive advantage via superior customer value</em> (<strong>Gillette’s</strong> shaving physics/metallurgy/skin physiology behind Sensor, Fusion, Mach 3, Venus, ProGlide), (2) <em>Businesses are similar in at least one important value-chain way</em> — even if end products look unrelated (<strong>Fujifilm</strong> leveraged film collagen expertise into <strong>Astalift</strong> skincare; <strong>IBM</strong> merged computing + medical research), and (3) <em>Difficult to imitate or substitute</em> (<strong>Amazon’s</strong> e-commerce/fulfillment mastery — rivals gave up copying and hired Amazon instead).",
        "<strong>Strategy Spotlight 6.1 (Luxury Firms Become the Landlord):</strong> Luxury houses leverage brand equity into real estate: (a) <em>Commercial</em> — <strong>Kering</strong> (Gucci, Bottega Veneta, Saint Laurent) spent <strong>$2B+</strong> on NYC Fifth Ave &amp; Milan Via Monte Napoleone (joining Prada, LVMH, Chanel in Paris, SF, Beverly Hills) to lock in prime spots and customize façades; (b) <em>Residential</em> — <strong>Pagani Residences</strong> (Miami, 70 condos at ~$3M), Mercedes-Benz, Aston Martin, Bentley, Dolce &amp; Gabbana (~700 built + ~700 in pipeline; architect Bernardo Fort-Brescia: signals “status and a certain way of life”).",
        "<strong>Sharing Activities — Cost Savings (“Hard Synergies”):</strong> ICI M&amp;A head <strong>Peter Shaw</strong> calls cost savings “hard synergies” because they are easiest to estimate and most certain — highest when acquiring a rival in the <em>same industry and same country</em>. Examples: <strong>Shaw Industries</strong> (Berkshire Hathaway) consolidating carpet plants for high capacity utilization; <strong>Honda</strong> sharing small-engine R&amp;D/mfg across <strong>15+ power equipment lines</strong>; <strong>GM</strong> sharing engineering and platforms across Chevrolet, Buick, and GMC.",
        "<strong>Costs of Sharing Activities:</strong> Requires extra coordination and often forces <strong>compromise</strong> in design or performance (e.g., a shared salesperson representing two units may serve neither optimally).",
        "<strong>Enhancing Revenue &amp; Differentiation:</strong> <strong>Starbucks</strong> bought <strong>Teavana</strong> and <strong>Evolution Fresh</strong> and scaled their sales through Starbucks’ national stores and retail partners; financial firms bundle checking, investing, insurance, and mortgages under one point of contact.",
        "<strong>Cautionary tale (Sharing hurts differentiation):</strong> When <strong>Ford</strong> owned <strong>Jaguar</strong>, luxury buyers discovered the entry-level Jaguar shared its basic design and factory with the midsize <strong>Ford Mondeo</strong> — eroding Jaguar’s prestige and contributing to Ford divesting Jaguar in <strong>2008</strong>."
      ],
      definitions: [
        { term: "Related diversification", def: "A corporate strategy in which a firm enters businesses that share horizontal relationships — leveraging core competencies, sharing activities, or building market power across units." },
        { term: "Economies of scope", def: "Cost savings (and value gains) achieved by leveraging core competencies or sharing related value-chain activities across multiple businesses in a corporation." },
        { term: "Core competencies", def: "The collective learning in an organization — especially how to coordinate diverse production skills, integrate multiple streams of technologies, and market diverse products and services." },
        { term: "Sharing activities", def: "Jointly using tangible value-creating activities — such as manufacturing plants, distribution channels, R&amp;D labs, or sales forces — across two or more business units." },
        { term: "Hard synergies", def: "Term used by ICI’s Peter Shaw for cost-saving synergies from consolidating overlapping jobs, plants, and purchasing — called “hard” because they are easier to quantify and achieve with high certainty." }
      ],
      formulas: [
        { name: "Three-Part Core Competence Test", formula: "1. Superior Customer Value  AND  2. Value-Chain Similarity Across Units  AND  3. Hard to Imitate/Substitute", explain: "All three must hold — e.g., Fujifilm’s collagen link works even though film and skincare look totally different on the shelf." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-tree">
            <div class="exb-node t"><b>Leaves &amp; Fruit = End Products</b><small>What customers see on the shelf (watches, calculators, cameras)</small></div>
            <div class="exb-arr">↑</div>
            <div class="exb-node a t-md"><b>Branches = Business Units (SBUs)</b><small>Separate divisions selling into distinct markets</small></div>
            <div class="exb-arr">↑</div>
            <div class="exb-node p t-sm"><b>Trunk &amp; Limbs = Core Products</b><small>Shared key components &amp; platforms</small></div>
            <div class="exb-arr">↑</div>
            <div class="exb-node solid"><b>Root System = Core Competencies</b><small>Hidden collective learning, tech &amp; skills nourishing the whole tree (Casio · 3M · Honda)</small></div>
          </div>
        </div>
        <p class="caption">The Diversified Corporation as a Tree — Why Core Competencies Are the Hidden Roots of Value</p>`,
      tables: [
        { title: "Leveraging Core Competencies vs. Sharing Activities",
          headers: ["Dimension", "Leveraging Core Competencies", "Sharing Activities"],
          rows: [
            ["<strong>What is shared?</strong>", "<em>Intangible</em> collective skills, tech &amp; brand know-how", "<em>Tangible</em> plants, distribution, R&amp;D labs, sales forces"],
            ["<strong>Primary payoff</strong>", "Differentiation, rapid product innovation &amp; new-market entry", "“Hard synergies” (cost savings) + cross-selling / bundled revenue"],
            ["<strong>Examples</strong>", "Casio, Gillette, Fujifilm (Astalift), Amazon, Kering/Pagani", "Shaw Industries, Honda (15+ engines), GM, Starbucks (Teavana/Evolution Fresh)"],
            ["<strong>Key risk</strong>", "Core skills don’t fit new market (Walmart Health) or get imitated", "Coordination overhead, compromise, brand dilution (Ford Mondeo / Jaguar)"]
          ] }
      ],
      example: {
        title: "Applied case: Fujifilm’s Astalift vs. Ford’s Jaguar–Mondeo Mistake",
        context: "Contrast brilliant intangible core-competence transfer against destructive tangible activity sharing.",
        steps: [
          "<strong>Fujifilm → Astalift (Smart Competence Transfer):</strong> Photo film and anti-aging cream seem totally unrelated. Yet both rely heavily on <em>collagen chemistry</em> and anti-oxidation science. Fujifilm met all 3 criteria — turning declining film R&amp;D into a thriving skincare line.",
          "<strong>Ford + Jaguar (Flawed Activity Sharing):</strong> Ford tried to save costs by building the entry-level Jaguar on the same platform and factory line as the mainstream <em>Ford Mondeo</em>. Luxury buyers noticed, perceived value collapsed, and Ford divested Jaguar in 2008."
        ],
        takeaway: "Share activities where buyers gain convenience or lower prices — NEVER where sharing destroys a luxury brand’s uniqueness."
      },
      examTip: "Memorize the <strong>3 criteria for core competencies</strong> (customer value, value-chain similarity across units, hard to imitate) and remember <strong>Fujifilm’s collagen → Astalift</strong> and <strong>Ford Mondeo / Jaguar</strong> as classic exam scenarios."
    },

    /* ---------------------------------------------------------------- T3 */
    {
      id: "t3", lo: "LO 6-3", short: "Market Power & Vertical Int.",
      title: "Related Diversification: Market Power, Vertical Integration & Transaction Costs",
      summary: `A second route to related-diversification synergy is building <strong>market power</strong> — strengthening the firm’s bargaining clout relative to suppliers, buyers, and rivals — subject to antitrust enforcement (such as regulators blocking <strong>Kroger’s</strong> 2024 bid for <strong>Albertsons</strong>). Firms pursue market power through <strong>pooled negotiating power</strong> and <strong>vertical integration</strong> (expanding backward into inputs or forward into distribution). Because vertical integration carries steep fixed costs and rigidity risks, managers should test five practical questions and apply the <strong>transaction cost perspective</strong>: integrate only when market transaction costs exceed internal administrative costs.`,
      keyPoints: [
        "<strong>Antitrust boundary on Market Power:</strong> Government regulators restrict deals that create excessive local or national market concentration — e.g., in <strong>2024</strong>, regulators blocked <strong>Kroger’s</strong> attempt to buy <strong>Albertsons</strong> over grocery-retailing dominance in several cities.",
        "<strong>Pooled Negotiating Power:</strong> Belonging to a giant parent (like <strong>Nestlé</strong> or <strong>ConAgra</strong> buying packaging centrally) grants bulk purchasing clout, deep pockets, visibility, and protection from entrants/substitutes. <em>Watch stakeholder backlash:</em> when <strong>Netflix</strong> diversified into making original shows/movies, suppliers turned rivals (<strong>Disney</strong> and <strong>Warner Bros.</strong>) pulled their content off Netflix.",
        "<strong>Vertical Integration (Exhibit 6.3 — Shaw Industries):</strong> Becoming your own supplier (<strong>backward integration</strong> — e.g., Shaw making polypropylene fiber; an oil refiner drilling crude) or distributor (<strong>forward integration</strong> — Shaw running retail stores; refiners owning gas stations).",
        "<strong>Strategy Spotlight 6.2 (Costco Acquires the Last Mile):</strong> With ~800 warehouses (revenue $91B in 2011 → $203B in 2021; profits +250%), Costco forward-integrated by buying <strong>Innovel Solutions</strong> from Transform Holdco for <strong>$1 billion</strong> — gaining 15 fulfillment centers, 100+ last-mile docks, 1,500 white-glove install workers, and <strong>90% U.S. reach</strong> for “big and bulky” items (appliances, furniture, TVs). UBS projected a sales lift equal to <strong>100 new warehouse stores</strong>.",
        "<strong>Exhibit 6.4 (Benefits vs. Risks) &amp; Winnebago:</strong> <em>Winnebago’s</em> huge northern Iowa factories extrude aluminum and mold plastics in-house — pricey, yet earned multiple <strong>2024 RVDA Quality Circle Awards</strong>. Weigh 4 benefits (secure supply/channels, asset control, proprietary tech, simpler procurement) against 4 risks (overhead/capex, lost flexibility, unbalanced capacities across stages, administrative complexity).",
        "<strong>Five Vertical Integration Decision Questions:</strong> (1) Satisfied with current suppliers/distributors? (<strong>Kaiser Permanente</strong> — 12.5M members — built its own medical school), (2) Are outsourced activities lucrative future profit pools? (<strong>Best Buy</strong> forward-integrated by buying <strong>Geek Squad</strong>), (3) Is demand stable? (Boom-and-bust auto cycles pushed automakers toward outsourcing), (4) Do we have the competencies? (<strong>Boise Cascade</strong> lumber firm failed in home-building due to weak design/marketing skills), (5) Stakeholder backlash? (<strong>Lockheed Martin’s</strong> $9.1B buyout of electronics supplier <strong>Loral</strong> drove rival defense contractors away from Loral).",
        "<strong>Transaction Cost Perspective:</strong> Market exchanges incur <strong>5 transaction costs</strong> (<em>search, negotiation, contracting, monitoring, enforcement</em>) plus the hold-up risk of <strong>transaction-specific investments</strong> (custom car-part tooling). In-house integration incurs <strong>administrative costs</strong>. <em>Rule:</em> if Transaction Costs &lt; Administrative Costs → use market (<strong>McDonald’s</strong> buys beef, doesn’t raise cattle); if Transaction Costs &gt; Administrative Costs → integrate (<strong>automakers</strong> build their own engines)."
      ],
      definitions: [
        { term: "Market power", def: "A firm’s ability to profit through restricting or controlling supply to a market or strengthening bargaining leverage over suppliers, customers, and competitors." },
        { term: "Pooled negotiating power", def: "The improved bargaining position relative to suppliers and customers gained when similar business units pool purchasing, distribution, or parent-company clout (e.g., Nestlé, ConAgra)." },
        { term: "Vertical integration", def: "An expansion in which a firm becomes its own supplier (backward integration toward raw materials) or its own distributor (forward integration toward end consumers)." },
        { term: "Transaction cost perspective", def: "Framework comparing external market transaction costs (search, negotiation, contracting, monitoring, enforcement + asset specificity) against internal administrative costs to decide whether to make (integrate) or buy (outsource)." },
        { term: "Transaction-specific investments", def: "Specialized investments in plants, tooling, or skills tailored to one buyer/product that cannot be easily redeployed elsewhere — creating hold-up risk that often favors vertical integration." }
      ],
      formulas: [
        { name: "Total Transaction Costs", formula: "Transaction Costs = Search + Negotiation + Contracting + Monitoring + Enforcement Costs", explain: "When specialized assets (transaction-specific investments) are also needed, external contracting becomes even riskier." },
        { name: "Make-vs.-Buy (Vertical Integration) Decision Rule", formula: "If Transaction Costs > Administrative Costs  ⇒  Vertically Integrate (e.g., Auto Engines)\nIf Transaction Costs < Administrative Costs  ⇒  Use Market / Outsource (e.g., McDonald’s Beef)", explain: "Internalizing avoids market haggling/hold-up, but adds internal bureaucracy and coordination costs." }
      ],
      visual: `
        <div class="vi-wrap">
          <div class="vi-dir">
            <span class="vi-badge back">← Backward Integration (Toward Raw Materials)</span>
            <span class="vi-badge fwd">Forward Integration (Toward End Users) →</span>
          </div>
          <div class="vi-flow">
            <div class="vi-box s1">
              <small>Upstream Input</small>
              <b>Raw Materials</b>
              <span>Shaw: Polypropylene fiber production</span>
            </div>
            <div class="vi-arr">→</div>
            <div class="vi-box core">
              <small>Core Business</small>
              <b>Final Manufacturing</b>
              <span>Shaw: Carpet manufacturing</span>
            </div>
            <div class="vi-arr">→</div>
            <div class="vi-box s3">
              <small>Downstream Channel</small>
              <b>Distribution / Retail</b>
              <span>Shaw: Company retail stores</span>
            </div>
          </div>
          <div class="vi-rule">
            <span><strong>Integrate (Make):</strong> Transaction Costs &gt; Administrative Costs <em>(e.g., Auto Engines, Costco Last-Mile)</em></span>
            <span><strong>Outsource (Buy):</strong> Transaction Costs &lt; Administrative Costs <em>(e.g., McDonald’s Beef)</em></span>
          </div>
        </div>
        <p class="caption">Exhibit 6.3 — Simplified Stages of Vertical Integration (Shaw Industries) &amp; Transaction Cost Decision Rule</p>`,
      tables: [
        { title: "Exhibit 6.4 — Benefits vs. Risks of Vertical Integration",
          headers: ["Benefits of Vertical Integration", "Risks of Vertical Integration"],
          rows: [
            ["Secure source of raw materials or distribution channels", "Higher overhead costs and heavy capital expenditures"],
            ["Protection of and control over valuable assets (e.g., Winnebago quality)", "Loss of strategic flexibility from large fixed investments"],
            ["Proprietary access to new technologies developed by the unit", "<strong>Unbalanced capacities</strong> across stages (e.g., in-house supplier needs larger scale than parent uses)"],
            ["Simplified procurement and administrative procedures", "Extra administrative costs managing a more complex set of activities"]
          ] },
        { title: "Five Questions Before Vertically Integrating",
          headers: ["Decision Question", "Textbook Illustration"],
          rows: [
            ["<strong>1. Satisfied with current suppliers/distributors?</strong>", "<strong>Kaiser Permanente</strong> (12.5M members) launched its own medical school to train doctors in integrated care"],
            ["<strong>2. Are outsourced stages viable future profit pools?</strong>", "<strong>Best Buy</strong> forward-integrated into lucrative install/repair services by acquiring <strong>Geek Squad</strong>"],
            ["<strong>3. Is demand stable (not boom-and-bust)?</strong>", "Volatile auto sales cycles pushed automakers to outsource more inputs rather than carry idle fixed plants"],
            ["<strong>4. Do we possess the needed competencies?</strong>", "<strong>Boise Cascade</strong> (lumber) forward-integrated into home-building and failed for lack of design/marketing skill"],
            ["<strong>5. Will it trigger stakeholder backlash?</strong>", "<strong>Lockheed Martin’s</strong> $9.1B purchase of <strong>Loral</strong> caused rival defense firms to pull orders from Loral"]
          ] }
      ],
      example: {
        title: "Applied case: McDonald’s Beef vs. Automakers’ Engines (Transaction Cost Logic)",
        context: "Why does the world’s largest beef buyer own zero cattle ranches, while almost every major carmaker builds its own engines?",
        steps: [
          "<strong>McDonald’s &amp; Beef (Buy on Market):</strong> Beef is a standardized commodity with many suppliers, low search/contracting costs, and zero transaction-specific machinery. Raising cattle in-house would create huge <em>administrative costs</em> far exceeding market transaction costs.",
          "<strong>Automakers &amp; Engines (Make In-House):</strong> Engines require proprietary engineering and massive <em>transaction-specific investments</em> tailored to specific car models. An outside supplier fears hold-up after a 1-year contract expires — making market transaction costs higher than internal administrative costs."
        ],
        takeaway: "Vertical integration isn’t about owning everything — it’s about internalizing stages where market hold-up and transaction costs outweigh internal bureaucracy."
      },
      examTip: "Memorize all <strong>5 transaction costs</strong> (search, negotiation, contracting, monitoring, enforcement), the <strong>McDonald’s vs. car engines</strong> contrast, and the <strong>Lockheed Martin / Loral</strong> stakeholder-backlash warning."
    },

    /* ---------------------------------------------------------------- T4 */
    {
      id: "t4", lo: "LO 6-4", short: "Unrelated Diversification",
      title: "Unrelated Diversification: Parenting, Restructuring & Portfolio Management",
      summary: `In <strong>unrelated diversification</strong>, business units share few horizontal links, so value must be created vertically (hierarchically) by the corporate office. Parent firms add value through three core tools: <strong>parenting advantage</strong> (central expertise and coaching), <strong>restructuring</strong> (“buy low, sell high” via asset, capital, or management overhaul), and <strong>portfolio management</strong> (like the <strong>BCG growth/share matrix</strong>) to allocate capital strategically across Stars, Question Marks, Cash Cows, and Dogs. Finally, managers must remember that <em>risk reduction alone</em> rarely justifies corporate diversification because shareholders can diversify far more cheaply on their own.`,
      keyPoints: [
        "<strong>Hierarchical value creation:</strong> Rather than sharing factories or brands horizontally, the corporate headquarters adds value vertically to each SBU through capital allocation, central functions, HR/financial controls, and turnaround expertise.",
        "<strong>Parenting Advantage:</strong> Corporate parents like <strong>Berkshire Hathaway</strong>, <strong>Virgin Group</strong>, <strong>Clayton, Dubilier &amp; Rice</strong>, and <strong>KKR</strong> boost subsidiary profits via better budgets, legal/finance/HR/procurement support, and M&amp;A guidance. <strong>KKR Capstone</strong> deploys in-house operating experts for <strong>12 to 24 months</strong> post-buyout to upgrade NPD, sales, quality, and supply chains.",
        "<strong>Restructuring (“Buy low and sell high”):</strong> Corporate office spots undervalued firms or industries poised for transformation, intervenes decisively, and either sells high or keeps the revitalized firm. Three types: (1) <strong>Asset restructuring</strong> (sell peripheral/unproductive assets or buy core bolt-ons), (2) <strong>Capital restructuring</strong> (alter debt-equity mix — usually adding debt in buyouts, or injecting equity), and (3) <strong>Management restructuring</strong> (replace top team, trim middle managers, tighten short/medium-term financial controls, infuse new strategy/tech).",
        "<strong>Portfolio Management &amp; Dynamic Capital Allocation:</strong> Most firms lazily keep capital budgets flat year to year — yet research proves firms that actively reallocate capital toward attractive markets and capable divisions achieve higher survival, profitability, and stock returns (especially in intense competition or downturns).",
        "<strong>Exhibit 6.5 — BCG Growth/Share Matrix:</strong> Plots SBUs (circle size = revenue) by <strong>Industry Growth Rate</strong> (vertical) vs. <strong>Relative Market Share</strong> (horizontal, reversed scale: 10X → 0.1X; high share lowers unit cost via the experience curve) into four quadrants: <strong>Stars</strong> (high/high — invest heavily), <strong>Question Marks</strong> (high growth / low share — invest selectively), <strong>Cash Cows</strong> (low growth / high share — harvest cash to fund Stars &amp; Question Marks), and <strong>Dogs</strong> (low/low — divest).",
        "<strong>Five Benefits of Portfolio Models:</strong> (1) clear portfolio snapshot for resource allocation, (2) acquisition screening guidance, (3) cheaper corporate financing, (4) HQ review &amp; coaching, and (5) tailored goals &amp; manager pay (e.g., <strong>Novartis</strong>; Cash Cow managers rewarded on cash flow &amp; stricter profit thresholds; Star managers rewarded on revenue growth).",
        "<strong>Five Limitations &amp; Cabot Corp. Cautionary Tale:</strong> (1) only 2 dimensions, (2) treats SBUs as stand-alone (ignores cross-unit synergies!), (3) mechanical substitute for CEO judgment, (4) rigid allocation rules hurt long-term health, and (5) demotivating labels (managers flee “Dog” units). <strong>Cabot Corporation</strong> used BCG to abandon its carbon-black cash cow for “star” ceramics &amp; semiconductors — ROA fell, forcing it to divest and return to carbon black (now a <strong>$4.0B</strong> leader in 2024).",
        "<strong>Caveat — Is Risk Reduction a Viable Goal?</strong> Rarely on its own (e.g., lawn mowers + snowblowers, or luxury + budget furniture): (1) individual shareholders diversify their stock portfolios much more cheaply with zero integration headaches, and (2) economic cycles and industry impacts are nearly impossible to predict accurately."
      ],
      definitions: [
        { term: "Unrelated diversification", def: "A corporate strategy in which a firm enters businesses with few horizontal product, market, or operational links, seeking value primarily through hierarchical relationships (parenting, restructuring, and portfolio management)." },
        { term: "Parenting advantage", def: "The positive value contributions made by the corporate office to its business units through superior management expertise, planning, central functions, coaching, and capital discipline (e.g., Berkshire Hathaway, KKR Capstone)." },
        { term: "Restructuring", def: "Corporate-office intervention in an acquired or underperforming business that substantially alters its assets, capital structure, and/or management to unlock value (“buy low, sell high”)." },
        { term: "Portfolio management", def: "A method of assessing the competitive position of a corporation’s family of businesses (such as the BCG matrix) to balance cash flow/growth, guide strategic choices, and prioritize capital allocation." }
      ],
      formulas: [
        { name: "BCG Relative Market Share", formula: "Relative Market Share = SBU’s Revenue  ÷  Largest Competitor’s Revenue", explain: "Values > 1.0× mean the SBU is the market leader (left side of BCG grid, reaping experience-curve cost advantages); values < 1.0× sit on the right." }
      ],
      visual: `
        <div class="bcg-wrap">
          <div class="bcg-top-axis">RELATIVE MARKET SHARE (SBU Sales ÷ Largest Rival)</div>
          <div class="bcg-grid">
            <div class="bcg-corner"></div>
            <div class="bcg-col">High Share (10× → 1×)</div>
            <div class="bcg-col">Low Share (1× → 0.1×)</div>

            <div class="bcg-row">High Growth<br/>(10%–22%)</div>
            <div class="bcg-cell star">
              <div class="bcg-hdr"><span>★ Stars</span><small>Invest Heavily</small></div>
              <p>High growth + market leader. Strong long-term potential; need substantial funding to sustain growth.</p>
              <div class="bcg-bubbles"><i class="b md"></i><i class="b sm"></i></div>
            </div>
            <div class="bcg-cell qm">
              <div class="bcg-hdr"><span>? Question Marks</span><small>Invest Selectively</small></div>
              <p>High growth + weak share. Invest cash to turn winners into Stars — or exit weak ones.</p>
              <div class="bcg-bubbles"><i class="b sm"></i><i class="b xs"></i><i class="b md"></i></div>
            </div>

            <div class="bcg-row">Low Growth<br/>(0%–10%)</div>
            <div class="bcg-cell cow">
              <div class="bcg-hdr"><span>🐄 Cash Cows</span><small>Generate Cash</small></div>
              <p>Low growth + strong share. Limited long-run growth, but throw off surplus cash to fund Stars &amp; ?s.</p>
              <div class="bcg-bubbles"><i class="b lg"></i><i class="b md"></i></div>
            </div>
            <div class="bcg-cell dog">
              <div class="bcg-hdr"><span>🐕 Dogs</span><small>Divest / Harvest</small></div>
              <p>Low growth + weak share. Weak position and limited upside; most analysts recommend divesting.</p>
              <div class="bcg-bubbles"><i class="b xs"></i><i class="b xs"></i></div>
            </div>
          </div>
          <div class="bcg-flow-note"><strong>Cash Flow Balance:</strong> Surplus cash from <strong>Cash Cows</strong> funds investments in <strong>Stars</strong> and promising <strong>Question Marks</strong> (circle size = SBU revenue).</div>
        </div>
        <p class="caption">Exhibit 6.5 — The Boston Consulting Group (BCG) Growth/Share Portfolio Matrix</p>`,
      tables: [
        { title: "Three Forms of Corporate Restructuring",
          headers: ["Restructuring Type", "What the Corporate Office Changes"],
          rows: [
            ["<strong>Asset Restructuring</strong>", "Sells off unproductive or peripheral assets/divisions; occasionally acquires bolt-ons that strengthen the core"],
            ["<strong>Capital Restructuring</strong>", "Alters the debt-to-equity mix (usually substituting debt for equity in buyouts, or injecting fresh parent equity)"],
            ["<strong>Management Restructuring</strong>", "Replaces top executives, cuts middle-management layers, enforces tight financial controls &amp; short/medium-term performance pay, infuses new strategy/tech"]
          ] },
        { title: "BCG Matrix: Tailored Manager Goals &amp; Compensation",
          headers: ["SBU Type", "Revenue Growth Target", "Project Profit Threshold", "Primary Manager Reward Basis"],
          rows: [
            ["<strong>Stars</strong>", "<span class='hi'>High</span>", "Moderate (growth priority)", "Revenue &amp; market-share growth"],
            ["<strong>Cash Cows</strong>", "Low", "<span class='hi'>High (strict hurdle)</span>", "Cash flow generation &amp; efficiency"]
          ] }
      ],
      example: {
        title: "Applied case: Why Cabot Corporation’s BCG Strategy Backfired",
        context: "Cabot Corporation dominated carbon black (a critical material for tires, rubber, electronics, and plastics) — a classic BCG “Cash Cow.”",
        steps: [
          "<strong>Mechanical BCG prescription:</strong> Following the matrix rigidly, Cabot diverted resources away from its carbon-black cash cow into high-growth “Stars” like <em>ceramics</em> and <em>semiconductors</em>.",
          "<strong>Predictable decline:</strong> Lacking core competencies in those unrelated fields, Cabot’s return on assets (ROA) dropped.",
          "<strong>Course correction:</strong> Cabot divested the unrelated units and refocused on carbon black — thriving today as an industry leader with <strong>$4.0 billion</strong> in 2024 revenue."
        ],
        takeaway: "Portfolio matrices are a useful diagnostic snapshot, never a mechanical autopilot — ignoring core competencies and cross-unit synergies destroys value."
      },
      examTip: "Watch two classic exam traps: (1) On the BCG horizontal axis, <strong>High relative market share is on the LEFT (10× → 1×)</strong> and Low share is on the RIGHT (1× → 0.1×); (2) <strong>Risk reduction alone</strong> is rarely a valid corporate diversification goal because stockholders diversify cheaper."
    },

    /* ---------------------------------------------------------------- T5 */
    {
      id: "t5", lo: "LO 6-5", short: "M&A: Benefits & Integration",
      title: "Mergers & Acquisitions: Macro Drivers, Benefits & Integration",
      summary: `Corporations execute diversification through three main vehicles — <strong>mergers and acquisitions (M&amp;A)</strong>, <strong>strategic alliances/joint ventures</strong>, and <strong>internal development</strong> — with M&amp;A being the most visible and capital-intensive. Worldwide M&amp;A volume swings sharply ($2.5T to $5.3T+ in Exhibit 6.6) with economic optimism, credit markets, antitrust policy, and currency rates. Acquirers pursue M&amp;A for speed, scarce resources/talent (<em>acq-hires</em>), all three synergies, and industry consolidation — yet as McKinsey’s research and <strong>Geely’s buyout of Volvo</strong> show, deals are won or lost during <em>post-merger integration</em>.`,
      keyPoints: [
        "<strong>Acquisitions vs. Mergers:</strong> In an <strong>acquisition</strong>, one firm buys another via cash, stock, or debt; in a <strong>merger</strong> (much rarer), two relatively equal firms consolidate to form a new legal entity. Strategically, both carry very similar corporate-level implications.",
        "<strong>Recent mega-acquisitions:</strong> <strong>Disney–21st Century Fox ($71B)</strong>, <strong>Microsoft–Activision Blizzard ($68.7B)</strong>, <strong>CVS–Aetna ($67.5B)</strong>, <strong>Exxon-Mobil–Pioneer Natural Resources ($64.5B)</strong>, and <strong>Broadcom–VMware ($61B)</strong>.",
        "<strong>Four Macro Drivers of M&amp;A Volume (Exhibit 6.6 — $2.5T to $5.3T peak in 2021):</strong> (1) <em>Economic optimism &amp; financing availability</em> (BNP Paribas chief economist <strong>Julia Coronado</strong>: M&amp;A booms when firms feel confident and capital markets lend freely; dries up in recessions), (2) <em>Antitrust &amp; tax policies</em> (tough antitrust slows rival buyouts; governance pressure can make boards open to offers), and (3) <em>Currency fluctuations</em> (USD rose from <strong>€0.83 to €0.91</strong> in 2021–2022, making European targets cheaper for U.S. buyers).",
        "<strong>Exhibit 6.7 — Four Benefits / Motives for M&amp;A:</strong> (1) <strong>Speed &amp; valuable resources / acq-hires</strong> (<strong>Apple</strong> bought <strong>Siri</strong> in 2010 for rapid iOS voice integration; <strong>Alphabet</strong> completed <strong>100+ acquisitions</strong> in a decade; <em>acq-hires</em> capture technical talent &amp; social networks), (2) <strong>All three bases of synergy</strong> (<strong>eBay</strong> bought GSI Commerce, StubHub, Korea’s Gmarket, and Shutl to leverage online competencies, share e-/m-commerce tech, and build global market power), (3) <strong>Industry consolidation</strong> (<strong>Delta–Northwest</strong> 2008, <strong>United–Continental</strong> 2010, <strong>American–US Airways</strong> 2013 left just 4 major U.S. airlines — raising network efficiency &amp; cutting rivalry), and (4) <strong>Entering new market segments</strong>.",
        "<strong>Strategy Spotlight 6.3 (Geely Buys Volvo):</strong> After <em>Car and Driver</em> called Geely’s 2006 Detroit Auto Show compact “hopelessly outdated,” founder <strong>Li Shufu</strong> bought <strong>Volvo</strong> from Ford in <strong>2010 for $1.8B</strong> (Ford paid $6B in 1999). Despite distance, language, and discount-vs.-luxury gaps, Li signed a pledge keeping Volvo Swedish and autonomous, invested <strong>$11B</strong> in Volvo, and brought Volvo’s former design chief <strong>Peter Horbury</strong> to unify Geely’s lineup (from “different animals in a zoo” to “different types of cats”). Geely’s annual sales soared from <strong>400,000+ (2010) to 3 million+ (2024)</strong>.",
        "<strong>McKinsey’s Four Keys to Effective Post-Merger Integration:</strong> (1) <em>Protect the base business</em> (keep customers, suppliers, distributors, and employees reassured — don’t get distracted), (2) <em>Accelerate capturing value</em> (track savings rigorously with incentives — one healthcare acquirer beat projected savings by <strong>+40%</strong> over 2.5 years), (3) <em>Institutionalize new ways of operating</em> (<strong>60%</strong> of acquirers wish they spent more on culture/change; embed values in scorecards or install target’s star sales leader to spread entrepreneurial pay), and (4) <em>Catalyze transformation</em> (new reporting/tech, pick best capabilities from both firms, overcome inertia)."
      ],
      definitions: [
        { term: "Acquisitions", def: "Transactions in which one firm purchases another company through a stock purchase, cash payment, or the issuance of debt and incorporates it into the parent firm." },
        { term: "Mergers", def: "Relatively rare transactions in which two firms of roughly equal standing combine or consolidate to form a new legal entity." },
        { term: "Acq-hire", def: "An acquisition motivated primarily by obtaining critical human capital — specific technical expertise or social-network contacts — from the target company." }
      ],
      formulas: [
        { name: "McKinsey’s 4 Integration Pillars", formula: "1. Protect Base Business  +  2. Accelerate Value Capture  +  3. Institutionalize Culture  +  4. Catalyze Transformation", explain: "Deal success isn’t decided at closing — it is decided by disciplined integration afterward." }
      ],
      tables: [
        { title: "Exhibit 6.7 — Benefits of M&amp;A with Real-World Cases",
          headers: ["M&amp;A Benefit", "Textbook Example"],
          rows: [
            ["<strong>Obtain valuable resources / speed / human capital</strong>", "<strong>Apple + Siri</strong> (2010 speed to iOS); <strong>Alphabet</strong> (100+ tech acquisitions); tech <em>acq-hires</em>"],
            ["<strong>Capture all 3 synergy bases</strong>", "<strong>eBay</strong> (GSI Commerce, StubHub, Gmarket, Shutl) — competencies, shared tech, global power"],
            ["<strong>Industry consolidation</strong>", "<strong>Delta–Northwest</strong>, <strong>United–Continental</strong>, <strong>American–US Airways</strong> → 4 major U.S. carriers"],
            ["<strong>Enter new market segments &amp; elevate brand</strong>", "<strong>Geely + Volvo</strong> ($1.8B + $11B investment → Geely grew 400K to 3M+ cars)"]
          ] }
      ],
      example: {
        title: "Applied case: How Geely Made an “Impossible” Acquisition Work (Spotlight 6.3)",
        context: "Observers predicted disaster when Chinese budget carmaker Geely bought Swedish luxury icon Volvo for $1.8B in 2010.",
        steps: [
          "<strong>Protect base business &amp; trust:</strong> Founder Li Shufu signed a binding commitment that Volvo would stay Swedish with autonomous factories — preventing talent flight.",
          "<strong>Invest to build complementary strengths:</strong> Geely brought financial muscle ($11B invested in Volvo models/factories) and drive; Volvo shared engineering, safety, and design leadership (Peter Horbury giving Geely a cohesive “species” identity).",
          "<strong>Result:</strong> Both brands won — Volvo revitalized its luxury lineup while Geely surged from <strong>400,000 cars (2010) to 3M+ (2024)</strong>."
        ],
        takeaway: "Smart acquirers preserve what makes the target special while systematically transferring complementary capabilities in both directions."
      },
      examTip: "Know the technical difference between an <strong>acquisition</strong> (one buys another) and a <strong>merger</strong> (two equals form a new legal entity), and recall McKinsey’s statistic that <strong>60% of acquirers</strong> wish they had invested more in <em>culture and change management</em>."
    },

    /* ---------------------------------------------------------------- T6 */
    {
      id: "t6", lo: "LO 6-5", short: "M&A Limits, Diligence & Divest",
      title: "M&A Limitations, Integrated Due Diligence & Divestment",
      summary: `Despite M&amp;A’s allure, <strong>two out of three times</strong> the acquiring firm’s stock price falls on deal announcement due to four major limitations: steep takeover premiums, easy imitation by rivals (combined with upfront cash outlays), managerial ego and escalation of commitment, and deep cultural clashes. Top acquirers counter these risks through comprehensive six-part <strong>integrated due diligence</strong>, disciplined pricing, and respectful integration — and when a unit no longer fits, they apply BCG’s <strong>seven principles for successful divestment</strong> rather than clinging to underperformers.`,
      keyPoints: [
        "<strong>Exhibit 6.8 — Four Major Limitations of M&amp;A:</strong> (1) <em>High takeover premiums</em> (30%+ typical; <strong>2 out of 3 times</strong> acquirer’s stock drops; <strong>Household International</strong> paid <strong>82%</strong> for Beneficial &amp; <strong>Conseco</strong> paid <strong>83%</strong> for Green Tree Financial), (2) <em>Imitable synergies + upfront payment</em> (unlike gradual R&amp;D spending, M&amp;A demands huge upfront cash while Wall Street demands quick returns), (3) <em>Credibility, ego &amp; escalation of commitment</em> (managers pour good money after bad to save face, then unload failed deals at steep discounts), and (4) <em>Cultural clashes</em> (<strong>Joanne Lawrence</strong> on <strong>SmithKline–Beecham</strong>: blending U.S./British national cultures, scientific vs. commercial business cultures, and unit subcultures was “dizzying”).",
        "<strong>Insights from Research 6.1 (Gamache &amp; McNamara, 2019 — AMJ):</strong> Studied <strong>745 large S&amp;P 500 acquisitions (2006–2011)</strong>. Firms receiving negative media coverage (<em>WSJ</em>, <em>Bloomberg Businessweek</em>) spent <strong>21% less</strong> on acquisitions the next year — especially when the CEO was <em>high on past focus</em> or <em>low on future focus</em>. All CEOs reacted to “hard” stock-market drops regardless of temporal focus, whereas “soft” media feedback swayed past-focused CEOs most; media and market evaluations are largely independent.",
        "<strong>Six-Point Integrated Due Diligence (beyond pure financials):</strong> Bain’s <strong>David Harding</strong> notes, <em>“the best acquirers make themselves authorities on the businesses they are pursuing.”</em> Modern due diligence evaluates: (1) <strong>Technology &amp; IP</strong> (patents, trade secrets), (2) <strong>Sales &amp; customers</strong> (loyalty &amp; social media sentiment), (3) <strong>Human capital</strong> (leader/talent audit &amp; retention plan), (4) <strong>Strategic fit</strong> (complementarity &amp; resource transfer), (5) <strong>Cultural fit</strong> (norms &amp; adaptability), and (6) <strong>Litigation &amp; regulatory risk</strong> (past, present, future).",
        "<strong>Insights from Executives 6.1 (Al Gambrel — former SVP HR, TreeHouse Foods, ~40 deals from $10M to $1B+):</strong> Three rules to maximize deal value: (1) <em>Solid due diligence</em> (verify revenue sustainability, customer ties &amp; real synergies), (2) <em>Get the price right</em> (stay disciplined despite “frothy” deal-market pressure), and (3) <em>Effective integration</em> (engage and respect the target’s existing employees — nobody knows risks/opportunities better; spot family-owned vs. public-company norms).",
        "<strong>Divestment — The Other Side of M&amp;A:</strong> Large prestigious U.S. firms actually <em>divested more acquisitions than they kept</em>. Four objectives: reverse a failed acquisition/cut losses, refocus managers on core businesses, free resources for better opportunities, and raise cash. Divesting enhances competitiveness only when it cuts tangible (maintenance/capex) or intangible (opportunity/attention) costs without sacrificing core advantages.",
        "<strong>BCG’s Seven Principles for Successful Divestiture:</strong> (1) <em>Remove emotion</em> (ignore personal ties &amp; history), (2) <em>Know the unit’s strategic value</em>, (3) <em>Time the deal right</em> (internally when value to parent fades but outside value remains + externally in strong markets), (4) <em>Maintain a sizable pool of bidders</em>, (5) <em>Tell a tailored value story</em> for each bidder, (6) <em>Run divestitures systematically through a project office</em> (build a corporate divesting competency), and (7) <em>Communicate clearly and frequently</em> to employees, customers, and investors."
      ],
      definitions: [
        { term: "Divestment", def: "The strategic exit or sale of a business unit from a corporation’s portfolio — used to reverse failed acquisitions, refocus on core operations, reallocate resources, or raise cash." },
        { term: "Due diligence", def: "Comprehensive pre-acquisition investigation going beyond financial statements to audit a target’s technology/IP, customer loyalty, human capital, strategic fit, cultural fit, and litigation/regulatory risks." },
        { term: "Escalation of commitment", def: "Tendency of managers whose reputations are tied to a failing acquisition to funnel even more capital into the doomed unit rather than admitting error and divesting." }
      ],
      tables: [
        { title: "Exhibit 6.8 — Limitations of M&amp;A &amp; Antidotes",
          headers: ["M&amp;A Limitation", "Textbook Evidence", "How Best Acquirers Counter It"],
          rows: [
            ["<strong>1. Excessive takeover premiums</strong>", "30%+ typical; 2/3 of acquirers’ stock drops; Household (82%), Conseco (83%)", "Al Gambrel’s Rule #2: set rational analytical ceiling &amp; refuse “frothy” overbidding"],
            ["<strong>2. Imitable synergies + upfront cash</strong>", "Rivals copy synergies; investors punish slow returns on huge upfront outlays", "Target hard-to-imitate resources &amp; track value capture rigorously (McKinsey)"],
            ["<strong>3. Managerial ego &amp; escalation</strong>", "Defending credibility by pouring more money into failing deals, selling at steep discounts", "Objective board oversight &amp; BCG Principle #1 (remove emotion to divest early)"],
            ["<strong>4. Cultural clashes</strong>", "<strong>SmithKline–Beecham</strong> (U.S./UK + scientific/commercial + unit subcultures)", "Pre-deal Cultural Fit due diligence + transparent, respectful integration"]
          ] },
        { title: "Six Pillars of Modern Integrated Due Diligence",
          headers: ["Audit Area", "What Acquirers Check"],
          rows: [
            ["<strong>1. Technology &amp; IP</strong>", "Scope, ownership, and strength of patents, trademarks, copyrights, trade secrets"],
            ["<strong>2. Sales &amp; Customers</strong>", "Customer satisfaction and loyalty (including customer social media sentiment)"],
            ["<strong>3. Human Capital</strong>", "Formal audit of target leaders and key staff to build immediate retention plans"],
            ["<strong>4. Strategic Fit</strong>", "Product/service/tech complementarity and realistic two-way resource transfer"],
            ["<strong>5. Cultural Fit</strong>", "Alignment of norms/values and adaptability (e.g., family-owned vs. public firm)"],
            ["<strong>6. Litigation &amp; Regulatory Risk</strong>", "Past, present, and future lawsuits plus antitrust/regulatory barriers"]
          ] }
      ],
      example: {
        title: "Applied case: SmithKline–Beecham’s Multi-Layered Culture Challenge",
        context: "When U.S. drugmaker SmithKline merged with British consumer/pharma firm Beecham Group, executive Joanne Lawrence led cultural integration.",
        steps: [
          "<strong>Layer 1 — National cultures:</strong> Blending American and British norms while pitching the deal to two distinct stock markets and shareholder bases.",
          "<strong>Layer 2 — Corporate philosophies:</strong> One company was intensely <em>scientific and academic</em>; the other was aggressively <em>commercially oriented</em>.",
          "<strong>Layer 3 — Unit subcultures:</strong> Even within each parent, individual divisions carried their own distinct subcultures — proving why culture can make or break M&amp;A synergy."
        ],
        takeaway: "Financial spreadsheets never merge on their own — people and cultures do, which is why cultural due diligence and post-deal integration are decisive."
      },
      examTip: "Remember the <strong>Gamache &amp; McNamara (2019)</strong> finding: bad media press cut next-year M&amp;A spend by <strong>21%</strong> (especially for <em>past-focused</em> CEOs), while bad stock-market reactions affected <em>all</em> CEOs regardless of temporal focus."
    },

    /* ---------------------------------------------------------------- T7 */
    {
      id: "t7", lo: "LO 6-5", short: "Alliances & Joint Ventures",
      title: "Strategic Alliances & Joint Ventures",
      summary: `When acquiring a whole company is too expensive, risky, or rigid, firms pool resources through <strong>strategic alliances</strong> (cooperative agreements between two or more firms) or <strong>joint ventures</strong> (a special alliance where partners contribute equity to form a brand-new legal entity). Partnerships span a spectrum from simple <em>contractual alliances</em> to incentive-aligning <em>equity alliances</em> and full joint ventures, helping firms enter new markets, slash value-chain costs, and co-develop breakthrough technologies (such as <strong>Merck’s</strong> AI drug-discovery alliances). Still, many alliances fail unless partners bring unique complementary strengths and actively nurture interpersonal trust.`,
      keyPoints: [
        "<strong>Three Cooperative Structures:</strong> (1) <strong>Contractual alliance</strong> (written contract only — ideal for simple, finite supplier/marketing/distribution deals with clear terms), (2) <strong>Equity alliance</strong> (at least one firm takes a minority equity stake in the partner — aligns incentives under uncertainty or when a giant firm partners with a small startup, signaling shared financial skin in the game), and (3) <strong>Joint venture</strong> (two or more partners contribute equity to form a <em>new third-party legal entity</em>).",
        "<strong>Benefit 1 — Entering New Markets (Geographic &amp; Product):</strong> <strong>Zara</strong> operates in 70+ countries yet partnered with Indian conglomerate <strong>Tata</strong> (2010) to navigate India’s culture and regulations. <strong>Lego</strong> licensed <em>Star Wars</em> and <em>Harry Potter</em> characters and allied with <strong>Animal Logic</strong> &amp; <strong>Warner Bros.</strong> to create <em>The Lego Movie</em> and <em>The Lego Movie 2</em>.",
        "<strong>Benefit 2 — Reducing Manufacturing or Value-Chain Costs:</strong> Pooling capital, facilities, or activities cuts costs — e.g., the <strong>PGA and LPGA tours</strong> formed an alliance to jointly market golf, share a digital media platform, and jointly negotiate domestic TV contracts.",
        "<strong>Benefit 3 — Developing &amp; Diffusing New Technologies:</strong> Combining expertise achieves breakthroughs neither firm could build alone — e.g., aluminum giants <strong>Alcoa and Rio Tinto</strong> collaborating to perfect carbon-free <strong>“green aluminum”</strong> manufacturing.",
        "<strong>Strategy Spotlight 6.4 (AI — Merck’s Alliance Playbook):</strong> Because exact future AI drug-discovery winners remain uncertain, pharma giant <strong>Merck</strong> ruled out AI acquisitions and allied with multiple specialists: <strong>Caris Life Sciences</strong> (molecule selection), <strong>Quris-AI</strong> (liver side-effect prediction), <strong>BenevolentAI</strong> ($20M upfront, up to <strong>$700M</strong> in milestones), Exscientia, Variational AI, and Vector Institute. Goal: speed discovery &amp; boost success odds (not mainly cost-cutting).",
        "<strong>Why Merck allies instead of acquiring (3 reasons):</strong> (1) <em>Hedge bets</em> across multiple AI approaches until clear winners emerge, (2) <em>Low initial capital risk</em> ($20M vs. multi-billion buyout), and (3) <em>Preserve startup agility</em> outside rigid corporate hierarchy — CEO <strong>Peter Guenter</strong>: <em>“the field is moving so fast that we have to leave those companies in their own ecosystem so they can continue to evolve.”</em>",
        "<strong>Potential Downsides of Alliances &amp; JVs:</strong> High failure rates when firms pick the wrong partner, lack <em>unique complementary strengths</em> needed for win-win sustainable synergy, suffer partner incompatibility/distrust, or neglect close working relationships and interpersonal ties."
      ],
      definitions: [
        { term: "Strategic alliance", def: "A cooperative relationship between two or more firms to pool resources and capabilities — structured either contractually or via a minority equity stake (without creating a new legal entity)." },
        { term: "Joint ventures", def: "A specialized form of strategic alliance in which two or more partnering firms each contribute equity to create a brand-new, jointly owned third-party legal entity." },
        { term: "Contractual alliance", def: "A strategic alliance governed solely by written contracts — best suited for straightforward, time-bounded supplier, marketing, or distribution agreements." },
        { term: "Equity alliance", def: "A strategic alliance in which at least one partner buys a minority ownership stake in the other to align incentives when uncertainty is high or partner sizes are asymmetric." }
      ],
      tables: [
        { title: "Contractual Alliance vs. Equity Alliance vs. Joint Venture",
          headers: ["Structure", "New Legal Entity?", "Equity Shared?", "Best Used When…"],
          rows: [
            ["<strong>Contractual Alliance</strong>", "No", "No", "Terms are clear, finite, and require low integration (licensing, distribution, simple supply)"],
            ["<strong>Equity Alliance</strong>", "No", "Yes (minority stake in partner)", "High uncertainty or giant-meets-startup asymmetry (aligns financial incentives)"],
            ["<strong>Joint Venture (JV)</strong>", "<span class='hi'>Yes</span>", "Yes (jointly owned entity)", "Long-term, complex collaboration requiring dedicated shared assets &amp; governance"]
          ] },
        { title: "Three Core Purposes of Alliances &amp; JVs",
          headers: ["Strategic Goal", "Textbook Examples"],
          rows: [
            ["<strong>1. Enter new geographic or product markets</strong>", "<strong>Zara + Tata</strong> (India, 2010); <strong>Lego</strong> (Star Wars/Harry Potter licensing; Animal Logic &amp; Warner Bros.)"],
            ["<strong>2. Reduce value-chain costs</strong>", "<strong>PGA + LPGA</strong> (joint golf marketing, shared digital platform, joint TV negotiations)"],
            ["<strong>3. Develop &amp; diffuse new technologies</strong>", "<strong>Alcoa + Rio Tinto</strong> (green aluminum); <strong>Merck + Caris / Quris-AI / BenevolentAI</strong>"]
          ] }
      ],
      example: {
        title: "Applied case: Why Merck Chose AI Alliances Over Acquisitions (Spotlight 6.4)",
        context: "Artificial intelligence is transforming pharmaceutical R&amp;D, but nobody yet knows which AI platform will dominate drug discovery.",
        steps: [
          "<strong>Option hedging:</strong> Instead of betting billions on one AI acquisition that might become obsolete, Merck partnered across a portfolio (Caris, Quris-AI, BenevolentAI, Exscientia, Variational AI, Vector Institute).",
          "<strong>Staged financial risk:</strong> Merck put just <strong>$20 million</strong> upfront into BenevolentAI — paying up to <strong>$700 million</strong> only if milestones yield marketable drugs.",
          "<strong>Protect startup innovation:</strong> Keeping AI partners independent prevents big-pharma bureaucracy from crushing their fast-moving ecosystems."
        ],
        takeaway: "In fast-moving, uncertain tech fields, alliances act as low-cost real options — letting you learn first and acquire later once winners are clear."
      },
      examTip: "Always remember the exact legal distinction: <strong>Joint ventures</strong> create a <em>new third-party legal entity</em> with shared equity; regular <strong>strategic alliances</strong> (contractual or equity) do <em>not</em>."
    },

    /* ---------------------------------------------------------------- T8 */
    {
      id: "t8", lo: "LO 6-5", short: "Internal Development",
      title: "Internal Development & Comparing Diversification Vehicles",
      summary: `The third path to diversification is <strong>internal development</strong> (also called <em>corporate entrepreneurship</em> or new venture development), where a firm leverages and recombines its own R&amp;D, talent, and facilities to launch new businesses from scratch. Exemplified by innovation icons like <strong>3M</strong>, <strong>Sony</strong>, and India’s <strong>Biocon</strong>, internal development lets a firm keep 100% of the wealth it creates at lower upfront cost and without messy M&amp;A cultural integration. Its major drawback is <strong>speed</strong> — building organically can be too slow in hyper-dynamic tech markets where early-mover positioning is decisive.`,
      keyPoints: [
        "<strong>Corporate entrepreneurship in action — 3M:</strong> Built its entire culture around generating at least <strong>25% of total sales</strong> from products created in the last <strong>4 years</strong>. An early-2000s efficiency push caused new-product sales to dip to <strong>21% in 2005</strong>; refocusing on innovation lifted it to <strong>33% in 2016</strong>, and in <strong>2018</strong> 3M added a rule that all new products must support <em>sustainability</em>.",
        "<strong>Biocon (India’s largest biopharma):</strong> Founder <strong>Kiran Mazumdar-Shaw</strong> applied her college malting/brewing knowledge to start a beer-enzyme firm in her Bangalore garage in <strong>1978</strong> → expanded organically into food &amp; textile enzymes → then into generic drugs and biopharmaceuticals.",
        "<strong>Three Major Advantages of Internal Development:</strong> (1) <em>Capture 100% of created value</em> (no sharing profits with alliance partners or paying 30%–40%+ M&amp;A premiums), (2) <em>Avoid integration headaches</em> (no clashing corporate cultures or incompatible value chains), and (3) <em>Lower / incremental cost</em> (funded gradually from internal cash flows rather than huge upfront debt).",
        "<strong>Primary Disadvantage — Time &amp; Speed:</strong> Building capabilities organically is slow — risking losing critical early-mover advantages in fast-moving high-tech or knowledge-based markets (why Apple bought Siri instead of building from scratch).",
        "<strong>Required capability:</strong> Firms relying on internal development must cultivate rapid opportunity-recognition-to-launch execution capabilities (covered in depth in Chapter 12)."
      ],
      definitions: [
        { term: "Internal development", def: "Diversifying into new products, markets, or technologies by investing in new internal facilities and combining the firm’s own resources and competencies (also called corporate entrepreneurship / new venture development)." },
        { term: "Corporate entrepreneurship", def: "The process of leveraging and recombining an existing firm’s internal resources, R&amp;D, and capabilities to launch new ventures and innovate organically (e.g., 3M, Sony, Biocon)." }
      ],
      tables: [
        { title: "Master Comparison — Choosing Your Diversification Vehicle (LO 6-5)",
          headers: ["Criterion", "Mergers &amp; Acquisitions", "Alliances &amp; Joint Ventures", "Internal Development"],
          rows: [
            ["<strong>Speed to Market</strong>", "<span class='hi'>Fastest</span> (Apple + Siri)", "Moderate–Fast (Merck AI)", "<span class='lo'>Slowest</span> (Biocon, 3M)"],
            ["<strong>Upfront Cost / Premium</strong>", "<span class='lo'>Very High</span> (30%–40%+ premium)", "Low–Moderate (shared risk)", "<span class='hi'>Lowest / Gradual</span> (internal cash)"],
            ["<strong>Value Captured</strong>", "100% (minus steep premium)", "Shared with partner(s)", "<span class='hi'>100%</span> (no partner split)"],
            ["<strong>Integration / Culture Risk</strong>", "<span class='lo'>Very High</span> (SmithKline–Beecham)", "Moderate (partner trust risk)", "<span class='hi'>Lowest</span> (own culture &amp; chain)"],
            ["<strong>Best Used When…</strong>", "Speed, scale consolidation, or instant capabilities are critical", "Tech/market uncertainty is high or local partner needed", "Firm has strong R&amp;D culture &amp; time to build organically"]
          ] }
      ],
      example: {
        title: "Applied case: Biocon’s Garage-to-Biopharma Journey &amp; 3M’s Innovation Discipline",
        context: "See how disciplined internal development compounds core skills step by step.",
        steps: [
          "<strong>Biocon (Stepwise capability building):</strong> Starting in a 1978 Bangalore garage making beer enzymes, Kiran Mazumdar-Shaw extended fermentation/enzyme science into food &amp; textiles, and eventually into generic drugs and biopharmaceuticals — keeping full control and avoiding debt-heavy acquisitions.",
          "<strong>3M (Protecting the innovation engine):</strong> When 3M over-emphasized short-term efficiency in the early 2000s, new-product revenue dropped below its 25% floor (to 21% in 2005). Re-investing in corporate entrepreneurship pushed it back to <strong>33% (2016)</strong> while adding sustainability goals (2018)."
        ],
        takeaway: "Internal development avoids takeover premiums and cultural disasters, but requires sustained leadership commitment so short-term cost-cutting never starves the innovation pipeline."
      },
      examTip: "Be ready for compare-and-contrast essays on <strong>M&amp;A vs. Alliances/JVs vs. Internal Development</strong> — the core trade-off is <em>speed &amp; instant access</em> (M&amp;A) vs. <em>flexibility &amp; option hedging</em> (Alliances) vs. <em>full value capture &amp; zero cultural clash</em> (Internal Development)."
    },

    /* ---------------------------------------------------------------- T9 */
    {
      id: "t9", lo: "LO 6-6", short: "Managerial Motives",
      title: "How Managerial Motives Can Erode Value Creation",
      summary: `In theory, top executives diversify solely to maximize long-term shareholder wealth; in reality, self-interested <strong>managerial motives</strong> often destroy billions in corporate value. Three behaviors are the chief culprits: pursuing <strong>growth for growth’s sake</strong> (to chase prestige, Fortune 500 rank, and higher CEO pay), letting excessive <strong>egotism</strong> override sound board advice (like GE’s Jack Welch on Kidder Peabody), and deploying self-protecting <strong>antitakeover tactics</strong> — <strong>greenmail</strong>, <strong>golden parachutes</strong>, and <strong>poison pills</strong> — that entrench managers at shareholders’ expense.`,
      keyPoints: [
        "<strong>Growth for Growth’s Sake:</strong> Bigger firms bring executives higher prestige, higher <strong>Fortune 500 rankings</strong> (ranked on <em>revenues, not profits</em>!), greater pay, and more job security. Harvard’s <strong>Michael Porter</strong> observed: <em>“There’s a tremendous allure to mergers and acquisitions. It’s the big play, the dramatic gesture. With one stroke of the pen, you can add billions to size, get a front-page story, and create excitement in markets.”</em>",
        "<strong>Underpaid CEOs &amp; Stock-Financed Acquisitions:</strong> Research shows CEOs paid less than peer-firm CEOs are significantly more likely to acquire — and more likely to pay with <strong>stock rather than cash</strong>. Paying with stock shares both upside and downside losses with target shareholders, revealing that these CEOs <em>know</em> the deal is risky! Yet it serves their personal goal: their compensation typically jumps substantially the following year.",
        "<strong>Egotism (Hubris):</strong> A healthy ego brings confidence, but unchecked pride destroys synergistic deals. Even legendary GE CEO <strong>Jack Welch</strong> admitted: <em>“My hubris got in the way in the Kidder Peabody deal. I got wise advice from Walter Wriston and other directors who said, ‘Jack, don’t do this.’ But I was bully enough and on a run to do it. And I got whacked right in the head.”</em> Kidder suffered poor profits and a major trading scandal, tarnishing GE until Welch sold it.",
        "<strong>How Hostile Takeovers Work:</strong> When a firm’s stock becomes undervalued, a rival buys a large share block and launches a <strong>tender offer</strong> for full control — typically firing or stripping power from incumbent executives.",
        "<strong>Antitakeover Tactic 1 — Greenmail:</strong> Target management buys back the hostile raider’s block of shares at a <em>higher price</em> than the raider paid — stopping the takeover and saving executives’ jobs while <em>excluding preexisting shareholders</em> from that premium price.",
        "<strong>Antitakeover Tactic 2 — Golden Parachute:</strong> Prearranged executive contract guaranteeing a huge severance payout if a hostile takeover removes top managers — protecting executives’ income even if they lose their jobs.",
        "<strong>Antitakeover Tactic 3 — Poison Pill (Shareholder Rights Plan):</strong> Corporate defense granting existing shareholders special stock rights triggered by a hostile takeover attempt, making the acquisition prohibitively expensive or dilutive — raising serious ethical and legal governance questions."
      ],
      definitions: [
        { term: "Managerial motives", def: "Self-interested executive behaviors — such as chasing firm size, ego, or personal job/pay protection — that conflict with shareholder wealth maximization and erode corporate value." },
        { term: "Growth for growth’s sake", def: "Pursuing acquisitions and expansion primarily to increase firm size, prestige, Fortune 500 revenue rank, and executive compensation rather than shareholder profitability." },
        { term: "Egotism", def: "Excessive managerial pride or hubris that overrides objective analysis and board warnings during acquisitions or corporate decisions (e.g., Jack Welch’s GE buyout of Kidder Peabody)." },
        { term: "Antitakeover tactics", def: "Defensive measures adopted by target-firm management — including greenmail, golden parachutes, and poison pills — to deter or neutralize hostile takeovers." },
        { term: "Greenmail", def: "An antitakeover tactic in which target management buys back a hostile bidder’s block of shares at a premium price not offered to other shareholders, preventing a takeover and protecting management’s jobs." },
        { term: "Golden parachute", def: "A prearranged contract guaranteeing target-firm top executives a lucrative severance package if they lose their jobs in a hostile takeover." },
        { term: "Poison pill", def: "Also called a shareholder rights plan; an antitakeover defense granting shareholders special rights upon a hostile takeover attempt to make the acquisition prohibitively costly." }
      ],
      tables: [
        { title: "Three Antitakeover Tactics — Mechanism &amp; Governance Trade-Off",
          headers: ["Tactic", "How It Works", "Who Benefits Most / Ethical Concern"],
          rows: [
            ["<strong>Greenmail</strong>", "Target buys back raider’s stock block at a premium above market", "Raider gets quick profit &amp; execs keep jobs; <em>regular shareholders are excluded from the premium</em>"],
            ["<strong>Golden Parachute</strong>", "Prearranged lucrative severance payout if hostile buyer fires execs", "Protects managers’ income (can reduce resistance to good deals, or reward poor performance)"],
            ["<strong>Poison Pill</strong>", "Shareholder rights plan triggered by hostile stake threshold", "Deters hostile bids (can force higher offers, or entrench underperforming executives)"]
          ] },
        { title: "Cash vs. Stock Financing Signal in Acquisitions",
          headers: ["Payment Method", "Who Bears Post-Deal Risk?", "What It Signals About Management"],
          rows: [
            ["<strong>Cash</strong>", "Acquiring shareholders bear 100% of gains/losses", "Higher managerial confidence in deal synergies"],
            ["<strong>Stock</strong>", "Acquiring &amp; target shareholders <em>share</em> gains and losses", "Managers see higher risk (often used by underpaid CEOs chasing size &amp; higher next-year pay)"]
          ] }
      ],
      example: {
        title: "Applied case: Jack Welch &amp; Kidder Peabody + Underpaid CEOs’ Stock Deals",
        context: "Even the most admired executives and seemingly rational boards fall prey to value-eroding managerial motives.",
        steps: [
          "<strong>Hubris overrides governance (GE–Kidder Peabody):</strong> Directors like Walter Wriston explicitly warned Jack Welch not to buy Wall Street brokerage Kidder Peabody. Welch pushed ahead anyway (“bully enough and on a run”) — inheriting weak returns and a reputational trading scandal before selling Kidder.",
          "<strong>Pay-driven empire building:</strong> Empirical studies show underpaid CEOs disproportionately use <em>stock</em> to finance risky acquisitions — hedging their own firm’s downside while reliably boosting their own pay in the year after the firm grows larger."
        ],
        takeaway: "Always ask <em>who</em> benefits from a big acquisition: shareholders via true synergy, or executives via Fortune 500 stature, ego, and next year’s pay raise?"
      },
      examTip: "Know all three antitakeover definitions cold — <strong>Greenmail</strong> (premium buyback excluding regular holders), <strong>Golden Parachute</strong> (severance contract), and <strong>Poison Pill</strong> (shareholder rights plan) — plus <em>why</em> underpaid CEOs prefer financing risky acquisitions with <strong>stock</strong>."
    }
  ],

  extraFlashcards: [
    { topic: "t1", front: "Walmart Primary Healthcare Opening Case (2019–2024)", back: "Aimed for 4,000 in-store clinics ($30 checkups, $25 dental); shut all 51 clinics in April 2024. Retail model (standardization + squeezing suppliers) failed due to healthcare regulation, personalized care, and $250K doctors / $150K nurse practitioners." },
    { topic: "t1", front: "M&A Failure & “Corporate Divorce” Statistics", back: "Review of 100+ studies: acquisitions on average do NOT create shareholder value. 33% to 50% of acquisitions are later divested." },
    { topic: "t1", front: "Four Famous M&A Blunders (Exhibit 6.1)", back: "1) Sprint–Nextel ($31B charge, −76% stock; SoftBank −20%), 2) HP–Autonomy (wrote off $9B of $11B), 3) Newell–Jarden ($22B → $8B in 3 yrs), 4) AT&T–Time Warner ($85B → spun off at $43B)." },
    { topic: "t1", front: "Mars–Kellanova (Aug 2024) vs. Individual Investor Diversification", back: "Mars paid $36B (44% premium) for Kellanova. Individual investors can diversify stock portfolios cheaply for near-zero fees — so corporate diversification MUST create real synergy." },
    { topic: "t1", front: "T-Mobile + Sprint Merger (Success Example)", back: "T-Mobile leveraged Sprint’s bandwidth to accelerate its 5G rollout, driving T-Mobile’s stock price up over 50% in the following year." },
    { topic: "t2", front: "Tree Metaphor for a Diversified Corporation", back: "Roots = Core Competencies; Trunk & major limbs = Core Products; Smaller branches = Business Units; Leaves, flowers & fruit = End Products." },
    { topic: "t2", front: "Three Criteria for a Value-Creating Core Competence", back: "1) Enhances competitive advantage via superior customer value (Gillette), 2) Units share similarity in at least one value-chain element (Fujifilm collagen → Astalift), 3) Difficult to imitate or substitute (Amazon)." },
    { topic: "t2", front: "Spotlight 6.1: Luxury Firms Become the Landlord", back: "Commercial: Kering (Gucci, Bottega Veneta, Saint Laurent) spent $2B+ on Fifth Ave & Milan (joining Prada, LVMH, Chanel) to lock in locations & façades. Residential: Pagani Residences (70 Miami condos ~$3M), Mercedes, Aston Martin, Bentley, D&G (~700 built + ~700 planned)." },
    { topic: "t2", front: "Sharing Activities — Cost Savings Examples & Compromise Risk", back: "“Hard synergies” (ICI’s Peter Shaw): Shaw Industries (carpet plants), Honda (small engines across 15+ power lines), GM (Chevy/Buick/GMC platforms). Risk: coordination costs & design/performance compromise (Ford Mondeo / Jaguar led to 2008 divestment)." },
    { topic: "t2", front: "Starbucks Enhancing Revenue via Acquisitions", back: "Acquired Teavana (tea) and Evolution Fresh (juice) and grew their sales faster by distributing them across Starbucks’ national stores and retail partners." },
    { topic: "t3", front: "Kroger–Albertsons (2024) Antitrust Lesson", back: "Government regulators blocked Kroger’s bid for Albertsons because the combined firm would control too much grocery market power in several cities." },
    { topic: "t3", front: "Pooled Negotiating Power: Nestlé vs. Netflix Backlash", back: "Nestlé gives food units huge supplier/buyer clout & deep pockets. Warning: when Netflix began producing original shows/movies, Disney & Warner Bros. pulled their content from Netflix." },
    { topic: "t3", front: "Spotlight 6.2: Costco Acquires Innovel Solutions ($1B)", back: "Forward vertical integration into last-mile delivery: 15 fulfillment centers, 100+ docks, 1,500 white-glove install workers, 90% U.S. reach for bulky goods (appliances/furniture). UBS estimated sales lift = 100 new warehouses." },
    { topic: "t3", front: "Winnebago & Exhibit 6.4 (Vertical Integration Benefits & Risks)", back: "Winnebago extrudes aluminum & molds plastics in northern Iowa → multiple 2024 RVDA Quality Circle Awards. Risks: high capex/overhead, lost flexibility, unbalanced capacities across stages, admin complexity." },
    { topic: "t3", front: "Five Questions for Vertical Integration + Examples", back: "1) Supplier quality? (Kaiser med school), 2) Profitable outsourced stage? (Best Buy + Geek Squad), 3) Demand stability? (auto outsourcing), 4) Competencies? (Boise Cascade failed home-building), 5) Stakeholder impact? (Lockheed + Loral $9.1B lost rival clients)." },
    { topic: "t3", front: "Transaction Cost Rule: McDonald’s Beef vs. Automaker Engines", back: "5 transaction costs: search, negotiation, contracting, monitoring, enforcement (+ transaction-specific investments). TC < Admin Costs → buy (McDonald’s beef); TC > Admin Costs → integrate (automakers’ engines)." },
    { topic: "t4", front: "KKR Capstone — Parenting Advantage Example", back: "Private equity firm KKR deploys an in-house team of parenting experts (KKR Capstone) for 12–24 months post-acquisition to improve NPD, sales, quality, and supply chains." },
    { topic: "t4", front: "Three Types of Corporate Restructuring (“Buy Low, Sell High”)", back: "1) Asset restructuring (sell peripheral assets / core bolt-ons), 2) Capital restructuring (change debt-equity mix), 3) Management restructuring (new top team, cut middle managers, tight financial controls & short/mid-term pay)." },
    { topic: "t4", front: "BCG Matrix Four Quadrants & Prescriptions (Exhibit 6.5)", back: "Stars (high growth/high share → invest heavily), Question Marks (high growth/low share → invest selectively), Cash Cows (low growth/high share → generate cash for Stars/?s), Dogs (low/low → divest)." },
    { topic: "t4", front: "Cabot Corporation — BCG Matrix Limitation Example", back: "Moved away from its carbon-black Cash Cow into “Star” ceramics & semiconductors → ROA fell due to lack of core competence. Divested unrelated units and returned to carbon black ($4.0B sales in 2024)." },
    { topic: "t4", front: "Why Risk Reduction Alone Rarely Justifies Diversification", back: "1) Individual shareholders can diversify their stock portfolios much more cheaply without integration costs; 2) Economic cycles and industry impacts are very difficult to predict accurately." },
    { topic: "t5", front: "Macro Drivers of M&A Volume (Exhibit 6.6)", back: "1) Economic optimism & credit availability (BNP Paribas’s Julia Coronado), 2) Antitrust, tax & governance policies, 3) Currency shifts (USD rose €0.83 → €0.91 in 2021–2022, making European targets cheaper)." },
    { topic: "t5", front: "Spotlight 6.3: Geely Acquires Volvo ($1.8B, 2010)", back: "Founder Li Shufu guaranteed Volvo’s Swedish autonomy, invested $11B in Volvo, and brought Volvo designer Peter Horbury (“zoo” → “cat species”) to upgrade Geely — growing Geely from 400K cars (2010) to 3M+ (2024)." },
    { topic: "t5", front: "McKinsey’s 4 Post-Merger Integration Practices", back: "1) Protect base business (key stakeholders), 2) Accelerate capturing value (healthcare acquirer beat projected savings +40% over 2.5 yrs), 3) Institutionalize new ways (60% wish more culture focus), 4) Catalyze transformation." },
    { topic: "t6", front: "Exhibit 6.8 — Four Major Limitations of M&A", back: "1) High takeover premiums (30%+ typical; 2/3 stock drops; Household 82%, Conseco 83%), 2) Imitable synergies + upfront cash outlay, 3) Managerial ego & escalation of commitment, 4) Cultural clashes (SmithKline–Beecham)." },
    { topic: "t6", front: "Insights from Research 6.1 (Gamache & McNamara, 2019)", back: "745 S&P 500 deals (2006–2011): negative media coverage cut next-year M&A spend by 21%, strongest for past-focused / low-future-focused CEOs. Stock drops (“hard” feedback) deterred all CEOs regardless of temporal focus." },
    { topic: "t6", front: "Six Areas of Integrated Due Diligence", back: "Beyond financials: 1) Tech & IP, 2) Sales & customers (social media), 3) Human capital, 4) Strategic fit, 5) Cultural fit, 6) Litigation & regulatory risk. (Bain’s David Harding: become authorities on the target.)" },
    { topic: "t6", front: "Insights from Executives 6.1 (Al Gambrel, TreeHouse Foods)", back: "~40 deals ($10M–$1B+): 3 keys to deal value — 1) Solid due diligence, 2) Get the price right (resist “frothy” pressure), 3) Effective integration engaging & respecting target employees." },
    { topic: "t6", front: "BCG’s 7 Principles for Successful Divestiture", back: "1) Remove emotion, 2) Know unit’s value, 3) Time internally & externally, 4) Sizable buyer pool, 5) Tell tailored value story, 6) Dedicated divestiture project office, 7) Communicate clearly & frequently." },
    { topic: "t7", front: "Spotlight 6.4: Merck’s AI Alliances (vs. Acquisitions)", back: "Allied with Caris, Quris-AI, BenevolentAI ($20M upfront, up to $700M milestones), Exscientia, Variational AI, Vector Inst. 3 reasons: hedge bets, low initial cost, keep startups agile outside corporate hierarchy (CEO Peter Guenter)." },
    { topic: "t7", front: "Alliance Examples: Zara, Lego, PGA/LPGA, Alcoa/Rio Tinto", back: "Markets: Zara+Tata (India 2010), Lego (Star Wars/Harry Potter & The Lego Movie w/ Animal Logic & Warner Bros). Costs: PGA+LPGA. Tech: Alcoa+Rio Tinto (carbon-free “green aluminum”)." },
    { topic: "t8", front: "Internal Development Icons: 3M & Biocon", back: "3M: ≥25% sales from products <4 yrs old (dipped to 21% in 2005 → 33% in 2016; 2018 added sustainability). Biocon (Kiran Mazumdar-Shaw): 1978 Bangalore garage beer enzymes → India’s largest biopharma." },
    { topic: "t9", front: "Why Underpaid CEOs Use Stock for Risky Acquisitions", back: "Stock financing shares post-deal gains AND losses with target shareholders (signaling high risk), yet growing firm size reliably raises the underpaid CEO’s pay in the following year." },
    { topic: "t9", front: "Jack Welch (GE) & Kidder Peabody — Egotism Case", back: "Welch ignored board warnings (Walter Wriston) out of hubris (“bully enough and on a run”), buying Kidder Peabody → poor results + trading scandal → forced divestment." },
    { topic: "t9", front: "Issue for Debate (ESG): Shell’s 2050 Net-Zero Dilemma", back: "$300B+ rev / ~$20B profit (2023); 1.4B tons CO₂ (>Japan). Oil/gas ROIC = 20–25% vs. offshore wind as low as 1%; oil competencies don’t fit solar/wind (exited both); stock rose less than half of Exxon-Mobil’s (4 yrs to Jan 2025)." }
  ],

  quiz: [
    { topic: "t1", q: "A giant retailer opens 51 primary-care medical clinics hoping its standardized, low-cost store model will carry over, but heavy regulation, personalized care needs, and scarce high-salaried doctors force it to shut all 51 clinics down. What diversification risk does this illustrate?", options: ["Over-relying on slow organic expansion instead of buying rival clinics", "Entering an industry whose economics clash with existing capabilities", "Facing antitrust breakup orders for dominating primary medical care", "Triggering hostile greenmail demands from institutional investors"], answer: 1, explain: "Diversification fails when a firm assumes its core-business advantages automatically transfer to a structurally different industry (e.g., Walmart Health)." },
    { topic: "t1", q: "What is the key strategic lesson from decades of research showing that a large share of corporate acquisitions fail to create shareholder value and are later divested?", options: ["Acquisitions destroy shareholder value in almost every industry setting", "Steep premiums, imitable synergies, and integration friction erode value", "Individual investors lack affordable ways to diversify stock holdings", "Horizontal mergers almost always underperform unrelated conglomerates"], answer: 1, explain: "Paying steep premiums (30%–40%+) and underestimating integration friction cause many acquisitions to destroy value (33%–50% are later divested)." },
    { topic: "t1", q: "An acquirer buys a software company for $11B and must write off $9B a year later after uncovering hidden accounting problems. Which M&A safeguard failed?", options: ["Forward vertical channel control", "Thorough pre-deal due diligence", "BCG portfolio cash-flow balancing", "Executive golden-parachute clauses"], answer: 1, explain: "Weak due diligence before closing a deal exposes the acquirer to massive hidden financial or operational liabilities (as in HP’s acquisition of Autonomy)." },
    { topic: "t1", q: "Nike shares its brand and Swoosh logo across businesses with few other links, whereas Polaris shares components, designs, plants, and distribution across snowmobiles, ATVs, and EVs. Respectively, these are:", options: ["Unrelated conglomerate and related portfolio", "Related linked and related constrained", "Backward vertical and forward vertical integration", "Corporate parenting and asset restructuring"], answer: 1, explain: "Related linked shares few links (more autonomy); related constrained shares many links (greater synergy potential, less autonomy)." },
    { topic: "t2", q: "In the textbook’s “diversified corporation as a tree” metaphor, what represents a firm’s core competencies?", options: ["The leaves and fruit", "The root system", "The smallest outer twigs", "The bark"], answer: 1, explain: "Roots = core competencies; trunk/major limbs = core products; branches = business units; leaves/fruit = end products." },
    { topic: "t2", q: "Fujifilm turning its photo-film collagen expertise into the Astalift skincare line best demonstrates which core-competence criterion?", options: ["End products must serve identical customer demographics and uses", "Businesses share a key value-chain link tied to the competence", "Core competencies should be transparent and easy for rivals to copy", "Unrelated units thrive solely through tight headquarters budget rules"], answer: 1, explain: "Even when end products look unrelated (film vs. skincare), sharing a deep value-chain link (collagen science) unlocks core-competence synergy." },
    { topic: "t2", q: "Luxury fashion houses buying flagship retail buildings on prime streets and launching luxury-branded residences primarily illustrate:", options: ["Unrelated diversification into mass-market residential rentals", "Leveraging brand equity while controlling prime touchpoints", "Harvesting a declining luxury label ahead of a full market exit", "Backward vertical integration into raw textile manufacturing"], answer: 1, explain: "Monetizing prestige brand equity in adjacent markets while controlling flagship locations strengthens differentiation and revenue enhancement (e.g., Kering, Pagani)." },
    { topic: "t2", q: "Why did Ford’s sharing of vehicle platforms and factories between the entry-level Jaguar and the Ford Mondeo backfire?", options: ["Shared factory tooling slowed assembly-line throughput dramatically", "Sharing mass-market platforms diluted Jaguar’s luxury prestige", "Cross-brand platform sharing triggered federal antitrust penalties", "Jaguar had already become a mature Cash Cow with zero growth left"], answer: 1, explain: "Sharing activities can erode differentiation when compromise damages a premium brand’s image — Ford divested Jaguar in 2008." },
    { topic: "t3", q: "When Netflix diversified into producing its own shows and movies, Disney and Warner Bros. stopped distributing their content on Netflix. This illustrates a key risk of:", options: ["Short-term asset and management restructuring", "Related diversification alienating key suppliers", "Offering golden parachutes to target executives", "Pursuing slow internal product development alone"], answer: 1, explain: "Diversifying across the value chain can turn friendly suppliers into rivals who withdraw supply or business." },
    { topic: "t3", q: "Costco’s $1 billion acquisition of Innovel Solutions (15 fulfillment centers, 100+ docks, white-glove home delivery for bulky items — Spotlight 6.2) is an example of:", options: ["Backward vertical integration", "Forward vertical integration", "Unrelated diversification", "Divestment"], answer: 1, explain: "Moving closer to the ultimate consumer via last-mile home delivery and installation is forward vertical integration." },
    { topic: "t3", q: "Lockheed Martin’s $9.1B acquisition of electronics supplier Loral caused other defense contractors to stop buying from Loral. Which of the 5 vertical integration questions does this highlight?", options: ["Is industry demand stable enough to justify ownership?", "Could vertical integration alienate key stakeholders?", "Does the acquirer hold sufficient low-cost debt capacity?", "Would the target qualify as a BCG Star or Question Mark?"], answer: 1, explain: "Competing defense contractors viewed Loral as a rival once owned by Lockheed, shrinking Loral’s external sales." },
    { topic: "t3", q: "According to the transaction cost perspective, why does McDonald’s buy beef on the open market whereas automakers usually manufacture their own engines?", options: ["Commodity beef costs significantly more per unit than auto engines", "Beef has low transaction costs; engines carry high asset specificity", "Global automakers refuse to sign long-term component supply deals", "Fast-food chains lack the capital needed to operate meatpacking plants"], answer: 1, explain: "Integrate when market transaction costs (and hold-up risks from specialized tooling) exceed internal administrative costs; otherwise buy on the market." },
    { topic: "t3", q: "Which of the following is NOT one of the five components of market transaction costs?", options: ["Search costs", "Negotiation and contracting costs", "Monitoring and enforcement costs", "Corporate dividend costs"], answer: 3, explain: "Transaction costs = search + negotiation + contracting + monitoring + enforcement costs." },
    { topic: "t4", q: "KKR’s in-house team of operating experts (KKR Capstone) working with acquired firms for 12–24 months to improve NPD, sales, and supply chains exemplifies:", options: ["Related constrained diversification", "Parenting advantage", "Forward vertical integration", "Greenmail"], answer: 1, explain: "Parenting advantage creates value vertically when the corporate office supplies superior management expertise and operational support." },
    { topic: "t4", q: "Replacing top executives, cutting middle-management layers, and enforcing tight financial controls tied to short-to-medium-term targets is specifically:", options: ["Asset restructuring", "Capital restructuring", "Management restructuring", "Pooled negotiating power"], answer: 2, explain: "Management restructuring overhauls top leadership, reporting structure, middle management, and performance controls." },
    { topic: "t4", q: "In the BCG Growth/Share Matrix (Exhibit 6.5), an SBU with HIGH relative market share in a LOW-growth industry is a:", options: ["Star", "Question Mark", "Cash Cow", "Dog"], answer: 2, explain: "Cash Cows combine high share with low industry growth — generating surplus cash to fund Stars and Question Marks." },
    { topic: "t4", q: "How should corporate headquarters typically evaluate and compensate managers of Cash Cows versus Stars?", options: ["Both units receive identical annual revenue-growth bonus targets", "Cash Cows get cash-flow goals; Stars get aggressive growth goals", "Cash Cow leaders are rewarded for maximizing new capital spending", "Star leaders earn bonuses strictly by cutting R&D and marketing"], answer: 1, explain: "Portfolio analysis tailors goals and pay to each SBU’s strategic role (cash generation vs. rapid growth)." },
    { topic: "t4", q: "A specialty-chemicals firm follows a BCG portfolio matrix mechanically, pouring cash from its core business into unrelated ceramics and semiconductors where it has no expertise, causing ROA to fall. Which limitation of portfolio models does this show?", options: ["Portfolio matrices only work well for early-stage startups", "Cash-flow sorting ignores core competencies and synergies", "Mature Cash Cows rarely generate enough free cash to reinvest", "High-growth Stars should be divested before maturity arrives"], answer: 1, explain: "Portfolio matrices like BCG focus on financial cash flows while ignoring whether new businesses actually fit the firm’s core competencies (e.g., Cabot Corp.)." },
    { topic: "t4", q: "Why is risk reduction alone rarely a viable justification for corporate diversification?", options: ["Acquiring unrelated businesses always increases firm volatility", "Investors can diversify portfolios far more cheaply themselves", "Corporate boards strictly prohibit risk-mitigation acquisitions", "Risk pooling only creates value in backward vertical integration"], answer: 1, explain: "Shareholders can buy shares across industries with near-zero fees, avoiding 30%–40% corporate acquisition premiums." },
    { topic: "t5", q: "How did the U.S. dollar rising from €0.83 to €0.91 between early 2021 and early 2022 affect M&A activity?", options: ["It halted nearly all cross-border U.S. acquisitions", "It made European targets cheaper for U.S. acquirers", "It pushed European buyers to acquire U.S. competitors", "Exchange-rate swings have no effect on M&A valuations"], answer: 1, explain: "Stronger home currencies give acquirers greater cross-border purchasing power." },
    { topic: "t5", q: "After acquiring a prestigious European luxury carmaker, an emerging-market automaker preserves the acquired brand’s local engineering autonomy while sharing safety/design expertise across both firms. Why does this integration approach work?", options: ["It eliminates duplicate engineering and R&D expenses almost to zero", "Autonomy retains key talent while enabling capability transfer", "It converts a related acquisition into a hostile tender offer", "It removes the need for pre-merger financial due diligence"], answer: 1, explain: "Respecting an acquired firm’s culture and autonomy retains vital talent while capturing complementary learning (as Geely did with Volvo)." },
    { topic: "t5", q: "Two merged companies have strong financial and product fit on paper, yet within a year key engineers quit and teams refuse to collaborate because of clashing norms and processes. What did the acquirer underinvest in?", options: ["Paying a larger upfront acquisition premium", "Culture and change-management integration", "Launching an unsolicited hostile tender offer", "Divesting redundant manufacturing facilities"], answer: 1, explain: "Ignoring culture and change management derails otherwise sound deals (in McKinsey’s research, 60% of acquirers wished they had invested more effort in culture and change management)." },
    { topic: "t6", q: "Why does an acquiring company’s stock price frequently DROP right after it announces a major acquisition?", options: ["Public-market investors dislike all forms of revenue growth", "Steep premiums and integration risks make payback uncertain", "Antitrust agencies automatically fine large corporate buyers", "Mergers almost always reduce combined top-line sales volume"], answer: 1, explain: "High takeover premiums transfer most expected synergy gains to target shareholders up front, leaving acquiring shareholders exposed to integration risk." },
    { topic: "t6", q: "In Gamache & McNamara’s (2019) study of 745 S&P 500 acquisitions (Insights from Research 6.1), which CEOs cut future acquisition spending most sharply (−21%) after negative media coverage?", options: ["CEOs who score exceptionally high on future focus", "CEOs high on past focus or low on future focus", "Only CEOs whose stock price rose on deal news", "No CEOs altered M&A budgets after media criticism"], answer: 1, explain: "All CEOs responded to “hard” stock-market drops, but past-focused (or low-future-focused) CEOs were most swayed by “soft” media criticism." },
    { topic: "t6", q: "Which is NOT one of BCG’s seven principles for successful divestiture?", options: ["Remove emotion from the decision", "Maintain a sizable pool of potential buyers and tell a tailored value story", "Run divestitures systematically through a project office", "Negotiate quietly with only one single buyer to save time"], answer: 3, explain: "BCG explicitly advises maintaining a sizable pool of hand-picked bidders rather than focusing on a single buyer." },
    { topic: "t7", q: "What is the key structural difference between a joint venture and a standard strategic alliance?", options: ["Joint ventures never involve shared technology or R&D", "Joint ventures create a new jointly owned legal entity", "Contractual strategic alliances are barred under U.S. law", "Joint ventures cannot be formed to enter foreign markets"], answer: 1, explain: "Contractual and equity alliances don’t form a new company; joint ventures form a jointly owned new legal entity." },
    { topic: "t7", q: "Why does a very large firm often take a minority ownership stake (equity alliance) when allying with a much smaller partner?", options: ["To push the smaller firm toward rapid bankruptcy", "To align incentives and signal shared commitment", "To bypass signing any formal partnership contract", "To trigger an immediate shareholder poison pill"], answer: 1, explain: "Equity ownership ties the large firm’s payoff to the partner’s value, reassuring the smaller partner against exploitation." },
    { topic: "t7", q: "A pharmaceutical giant partners with several early-stage AI startups using modest upfront payments and milestone fees instead of acquiring them outright. Why are strategic alliances preferred over M&A here?", options: ["Outright acquisitions are restricted in pharmaceutical R&D", "They limit upfront risk and preserve startup agility", "Alliances grant one partner 100% exclusive patent ownership", "Alliances require almost zero ongoing partner coordination"], answer: 1, explain: "Under high uncertainty, alliances let large firms hedge bets cheaply while preserving startups’ agility (as Merck has done with AI drug-discovery partners)." },
    { topic: "t8", q: "What is the primary DISADVANTAGE of diversifying through internal development (corporate entrepreneurship) compared to M&A?", options: ["Having to pay target shareholders a 40% takeover premium", "Managing clashing corporate cultures across merged companies", "It is slow, forfeiting early-mover speed in fast markets", "Splitting long-term operating profits with joint-venture allies"], answer: 2, explain: "Internal development captures 100% of value without cultural clashes, but is slower when early-mover speed is critical." },
    { topic: "t9", q: "Research shows underpaid CEOs are more likely to acquire — and finance deals with STOCK rather than cash. What does using stock indicate?", options: ["The CEO believes the acquisition carries virtually zero risk", "The deal carries high risk, yet size still boosts CEO pay", "Corporate boards ban cash payments for large acquisitions", "The acquirer is paying off a hostile raider via greenmail"], answer: 1, explain: "Stock financing shares both gains and losses with target shareholders, signaling risk — while still delivering a substantial next-year pay raise for the underpaid CEO." },
    { topic: "t9", q: "Target-firm management buys back a hostile bidder’s block of shares at a higher price than the bidder paid — without offering that price to existing shareholders. This antitakeover tactic is called:", options: ["Poison pill", "Golden parachute", "Greenmail", "Capital restructuring"], answer: 2, explain: "Greenmail pays off a hostile raider at an exclusive premium to stop the takeover and protect management’s jobs." },
    { topic: "t9", q: "Which executive famously admitted, “My hubris got in the way in the Kidder Peabody deal,” illustrating how egotism erodes corporate value?", options: ["Jeff Bezos (Amazon.com Inc.)", "Jack Welch (General Electric)", "Li Shufu (Geely Auto Group)", "Craig Jelinek (Costco Wholesale)"], answer: 1, explain: "Jack Welch ignored board warnings from Walter Wriston and other directors, resulting in poor profits and a trading scandal at Kidder Peabody." }
  ],

  exercises: [
    {
      id: "ex-ch6-div", type: "drill", title: "Six Value-Creation Paths Classifier (Exhibit 6.2)",
      intro: "Match each corporate action to its exact diversification value-creation mechanism.",
      options: ["Core Competencies", "Sharing Activities", "Pooled Negotiating Power", "Vertical Integration", "Parenting / Restructuring", "Portfolio Management"],
      items: [
        { text: "<strong>3M</strong> applying adhesives expertise across automotive, construction, and telecom markets", answer: "Core Competencies" },
        { text: "<strong>ConAgra</strong> centrally purchasing massive packaging volumes for all of its food divisions", answer: "Pooled Negotiating Power" },
        { text: "<strong>Costco</strong> buying Innovel Solutions ($1B) to run its own last-mile home delivery &amp; setup", answer: "Vertical Integration" },
        { text: "<strong>KKR Capstone</strong> sending in-house consultants for 12–24 months to improve acquired firms’ operations", answer: "Parenting / Restructuring" },
        { text: "<strong>Honda</strong> sharing small-engine development and manufacturing across 15+ power equipment lines", answer: "Sharing Activities" },
        { text: "<strong>Fujifilm</strong> translating film collagen chemistry into its <em>Astalift</em> skincare brand", answer: "Core Competencies" },
        { text: "<strong>Novartis</strong> using portfolio tools to guide capital allocation and manager reward systems", answer: "Portfolio Management" },
        { text: "<strong>Shaw Industries</strong> producing its own polypropylene fiber and running company retail carpet stores", answer: "Vertical Integration" },
        { text: "<strong>Starbucks</strong> scaling Teavana and Evolution Fresh sales through its existing national retail chain", answer: "Sharing Activities" },
        { text: "A parent firm buying an underperforming unit, replacing top executives, cutting middle layers, and selling high", answer: "Parenting / Restructuring" }
      ]
    },
    {
      id: "ex-ch6-bcg", type: "drill", title: "BCG Matrix & Restructuring Sorter (LO 6-4)",
      intro: "Classify each SBU or turnaround move into its exact BCG quadrant or Restructuring type.",
      options: ["Star", "Question Mark", "Cash Cow", "Dog", "Asset Restructuring", "Capital Restructuring", "Management Restructuring"],
      items: [
        { text: "SBU with 2.5× relative market share in an 18%-growth industry — needs heavy funding", answer: "Star" },
        { text: "SBU with 4.0× relative market share in a 3%-growth industry — generates surplus cash", answer: "Cash Cow" },
        { text: "SBU with 0.3× relative market share in a 16%-growth industry — invest selectively or exit", answer: "Question Mark" },
        { text: "SBU with 0.2× relative market share in a 4%-growth industry — most analysts recommend divesting", answer: "Dog" },
        { text: "Selling off unproductive factories and peripheral divisions to sharpen core focus", answer: "Asset Restructuring" },
        { text: "Changing the debt-to-equity ratio (e.g., substituting debt for equity in a buyout)", answer: "Capital Restructuring" },
        { text: "Replacing top executives, reducing middle managers, and tying pay to strict financial goals", answer: "Management Restructuring" }
      ]
    },
    {
      id: "ex-ch6-veh", type: "drill", title: "Diversification Entry Vehicle Matcher (LO 6-5)",
      intro: "Match each real-world corporate move to its exact diversification vehicle.",
      options: ["Acquisition / Merger", "Contractual Alliance", "Equity Alliance", "Joint Venture", "Internal Development", "Divestment"],
      items: [
        { text: "<strong>Apple</strong> purchasing Siri Inc. (2010) for instant iOS voice-recognition integration", answer: "Acquisition / Merger" },
        { text: "<strong>Lego</strong> licensing <em>Star Wars</em> and <em>Harry Potter</em> character rights for finite product lines", answer: "Contractual Alliance" },
        { text: "Two partner companies each contributing equity to establish a <em>brand-new third-party legal entity</em>", answer: "Joint Venture" },
        { text: "A giant firm buying a minority ownership stake in a small partner to align incentives under uncertainty", answer: "Equity Alliance" },
        { text: "<strong>Biocon</strong> growing organically from 1978 Bangalore garage beer enzymes into India’s largest biopharma", answer: "Internal Development" },
        { text: "<strong>AT&amp;T</strong> spinning off Time Warner ($43B) three years after paying $85B — or <strong>Ford</strong> selling Jaguar in 2008", answer: "Divestment" },
        { text: "<strong>3M</strong> enforcing its policy of ≥25% of sales from internally developed products &lt;4 years old", answer: "Internal Development" },
        { text: "<strong>Geely</strong> buying Volvo from Ford for $1.8B in 2010", answer: "Acquisition / Merger" }
      ]
    },
    {
      id: "ex-ch6-tc", type: "drill", title: "Make vs. Buy & Vertical Integration Diagnostic",
      intro: "Decide whether each scenario favors <strong>Vertically Integrate (Make)</strong> or <strong>Use Market / Outsource (Buy)</strong> — and identify why.",
      options: ["Vertically Integrate (Make)", "Use Market / Outsource (Buy)"],
      items: [
        { text: "<strong>Automaker engines:</strong> require proprietary design &amp; huge transaction-specific investments (TC &gt; AC)", answer: "Vertically Integrate (Make)" },
        { text: "<strong>McDonald’s beef:</strong> standardized commodity, abundant suppliers, zero asset specificity (TC &lt; AC)", answer: "Use Market / Outsource (Buy)" },
        { text: "<strong>Volatile boom-and-bust auto parts:</strong> unstable demand would leave expensive in-house plants idle during slumps", answer: "Use Market / Outsource (Buy)" },
        { text: "<strong>Winnebago RV aluminum &amp; plastics:</strong> tight in-house quality control protects flagship reputation (Quality Circle Awards)", answer: "Vertically Integrate (Make)" },
        { text: "<strong>Boise Cascade entering home-building:</strong> lumber firm completely lacks design &amp; marketing competencies", answer: "Use Market / Outsource (Buy)" },
        { text: "<strong>Best Buy + Geek Squad:</strong> outsourced installation/repair represents a lucrative, high-margin future profit pool", answer: "Vertically Integrate (Make)" }
      ]
    },
    {
      id: "ex-ch6-mot", type: "drill", title: "Value-Eroding Managerial Motives Identifier (LO 6-6)",
      intro: "Identify the exact value-eroding managerial behavior or antitakeover tactic shown.",
      options: ["Growth for Growth’s Sake", "Egotism", "Greenmail", "Golden Parachute", "Poison Pill", "Escalation of Commitment"],
      items: [
        { text: "An underpaid CEO makes a risky stock-financed acquisition to climb the Fortune 500 revenue list and boost next year’s pay", answer: "Growth for Growth’s Sake" },
        { text: "<strong>Jack Welch</strong> ignores directors’ warnings (“Jack, don’t do this”) and buys Kidder Peabody because he is “on a run”", answer: "Egotism" },
        { text: "Target executives buy back a hostile raider’s share block at an exclusive premium not offered to regular shareholders", answer: "Greenmail" },
        { text: "Prearranged contract guaranteeing huge severance payouts to top managers if a hostile buyer removes them", answer: "Golden Parachute" },
        { text: "Shareholder rights plan triggered upon a hostile takeover bid to dilute the bidder and deter the takeover", answer: "Poison Pill" },
        { text: "Managers funnel extra cash into a visibly failing acquisition they championed to protect their personal credibility", answer: "Escalation of Commitment" }
      ]
    },
    {
      id: "ex-ch6-shell", type: "case", title: "Issue for Debate (ESG): Shell’s 2050 Net-Zero Diversification Dilemma",
      scenario: `<p><strong>Shell</strong> (120+ yrs old; #3 global petroleum firm; <strong>$300B+ revenue</strong>, ~$20B profit in 2023) released ~1.4B tons of CO₂ via its products in 2021 (more than Japan). Under European government, shareholder, and activist pressure, CEO Ben van Beurden pledged <strong>net-zero by 2050</strong>. Yet Shell’s core competencies (geology, extraction, pipelines, refining, country negotiations, mega-finance) don’t transfer well to batteries/rare earths, solar panels (closed vs. Chinese rivals), or offshore wind (sold off). Oil &amp; gas yields <strong>20%–25% ROIC</strong> vs. as slim as <strong>1%</strong> for offshore wind. Shell has hedged its 2050 pledge, and over the 4 years to Jan 2025 its stock rose less than half as much as rival <strong>Exxon-Mobil</strong>.</p>`,
      questions: [
        { q: "1. Diagnose Shell’s renewable-energy struggles using Chapter 6’s core-competence criteria (LO 6-3).", model: "Shell failed Criterion #2 (<em>value-chain similarity across businesses</em>) and Criterion #3 (<em>hard to imitate</em>) in solar panels and offshore wind: petrochemical geology and refining don’t translate into rare-earth mining, battery/solar manufacturing (dominated by low-cost Chinese producers), or wind-farm construction. By contrast, Shell’s <em>bio-jet/diesel refinery line</em> (animal waste &amp; cooking oil) and <em>hydrogen extraction</em> DO leverage its chemical-processing competencies — though they are still small-scale." },
        { q: "2. Should Shell stay committed to net-zero or refocus on petroleum like Exxon-Mobil?", model: "<strong>Pro-transition:</strong> Long-term climate regulation, European stakeholder pressure, and eventual fossil-fuel decline make ignoring post-carbon energy a long-run survival risk. <strong>Pro-discipline (Exxon model):</strong> Plowing capital into 1%-ROIC wind farms where Shell lacks competencies destroys shareholder value (stock rose <50% of Exxon’s). A balanced corporate strategy uses high-ROIC oil cash flows (BCG Cash Cow) to invest selectively ONLY in adjacencies tied to Shell’s chemistry/logistics strengths." },
        { q: "3. Which Chapter 6 diversification vehicles (LO 6-5) should Shell use to move toward sustainability without destroying ROIC?", model: "Instead of risky wholly owned solar/wind builds, Shell should emulate <strong>Merck’s AI strategy (Spotlight 6.4)</strong>: use <strong>strategic alliances and equity alliances</strong> with leading clean-tech startups to hedge technological uncertainty at low upfront cost, focus <strong>internal development</strong> strictly on competence-linked fuels (sustainable aviation fuel, carbon capture, hydrogen), and apply disciplined <strong>divestment</strong> (BCG principles) to exit non-core low-ROIC renewable units." }
      ]
    },
    {
      id: "ex-ch6-walmart", type: "case", title: "Applied Case: Diagnosing Walmart Health & Applying BCG Divestiture Principles",
      scenario: `<p>Recall the Chapter 6 opening case: Walmart launched in-store primary health clinics in 2019 (goal: 4,000 by 2029), opened 51 across 5 states, and abruptly shut them all down in April 2024 within 90 days.</p>`,
      questions: [
        { q: "1. Did Walmart make the right strategic decision to exit primary healthcare after 51 clinics?", model: "<strong>Yes.</strong> Walmart avoided <em>escalation of commitment</em> (pouring billions toward 4,000 unprofitable clinics to save executive face) and applied BCG Divestiture Principle #1 (<em>remove emotion</em>) and #3 (<em>internal timing</em>) once it became clear healthcare’s economics ($250K doctors, $150K NPs, heavy regulation, personalized routines) fundamentally clashed with Walmart’s low-cost retail model." },
        { q: "2. How should Walmart evaluate future diversification moves using Chapter 6 frameworks?", model: "1) Test all <strong>3 core-competence criteria</strong> (do standardized logistics &amp; supplier bargaining clout actually work in the new industry — like pharmacies/eye clinics — or fail due to regulation/labor?); 2) Start with <strong>strategic alliances</strong> (like Merck or Zara+Tata) in unfamiliar regulated spaces rather than heavy wholly owned build-outs; 3) Use strict <strong>integrated due diligence</strong> on regulatory risk and labor/supplier power before scaling." }
      ]
    },
    {
      id: "ex-ch6-review", type: "case", title: "Summary Review Questions (All 6 from the Textbook)",
      scenario: "<p>Draft your answers to all six end-of-chapter review questions before checking the model answers.</p>",
      questions: [
        { q: "1. Discuss how managers can create value for their firm through diversification efforts.", model: "Managers justify corporate diversification only by creating <strong>synergy</strong> (greater combined value than freestanding units, exceeding takeover premiums). They do so via <strong>related diversification</strong> (horizontal relationships: <em>economies of scope</em> from leveraging core competencies &amp; sharing activities, plus <em>market power</em> from pooled negotiating power &amp; vertical integration) and/or <strong>unrelated diversification</strong> (hierarchical relationships from HQ: <em>parenting advantage</em>, <em>restructuring</em>, and disciplined <em>portfolio management</em>)." },
        { q: "2. What are some of the reasons that many diversification efforts fail to achieve desired outcomes?", model: "1) <strong>Excessive takeover premiums</strong> (30%–40%+ typical; 82%–83% in extreme cases; 2/3 of acquirers’ stock falls), 2) <strong>Failed post-deal integration</strong> &amp; cultural clashes (SmithKline–Beecham; 60% wish more culture focus), 3) <strong>Imitable synergies</strong> that rivals quickly copy, 4) <strong>Poor strategic/competence fit</strong> (Walmart Health; Cabot ceramics), 5) <strong>Weak due diligence</strong> (HP–Autonomy $9B write-off), and 6) <strong>Self-interested managerial motives</strong> (growth for growth’s sake, hubris, escalation of commitment)." },
        { q: "3. How can companies benefit from related diversification? Unrelated diversification? What are some of the key concepts that can explain such success?", model: "<strong>Related diversification</strong> leverages <em>horizontal relationships</em>: <strong>economies of scope</strong> (core competencies like 3M/Casio/Fujifilm + sharing activities like Polaris/Honda/Starbucks) and <strong>market power</strong> (pooled negotiating power like Nestlé/ConAgra + vertical integration like Shaw/Costco, guided by <em>transaction cost</em> vs. <em>administrative cost</em> logic). <strong>Unrelated diversification</strong> leverages <em>hierarchical relationships</em> from headquarters: <strong>parenting advantage</strong> (Berkshire, KKR Capstone), <strong>restructuring</strong> (asset/capital/management), and <strong>portfolio management</strong> (BCG matrix cash-flow balance &amp; tailored incentives, e.g., Novartis)." },
        { q: "4. What are some of the important ways in which a firm can restructure a business?", model: "Following the “buy low, sell high” logic, corporate parents use three levers: (1) <strong>Asset restructuring</strong> (selling unproductive/peripheral assets or divisions, or adding core bolt-ons), (2) <strong>Capital restructuring</strong> (altering the debt-equity mix, typically adding debt in buyouts or injecting equity), and (3) <strong>Management restructuring</strong> (changing top leadership, trimming middle managers, tightening financial controls &amp; short/medium-term performance rewards, and infusing new strategy/tech)." },
        { q: "5. Discuss some of the various means that firms can use to diversify. What are the pros and cons associated with each of these?", model: "<strong>Mergers &amp; Acquisitions:</strong> <em>Pros</em> — fastest speed (Apple+Siri), instant resources/acq-hires, all 3 synergies, industry consolidation; <em>Cons</em> — steep 30%+ premiums, upfront cash, cultural/integration failures. <strong>Strategic Alliances &amp; Joint Ventures:</strong> <em>Pros</em> — lower upfront risk, hedge uncertainty (Merck AI), local market access (Zara+Tata), cost/tech pooling (PGA/LPGA, Alcoa/Rio Tinto); <em>Cons</em> — shared value, partner selection &amp; trust/opportunism risks. <strong>Internal Development:</strong> <em>Pros</em> — keep 100% of value, lower/gradual cost, no cultural clash (3M, Biocon); <em>Cons</em> — slow, forfeits early-mover speed in dynamic markets." },
        { q: "6. Discuss some of the actions that managers may engage in to erode shareholder value.", model: "1) <strong>Growth for growth’s sake</strong> (chasing size, prestige, Fortune 500 revenue rank, and pay raises — underpaid CEOs often use stock to fund risky deals), 2) <strong>Egotism / hubris</strong> (ignoring board advice, e.g., GE’s Jack Welch on Kidder Peabody, and escalating commitment to failing deals), and 3) <strong>Antitakeover tactics</strong> that entrench management at shareholders’ expense: <strong>greenmail</strong> (exclusive premium buyback from raider), <strong>golden parachutes</strong> (generous executive severance), and <strong>poison pills</strong> (shareholder rights plans deterring bids)." }
      ]
    }
  ],

  careerTips: [
    { title: "Map your employer’s corporate-level strategy for lateral mobility", text: "Check whether your firm is a single-business, related, or unrelated diversifier — and look for internal policies that let you make career-expanding lateral moves across business units." },
    { title: "Identify and transfer your personal core competencies", text: "Just as Fujifilm transferred collagen expertise into skincare, recognize your transferable core skills (analytics, client leadership, process design) and pitch how they add value in other units." },
    { title: "Tap shared corporate-office infrastructure", text: "Learn what central resources your corporate headquarters already provides (IT, legal, HR, training, analytics) and leverage them to elevate your unit’s — and your own — performance." },
    { title: "Diversify your personal employment risk", text: "Unlike corporations (which pay huge M&amp;A premiums), you can diversify your own career risk cheaply through coursework, certifications (like a CPA), and professional networks — protecting yourself during retrenchment." }
  ]
});
