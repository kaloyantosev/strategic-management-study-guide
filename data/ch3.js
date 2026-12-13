/* Chapter 3 — Assessing the Internal Environment of the Firm
   Source: Dess et al., Strategic Management: Text & Cases (McGraw Hill) */
window.STUDY_CHAPTERS = window.STUDY_CHAPTERS || [];
window.STUDY_CHAPTERS.push({
  id: "ch3",
  number: 3,
  title: "Assessing the Internal Environment of the Firm",
  tagline: "Look inside the firm: map how activities create value, test whether resources build lasting advantage, and measure performance beyond short-term profits.",

  objectives: [
    { code: "LO 3-1", text: "Identify the primary and support activities of a firm’s value chain.", topics: ["t1", "t2"] },
    { code: "LO 3-2", text: "Understand how value-chain analysis can help managers create value by investigating relationships among activities within the firm and between the firm and its customers and suppliers.", topics: ["t3"] },
    { code: "LO 3-3", text: "Describe the resource-based view of the firm and the different types of tangible and intangible resources, as well as organizational capabilities.", topics: ["t4"] },
    { code: "LO 3-4", text: "Explain the four criteria that a firm’s resources must possess to maintain a sustainable advantage and how value created can be appropriated by employees and managers.", topics: ["t5", "t6"] },
    { code: "LO 3-5", text: "Explain the usefulness of financial ratio analysis, its inherent limitations, and how to make meaningful comparisons of performance across firms.", topics: ["t7", "t8"] },
    { code: "LO 3-6", text: "Identify the value of the “balanced scorecard” in recognizing how the interests of a variety of stakeholders can be interrelated.", topics: ["t9"] }
  ],

  bigPicture: `
    <p>Chapter 3 shifts the lens <strong>inside</strong> the firm. To build a lasting competitive advantage, managers use three complementary tools:</p>
    <div class="layers">
      <div class="layer outer"><span>1. Value-Chain Analysis</span><small>5 Primary activities + 4 Support activities + Interrelationships & Circular loops → How do we create margin?</small>
        <div class="layer inner"><span>2. Resource-Based View (RBV)</span><small>Tangible + Intangible + Capabilities → Tested for Valuable, Rare, Inimitable, Nonsubstitutable (VRIN) + Value appropriation</small>
          <div class="layer core"><span>3. Performance Evaluation</span><small style="color:#e0e7ff;margin:4px 0 0">Financial Ratios + Balanced Scorecard</small></div>
        </div>
      </div>
    </div>
    <p>Start by seeing <em>where</em> value is created (value chain), test <em>whether</em> the underlying resources can sustain an advantage (RBV), and track <em>how well</em> the strategy is paying off for shareholders and stakeholders alike (ratios + balanced scorecard).</p>`,

  openingCase: {
    title: "Learning from Mistakes: Southwest Airlines’ December 2022 Meltdown",
    html: `<p>Southwest’s vision is to be the world’s <strong>most loved, most efficient, and most profitable</strong> airline. It grew from a 1967 Texas startup into the world’s third-largest airline by passengers flown (stock rose from 95¢ in 1991 to over $62 in mid-2021).</p>
    <p>Yet chasing maximum efficiency led Southwest to <strong>underinvest in operational infrastructure</strong> — especially its outdated, undersized <strong>crew-scheduling software</strong>. From 2012 to 2022 its cancellation rate tripled. When a massive snowstorm hit on Dec 21, 2022, competitors recovered in 1–2 days, but Southwest’s system crashed: on Dec 25–26 alone it canceled <strong>over 5,500 flights</strong> (vs. ~300 at Delta). Planes sat ready at gates while crews couldn’t call in to get assigned; customers couldn’t rebook or find luggage.</p>
    <p>Southwest’s market value fell <strong>over 15%</strong> in December 2022 (still unrecovered by early 2025) and it had to spend <strong>$3 billion</strong> on new scheduling systems, winter infrastructure, and cloud migration — eroding profitability.</p>
    <p class="lesson"><strong>Two key lessons:</strong> (1) Underinvesting in infrastructure stays hidden until a crisis strikes and destroys reputation. (2) Overemphasizing one part of a vision (efficiency) can undercut another (customer experience) — firms must regularly reinvest across the entire value chain.</p>`
  },

  topics: [
    /* ---------------------------------------------------------------- T1 */
    {
      id: "t1", lo: "LO 3-1", short: "Value Chain & Primary Activities",
      title: "Value-Chain Analysis & Primary Activities",
      summary: `<strong>Value-chain analysis</strong> (developed by Michael Porter) views a company as a sequence of value-creating activities — the building blocks of competitive advantage. A firm is profitable when the <strong>value</strong> customers are willing to pay (measured by total revenue) exceeds total production costs, creating a positive <strong>margin</strong>. The five <strong>primary activities</strong> directly handle the physical creation of a product or service, its sale and delivery to buyers, and after-sale service.`,
      keyPoints: [
        "<strong>Value</strong> = the amount buyers are willing to pay (measured by total revenue = price × quantity). <strong>Margin</strong> = value minus total costs of creating the product or service.",
        "Porter splits activities into five <strong>primary activities</strong> and four <strong>support activities</strong> (Exhibit 3.1).",
        "View the value chain in its <strong>broadest context</strong> — include suppliers, customers, and alliance partners in the overall supply chain and distribution channel.",
        "<strong>Inbound logistics:</strong> receiving, storing, and distributing inputs (material handling, warehousing, inventory control, vehicle scheduling, returns to suppliers). <em>Just-in-time (JIT)</em> cuts inventory cost but is vulnerable to supply-chain disruptions (as COVID showed).",
        "<strong>Operations:</strong> transforming inputs into final products (machining, packaging, assembly, testing, printing, facility operations). Example: <strong>Shaw Industries</strong> (Berkshire Hathaway) uses eco-friendly manufacturing to cut hazardous-waste disposal costs and win recycling awards.",
        "<strong>Outbound logistics:</strong> collecting, storing, and distributing finished products to buyers (warehousing, delivery vehicles, order processing, scheduling). Example: <strong>Costco</strong> spent <strong>$1 billion</strong> to acquire logistics firm Innovel to stock, deliver, and install big-ticket items.",
        "<strong>Marketing and sales:</strong> inducing buyers to purchase (advertising, promotion, sales force, quoting, channel selection/relations, pricing). Example: <strong>AB InBev</strong> used product placement (Budweiser, Stella Artois, Shock Top) on Netflix’s commercial-free <em>House of Cards</em>.",
        "<strong>Service:</strong> enhancing or maintaining product value after sale (installation, repair, training, parts supply, adjustment). Example: <strong>Rolls-Royce</strong> uses IoT engine sensors to shift from selling engines to selling “flying hours” (Spotlight 3.1)."
      ],
      definitions: [
        { term: "Value-chain analysis", def: "A strategic analysis of an organization that uses value-creating activities, viewing the firm as a sequential process of primary and support activities." },
        { term: "Value", def: "The amount that buyers are willing to pay for what a firm provides them; measured by total revenue (price × quantity sold)." },
        { term: "Margin", def: "The difference between the value a firm creates for buyers (total revenue) and the total costs of creating and delivering the product or service." },
        { term: "Primary activities", def: "Sequential activities of the value chain that refer to the physical creation of the product or service, its sale and transfer to the buyer, and its service after the sale (inbound logistics, operations, outbound logistics, marketing & sales, service)." },
        { term: "Inbound logistics", def: "Primary activity associated with receiving, storing, and distributing inputs to the product (material handling, warehousing, inventory control, vehicle scheduling, returns to suppliers)." },
        { term: "Operations", def: "Primary activity including all actions associated with transforming inputs into the final product form (machining, packaging, assembly, testing, printing, facility operations)." },
        { term: "Outbound logistics", def: "Primary activity associated with collecting, storing, and distributing the finished product or service to buyers (finished-goods warehousing, delivery, order processing, scheduling)." },
        { term: "Marketing and sales", def: "Primary activity associated with purchases by end users and the inducements used to get them to buy (advertising, promotion, sales force, quoting, channels, pricing)." },
        { term: "Service", def: "Primary activity including all actions to enhance or maintain the value of the product after sale (installation, repair, training, parts supply, product adjustment)." }
      ],
      formulas: [
        { name: "Value & Margin", formula: "Value = Total Revenue = Price × Quantity Sold\nMargin = Value − Total Costs of Production", explain: "A firm is profitable when buyers’ willingness to pay exceeds the cost of all value-chain activities." },
        { name: "5 Primary Activities (Mnemonic)", formula: "I · O · O · M · S\nInbound → Operations → Outbound → Marketing & Sales → Service", explain: "Follows the physical journey of a product from raw input to after-sale care." }
      ],
      visual: `
        <div class="vchain">
          <div class="vc-support">
            <div class="vc-sup-title">Support Activities (span the entire chain)</div>
            <div class="vc-sup-row">General Administration</div>
            <div class="vc-sup-row">Human Resource Management</div>
            <div class="vc-sup-row">Technology Development</div>
            <div class="vc-sup-row">Procurement</div>
          </div>
          <div class="vc-primary">
            <div class="vc-step"><b>1. Inbound Logistics</b><small>Receive & store inputs</small></div>
            <div class="vc-step"><b>2. Operations</b><small>Make the product</small></div>
            <div class="vc-step"><b>3. Outbound Logistics</b><small>Deliver to buyers</small></div>
            <div class="vc-step"><b>4. Marketing & Sales</b><small>Promote & sell</small></div>
            <div class="vc-step"><b>5. Service</b><small>Install & support</small></div>
          </div>
          <div class="vc-margin"><span>MARGIN</span><small>Value − Costs</small></div>
        </div>
        <p class="caption">Exhibit 3.1 — Porter’s Value Chain: Primary and Support Activities</p>`,
      tables: [
        { title: "Exhibit 3.2 — Factors to consider in assessing Primary Activities",
          headers: ["Primary activity", "Key assessment factors", "Chapter example"],
          rows: [
            ["<strong>Inbound logistics</strong>", "Location of distribution facilities to minimize shipping times; warehouse layout and design for incoming materials", "JIT inventory (efficient, but COVID showed supply-chain vulnerability)"],
            ["<strong>Operations</strong>", "Efficient plant operations to minimize costs; plant layout & workflow design; appropriate process technology", "Shaw Industries eco-friendly carpet manufacturing & recycling"],
            ["<strong>Outbound logistics</strong>", "Effective shipping for quick delivery & minimal damage; large lot sizes to cut transport costs", "Costco acquiring Innovel ($1B) to deliver & install big-ticket items"],
            ["<strong>Marketing & sales</strong>", "Innovative promotion & advertising; proper identification of customer segments and needs", "AB InBev product placement on Netflix’s <em>House of Cards</em>"],
            ["<strong>Service</strong>", "Quick response to customer needs & emergencies; quality & ongoing training of service personnel", "Rolls-Royce predictive engine maintenance (Spotlight 3.1)"]
          ] }
      ],
      example: {
        title: "Applied case: Strategy Spotlight 3.1 — Rolls-Royce Turns Service into “Flying Hours”",
        context: "Rolls-Royce (one of the world’s two leading jet-engine makers) embedded Internet of Things (IoT) sensors in its aircraft engines that stream gigabytes of real-time wear data.",
        steps: [
          "<strong>Old model:</strong> Fixed maintenance schedules caused two costly errors — servicing too <em>late</em> (mid-service pump failures and flight delays) or too <em>early</em> (grounding planes to replace healthy parts).",
          "<strong>New service capability:</strong> Continuous sensor monitoring shifts maintenance to exactly when parts actually need it.",
          "<strong>Business-model shift:</strong> Changed revenue model from selling engines to selling <strong>flying hours</strong> — aligning incentives between Rolls-Royce and airlines.",
          "<strong>Value across the chain:</strong> Adds weather/flight-plan data to boost airline fuel efficiency; recovers <strong>50%</strong> of materials from returned engines for remanufacturing; feeds lifecycle data back to design and production engineers."
        ],
        takeaway: "Excellence in a single primary activity (Service) backed by Technology Development can transform the entire business model and align incentives with customers."
      },
      examTip: "Don’t confuse <strong>Inbound Logistics</strong> (receiving/storing raw materials) with <strong>Procurement</strong> (the <em>purchasing function</em> — selecting suppliers and negotiating deals, which is a <em>support</em> activity)."
    },

    /* ---------------------------------------------------------------- T2 */
    {
      id: "t2", lo: "LO 3-1", short: "Support Activities",
      title: "Support Activities of the Value Chain",
      summary: `<strong>Support activities</strong> either add value directly or boost the effectiveness of primary activities and other support activities. The four categories are <strong>procurement</strong>, <strong>technology development</strong>, <strong>human resource management</strong>, and <strong>general administration</strong>. While procurement, tech, and HR can support either specific steps or the whole chain, general administration typically supports the <em>entire</em> value chain — and far from being “mere overhead,” it can be a decisive source of competitive advantage.`,
      keyPoints: [
        "<strong>Procurement:</strong> the <em>function of purchasing</em> inputs (raw materials, supplies, machinery, lab/office equipment, buildings) — not the purchased inputs themselves.",
        "<strong>Microsoft</strong> extended employee-style formal performance reviews to outsourced service suppliers (60%+ outsourced in employee services): one supplier jumped from <strong>1.2/5 to 4/5 in six months</strong>.",
        "<strong>Coca-Cola (Spotlight 3.2):</strong> named world’s top plastic polluter (2020); shifted suppliers to launch 100% recycled PET bottles and clear Sprite bottles, aiming for 50% recycled material by 2030 — but walked back targets in late 2024 (30–35% by 2035) due to cost, limited supply, and recycling infrastructure, drawing “greenwashing” backlash.",
        "<strong>Technology development:</strong> every value activity embodies technology — from document prep and transport to R&D, component/feature design, field testing, process engineering, and data analytics.",
        "<strong>Human resource management (HRM):</strong> recruiting, hiring, training, development, and compensation. Supports both individual activities (hiring engineers) and the entire chain (union negotiations).",
        "Innovative HRM: <strong>JetBlue</strong> attracted college grads as flight attendants with a 1-year contract and friend job-sharing. <strong>Facebook, Intuit, AB InBev</strong> use <strong>program hiring</strong> (on-the-spot offers to self-starters, matched to a specific unit later).",
        "<strong>General administration:</strong> general management, planning, finance, accounting, legal/government affairs, quality management, and information systems. Unlike the other three, it typically supports the <strong>entire</strong> value chain.",
        "General administration can drive huge advantage: telecom regulatory relations, visionary CEOs (<strong>Jeff Bezos</strong> at Amazon, <strong>Jack Ma</strong> at Alibaba), and <strong>Amazon’s IT</strong> predicting buying patterns for inventory and tailored recommendations."
      ],
      definitions: [
        { term: "Support activities", def: "Activities of the value chain that either add value by themselves or add value through important relationships with both primary activities and other support activities (procurement, technology development, HRM, general administration)." },
        { term: "Procurement", def: "Support activity referring to the function of purchasing inputs used in the firm’s value chain (raw materials, supplies, machinery, buildings) — not the purchased inputs themselves." },
        { term: "Technology development", def: "Support activity covering the broad array of technologies embedded across the value chain — product/feature design, R&D, process engineering, field testing, and data analytics." },
        { term: "Human resource management (HRM)", def: "Support activity consisting of recruiting, hiring, training, development, and compensation of all types of personnel." },
        { term: "General administration", def: "Support activity including general management, planning, finance, accounting, legal/government affairs, quality management, and information systems; typically supports the entire value chain." },
        { term: "Program hiring", def: "An innovative recruiting practice (used by Facebook, Intuit, AB InBev) where recruiters make on-the-spot offers to high-potential grads for general traits first and match them to a specific role later." }
      ],
      formulas: [
        { name: "4 Support Activities (Mnemonic)", formula: "P · T · H · G\nProcurement · Technology Dev · HRM · General Admin", explain: "Only General Administration typically spans the ENTIRE chain rather than individual activities." }
      ],
      tables: [
        { title: "Exhibit 3.3 — Factors to consider in assessing Support Activities",
          headers: ["Support activity", "Key assessment factors", "Chapter example"],
          rows: [
            ["<strong>General administration</strong>", "Effective planning systems; strong relationships with diverse stakeholders; effective IT integrating value-creating activities", "Bezos (Amazon), Jack Ma (Alibaba), Amazon IT recommendations, telecom regulators"],
            ["<strong>Human resource management</strong>", "Effective recruiting, development, and retention; quality trade-union relations; reward & incentive programs", "JetBlue 1-yr contract & job sharing; Facebook/Intuit/AB InBev program hiring"],
            ["<strong>Technology development</strong>", "Effective R&D for products & processes; R&D collaboration with other departments; qualified staff; data analytics", "Component/feature design, field testing, Rolls-Royce IoT engineering feedback"],
            ["<strong>Procurement</strong>", "Optimize quality, speed & cost of raw materials; collaborative win–win supplier ties; alternative sources to avoid single-supplier dependence", "Microsoft formal supplier reviews (1.2 → 4.0); Coca-Cola recycled PET shift"]
          ] },
        { title: "Primary vs. Support — Quick Spot-the-Difference",
          headers: ["Activity description", "Category", "Which one?"],
          rows: [
            ["Negotiating a steel contract & evaluating suppliers", "Support", "Procurement"],
            ["Receiving steel coils at the dock & warehousing them", "Primary", "Inbound logistics"],
            ["Designing a new robotic welding process", "Support", "Technology development"],
            ["Running the factory assembly line", "Primary", "Operations"],
            ["Company-wide ERP software & government lobbying", "Support", "General administration"]
          ] }
      ],
      example: {
        title: "Applied case: Diagnosing Southwest Airlines via Support & Primary Activities",
        context: "Revisit the opening case (Southwest’s December 2022 crisis) using Porter’s value chain.",
        steps: [
          "<strong>Root cause in Support Activities:</strong> Underinvestment in <em>General Administration (IT infrastructure)</em> and <em>Technology Development</em> left crew-scheduling software outdated and undersized.",
          "<strong>Cascade into Primary Activities — Operations:</strong> When the Dec 21 snowstorm hit, the software couldn’t match crews to aircraft → 5,500+ flights canceled on Dec 25–26.",
          "<strong>Cascade into Service:</strong> Stranded passengers couldn’t reach call centers to rebook or track piles of lost luggage.",
          "<strong>Financial & reputation fallout:</strong> Market value dropped &gt;15%; recovery required a $3B catch-up investment in scheduling tech, winter infrastructure, and cloud migration."
        ],
        takeaway: "Support activities aren’t “overhead” to starve in the name of efficiency — a weak support link can bring down the entire primary value chain."
      },
      examTip: "Remember two favorite exam traps: (1) <strong>Procurement</strong> is the <em>purchasing process</em>, not the raw materials themselves. (2) <strong>General administration</strong> is the one support activity that typically supports the <em>entire</em> value chain, not single activities."
    },

    /* ---------------------------------------------------------------- T3 */
    {
      id: "t3", lo: "LO 3-2", short: "Interrelationships & Circular Chains",
      title: "Value-Chain Interrelationships & Circular Value Chains",
      summary: `Understanding each value-chain activity separately is only step one — real value comes from leveraging <strong>interrelationships</strong> among activities inside the firm and across its expanded chain of suppliers and customers. Effective coordination exchanges information, technology, and people across boundaries (like Lowe’s linking physical stores with online ordering and Instacart). Modern firms also move beyond linear “make-and-discard” chains toward <strong>circular value chains</strong> by narrowing, slowing, and closing the loop.`,
      keyPoints: [
        "Two levels of value-creating relationships: <strong>(1) internal interrelationships</strong> among activities within the firm, and <strong>(2) external relationships</strong> between the firm’s activities and its customers, suppliers, and partners.",
        "<strong>Internal example (IBM):</strong> Lise Saari stressed that HR must be “a true partner of the business,” deeply aligned with objectives across all points of the value chain.",
        "<strong>External example (Campbell’s Soup):</strong> implemented an <strong>electronic data interchange (EDI)</strong> system to process customer orders → improved Campbell’s outbound logistics, raw-material ordering, and production scheduling, <em>and</em> improved customers’ inbound logistics.",
        "<strong>Lowe’s (Spotlight 3.3):</strong> linked its <strong>2,200 physical stores</strong> digitally to its website — moved order storage to the front of stores, integrated real-time inventory visibility for same-day pickup, and partnered with <strong>Instacart</strong> for 1-hour delivery.",
        "Traditional value chains are <strong>unidirectional</strong> (raw inputs → product → discard), ignoring waste and end-of-life products. <strong>Circular value chains</strong> change thinking in three ways:",
        "<strong>1. Narrow the loop (sustainable design):</strong> use fewer materials and energy per unit, design for easier recycling, or reuse emissions (<strong>Solar Turbines’ Catch4</strong> recompresses exhaust methane and feeds it back into the turbine).",
        "<strong>2. Slow the loop (extend usable life):</strong> design products to last longer, embed sensors for early wear detection before catastrophic failure, and build networks to transfer products to second owners.",
        "<strong>3. Close the loop (turn waste into resources/energy):</strong> lumber mill sawdust → fiberboard; <strong>Rolls-Royce</strong> recycles 50% of old engine components; brewing steam heats plant offices; <strong>Nissan</strong> collects used EV batteries at dealerships, reconditions them in Japan, and repurposes them into other EVs or backup generators."
      ],
      definitions: [
        { term: "Interrelationships", def: "Collaborative and strategic exchange relationships between value-chain activities either within firms or between firms (suppliers, customers, alliance partners) involving coordination of actions and exchange of information, technology, and people." },
        { term: "Expanded value chain", def: "The broader network linking a firm’s own value chain with the value chains of its suppliers, customers, and alliance partners." },
        { term: "Electronic data interchange (EDI)", def: "Computer-to-computer exchange of business documents (such as orders) between firms, linking one firm’s outbound logistics and scheduling to its customers’ inbound logistics." },
        { term: "Circular value chain", def: "A value chain designed to improve efficiency and sustainability by narrowing, slowing, and closing resource loops rather than following a one-way path to landfill." },
        { term: "Narrow the loop", def: "Circular strategy focusing on sustainable design: using fewer material and energy inputs per product, designing for recyclability, or reusing emissions." },
        { term: "Slow the loop", def: "Circular strategy extending a product’s usable life through durability, early wear-detection/repair, and resale/transfer networks." },
        { term: "Close the loop", def: "Circular strategy turning waste, scrap, or end-of-life products back into new inputs, repurposed products, or energy." }
      ],
      formulas: [
        { name: "Two levels of linkages", formula: "Value creation = Internal linkages (within firm) + External linkages (firm ↔ suppliers/customers/partners)", explain: "Isolated optimization of one department is weaker than coordinated linkages across activities." },
        { name: "Circular Value Chain (3 Loops)", formula: "Circular Chain = Narrow (use less) + Slow (last longer) + Close (reuse waste/end-of-life)", explain: "Improves efficiency, creates new business opportunities, enhances reputation, and boosts sustainability." }
      ],
      visual: `
        <div class="circ-grid">
          <div class="circ-card c1"><div class="circ-num">1</div><b>Narrow the Loop</b><small>Sustainable Design</small><p>Use fewer raw materials &amp; energy; design for recycling; reuse emissions.<br><em>Ex: Solar Turbines Catch4</em></p></div>
          <div class="circ-card c2"><div class="circ-num">2</div><b>Slow the Loop</b><small>Extend Product Life</small><p>Build durable products; detect wear early; enable transfer to new owners.<br><em>Ex: Predictive sensors &amp; resale</em></p></div>
          <div class="circ-card c3"><div class="circ-num">3</div><b>Close the Loop</b><small>Waste → New Resource</small><p>Recycle scrap into inputs, recover energy, recirculate end-of-life products.<br><em>Ex: Nissan EV batteries, Rolls-Royce, sawdust</em></p></div>
        </div>
        <p class="caption">Three Fundamental Ways Circular Value Chains Reshape Operations</p>`,
      tables: [
        { title: "Examples of Value-Chain Linkages & Circular Loops",
          headers: ["Company", "Type of move", "Activities linked / loop used", "Value created"],
          rows: [
            ["<strong>IBM</strong>", "Internal interrelationship", "HRM ↔ all functional areas", "HR initiatives directly support business objectives across the chain"],
            ["<strong>Campbell’s Soup</strong>", "External linkage (EDI)", "Outbound logistics, procurement, operations ↔ customers’ inbound logistics", "Faster ordering, better scheduling & inventory for both Campbell and retailers"],
            ["<strong>Lowe’s</strong>", "Internal + external omnichannel", "Physical stores (operations) + online IT + Instacart (outbound logistics)", "Same-day pickup & 1-hour delivery across 2,200 stores"],
            ["<strong>Solar Turbines</strong>", "Narrow the loop", "Technology dev + operations (Catch4)", "Captures & recompresses methane exhaust to generate more energy"],
            ["<strong>Nissan</strong>", "Close the loop", "Service (dealerships) → operations (Japan reconditioning) → new sales", "Repurposes EV batteries for other EVs/generators; cuts landfill & rare-earth mining"]
          ] }
      ],
      example: {
        title: "Applied case: Strategy Spotlight 3.3 — Lowe’s Omnichannel Value Chain",
        context: "Online retailing challenged whether brick-and-mortar stores still belonged at the core of retail value chains. CEO Marvin Ellison bet that linking physical stores digitally is retail’s biggest advantage.",
        steps: [
          "<strong>Operations redesign:</strong> Reconfigured the physical layout of 2,200 stores — moved online-order storage to the front and reorganized checkout with new store tech.",
          "<strong>Internal linkage (IT ↔ Stores):</strong> Integrated the online site with store inventory systems so customers see live local availability for same-day pickup.",
          "<strong>External linkage (Outbound Logistics ↔ Partner):</strong> Partnered with <strong>Instacart</strong> to deliver thousands of store items within one hour.",
          "<strong>Result:</strong> Stores act as local fulfillment nodes — giving Lowe’s faster pickup and delivery than pure online rivals."
        ],
        takeaway: "A competitive advantage often comes not from owning a single asset (stores or a website), but from tightly integrating activities inside the firm and with external partners."
      },
      examTip: "Know the exact wording of the three circular loops — <strong>narrow</strong> (use fewer inputs/sustainable design), <strong>slow</strong> (extend usable life), and <strong>close</strong> (use waste/end-of-life products as new inputs or energy) — and one textbook example for each."
    },

    /* ---------------------------------------------------------------- T4 */
    {
      id: "t4", lo: "LO 3-3", short: "RBV & Types of Resources",
      title: "The Resource-Based View (RBV) & Types of Firm Resources",
      summary: `The <strong>resource-based view (RBV)</strong> sees the firm as a bundle of resources and capabilities, combining internal analysis with external industry context — going beyond basic SWOT. Even impressive strengths don’t automatically produce competitive advantage unless they stand up to the competitive environment; otherwise the firm achieves only <strong>competitive parity</strong>. The RBV classifies assets into three groups: <strong>tangible resources</strong>, <strong>intangible resources</strong>, and <strong>organizational capabilities</strong>.`,
      keyPoints: [
        "<strong>RBV combines two perspectives:</strong> (1) internal analysis of phenomena within a company and (2) external analysis of the industry and competitive environment.",
        "Resources alone don’t create advantage — they must be evaluated in competitive context (valuable, rare, hard to copy). Otherwise, the firm attains only <strong>competitive parity</strong>.",
        "<strong>Firm resources</strong> = all assets, capabilities, organizational processes, information, and knowledge controlled by a firm that enable value-creating strategies.",
        "<strong>Tangible resources</strong> are relatively easy to identify: <em>financial</em> (cash, equity/borrowing capacity), <em>physical</em> (plants, locations, machinery), <em>technological</em> (data analytic algorithms, patents, copyrights, trademarks), and <em>organizational</em> (strategic planning, evaluation/control systems).",
        "<strong>AI & robotics machine race (Spotlight 3.4):</strong> Meatpackers face grueling work, high turnover, and thin margins. <strong>Tyson’s</strong> automated 2023 plant makes 20–30% more chicken products with 250 fewer workers plus an AI sensor/camera deboner; <strong>Smithfield</strong> uses a rib-slicing robot in Denison, Iowa — moving humans to higher-skilled oversight jobs and lowering turnover.",
        "<strong>Intangible resources</strong> are embedded in unique routines evolved over time and are much harder to imitate: <em>human</em> (experience, trust, managerial skills), <em>innovation & creativity</em> (scientific expertise, ideas), <em>reputation</em> (brand name, fairness with suppliers, quality with customers), and <em>culture</em>.",
        "Intangible brand power: <strong>Harley-Davidson</strong> leveraged its brand image to sell clothes, accessories, and toys. Reputation fragility: a viral YouTube video (1M+ views) of a sleeping <strong>Comcast</strong> repairman damaged Comcast’s customer-service reputation for a long time.",
        "<strong>Organizational capabilities</strong> aren’t specific assets — they are the <em>competencies or skills</em> used to combine and deploy tangible and intangible resources over time to transform inputs into outputs (e.g., outstanding customer service, product development, flexible manufacturing)."
      ],
      definitions: [
        { term: "Resource-based view (RBV) of the firm", def: "Perspective that firms’ competitive advantages are due to their endowment of strategic resources that are valuable, rare, costly to imitate, and costly to substitute — combining internal analysis with external competitive context." },
        { term: "Competitive parity", def: "Performing on par with equally endowed rivals — what a firm gets when its resources are valuable but not rare or difficult to imitate." },
        { term: "Tangible resources", def: "Organizational assets that are relatively easy to identify, including financial, physical, technological, and organizational resources." },
        { term: "Intangible resources", def: "Organizational assets embedded in unique routines and practices that have evolved over time — difficult to account for or imitate (human, innovation/creativity, reputation, and culture)." },
        { term: "Organizational capabilities", def: "The competencies or skills a firm employs to transform inputs into outputs — its capacity to deploy tangible and intangible resources in combination over time to attain a desired end." }
      ],
      formulas: [
        { name: "RBV Formula for Sustainable Advantage", formula: "Tangible Resources + Intangible Resources → deployed via Organizational Capabilities → Sustainable Advantage (if VRIN)", explain: "Sustainable advantages generally arise from BUNDLES of resources and capabilities, not isolated assets." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-row">
            <div class="exb-node p"><b>Tangible Resources</b><small>Financial · Physical · Technological (Patents) · Organizational</small></div>
            <div class="exb-arr">+</div>
            <div class="exb-node t"><b>Intangible Resources</b><small>Human skills · Innovation · Brand reputation · Culture</small></div>
            <div class="exb-arr">→</div>
            <div class="exb-node a"><b>Organizational Capabilities</b><small>Skills combining resources to transform inputs into outputs</small></div>
            <div class="exb-arr">→</div>
            <div class="exb-node solid"><b>Sustainable Advantage</b><small>If bundle passes <strong>VRIN</strong></small></div>
          </div>
        </div>
        <p class="caption">Exhibit 3.4 — Resource-Based View (RBV): Combining Tangible &amp; Intangible Resources via Capabilities</p>`,
      tables: [
        { title: "Exhibit 3.4 — The Three Types of Firm Resources & Capabilities",
          headers: ["Type", "Subcategory", "Textbook examples"],
          rows: [
            ["<strong>Tangible Resources</strong>", "Financial", "Cash & cash equivalents; capacity to raise equity; borrowing capacity"],
            ["", "Physical", "Modern plant & facilities; favorable manufacturing locations; state-of-the-art machinery/equipment (e.g., Tyson/Smithfield robots)"],
            ["", "Technological", "Data analytic algorithms; patents, copyrights, trademarks, trade secrets"],
            ["", "Organizational", "Effective strategic planning processes; excellent evaluation, reward, and control systems"],
            ["<strong>Intangible Resources</strong>", "Human", "Experience & capabilities of employees; trust; effectiveness of work teams; managerial skills; firm-specific practices"],
            ["", "Innovation & creativity", "Technical & scientific skills; innovation capacities; ideas"],
            ["", "Reputation (&amp; culture)", "Brand name (Harley-Davidson); customer reputation for quality/reliability; supplier reputation for fairness &amp; non-zero-sum ties"],
            ["<strong>Organizational Capabilities</strong>", "Competencies combining resources", "Outstanding customer service; excellent product development; innovativeness of products/services; ability to hire, motivate, and retain human capital; manufacturing flexibility"]
          ] }
      ],
      example: {
        title: "Applied case: Strategy Spotlight 3.4 — Robots in Meatpacking (Tangible + Intangible + Capabilities)",
        context: "Meatpacking suffers thin margins, cold/dangerous work, and high turnover. Major processors are spending billions on AI-powered robotics.",
        steps: [
          "<strong>Tangible physical & technological resources:</strong> Tyson’s automated 2023 plant (+20–30% output with 250 fewer workers), camera/sensor-guided AI chicken deboner, and Smithfield’s Denison, Iowa hog-slicing robot.",
          "<strong>Why AI mattered:</strong> Every animal’s anatomy differs — standard machines wasted meat until machine learning let robots adapt cuts in real time.",
          "<strong>Intangible human payoff:</strong> Rather than laying people off, plants moved workers into higher-skilled oversight and inspection jobs — reducing grueling labor and lowering turnover.",
          "<strong>Capability result:</strong> Combining robotic hardware + AI algorithms + retrained workers builds a manufacturing-efficiency capability."
        ],
        takeaway: "Watch carefully in Exhibit 3.4: <strong>patents, copyrights, trademarks, and data-analytic algorithms</strong> are classified under <em>Tangible (Technological)</em> resources in this textbook, whereas <strong>reputation, trust, and scientific skills</strong> are <em>Intangible</em>!"
      },
      examTip: "Huge exam favorite from Exhibit 3.4: this textbook puts <strong>patents, copyrights, trademarks, and planning/control systems</strong> under <strong>Tangible Resources</strong> (technological & organizational), while <strong>brand name, reputation, trust, and technical/scientific skills</strong> are <strong>Intangible Resources</strong>."
    },

    /* ---------------------------------------------------------------- T5 */
    {
      id: "t5", lo: "LO 3-4", short: "VRIN & Sustainable Advantage",
      title: "Four Criteria for Sustainable Advantage (VRIN) & AI",
      summary: `Having resources doesn’t guarantee lasting profits — if rivals can copy them easily, any advantage is only temporary (like Iowa Beef Processors losing 70% of its ROA once ConAgra and Cargill copied its plants). To create a <strong>sustainable competitive advantage</strong>, a resource or capability must satisfy four criteria: it must be <strong>Valuable</strong>, <strong>Rare</strong>, <strong>Difficult to Imitate</strong>, and <strong>Without Strategically Equivalent Substitutes</strong>. Today, firms also combine AI and data to create path-dependent, socially complex virtuous cycles that rivals struggle to catch.`,
      keyPoints: [
        "<strong>1. Valuable:</strong> enables strategies that improve efficiency/effectiveness — exploiting opportunities or neutralizing threats (links RBV directly to SWOT and Five Forces).",
        "<strong>2. Rare:</strong> uncommon among current and potential competitors. If many rivals hold the same valuable resource/bundle, everyone executes the same strategy → only <strong>competitive parity</strong>.",
        "<strong>3. Difficult to imitate (inimitability):</strong> constrains competition. Easily copied resources give only a <strong>temporary advantage</strong> (e.g., <strong>IBP’s</strong> ROA fell nearly 70%, from 1.3% in the 1970s to 0.4% by the late 1980s after ConAgra and Cargill imitated its automated plants).",
        "Four sources of inimitability: <strong>(a) Physical uniqueness</strong> (resort location, mineral rights, Pfizer patents, <strong>T-Mobile’s</strong> mid-band 2–6 GHz 5G spectrum — Spotlight 3.5); <strong>(b) Path dependency</strong> (accumulated over time — Gerber brand loyalty, Ashley Furniture’s racks & “Ashley Ambassadors”); <strong>(c) Causal ambiguity</strong> (impossible to disentangle what causes success or how to recreate it — 3M innovation, Google creativity); <strong>(d) Social complexity</strong> (culture, trust, interpersonal ties — Edelman Trust Barometer shows openness/sincerity/authenticity matter even more than product quality).",
        "<strong>4. Nonsubstitutable (no strategic equivalents):</strong> two forms of substitutes — (a) a <em>similar</em> resource (building your own unique top management team) or (b) a <em>very different</em> strategic substitute (<strong>Amazon</strong> vs. prime retail stores; <strong>Uber/Lyft</strong> crashing NYC taxi medallion prices from <strong>$1.3M in 2013 to ~$80,000 in 2021</strong>).",
        "<strong>Exhibit 3.6 outcomes:</strong> No/No/No/No → Disadvantage; Yes/No/No/No → Parity; Yes/Yes/No/No → Temporary advantage; Yes/Yes/Yes/Yes → <strong>Sustainable competitive advantage</strong>.",
        "<strong>AI builds sustainable advantage</strong> by combining <strong>path dependency</strong> (accumulated real-time data) + <strong>social complexity</strong> (co-specialized value chain + continuous-improvement culture) into a <strong>virtuous cycle</strong>: better models → better products → more sales → more data → even better models.",
        "AI virtuous-cycle examples: <strong>Monsanto</strong> ($1.5B+ model-driven farming using tractors/sensors/satellites/weather), <strong>inVia Robotics</strong> (warehouse shelving optimization — placing sunscreen near sunglasses), <strong>Ping An</strong> (AI analyzing 50 facial expressions on video loan applications)."
      ],
      definitions: [
        { term: "Valuable resource", def: "A resource or capability that enables a firm to formulate and implement strategies improving efficiency or effectiveness — exploiting opportunities and/or neutralizing threats." },
        { term: "Rare resource", def: "A valuable resource or bundle of resources possessed by few, if any, current or potential competitors." },
        { term: "Physical uniqueness", def: "First source of inimitability: resources that by definition cannot be physically duplicated (e.g., resort location, mineral rights, Pfizer patents, T-Mobile’s mid-spectrum 5G bandwidth)." },
        { term: "Path dependency", def: "A characteristic of resources that are developed and/or accumulated through a unique series of events over time, making them hard for rivals to buy or replicate quickly." },
        { term: "Causal ambiguity", def: "A characteristic of a firm’s resources that is costly to imitate because competitors cannot disentangle what the valuable resource actually is or how to re-create it." },
        { term: "Social complexity", def: "A characteristic of a firm’s resources that is costly to imitate because it stems from complex social phenomena — interpersonal relationships, trust, culture, and reputation — beyond systematic management." },
        { term: "Strategically equivalent substitutes", def: "Two different resources (or bundles) that can each be exploited separately to implement the same strategy (e.g., online retail substituting for prime storefronts)." }
      ],
      formulas: [
        { name: "VRIN Sustainability Test", formula: "Sustainable Advantage = Valuable + Rare + Inimitable + Nonsubstitutable", explain: "Missing any one of the four VRIN criteria drops the firm to temporary advantage, parity, or disadvantage." },
        { name: "4 Sources of Inimitability (Mnemonic)", formula: "P · P · C · S\nPhysical uniqueness · Path dependency · Causal ambiguity · Social complexity", explain: "Note: Socially complex resources often have LOW causal ambiguity — you know trust/culture adds value, you just can’t systematically copy it." },
        { name: "AI Virtuous Cycle", formula: "Real-time Data → Better AI Models → Better Products → Higher Demand/Sales → More Data", explain: "Combines path dependency + social complexity (co-specialized value chain)." }
      ],
      visual: `
        <div class="vris-flow">
          <div class="vr-step"><span class="vr-q">1. Valuable?</span><span class="vr-no">No → <b>Competitive Disadvantage</b></span></div>
          <div class="vr-arrow">Yes ↓</div>
          <div class="vr-step"><span class="vr-q">2. Rare?</span><span class="vr-no">No → <b>Competitive Parity</b></span></div>
          <div class="vr-arrow">Yes ↓</div>
          <div class="vr-step"><span class="vr-q">3. Difficult to Imitate?</span><span class="vr-no">No → <b>Temporary Advantage</b></span></div>
          <div class="vr-arrow">Yes ↓</div>
          <div class="vr-step win"><span class="vr-q">4. Nonsubstitutable?</span><span class="vr-yes">Yes → <b>Sustainable Competitive Advantage</b> 🏆</span></div>
        </div>
        <p class="caption">Based on Exhibit 3.6 — Criteria for Sustainable Competitive Advantage</p>`,
      tables: [
        { title: "Exhibit 3.6 — Four Criteria (VRIN) & Competitive Implications",
          headers: ["Valuable?", "Rare?", "Inimitable?", "Nonsubstitutable?", "Implication for Competitiveness"],
          rows: [
            ["<span class='neg'>No</span>", "<span class='neg'>No</span>", "<span class='neg'>No</span>", "<span class='neg'>No</span>", "<strong>Competitive disadvantage</strong>"],
            ["<span class='pos'>Yes</span>", "<span class='neg'>No</span>", "<span class='neg'>No</span>", "<span class='neg'>No</span>", "<strong>Competitive parity</strong>"],
            ["<span class='pos'>Yes</span>", "<span class='pos'>Yes</span>", "<span class='neg'>No</span>", "<span class='neg'>No</span>", "<strong>Temporary competitive advantage</strong>"],
            ["<span class='pos'>Yes</span>", "<span class='pos'>Yes</span>", "<span class='pos'>Yes</span>", "<span class='pos'>Yes</span>", "<strong>Sustainable competitive advantage</strong>"]
          ] },
        { title: "The Four Sources of Inimitability Compared",
          headers: ["Source", "Why rivals can’t copy it", "Textbook examples"],
          rows: [
            ["<strong>Physical uniqueness</strong>", "Inherently impossible to duplicate physically or legally", "Resort location, mineral rights, Pfizer patents, T-Mobile mid-band 5G spectrum"],
            ["<strong>Path dependency</strong>", "Built cumulatively through unique history & learning over time; can’t rush overnight", "Gerber baby-food loyalty; Ashley Furniture racks, software & “Ashley Ambassadors”; cumulative R&D"],
            ["<strong>Causal ambiguity</strong>", "Rivals can’t even tell <em>what</em> causes the advantage or <em>how</em> to recreate it", "3M’s innovation process; Google’s creativity & talent culture"],
            ["<strong>Social complexity</strong>", "Rooted in culture, trust, and human relationships that can’t be engineered on command", "Managerial relationships, firm culture, supplier/customer trust (Edelman Trust Barometer)"]
          ] }
      ],
      example: {
        title: "Applied case: Strategy Spotlight 3.5 — T-Mobile Locks In Mid-Band 5G Spectrum",
        context: "T-Mobile was once a struggling fourth-place laggard in a “three-firm” U.S. mobile market — so weak that Apple didn’t even make an iPhone for its network.",
        steps: [
          "<strong>Valuable? Yes.</strong> Mid-spectrum 5G (2–6 GHz) hits the “sweet spot”: travels farther than high-frequency signals and carries more data than low-frequency signals.",
          "<strong>Rare? Yes.</strong> T-Mobile aggressively bought more mid-band 5G spectrum than any rival, forcing Verizon and AT&T to rely on low-band coverage + high-frequency city hotspots.",
          "<strong>Difficult to imitate? Yes (Physical uniqueness).</strong> Radio spectrum is finite and government-allocated — once T-Mobile locked it up, rivals couldn’t simply manufacture more.",
          "<strong>Without substitutes? Mostly yes for nationwide 5G balance.</strong> RootMetrics rated T-Mobile #1 overall in 5G availability and speed; T-Mobile grew into the #2 U.S. mobile carrier."
        ],
        takeaway: "Even an industry underdog can leapfrog giants by locking in a single resource that clears all four sustainability hurdles."
      },
      examTip: "Carefully distinguish <strong>Causal Ambiguity</strong> (“we don’t even know <em>how</em> 3M or Google does it”) from <strong>Social Complexity</strong> (“we <em>know</em> trust and culture create value, so there is little causal ambiguity, yet rivals still can’t systematically copy it”)."
    },

    /* ---------------------------------------------------------------- T6 */
    {
      id: "t6", lo: "LO 3-4", short: "Value Appropriation",
      title: "Profit Distribution & Value Appropriation (Extending RBV)",
      summary: `Traditional RBV explains how firms <em>create</em> profits (called <strong>“rents”</strong> by economists), but not <em>who keeps them</em>. Even when a firm builds a sustainable competitive advantage, stockholders may not capture all the profits — employees, managers, suppliers, buyers, or governments can <strong>appropriate</strong> a large share. Four factors determine how profits split between owners and employees/managers: <strong>employee bargaining power</strong>, <strong>employee replacement cost</strong>, <strong>employee exit costs</strong>, and <strong>manager bargaining power</strong>.`,
      keyPoints: [
        "Economists call above-normal firm profits <strong>“rents.”</strong> Creating rents is one question; <strong>appropriating</strong> (capturing) them is another.",
        "<strong>Viewpoint DataLabs</strong> (Broadcom subsidiary making 3D models for films, games, cars): highly skilled professionals worked as a united team (social complexity + causal ambiguity). Whenever one was lured away, everyone demanded raises — forcing <strong>30–40% raises every six months</strong>.",
        "<strong>Factor 1 — Employee bargaining power (↑ raises employee share):</strong> high when employees are vital to the firm’s unique capability (e.g., engineers, marketers) or when clients are loyal to the <em>individual</em> rather than the firm (consulting, advertising, tax prep → employees can “take clients with them”).",
        "<strong>Factor 2 — Employee replacement cost (↑ raises employee share):</strong> high when skills are idiosyncratic and rare. Example: Apple reportedly paid former design chief <strong>Jony Ive</strong> a <strong>$30M bonus and $25M in stock</strong> to keep him happy.",
        "<strong>Factor 3 — Employee exit costs (↑ REDUCES employee share):</strong> if leaving carries high personal costs or if the employee’s expertise is <em>firm-specific</em> (limited value elsewhere), their threat to quit isn’t credible — weakening their bargaining power.",
        "<strong>Factor 4 — Manager bargaining power (↑ raises manager share):</strong> based on how well managers create resource-based advantages by organizing, coordinating, and leveraging employees, plant, equipment, and financial capital — giving them unique information.",
        "<strong>Other stakeholders also appropriate rents:</strong> a <strong>monopoly supplier</strong> controlling a critical input, a <strong>dominant buyer</strong> accounting for most sales, or <strong>excessive government taxation</strong> all shrink what flows to stockholders."
      ],
      definitions: [
        { term: "Rents", def: "Economists’ term for a firm’s profits generated by competitive advantages." },
        { term: "Value appropriation", def: "The distribution or capture of the profits (rents) created by a firm among stockholders, employees, managers, customers, suppliers, and governments." },
        { term: "Employee replacement cost", def: "How expensive and difficult it is for the firm to replace an employee whose skills are rare and idiosyncratic — higher cost gives the employee more bargaining power." },
        { term: "Employee exit costs", def: "Personal and professional costs an employee faces if they leave (e.g., firm-specific expertise of little value elsewhere) — higher exit costs REDUCE employee bargaining power." }
      ],
      formulas: [
        { name: "Who captures the profits?", formula: "Employee/Manager Share ↑ when:\n  Employee bargaining power ↑\n  Employee replacement cost ↑\n  Manager bargaining power ↑\n  Employee exit costs ↓ (INVERSE!)", explain: "Notice the one inverse factor: HIGH exit costs hurt the employee’s leverage and help the firm’s owners keep more profit." }
      ],
      tables: [
        { title: "Four Factors Determining Employee/Manager Profit Appropriation",
          headers: ["Factor", "Effect on employee/manager share", "Why / example"],
          rows: [
            ["<strong>Employee bargaining power</strong>", "<span class='hi'>Higher share</span>", "Vital to unique capability; clients loyal to individuals (consulting, advertising, tax prep can take clients)"],
            ["<strong>Employee replacement cost</strong>", "<span class='hi'>Higher share</span>", "Rare, idiosyncratic skills hard to replace (Apple paid Jony Ive $30M bonus + $25M stock)"],
            ["<strong>Employee exit costs</strong>", "<span class='lo'>Lower share</span>", "High personal cost of leaving or firm-specific skills → quit threat isn’t credible"],
            ["<strong>Manager bargaining power</strong>", "<span class='hi'>Higher share</span>", "Managers organize/coordinate human, physical & financial capital and hold key information"]
          ] }
      ],
      example: {
        title: "Applied case: Viewpoint DataLabs vs. Consulting Partners",
        context: "Why did Viewpoint DataLabs’ 3D-modeling specialists extract 30–40% raises every six months?",
        steps: [
          "<strong>Bargaining power:</strong> The team was united and essential to the firm’s core 3D-modeling capability.",
          "<strong>Replacement cost:</strong> Very high — their coordinated work involved <em>social complexity</em> and <em>causal ambiguity</em>, so replacing them was extremely costly.",
          "<strong>Exit costs:</strong> Low — rivals in film, video games, and autos actively poached them for higher pay, proving their skills were portable (not just firm-specific).",
          "<strong>Result:</strong> Even though Viewpoint created strong value, a large share of the rents went to employees as compensation rather than to Broadcom stockholders."
        ],
        takeaway: "Sustainable competitive advantage doesn’t automatically enrich stockholders if star employees, managers, suppliers, or buyers have the leverage to capture the rents."
      },
      examTip: "Watch the direction of <strong>Employee Exit Costs</strong>! Three of the four factors increase employee/manager profit capture, while <strong>high employee exit costs REDUCE</strong> employee bargaining power."
    },

    /* ---------------------------------------------------------------- T7 */
    {
      id: "t7", lo: "LO 3-5", short: "Financial Ratio Analysis",
      title: "Financial Ratio Analysis: The Five Categories & Formulas",
      summary: `<strong>Financial ratio analysis</strong> evaluates how a firm is performing using its balance sheet, income statement, and market valuation. Analysts compute five categories of ratios: <strong>short-term solvency (liquidity)</strong>, <strong>long-term solvency (financial leverage)</strong>, <strong>asset utilization (turnover)</strong>, <strong>profitability</strong>, and <strong>market value</strong>. Crucially, ratios are <em>interrelated</em> — changing one decision (such as taking on heavy long-term debt) ripples across leverage, liquidity, and profitability at the same time.`,
      keyPoints: [
        "Five ratio categories (Exhibit 3.7): <strong>(1) Short-term solvency/liquidity</strong>, <strong>(2) Long-term solvency/leverage</strong>, <strong>(3) Asset utilization/turnover</strong>, <strong>(4) Profitability</strong>, <strong>(5) Market value</strong>.",
        "<strong>Short-term solvency (liquidity):</strong> ability to pay short-term bills — Current ratio, Quick ratio (removes less-liquid inventory), and Cash ratio.",
        "<strong>Long-term solvency (financial leverage):</strong> extent of debt financing and ability to cover interest — Total debt ratio, Debt–equity ratio, Equity multiplier, Times interest earned (TIE), and Cash coverage ratio (adds back non-cash depreciation).",
        "<strong>Asset utilization (turnover):</strong> how efficiently assets generate sales — Inventory turnover & Days’ sales in inventory, Receivables turnover & Days’ sales in receivables, Total asset turnover, and Capital intensity (its inverse).",
        "<strong>Profitability:</strong> bottom-line returns — Profit margin, Return on Assets (ROA), and Return on Equity (ROE).",
        "<strong>DuPont Identity:</strong> breaks ROE into three drivers: <strong>Profit Margin × Total Asset Turnover × Equity Multiplier</strong> (<code>Net income/Sales × Sales/Assets × Assets/Equity</code>).",
        "<strong>Market value:</strong> how investors value the firm — Price–earnings (P/E) ratio and Market-to-book ratio.",
        "<strong>Ratios are interrelated:</strong> taking on excessive long-term debt worsens <em>long-term leverage</em>, hurts <em>short-term liquidity</em> (annual interest + principal payments), and lowers <em>profitability</em> (interest expense deducted from revenues)."
      ],
      definitions: [
        { term: "Financial ratio analysis", def: "An approach to evaluating firm performance that identifies how a firm is performing according to its balance sheet, income statement, and market valuation across five categories of ratios." },
        { term: "Short-term solvency (liquidity) ratios", def: "Measures of a firm’s ability to meet its short-term financial obligations as they come due (Current, Quick, Cash ratios)." },
        { term: "Long-term solvency (financial leverage) ratios", def: "Measures of a firm’s long-term debt burden and its ability to meet interest and debt obligations (Total debt, Debt–equity, Equity multiplier, TIE, Cash coverage)." },
        { term: "Asset utilization (turnover) ratios", def: "Measures of how efficiently a firm uses its assets (inventory, receivables, total assets) to generate sales." },
        { term: "Profitability ratios", def: "Measures of how effectively a firm converts sales, assets, and shareholder equity into net income (Profit margin, ROA, ROE)." },
        { term: "Market value ratios", def: "Measures comparing a firm’s stock market price to its earnings or accounting book value (P/E ratio, Market-to-book ratio)." },
        { term: "EBIT", def: "Earnings Before Interest and Taxes — operating income used to measure how easily a firm can pay interest on its debt." }
      ],
      formulas: [
        { name: "I. Short-Term Solvency (Liquidity)", formula: "Current ratio = Current assets ÷ Current liabilities\nQuick ratio   = (Current assets − Inventory) ÷ Current liabilities\nCash ratio    = Cash ÷ Current liabilities", explain: "Higher = more cushion to pay bills due within a year." },
        { name: "II. Long-Term Solvency (Leverage)", formula: "Total debt ratio  = (Total assets − Total equity) ÷ Total assets\nDebt–equity ratio = Total debt ÷ Total equity\nEquity multiplier = Total assets ÷ Total equity\nTimes interest earned (TIE) = EBIT ÷ Interest\nCash coverage ratio = (EBIT + Depreciation) ÷ Interest", explain: "First three measure debt load; last two measure interest-paying cushion." },
        { name: "III. Asset Utilization (Turnover)", formula: "Inventory turnover     = Cost of goods sold ÷ Inventory\nDays’ sales in inv.    = 365 days ÷ Inventory turnover\nReceivables turnover   = Sales ÷ Accounts receivable\nDays’ sales in rec.    = 365 days ÷ Receivables turnover\nTotal asset turnover   = Sales ÷ Total assets\nCapital intensity      = Total assets ÷ Sales", explain: "Higher turnover (and fewer days) = faster conversion of assets into cash/sales." },
        { name: "IV. Profitability & DuPont Identity", formula: "Profit margin = Net income ÷ Sales\nROA = Net income ÷ Total assets\nROE = Net income ÷ Total equity\nDuPont ROE = (Net income ÷ Sales) × (Sales ÷ Assets) × (Assets ÷ Equity)", explain: "Shows ROE comes from profitability, efficiency, and financial leverage." },
        { name: "V. Market Value Ratios", formula: "Price–earnings (P/E) = Price per share ÷ Earnings per share\nMarket-to-book ratio = Market value per share ÷ Book value per share", explain: "Captures investor expectations of future growth and value creation." }
      ],
      tables: [
        { title: "Exhibit 3.7 — Quick Reference of All 5 Ratio Categories",
          headers: ["Category", "What it asks", "Key ratios"],
          rows: [
            ["<strong>I. Short-term solvency (liquidity)</strong>", "Can we pay bills due soon?", "Current ratio, Quick ratio, Cash ratio"],
            ["<strong>II. Long-term solvency (leverage)</strong>", "How much debt do we carry, and can we pay interest?", "Total debt, Debt–equity, Equity multiplier, TIE, Cash coverage"],
            ["<strong>III. Asset utilization (turnover)</strong>", "How hard are our assets working?", "Inventory turnover & days, Receivables turnover & days, Total asset turnover, Capital intensity"],
            ["<strong>IV. Profitability</strong>", "How much profit do we earn per $ of sales, assets, equity?", "Profit margin, ROA, ROE (and DuPont breakdown)"],
            ["<strong>V. Market value</strong>", "How does the stock market value us?", "Price–earnings (P/E), Market-to-book"]
          ] }
      ],
      example: {
        title: "Worked example: Computing Key Ratios & the DuPont Identity",
        context: "Suppose “Apex Gear” reports: Sales = $200M, COGS = $120M, EBIT = $30M, Interest = $5M, Net Income = $20M, Current Assets = $60M (Cash $15M, Inventory $20M), Current Liabilities = $30M, Total Assets = $100M, Total Debt = $40M, Total Equity = $60M.",
        table: { headers: ["Ratio", "Calculation", "Result"], rows: [
          ["Current ratio", "$60M ÷ $30M", "<strong>2.00×</strong>"],
          ["Quick ratio", "($60M − $20M) ÷ $30M", "<strong>1.33×</strong>"],
          ["Debt–equity ratio", "$40M ÷ $60M", "<strong>0.67</strong>"],
          ["Times interest earned", "$30M ÷ $5M", "<strong>6.0×</strong>"],
          ["Inventory turnover / Days", "$120M ÷ $20M = 6.0× → 365 ÷ 6", "<strong>6.0× (60.8 days)</strong>"],
          ["Profit margin", "$20M ÷ $200M", "<strong>10.0%</strong>"],
          ["Total asset turnover", "$200M ÷ $100M", "<strong>2.0×</strong>"],
          ["Equity multiplier", "$100M ÷ $60M", "<strong>1.67×</strong>"],
          ["ROE (direct &amp; DuPont)", "$20M ÷ $60M = 33.3% · (10% × 2.0 × 1.67)", "<strong>33.3%</strong>"]
        ] },
        steps: [
          "<strong>Check the DuPont link:</strong> <code>0.10 × 2.0 × 1.667 = 33.3%</code> — matches <code>Net Income ÷ Equity</code> exactly.",
          "<strong>Check ratio interrelationship:</strong> If Apex doubles its long-term debt, Debt–equity jumps, Interest rises (cutting TIE and Net Income/Profit margin), and current debt payments squeeze the Current ratio."
        ],
        takeaway: "Memorize the five categories and notice how the DuPont equation ties profitability, asset turnover, and leverage together."
      },
      examTip: "Notice two easy-to-mix-up details in Exhibit 3.7: <strong>Inventory turnover</strong> uses <strong>Cost of goods sold</strong> (not Sales), while <strong>Receivables turnover</strong> uses <strong>Sales</strong>. And <strong>Quick ratio</strong> subtracts <strong>Inventory</strong> from Current assets."
    },

    /* ---------------------------------------------------------------- T8 */
    {
      id: "t8", lo: "LO 3-5", short: "Financial Comparisons & Limits",
      title: "Meaningful Financial Comparisons & Limitations",
      summary: `A financial ratio standing alone means very little. To interpret performance accurately, analysts need three reference points: <strong>historical comparisons</strong> (trends over time), <strong>comparisons with industry norms</strong> (different industries have very different operating realities), and <strong>comparisons with key competitors</strong> (direct strategic-group rivals). Even then, financial analysis has major limits — accounting reports treat R&D, training, and branding as short-term expenses and can tempt managers into destructive <strong>“denominator management.”</strong>`,
      keyPoints: [
        "<strong>1. Historical comparisons:</strong> track ratios over time to spot trends. Example: <strong>Nvidia</strong> earned $61B revenue and $27B net income in 2024 (+103% and +575% over 2023). Earning $35B/$4B would still look huge in isolation, yet would have crushed Nvidia’s stock and executives’ careers.",
        "<strong>Exhibit 3.8 warning:</strong> In a 10-year Return on Sales (ROS) chart, the apparent trend (rising vs. falling) depends heavily on which multi-year window you look at — always inspect the full timeline.",
        "<strong>2. Comparison with industry norms:</strong> banks use this to judge creditworthiness. Ratios vary sharply across industries (Exhibit 3.9): grocery stores sell mostly for cash (very short collection period, low quick ratio 0.6, 23 inventory days), computer makers sell on credit like <strong>2/15 net 45</strong> (82 inventory days, 35.6% gross margin), and skilled-nursing facilities wait on insurance payments and face Medicare/Medicaid pricing limits.",
        "<strong>3. Comparison with key competitors:</strong> compare against direct rivals inside your <strong>strategic group</strong> (from Ch. 2). Entering pharmaceuticals with a few hundred million dollars is virtually impossible against <strong>Pfizer</strong> ($58B revenue) and <strong>Merck</strong> ($60B revenue), each spending <strong>over $10B on R&D</strong>.",
        "<strong>Limitation 1 — Accounting penalizes long-term investment:</strong> R&D, employee training, and brand advertising create long-term shareholder value, yet short-term financial statements record them as <em>expenses</em>, penalizing forward-looking managers.",
        "<strong>Limitation 2 — “Denominator management”:</strong> a manager can slash R&D, training, or service budgets to shrink the investment base (the denominator) and artificially inflate <strong>ROI</strong> in the short run — while quietly destroying the firm’s future competitiveness."
      ],
      definitions: [
        { term: "Historical comparison", def: "Evaluating a firm’s financial ratios over multiple past periods to identify trends (growth, stability, or decline)." },
        { term: "Industry norms", def: "Average or benchmark financial ratios for all firms in an industry; essential because business models (credit terms, inventory, regulation) differ wildly across industries." },
        { term: "2/15 net 45", def: "A trade credit term (common in computer manufacturing) giving buyers a 2% discount if they pay within 15 days, with full balance due in 45 days before interest is charged." },
        { term: "Denominator management", def: "Artificially boosting Return on Investment (ROI = Return ÷ Investment) by cutting investments (R&D, training, maintenance) to shrink the denominator, even while actual future value shrinks." }
      ],
      formulas: [
        { name: "Three Essential Benchmarks", formula: "Meaningful Financial Analysis = Historical Trends + Industry Norms + Key Competitors", explain: "Never judge a ratio in isolation — always ask: compared to when, and compared to whom?" },
        { name: "Denominator Management Trap", formula: "ROI = Return ÷ Investment\nCut Investment (denominator ↓) → Short-term ROI ↑ (while long-term value ↓)", explain: "Explains why pure financial metrics must be paired with the Balanced Scorecard." }
      ],
      tables: [
        { title: "Exhibit 3.9 — How Financial Ratios Differ Across Industries",
          headers: ["Financial Ratio", "Computers", "Grocery Stores", "Skilled-Nursing Facilities", "Why they differ"],
          rows: [
            ["<strong>Quick ratio</strong>", "1.2", "0.6", "1.4", "Grocers hold lots of inventory and turn cash fast"],
            ["<strong>Current ratio</strong>", "2.3", "1.2", "1.6", "Computer firms keep higher liquidity buffers"],
            ["<strong>Debt / equity</strong>", "0.55", "1.50", "1.10", "Grocers rely more heavily on debt financing"],
            ["<strong>Inventory turnover (days)</strong>", "82.0", "23.0", "4.0", "Perishable groceries move fast; nursing holds minimal inventory"],
            ["<strong>Gross margin (%)</strong>", "35.6%", "27.9%", "25.2%", "Computers can differentiate more than grocers or regulated care"],
            ["<strong>Return on assets (%)</strong>", "1.5%", "5.7%", "4.4%", "Healthcare pricing is capped by Medicare/Medicaid & insurers"]
          ] }
      ],
      example: {
        title: "Applied case: Why a 0.6 Quick Ratio Isn’t a Crisis for a Grocer",
        context: "Suppose you examine two firms — a grocery chain with a Quick Ratio of 0.6 and 23 inventory days, and a computer maker with the exact same numbers.",
        steps: [
          "<strong>Step 1 — Check industry norms (Exhibit 3.9):</strong> For grocery stores, 0.6 quick ratio and 23 inventory days are right on the industry norm (customers pay cash daily and shelves turn fast).",
          "<strong>Step 2 — Check the computer maker:</strong> The norm for computers is a 1.2 quick ratio and 82 inventory days (2/15 net 45 credit sales). A 0.6 quick ratio signals serious liquidity danger!",
          "<strong>Step 3 — Check history & strategic group:</strong> Next, check whether each firm’s ratio has been rising or falling over 5–10 years and how it compares to its closest strategic-group rivals."
        ],
        takeaway: "The exact same financial ratio can be completely healthy in one industry and a red flag in another."
      },
      examTip: "Be ready to explain <strong>denominator management</strong> — it is the bridge between LO 3-5 (limits of financial ratios) and LO 3-6 (why we need the Balanced Scorecard)."
    },

    /* ---------------------------------------------------------------- T9 */
    {
      id: "t9", lo: "LO 3-6", short: "The Balanced Scorecard",
      title: "The Balanced Scorecard & Stakeholder Performance",
      summary: `Popularized by <strong>Robert Kaplan and David Norton</strong>, the <strong>balanced scorecard</strong> gives managers a fast, comprehensive view of performance by combining financial measures (results of past actions) with operational measures that drive future performance across <strong>four perspectives</strong>: <strong>customer</strong>, <strong>internal business</strong>, <strong>innovation and learning</strong>, and <strong>financial</strong>. Rather than forcing zero-sum trade-offs among employees, customers, and stockholders, it enables a win–win approach — though poor long-term execution can derail it.`,
      keyPoints: [
        "<strong>Four perspectives (Exhibit 3.10):</strong> (1) <em>Customer</em> — “How do customers see us?”; (2) <em>Internal business</em> — “What must we excel at?”; (3) <em>Innovation &amp; learning</em> — “Can we continue to improve and create value?”; (4) <em>Financial</em> — “How do we look to shareholders?”",
        "<strong>Customer perspective:</strong> translate general mission statements into specific goals across four customer concerns: <strong>time, quality, performance and service, and cost</strong>.",
        "<strong>Internal business perspective:</strong> translate customer expectations into internal processes with the biggest impact — <strong>cycle time, quality, employee skills, and productivity</strong>.",
        "<strong>Innovation &amp; learning perspective:</strong> frequent product improvements and new launches; relies more on <strong>intangible assets</strong> across three categories: <strong>human capital</strong> (skills, talent, knowledge), <strong>information capital</strong> (IT systems, networks), and <strong>organization capital</strong> (culture, leadership).",
        "<strong>Financial perspective:</strong> checks whether strategy execution actually reaches the bottom line (profitability, growth, shareholder value — higher sales, market share, lower operating expenses, or higher asset turnover).",
        "<strong>Win–win stakeholder view:</strong> avoids the trade-off mindset (“How much employee satisfaction must I sacrifice for profit?”); stakeholder interests are interrelated.",
        "<strong>Insights from Research 3.1 (Drucker Institute):</strong> studied <strong>693 public firms (2012–2017)</strong> across 37 indicators in 5 areas (customer satisfaction, employee engagement, innovation, social responsibility, financial strength). Firms with consistent scores (70 avg + 70 consistency vs. 70 avg + 50 consistency) rose from 62 to 65 in next-year financial score (jumping from <strong>top 12% to top 7%</strong>) — like an elite athlete needing endurance, not just speed.",
        "<strong>Limitations &amp; downsides:</strong> nothing is wrong with the concept, but it fails when treated as a <em>quick fix</em> without long-term commitment or alignment with individual scorecards. In a study of <strong>50 Canadian organizations</strong>, skeptics outnumbered supporters (“number-crunching exercise,” “management fad,” “what’s in it for me?” attitude)."
      ],
      definitions: [
        { term: "Balanced scorecard", def: "A method of evaluating a firm’s performance developed by Kaplan and Norton using both financial and nonfinancial (operational) measures across four perspectives: customer, internal business, innovation & learning, and financial." },
        { term: "Customer perspective", def: "Balanced scorecard perspective asking “How do customers see us?” — translating customer mission into specific goals for time, quality, performance & service, and cost." },
        { term: "Internal business perspective", def: "Balanced scorecard perspective asking “What must we excel at?” — measuring critical internal operations affecting cycle time, quality, employee skills, and productivity." },
        { term: "Innovation and learning perspective", def: "Balanced scorecard perspective asking “Can we continue to improve and create value?” — driven by intangible human capital, information capital, and organization capital." },
        { term: "Financial perspective", def: "Balanced scorecard perspective asking “How do we look to shareholders?” — measuring profitability, growth, and shareholder value to verify operational gains hit the bottom line." }
      ],
      formulas: [
        { name: "Three Intangible Capitals (Innovation & Learning)", formula: "Innovation & Learning = Human Capital + Information Capital + Organization Capital", explain: "Human = skills/talent; Information = IT/networks; Organization = culture/leadership." },
        { name: "Four Customer Concerns", formula: "Customer Perspective = Time + Quality + Performance & Service + Cost", explain: "Turns vague mission statements into concrete, measurable targets." }
      ],
      visual: `
        <div class="bsc-grid">
          <div class="bsc-cell b1"><b>👤 Customer Perspective</b><div class="bsc-q">“How do customers see us?”</div><small>Time · Quality · Performance &amp; Service · Cost</small></div>
          <div class="bsc-cell b2"><b>⚙️ Internal Business</b><div class="bsc-q">“What must we excel at?”</div><small>Cycle time · Quality · Employee skills · Productivity</small></div>
          <div class="bsc-cell b3"><b>💡 Innovation &amp; Learning</b><div class="bsc-q">“Can we continue to improve &amp; create value?”</div><small>Human · Information · Organization capital</small></div>
          <div class="bsc-cell b4"><b>💰 Financial Perspective</b><div class="bsc-q">“How do we look to shareholders?”</div><small>Profitability · Growth · Shareholder value</small></div>
          <div class="bsc-center">Vision &amp;<br>Strategy</div>
        </div>
        <p class="caption">Exhibit 3.10 — The Balanced Scorecard’s Four Perspectives (Kaplan &amp; Norton)</p>`,
      tables: [
        { title: "The Balanced Scorecard — Perspectives, Questions & Sample Metrics",
          headers: ["Perspective", "Core question (Exhibit 3.10)", "Focus areas / sample metrics"],
          rows: [
            ["<strong>Customer</strong>", "How do customers see us?", "Time (delivery speed), quality (defect rate), performance &amp; service (satisfaction), cost (price competitiveness)"],
            ["<strong>Internal business</strong>", "What must we excel at?", "Cycle time, manufacturing quality, employee skills, productivity"],
            ["<strong>Innovation &amp; learning</strong>", "Can we continue to improve and create value?", "New product launches, training/human capital, IT/information capital, culture &amp; leadership/organization capital"],
            ["<strong>Financial</strong>", "How do we look to shareholders?", "Profitability (ROA, ROE, margin), revenue growth, market share, operating expense reduction, asset turnover"]
          ] },
        { title: "Why Balanced Scorecards Succeed vs. Fail",
          headers: ["Makes it work", "Makes it fail (Canadian study &amp; text)"],
          rows: [
            ["Long-term executive commitment", "Treating it as a “quick fix” or management fad"],
            ["Aligning organizational scorecards with individual scorecards", "Letting it turn into an accounting “number-crunching exercise”"],
            ["Clear rules for continuous process &amp; personal improvement", "Insufficient commitment to learning; no employee buy-in"],
            ["Balanced performance across all areas (Drucker Institute)", "Employees seeing it as only boosting senior-exec pay (“what’s in it for me?”)"]
          ] }
      ],
      example: {
        title: "Applied case: Insights from Research 3.1 — The Benefits of Balance (Drucker Institute)",
        context: "Drucker Institute researchers tracked 693 large public companies from 2012 to 2017 across 37 indicators in 5 areas (standardized so mean = 50 on a 0–100 scale).",
        table: { headers: ["Firm profile (same average = 70)", "Consistency score", "Predicted next-year financial score", "Rank"], rows: [
          ["Uneven performer (peaks &amp; valleys)", "50 (average)", "<strong>62</strong>", "Top 12%"],
          ["Consistent performer across all 5 areas", "70 (well above avg.)", "<strong>65</strong>", "<strong>Top 7%</strong>"]
        ] },
        steps: [
          "<strong>Finding:</strong> Avoiding major valleys across customer satisfaction, employee engagement, innovation, social responsibility, and financial strength pays off directly in future financial results.",
          "<strong>Metaphor:</strong> An elite athlete who trains only strength and speed while neglecting endurance cannot sustain performance.",
          "<strong>Warning example:</strong> <strong>Amazon</strong> scored very high on several dimensions but scored unevenly — particularly low in social responsibility — signaling a potential vulnerability that could turn into a crisis."
        ],
        takeaway: "Strong short-term financial numbers don’t protect a company if it has a glaring weakness in another stakeholder area."
      },
      examTip: "Be able to match any sample metric to its Balanced Scorecard perspective (e.g., cycle time → <strong>Internal Business</strong>; delivery time to buyer → <strong>Customer</strong>; employee training/IT systems → <strong>Innovation &amp; Learning</strong>; asset turnover → <strong>Financial</strong>)."
    }
  ],

  /* Extra flashcards beyond all topic definitions */
  extraFlashcards: [
    { topic: "t1", front: "Name Porter’s five primary activities in order.", back: "1) Inbound logistics, 2) Operations, 3) Outbound logistics, 4) Marketing and sales, 5) Service (I-O-O-M-S)." },
    { topic: "t2", front: "Name Porter’s four support activities.", back: "Procurement, Technology development, Human resource management, and General administration (P-T-H-G)." },
    { topic: "t2", front: "Which support activity typically supports the ENTIRE value chain (not single activities)?", back: "General administration (general management, planning, finance, accounting, legal/gov affairs, quality management, information systems)." },
    { topic: "t1", front: "Southwest Airlines (opening case) illustrates…", back: "Underinvesting in key value-chain infrastructure (outdated crew-scheduling software) to chase efficiency caused 5,500+ cancellations in Dec 2022, >15% value drop, and a $3B catch-up cost." },
    { topic: "t1", front: "Rolls-Royce (Spotlight 3.1) illustrates…", back: "Using IoT engine sensors in Service to predict wear, switch from selling engines to selling “flying hours,” recover 50% of returned engine materials, and feed data back to design." },
    { topic: "t2", front: "Coca-Cola (Spotlight 3.2) illustrates…", back: "Procurement & ESG tension: shifted suppliers toward recycled PET bottles, but scaled back 2030 targets in late 2024 due to cost, limited supply, and recycling infrastructure." },
    { topic: "t3", front: "Name the two levels of value-chain relationships.", back: "1) Interrelationships among activities within the firm (e.g., IBM HR). 2) Relationships between the firm and external stakeholders like customers & suppliers (e.g., Campbell’s EDI, Lowe’s + Instacart)." },
    { topic: "t3", front: "Name the three ways circular value chains change managers’ thinking.", back: "1) Narrow the loop (sustainable design / fewer inputs), 2) Slow the loop (extend usable life), 3) Close the loop (turn waste or end-of-life products into new inputs/energy)." },
    { topic: "t3", front: "Give one textbook example for each circular loop (narrow, slow, close).", back: "Narrow: Solar Turbines Catch4 methane reuse. Slow: wear-detection sensors & transfer networks. Close: Nissan EV battery reconditioning, Rolls-Royce 50% recycled parts, lumber sawdust → fiberboard." },
    { topic: "t4", front: "In Exhibit 3.4, are patents, copyrights, and algorithms tangible or intangible?", back: "Tangible resources (specifically Technological tangible resources). Brand name, reputation, trust, and scientific skills are Intangible resources." },
    { topic: "t4", front: "Tyson & Smithfield (Spotlight 3.4) illustrate…", back: "Using AI & robotic tangible resources in meatpacking to raise output (Tyson: +20–30% with 250 fewer workers) and shift workers to higher-skilled oversight jobs with lower turnover." },
    { topic: "t5", front: "List the four VRIN criteria for sustainable competitive advantage.", back: "1) Valuable, 2) Rare, 3) Inimitable (difficult to imitate), 4) Nonsubstitutable (without strategically equivalent substitutes)." },
    { topic: "t5", front: "What outcome does a firm get if a resource is Valuable + Rare, but NOT difficult to imitate?", back: "Temporary competitive advantage (rivals soon copy it — like ConAgra & Cargill copying IBP’s automated plants)." },
    { topic: "t5", front: "List the four sources of inimitability (P-P-C-S).", back: "Physical uniqueness (T-Mobile 5G), Path dependency (Gerber, Ashley), Causal ambiguity (3M, Google), Social complexity (culture, trust)." },
    { topic: "t5", front: "How did Uber/Lyft illustrate strategic substitutability?", back: "Ride-sharing substituted for traditional taxis, crashing NYC taxi medallion values from $1.3 million (2013) to about $80,000 (2021)." },
    { topic: "t5", front: "How does AI create a sustainable competitive advantage?", back: "Combines path dependency (real-time data) + social complexity (co-specialized value chain & culture) in a virtuous cycle (Monsanto, inVia Robotics, Ping An)." },
    { topic: "t6", front: "List the four factors determining employee/manager profit appropriation.", back: "Employee bargaining power (↑), Employee replacement cost (↑), Employee exit costs (↓ — inverse!), Manager bargaining power (↑)." },
    { topic: "t6", front: "Viewpoint DataLabs & Jony Ive illustrate…", back: "Value appropriation: highly skilled, hard-to-replace employees capture a large share of firm profits (30–40% raises every 6 months; Ive’s $30M bonus + $25M stock)." },
    { topic: "t7", front: "Write the DuPont identity for ROE.", back: "ROE = (Net income ÷ Sales) × (Sales ÷ Assets) × (Assets ÷ Equity) = Profit margin × Total asset turnover × Equity multiplier." },
    { topic: "t7", front: "Difference between Current ratio and Quick ratio?", back: "Current = Current assets ÷ Current liabilities. Quick = (Current assets − Inventory) ÷ Current liabilities (excludes less-liquid inventory)." },
    { topic: "t7", front: "Formula for Inventory turnover & Days’ sales in inventory?", back: "Inventory turnover = Cost of goods sold ÷ Inventory. Days’ sales in inventory = 365 days ÷ Inventory turnover." },
    { topic: "t7", front: "Formula for Times Interest Earned (TIE) vs. Cash Coverage ratio?", back: "TIE = EBIT ÷ Interest. Cash coverage = (EBIT + Depreciation) ÷ Interest." },
    { topic: "t8", front: "Three essential reference points for meaningful financial ratio analysis", back: "1) Historical comparisons (trends over time), 2) Industry norms, 3) Key competitors (strategic group rivals)." },
    { topic: "t9", front: "List the Balanced Scorecard’s four perspectives and their core questions.", back: "Customer (How do customers see us?), Internal business (What must we excel at?), Innovation & learning (Can we continue to improve & create value?), Financial (How do we look to shareholders?)." },
    { topic: "t9", front: "Three categories of intangible assets in the Innovation & Learning perspective", back: "Human capital (skills, talent, knowledge), Information capital (IT systems, networks), Organization capital (culture, leadership)." },
    { topic: "t9", front: "Main takeaway from the Drucker Institute study (Insights from Research 3.1)", back: "Consistency across 5 performance areas boosts future financial performance (moving a 70-avg firm from top 12% to top 7%); weakness in any area can become a crisis." }
  ],

  quiz: [
    { topic: "t1", q: "In Porter’s value chain, “value” is measured by:", options: ["Total balance-sheet assets minus liabilities", "Total revenue buyers are willing to pay", "Net operating income divided by total equity", "Average manufacturing cost per finished unit"], answer: 1, explain: "Value is what buyers are willing to pay, measured by total revenue (price × quantity). Margin is value minus total costs." },
    { topic: "t1", q: "Costco spent $1 billion to acquire Innovel to improve stocking, delivering, and installing big-ticket items. Which value-chain activity did this primarily strengthen?", options: ["Inbound logistics", "Operations", "Outbound logistics", "Marketing and sales"], answer: 2, explain: "Collecting, storing, and distributing finished products to buyers is Outbound Logistics." },
    { topic: "t1", q: "Just-in-time (JIT) inventory systems improve inbound logistics efficiency, but as COVID showed, their major weakness is:", options: ["Excessively high warehouse storage and holding fees", "Plant shutdowns when supply-chain disruptions occur", "Inability to customize the firm’s product assortment", "Chronic buildup of unsold finished-goods inventory"], answer: 1, explain: "With minimal buffer inventory, any hiccup in component availability can halt plant operations." },
    { topic: "t1", q: "Rolls-Royce embedded IoT sensors in jet engines to shift from fixed schedules to predictive maintenance and sell “flying hours.” This primarily enhanced which primary activity?", options: ["Inbound logistics", "Marketing and sales", "Service", "Outbound logistics"], answer: 2, explain: "Service covers maintenance, repair, parts supply, and actions that enhance or maintain product value after sale." },
    { topic: "t2", q: "In Porter’s value chain, procurement refers to:", options: ["Raw materials and components stored in warehouses", "The function of purchasing value-chain inputs", "Delivering finished goods to retail partners", "Transforming raw inputs on the assembly line"], answer: 1, explain: "Procurement is the purchasing function itself — not the purchased inputs." },
    { topic: "t2", q: "Which support activity typically supports the ENTIRE value chain rather than individual activities?", options: ["Procurement", "Human resource management", "Technology development", "General administration"], answer: 3, explain: "General administration (management, planning, finance, accounting, legal, quality, IT) typically spans the entire chain." },
    { topic: "t2", q: "Facebook, Intuit, and AB InBev empower recruiters to make on-the-spot offers to promising college grads and match them to a specific unit later. This HRM practice is called:", options: ["Path hiring", "Program hiring", "Value-chain recruiting", "Denominator hiring"], answer: 1, explain: "Program hiring preempts the market for self-starters and problem-solvers before assigning a specific role." },
    { topic: "t2", q: "A beverage company wants to switch to 100% recycled bottles, so its purchasing team negotiates supplier contracts, evaluates resin costs, and manages packaging scarcity. Which value-chain support activity is directly at work?", options: ["Outbound logistics", "Procurement", "Service", "Operations"], answer: 1, explain: "Procurement is the support activity of purchasing inputs (raw materials, packaging, supplies) and managing supplier sourcing constraints." },
    { topic: "t3", q: "Campbell’s Soup implemented an electronic data interchange (EDI) system that improved its outbound logistics, raw-material ordering, and its customers’ inbound logistics. This is an example of:", options: ["Internal-only process optimization across units", "External linkages in an expanded value chain", "Closing the circular sustainability value loop", "Short-term financial denominator management"], answer: 1, explain: "EDI links activities within Campbell’s to its customers’ value chains — level 2 (external) relationships." },
    { topic: "t3", q: "Solar Turbines’ Catch4 system captures exhaust methane, recompresses it, and feeds it back into the turbine to generate more energy. Which circular value-chain approach is this?", options: ["Narrow the loop", "Slow the loop", "Close the loop", "Reverse the loop"], answer: 0, explain: "Sustainable product design that uses fewer inputs or reuses its own emissions is “narrowing the loop.”" },
    { topic: "t3", q: "Nissan collects used EV batteries at dealerships, reconditions them in Japan, and repurposes them for other EVs or backup generators. This illustrates:", options: ["Narrowing the loop", "Slowing the loop", "Closing the loop", "Inbound logistics only"], answer: 2, explain: "Recirculating end-of-life products or turning waste into new inputs/products is “closing the loop.”" },
    { topic: "t4", q: "According to Exhibit 3.4, which of the following is classified as a TANGIBLE resource?", options: ["Brand name", "Reputation with suppliers for fairness", "Patents, copyrights, and trademarks", "Managerial skills and trust"], answer: 2, explain: "Exhibit 3.4 places patents, copyrights, trademarks, and data-analytic algorithms under Tangible (Technological) resources." },
    { topic: "t4", q: "Competencies or skills a firm employs to combine tangible and intangible resources to transform inputs into outputs are called:", options: ["Tangible physical and plant assets", "Organizational capabilities", "Appropriated economic rents", "Value-chain support activities"], answer: 1, explain: "Organizational capabilities deploy tangible and intangible assets together over time to attain a desired end." },
    { topic: "t4", q: "Harley-Davidson using its image to sell clothing, accessories, and toys illustrates leveraging which type of resource?", options: ["Physical tangible resource", "Financial tangible resource", "Intangible reputation resource", "Organizational tangible resource"], answer: 2, explain: "Brand image is a valuable intangible reputation resource." },
    { topic: "t5", q: "A firm possesses a resource that is valuable and rare, but competitors can copy it easily. According to Exhibit 3.6, the firm will achieve:", options: ["Competitive disadvantage", "Competitive parity", "Temporary competitive advantage", "Sustainable competitive advantage"], answer: 2, explain: "Valuable + Rare without inimitability yields only a temporary advantage (e.g., IBP in meatpacking)." },
    { topic: "t5", q: "T-Mobile locking in finite mid-spectrum (2–6 GHz) 5G bandwidth is primarily an example of which source of inimitability?", options: ["Causal ambiguity", "Social complexity", "Physical uniqueness", "Path dependency"], answer: 2, explain: "Mid-band spectrum is a scarce, physically unique resource rivals cannot simply duplicate." },
    { topic: "t5", q: "Ashley Furniture’s specially designed warehouse racks, proprietary inventory systems, and “Ashley Ambassadors” driver relationships built up over years illustrate:", options: ["Physical uniqueness", "Path dependency", "Denominator management", "Strategic substitution"], answer: 1, explain: "Resources accumulated through a unique path over time that cannot be recreated overnight are path dependent." },
    { topic: "t5", q: "Competitors know Google’s creativity drives its launches, yet cannot disentangle the exact set of actions Google took to build it or how to copy it. This is:", options: ["Causal ambiguity", "Physical uniqueness", "Competitive parity", "Exit cost"], answer: 0, explain: "Causal ambiguity means rivals cannot disentangle what the valuable resource is or how to recreate it." },
    { topic: "t5", q: "Which statement about social complexity is TRUE according to the chapter?", options: ["Socially complex resources always exhibit high causal ambiguity", "Trust and culture clearly add value, yet remain hard to copy", "Firms can easily engineer social complexity via larger ad budgets", "Only tangible physical assets qualify as socially complex resources"], answer: 1, explain: "There is often little or no causal ambiguity about why trust/culture adds value, yet firms cannot systematically engineer or copy them." },
    { topic: "t5", q: "NYC taxi medallion prices plunging from $1.3M (2013) to ~$80K (2021) due to Uber and Lyft best illustrates:", options: ["Technological path dependency", "Strategic substitutability", "Scarce physical uniqueness", "Firm-level causal ambiguity"], answer: 1, explain: "Ride-sharing platforms served as a very different strategic substitute that eroded the value of taxi licenses." },
    { topic: "t6", q: "Which of the four value-appropriation factors REDUCES an employee’s bargaining power?", options: ["High employee replacement cost", "High employee exit costs", "High employee bargaining power", "Clients loyal to the individual employee"], answer: 1, explain: "High personal exit costs or firm-specific skills make an employee’s threat to leave less credible, lowering their bargaining power." },
    { topic: "t6", q: "Apple reportedly giving design chief Jony Ive a $30M bonus and $25M in stock best illustrates:", options: ["Prohibitive employee exit costs", "High employee replacement cost", "Short-term competitive parity", "Financial denominator management"], answer: 1, explain: "When an employee’s skills are rare and idiosyncratic, high replacement cost gives them huge bargaining power to appropriate rents." },
    { topic: "t7", q: "A retailer’s suppliers worry whether the company has enough cash and liquid assets to pay its bills over the next six months without liquidating slow-moving inventory. Which financial ratio category should they evaluate?", options: ["Short-term solvency (liquidity) ratios", "Long-term solvency (financial leverage) ratios", "Market value ratios", "Profitability ratios"], answer: 0, explain: "Short-term solvency (liquidity) ratios — such as the Current Ratio and Quick Ratio — measure a firm’s ability to meet near-term obligations as they come due." },
    { topic: "t7", q: "Two competing manufacturers earn the exact same net profit margin, yet Company A generates far more revenue per dollar of warehouse inventory and factory equipment. Which financial ratio category captures Company A’s advantage?", options: ["Short-term solvency (liquidity) ratios", "Asset management (turnover) ratios", "Long-term solvency (leverage) ratios", "Market value ratios"], answer: 1, explain: "Asset management (turnover) ratios — like Inventory Turnover and Total Asset Turnover — measure how efficiently a firm uses its assets to generate sales." },
    { topic: "t7", q: "A fast-growing hotel chain reports strong net profit margins, yet bondholders worry it borrowed heavily to build new resorts and may struggle to cover future interest payments. Which financial ratio category directly assesses this risk?", options: ["Short-term solvency (liquidity) ratios", "Asset management (turnover) ratios", "Long-term solvency (leverage) ratios", "Market value ratios"], answer: 2, explain: "Long-term solvency (financial leverage) ratios — like Total Debt Ratio and Times Interest Earned — measure a firm’s long-run ability to meet debt and interest obligations." },
    { topic: "t7", q: "If a firm takes on excessive long-term debt, how does this illustrate ratio interrelationships?", options: ["Only long-term leverage rises while other ratios stay fixed", "Leverage rises while liquidity and profitability both fall", "Net profitability rises automatically from interest tax shields", "Short-term liquidity improves permanently due to borrowed cash"], answer: 1, explain: "Ratios are interconnected: extra debt affects leverage, short-term cash demands, and net income simultaneously." },
    { topic: "t8", q: "Slashing R&D, employee training, and marketing budgets to shrink the investment base and artificially boost short-term ROI is called:", options: ["Employee value appropriation", "Denominator management", "Organizational path dependency", "Closing the circular loop"], answer: 1, explain: "Cutting the investment denominator makes ROI look higher short-term while destroying long-term value." },
    { topic: "t8", q: "Why do grocery stores have a much shorter collection period and lower quick ratio than computer manufacturers (Exhibit 3.9)?", options: ["Grocery chains carry far higher long-term debt than manufacturers", "Grocers collect cash at checkout while tech firms sell on credit", "Grocery stores face strict price ceilings on perishable food items", "Computer manufacturers hold almost no physical component inventory"], answer: 1, explain: "Industry business models create completely different normal ratio ranges." },
    { topic: "t9", q: "In Kaplan and Norton’s Balanced Scorecard, “What must we excel at?” (cycle time, quality, productivity) belongs to which perspective?", options: ["Customer perspective", "Internal business perspective", "Innovation and learning perspective", "Financial perspective"], answer: 1, explain: "Internal business translates customer goals into the internal processes that matter most." },
    { topic: "t9", q: "Human capital, information capital, and organization capital are the three key intangible assets in which Balanced Scorecard perspective?", options: ["Financial performance", "Customer value creation", "Internal business processes", "Innovation and learning"], answer: 3, explain: "Innovation and learning depends heavily on intangible human, information, and organization capital." },
    { topic: "t9", q: "Why does the Balanced Scorecard evaluate Customer, Internal Business, Innovation & Learning, and Financial perspectives together rather than relying solely on financial ratios?", options: ["Financial ratios are excluded from audited annual SEC filings", "Combining financial and operational metrics curbs short-termism", "Nonfinancial metrics replace profitability as the primary firm goal", "Only early-stage venture startups benefit from financial ratio tracking"], answer: 1, explain: "Financial ratios are lagging indicators; combining them with customer, internal, and learning metrics ensures balanced, sustainable performance." }
  ],

  exercises: [
    {
      id: "ex-vc-sort", type: "drill", title: "Value Chain Classifier: Which Activity?",
      intro: "Classify each company action into its exact Primary or Support activity in Porter’s value chain.",
      options: ["Inbound logistics", "Operations", "Outbound logistics", "Marketing & sales", "Service", "Procurement", "Tech development", "HRM", "General admin"],
      items: [
        { text: "Using a just-in-time (JIT) system to receive and warehouse incoming parts", answer: "Inbound logistics" },
        { text: "Shaw Industries redesigning its carpet manufacturing to cut chemical waste", answer: "Operations" },
        { text: "Costco buying Innovel ($1B) to deliver and install big-ticket purchases", answer: "Outbound logistics" },
        { text: "AB InBev placing Budweiser and Stella Artois props on Netflix’s House of Cards", answer: "Marketing & sales" },
        { text: "Rolls-Royce monitoring jet engines to schedule repair before a pump fails", answer: "Service" },
        { text: "Microsoft giving formal performance reviews to outsourced suppliers", answer: "Procurement" },
        { text: "Engineers performing component design, field testing, and process engineering", answer: "Tech development" },
        { text: "JetBlue offering 1-year flight-attendant contracts and friend job-sharing", answer: "HRM" },
        { text: "A telecom firm managing ongoing relations with government regulators", answer: "General admin" },
        { text: "Amazon using company-wide IT to predict purchasing patterns and manage inventory", answer: "General admin" },
        { text: "Coca-Cola switching suppliers to obtain 100% recycled PET resin", answer: "Procurement" },
        { text: "Facebook and Intuit using “program hiring” to recruit college graduates", answer: "HRM" }
      ]
    },
    {
      id: "ex-rbv-sort", type: "drill", title: "RBV Resource Sorter (Exhibit 3.4)",
      intro: "Classify each asset as a <strong>Tangible resource</strong>, <strong>Intangible resource</strong>, or <strong>Organizational capability</strong> per Exhibit 3.4.",
      options: ["Tangible resource", "Intangible resource", "Organizational capability"],
      items: [
        { text: "Patents, copyrights, and trademarks", answer: "Tangible resource", explain: "Listed under Tangible → Technological in Exhibit 3.4." },
        { text: "Harley-Davidson’s brand name and image", answer: "Intangible resource", explain: "Reputation resource." },
        { text: "Outstanding customer service", answer: "Organizational capability" },
        { text: "Firm’s cash account and borrowing capacity", answer: "Tangible resource", explain: "Financial tangible resource." },
        { text: "Trust and reputation with suppliers for fairness", answer: "Intangible resource" },
        { text: "Data analytic algorithms", answer: "Tangible resource", explain: "Technological tangible resource in Exhibit 3.4." },
        { text: "Ability to hire, motivate, and retain human capital", answer: "Organizational capability" },
        { text: "Effective strategic planning and evaluation/control systems", answer: "Tangible resource", explain: "Organizational tangible resource." },
        { text: "Technical and scientific skills of employees", answer: "Intangible resource", explain: "Innovation & creativity intangible resource." },
        { text: "Excellent product development and manufacturing flexibility", answer: "Organizational capability" }
      ]
    },
    {
      id: "ex-vris-drill", type: "drill", title: "VRIN & Inimitability Diagnostic",
      intro: "Identify the exact RBV concept or competitive outcome illustrated by each case.",
      options: ["Physical uniqueness", "Path dependency", "Causal ambiguity", "Social complexity", "Strategic substitute", "Temporary advantage"],
      items: [
        { text: "T-Mobile locks in scarce mid-spectrum (2–6 GHz) 5G bandwidth", answer: "Physical uniqueness" },
        { text: "Gerber’s decades-long baby-food brand loyalty that rivals can’t rush with ads", answer: "Path dependency" },
        { text: "Rivals study 3M’s innovation process but can’t disentangle how to recreate it", answer: "Causal ambiguity" },
        { text: "Culture of openness, sincerity, and trust between managers and suppliers", answer: "Social complexity" },
        { text: "Uber and Lyft crash NYC taxi medallion prices from $1.3M to $80K", answer: "Strategic substitute" },
        { text: "ConAgra and Cargill copy IBP’s automated plants, cutting IBP’s ROA by 70%", answer: "Temporary advantage" },
        { text: "Ashley Furniture’s custom racks and “Ashley Ambassadors” built over years", answer: "Path dependency" },
        { text: "Amazon.com undercuts the value of premier brick-and-mortar retail locations", answer: "Strategic substitute" },
        { text: "Pfizer’s pharmaceutical patents and a one-of-a-kind resort location", answer: "Physical uniqueness" }
      ]
    },
    {
      id: "ex-circular", type: "drill", title: "Circular Value Chain: Narrow, Slow, or Close?",
      intro: "Match each sustainability initiative to the right circular value-chain loop.",
      options: ["Narrow the loop", "Slow the loop", "Close the loop"],
      items: [
        { text: "Designing a product to use fewer raw materials and less energy per unit", answer: "Narrow the loop" },
        { text: "Solar Turbines’ Catch4 system reusing methane exhaust to generate energy", answer: "Narrow the loop" },
        { text: "Embedding sensors that warn of wear before a catastrophic failure occurs", answer: "Slow the loop" },
        { text: "Building networks to transfer a product to a second owner", answer: "Slow the loop" },
        { text: "A lumber mill turning sawdust into fiberboard", answer: "Close the loop" },
        { text: "Nissan reconditioning old EV batteries for other EVs or backup generators", answer: "Close the loop" },
        { text: "Using steam from a brewery to heat the plant’s office buildings", answer: "Close the loop" },
        { text: "Rolls-Royce recovering 50% of materials from decommissioned jet engines", answer: "Close the loop" }
      ]
    },
    {
      id: "ex-ratios", type: "drill", title: "Financial Ratios: Match the Category (Exhibit 3.7)",
      intro: "Assign each ratio to its financial ratio category.",
      options: ["Short-term solvency", "Long-term solvency", "Asset utilization", "Profitability", "Market value"],
      items: [
        { text: "Quick ratio = (Current assets − Inventory) ÷ Current liabilities", answer: "Short-term solvency" },
        { text: "Times interest earned = EBIT ÷ Interest", answer: "Long-term solvency" },
        { text: "Days’ sales in receivables = 365 ÷ Receivables turnover", answer: "Asset utilization" },
        { text: "Return on equity (ROE) = Net income ÷ Total equity", answer: "Profitability" },
        { text: "Price–earnings (P/E) ratio = Price per share ÷ EPS", answer: "Market value" },
        { text: "Equity multiplier = Total assets ÷ Total equity", answer: "Long-term solvency" },
        { text: "Capital intensity = Total assets ÷ Sales", answer: "Asset utilization" },
        { text: "Cash coverage ratio = (EBIT + Depreciation) ÷ Interest", answer: "Long-term solvency" },
        { text: "Market-to-book ratio = Market value/share ÷ Book value/share", answer: "Market value" },
        { text: "Cash ratio = Cash ÷ Current liabilities", answer: "Short-term solvency" }
      ]
    },
    {
      id: "ex-bsc", type: "drill", title: "Balanced Scorecard Perspectives (Exhibit 3.10)",
      intro: "Match each metric or goal to the right Balanced Scorecard perspective.",
      options: ["Customer", "Internal business", "Innovation & learning", "Financial"],
      items: [
        { text: "On-time delivery speed and customer-perceived product quality", answer: "Customer" },
        { text: "Manufacturing cycle time and factory productivity", answer: "Internal business" },
        { text: "Investing in human capital (training) and information capital (IT networks)", answer: "Innovation & learning" },
        { text: "Revenue growth, market share, and shareholder value", answer: "Financial" },
        { text: "Strengthening organization capital (culture and leadership)", answer: "Innovation & learning" },
        { text: "Translating mission statements into time, quality, service, and cost goals", answer: "Customer" },
        { text: "Reducing operating expenses and raising asset turnover", answer: "Financial" },
        { text: "Critical internal processes and employee skills driving customer satisfaction", answer: "Internal business" }
      ]
    },
    {
      id: "ex-caterpillar", type: "case", title: "Textbook Application Case: Caterpillar’s Value Chain & RBV",
      scenario: `<p><strong>Caterpillar</strong> is a global leader in construction and mining equipment (~113,000 employees, $65B revenue in 2024). Beyond manufacturing and logistics, it is famous for superb <strong>service and parts supply</strong> worldwide and offers <strong>retail financing</strong> for its equipment.</p>`,
      questions: [
        { q: "a. Where in Caterpillar’s value chain is the firm creating strong value for customers?", model: "<strong>Primary:</strong> <em>Operations</em> (durable, high-performance heavy equipment), <em>Outbound logistics</em> (global delivery of machines &amp; parts), <em>Marketing &amp; sales</em> (global dealer network + retail financing makes expensive machinery affordable), and especially <em>Service</em> (fast global parts supply &amp; repair minimizes costly downtime at construction/mining sites). <strong>Support:</strong> <em>Tech development</em> (fuel efficiency, telematics/IoT), <em>Procurement</em> (global sourcing), <em>HRM</em> (trained technicians/engineers), and <em>General admin</em> (Caterpillar Financial Services &amp; global coordination)." },
        { q: "b. What are the key interrelationships among Caterpillar’s value-chain activities?", model: "<em>Service ↔ Outbound Logistics ↔ Tech Development:</em> fast parts delivery depends on global distribution warehouses and sensor/diagnostic data predicting wear. <em>Marketing &amp; Sales ↔ General Admin (Finance):</em> retail financing directly closes equipment sales. <em>Service ↔ Operations:</em> field repair data informs better machine design. <em>External linkage:</em> independent global dealers connect Caterpillar’s chain to end customers." },
        { q: "c. Apply VRIN: what enables Caterpillar to achieve a sustainable competitive advantage?", model: "Its <strong>global dealer &amp; 24-hour parts/service network</strong> combined with brand reputation and financing is: <strong>Valuable</strong> (cuts crippling downtime), <strong>Rare</strong> (few rivals match its worldwide reach), <strong>Inimitable</strong> (<em>path dependent</em> — built over decades — and <em>socially complex</em> through deep dealer/customer trust), and <strong>Nonsubstitutable</strong> (renting or cheaper equipment without fast parts fails on remote mega-projects). Result: <strong>sustainable competitive advantage</strong>." }
      ]
    },
    {
      id: "ex-merck", type: "case", title: "Issue for Debate: Merck’s Big Bet on Keytruda",
      scenario: `<p>Historically Merck spread R&amp;D across many drugs. Recently it shifted heavily onto one cancer immunotherapy drug, <strong>Keytruda</strong> — expanding oncology specialists from 20 to 100, running <strong>1,600+ clinical trials</strong> across 30+ cancer types, and dedicating over half its clinical-trial budget to it. Keytruda grew from $11B (2019) to <strong>$29B in 2024 (44% of Merck’s total sales)</strong>, though not every trial succeeded (e.g., gastric cancer).</p>`,
      questions: [
        { q: "1. Why is Merck investing so heavily in Keytruda? What are the opportunities and risks?", model: "<strong>Opportunity:</strong> Keytruda is a proven VRIN asset (patented = physically unique, huge clinical scale = path dependent) with massive upside across 30+ cancers ($29B/yr). <strong>Risk:</strong> Extreme concentration (44% of sales) creates a “patent cliff” — when patents expire or a rival drug substitutes for it, revenues could plunge, and cutting other projects leaves the pipeline thin." },
        { q: "2. What are the long-term implications for Merck’s culture, human resources, and knowledge base?", model: "Focusing overwhelmingly on oncology builds deep specialized capabilities there, but telling scientists to “stop” other projects risks demoralizing non-oncology researchers, triggering turnover (losing intangible human &amp; innovation capital), and narrowing Merck’s organizational learning." },
        { q: "3. Using the Balanced Scorecard, how should Merck evaluate and steer this decision going forward?", model: "Financially, Keytruda looks sensational today — but the <em>Innovation &amp; Learning</em> perspective warns against starving future pipelines (a form of over-concentration). Merck should harvest Keytruda’s cash flows while reinvesting in next-generation therapies, partnerships, or acquisitions to prepare for patent expiration." }
      ]
    },
    {
      id: "ex-review-ch3", type: "case", title: "Summary Review Questions (from the textbook)",
      scenario: "<p>Practice explaining each answer before revealing the model answer.</p>",
      questions: [
        { q: "1. SWOT analysis analyzes internal and external environments. What are its advantages and disadvantages?", model: "<strong>Advantages:</strong> simple yet structured; considers internal (S/W) and external (O/T) factors together; encourages proactive thinking. <strong>Disadvantages:</strong> only provides a basic list (“raw material”) and doesn’t tell you whether a strength will actually confer a <em>sustainable</em> advantage in competitive context — which is why RBV (VRIN) and Value-Chain analysis go deeper." },
        { q: "2. Briefly describe the primary and support activities in a firm’s value chain.", model: "<strong>Primary (5):</strong> Inbound logistics (receiving/storing inputs), Operations (transforming inputs into outputs), Outbound logistics (delivering products), Marketing &amp; sales (inducing purchase), Service (after-sale value maintenance). <strong>Support (4):</strong> Procurement (purchasing function), Technology development (R&amp;D/process/product tech), HRM (recruiting, training, pay), General administration (management, planning, finance, legal, IT — spans entire chain)." },
        { q: "3. How can managers create value through relationships within the firm and with customers and suppliers?", model: "By coordinating actions and exchanging information, technology, and people across two levels: (1) <em>internal interrelationships</em> (e.g., IBM aligning HR with every business unit; Lowe’s linking online IT with store operations) and (2) <em>external linkages</em> in the expanded chain (e.g., Campbell’s Soup EDI helping both its scheduling and customers’ inbound logistics; Lowe’s + Instacart)." },
        { q: "4. Briefly explain the four criteria for sustainability of competitive advantages.", model: "<strong>Valuable</strong> (exploits opportunities/neutralizes threats), <strong>Rare</strong> (possessed by few rivals), <strong>Difficult to imitate</strong> (via physical uniqueness, path dependency, causal ambiguity, or social complexity), and <strong>Difficult to substitute</strong> (no strategically equivalent resources). All four are required for sustainable advantage." },
        { q: "5. Under what conditions can employees and managers appropriate value created by their firm?", model: "When (1) <strong>employee bargaining power</strong> is high (vital skills or personal client loyalty), (2) <strong>employee replacement cost</strong> is high (rare, idiosyncratic skills like Jony Ive), (3) <strong>employee exit costs</strong> are <em>low</em> (portable skills, credible quit threat), and (4) <strong>manager bargaining power</strong> is high (coordinating capital &amp; unique information)." },
        { q: "6. What are the advantages and disadvantages of financial ratio analysis?", model: "<strong>Advantages:</strong> concrete, quantitative view of liquidity, leverage, asset utilization, profitability, and market value; powerful when compared historically, against industry norms, and against key rivals. <strong>Disadvantages:</strong> backward-looking; treats value-creating R&amp;D/training/branding as expenses; invites short-term “denominator management”; ignores nonfinancial stakeholder health." },
        { q: "7. Summarize the Balanced Scorecard. What are its main advantages?", model: "Kaplan &amp; Norton’s framework combining financial metrics with operational drivers across four perspectives: <strong>Customer</strong>, <strong>Internal Business</strong>, <strong>Innovation &amp; Learning</strong>, and <strong>Financial</strong>. <strong>Advantages:</strong> fast comprehensive view; balances past results with future drivers; recognizes stakeholder interests are interrelated (win–win rather than trade-offs); consistent performance across areas improves future financial returns." }
      ]
    }
  ],

  careerTips: [
    { title: "Know your firm’s value chain", text: "Identify which activities drive competitive advantage, how support activities (IT, HR) help your work, and how to make your value-added contribution visible to superiors." },
    { title: "Strengthen linkages", text: "Understand the connections between your role and other departments, suppliers, customers, and partners — strengthening linkages accelerates career advancement." },
    { title: "Apply VRIN to your own skills", text: "Ask whether your skills are valuable, rare, inimitable, and nonsubstitutable — if so, you can add more value and earn higher rewards. Use training or new roles to strengthen them." },
    { title: "Build a personal Balanced Scorecard", text: "Design a balanced scorecard for your own life and career (not just income — include learning, relationships, health, and impact) to sustain long-term success." }
  ]
});
