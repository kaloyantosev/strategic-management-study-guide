/* Chapter 5 — Business-Level Strategy: Creating and Sustaining Competitive Advantages
   Source: Dess et al., Strategic Management: Text & Cases (McGraw Hill) */
window.STUDY_CHAPTERS = window.STUDY_CHAPTERS || [];
window.STUDY_CHAPTERS.push({
  id: "ch5",
  number: 5,
  title: "Business-Level Strategy",
  tagline: "How a single business unit builds and sustains competitive advantage through cost leadership, differentiation, focus, combination strategies, platform markets, and industry life-cycle timing.",

  objectives: [
    { code: "LO 5-1", text: "Describe the central role of competitive advantage in the study of strategic management and the three generic strategies: overall cost leadership, differentiation, and focus.", topics: ["t1", "t2", "t3", "t4"] },
    { code: "LO 5-2", text: "Explain how the successful attainment of generic strategies can improve a firm’s relative power vis-à-vis the five forces that determine an industry’s average profitability.", topics: ["t2", "t3", "t4"] },
    { code: "LO 5-3", text: "Identify the pitfalls managers must avoid in striving to attain generic strategies.", topics: ["t2", "t3", "t4"] },
    { code: "LO 5-4", text: "Explain how firms can effectively combine the generic strategies of overall cost leadership and differentiation.", topics: ["t5"] },
    { code: "LO 5-5", text: "Explain what factors determine the sustainability of a firm’s competitive advantage.", topics: ["t6"] },
    { code: "LO 5-6", text: "Recognize the importance of considering the industry life cycle to determine a firm’s business-level strategy and its relative emphasis on functional area strategies and value-creating activities.", topics: ["t7", "t8"] },
    { code: "LO 5-7", text: "Explain the need for retrenchment strategies and identify the three key approaches used to execute them.", topics: ["t9"] }
  ],

  bigPicture: `
    <p>Chapters 2–4 showed you how to analyze the <strong>external environment</strong>, <strong>internal value chain &amp; resources</strong>, and <strong>intellectual assets</strong>. Chapter 5 turns that diagnosis into action at the business-unit level — answering <em>how to beat rivals in a specific industry</em>:</p>
    <div class="layers">
      <div class="layer outer"><span>1. Choose Your Generic Strategy (LO 5-1 to 5-4)</span><small>Overall Cost Leadership · Differentiation · Focus (Cost/Diff) · Combination Strategies</small>
        <div class="layer inner"><span>2. Defend &amp; Sustain Advantage (LO 5-5)</span><small>Five Forces Protection · Avoid Pitfalls · Value-Chain Integration · Platform &amp; Two-Sided Markets</small>
          <div class="layer core"><span>3. Adapt Over Time (LO 5-6 &amp; 5-7)</span><small style="color:#e0e7ff;margin:4px 0 0">Industry Life Cycle + Retrenchment</small></div>
        </div>
      </div>
    </div>
    <p>Great business-level strategy aligns <strong>market positioning</strong>, <strong>value-chain activities</strong>, and <strong>life-cycle timing</strong> — while avoiding the trap of being <em>“stuck in the middle.”</em></p>`,

  openingCase: {
    title: "Learning from Mistakes: Smart Balance’s “Skimpflation” Backfire",
    html: `<p><strong>Smart Balance</strong> (owned by Conagra Brands) built a loyal following as a differentiated, health-conscious butter substitute made with olive oil, omega-3s, vitamins, and zero trans fats or partially hydrogenated oils. Consumers gladly paid a premium for its health profile and buttery taste.</p>
    <p><strong>The mistake (Mid-2022):</strong> Facing rising ingredient inflation, Conagra quietly slashed the olive oil content from <strong>64% down to 39%</strong> — turning <em>water</em> into the #1 ingredient. This tactic is known as <strong>skimpflation</strong> (cutting product quality or key ingredients rather than raising the sticker price).</p>
    <p><strong>Backlash:</strong> Outraged customers flooded review sites with <strong>over 99% 1-star ratings</strong>, calling it “yellow water spread” and “inedible.” Consumer World founder <strong>Edgar Dworsky</strong> mocked Conagra for trying to make buttery spread out of water. Conagra reversed the formula within weeks, but it took months to reach shelves and severely damaged brand equity.</p>
    <p class="lesson"><strong>Lesson:</strong> You cannot protect margins on a differentiated product by gutting the very quality customers pay for. Cutting costs in core differentiating attributes destroys competitive advantage fast.</p>`
  },

  topics: [
    /* ---------------------------------------------------------------- T1 */
    {
      id: "t1", lo: "LO 5-1", short: "Generic Strategies Overview",
      title: "Business-Level Strategy & Porter’s Three Generic Strategies",
      summary: `<strong>Business-level strategy</strong> defines how a firm competes and builds a sustainable competitive advantage within a single industry or market segment. Michael Porter showed that firms outperform rivals along two dimensions — their source of <strong>competitive advantage</strong> (low cost vs. superior perceived value) and their <strong>competitive scope</strong> (broad market vs. narrow target segment) — yielding three <strong>generic strategies</strong>: overall cost leadership, differentiation, and focus. Firms that fail to achieve a clear position end up <strong>“stuck in the middle”</strong> and earn below-average returns, whereas rare firms that integrate both low cost and differentiation earn the highest returns of all.`,
      keyPoints: [
        "<strong>Competitive advantage</strong> is the central theme of strategic management: how a firm creates greater economic value than rivals and sustains above-average performance.",
        "<strong>Business-level strategy</strong> focuses on how a single business unit (SBU) competes in its industry — distinct from corporate-level strategy (which industries to enter).",
        "<strong>Exhibit 5.1 (Porter’s Three Generic Strategies):</strong> combines two competitive advantages (<strong>Low Cost Position</strong> vs. <strong>Superior Perceived Value</strong>) with two market scopes (<strong>Broad Target Market</strong> vs. <strong>Narrow Target Markets</strong>).",
        "The three generic strategies are <strong>Overall Cost Leadership</strong> (broad + low cost), <strong>Differentiation</strong> (broad + unique value), and <strong>Focus</strong> — split into <strong>Cost Focus</strong> and <strong>Differentiation Focus</strong> (narrow scope).",
        "They are called <em>“generic”</em> because they apply to any industry, firm size, or business type — manufacturing, retail, tech, or services.",
        "<strong>“Stuck in the middle”</strong> happens when a firm fails to achieve either low cost or meaningful differentiation — e.g., mid-tier department stores like <strong>JCPenney</strong> and <strong>Macy’s</strong> squeezed between luxury retailers (<strong>Saks Fifth Avenue</strong>) and off-price discounters (<strong>TJ Maxx</strong>, <strong>Ross</strong>).",
        "<strong>Exhibit 5.2 (Miller &amp; Dess, 1993 — 1,789 SBUs):</strong> empirical study proved that pure Differentiation (32.9% ROI) and pure Cost Leadership (30.2% ROI) both outperform being stuck in the middle — while <strong>Differentiation + Cost combination</strong> delivers the highest ROI (<strong>35.5%</strong>) and fastest sales growth (<strong>15.1%</strong>).",
        "<strong>Smart Balance opening case:</strong> Conagra’s “skimpflation” (cutting olive oil from 64% to 39%) illustrates why managers must never undermine their core generic strategy to chase short-term savings."
      ],
      definitions: [
        { term: "Business-level strategy", def: "An integrated set of commitments and actions designed to provide value to customers and gain a competitive advantage by exploiting core competencies in a specific product market." },
        { term: "Generic strategies", def: "Porter’s three basic approaches to outperforming competitors in an industry: overall cost leadership, differentiation, and focus (applicable across any industry)." },
        { term: "Stuck in the middle", def: "A weak competitive position in which a firm fails to achieve either a low-cost advantage or meaningful differentiation, leading to below-average profitability." },
        { term: "Skimpflation", def: "Quietly reducing product quality, key ingredients, or service levels during inflationary periods instead of raising the headline price (e.g., Smart Balance cutting olive oil from 64% to 39%)." }
      ],
      formulas: [
        { name: "Porter’s Two Strategic Dimensions", formula: "Generic Strategy = Source of Competitive Advantage (Low Cost vs. Uniqueness) × Market Scope (Broad vs. Narrow)", explain: "Every viable business-level position makes explicit choices on BOTH dimensions." }
      ],
      visual: `
        <div class="gen-wrap">
          <div class="gen-top-axis">COMPETITIVE ADVANTAGE</div>
          <div class="gen-grid">
            <div class="gen-corner"></div>
            <div class="gen-col-head">Low Cost Position</div>
            <div class="gen-col-head">Superior Perceived Value</div>

            <div class="gen-row-head"><span>Broad<br/>Target Market</span></div>
            <div class="gen-cell c-cost">
              <div class="gen-badge">1</div>
              <b>Overall Cost Leadership</b>
              <small>Lowest industry cost structure across broad market<br/><em>e.g., Aldi, Walmart, Anduril</em></small>
            </div>
            <div class="gen-cell c-diff">
              <div class="gen-badge">2</div>
              <b>Broad Differentiation</b>
              <small>Unique, valued products across broad market<br/><em>e.g., Apple, Nike, Graphenstone</em></small>
            </div>

            <div class="gen-row-head"><span>Narrow<br/>Target Markets</span></div>
            <div class="gen-cell c-fcost">
              <div class="gen-badge">3a</div>
              <b>Cost Focus</b>
              <small>Exploit special cost behavior in a narrow segment<br/><em>e.g., Niche low-cost regional operators</em></small>
            </div>
            <div class="gen-cell c-fdiff">
              <div class="gen-badge">3b</div>
              <b>Differentiation Focus</b>
              <small>Meet specialized needs of a narrow buyer group<br/><em>e.g., LinkedIn, Marlin Steel, Delta 360</em></small>
            </div>
          </div>
          <div class="gen-note">
            <span><strong>Combination Strategy:</strong> Integrates Low Cost + Differentiation (highest ROI: 35.5%)</span>
            <span class="bad-txt"><strong>Stuck in the Middle:</strong> Achieves neither → lowest performance (e.g., JCPenney, Macy’s)</span>
          </div>
        </div>
        <p class="caption">Exhibit 5.1 — Porter’s Three Generic Strategies (Competitive Advantage × Markets Served)</p>`,
      tables: [
        { title: "Exhibit 5.2 — Performance of Generic Strategies (Miller &amp; Dess, 1993 — 1,789 SBUs)",
          headers: ["Strategy Group", "Sample Size (n)", "Return on Investment (ROI)", "Sales Growth", "Market Share Gain"],
          rows: [
            ["<strong>Differentiation + Cost (Combination)</strong>", "123", "<span class='hi'>35.5%</span>", "<span class='hi'>15.1%</span>", "5.3%"],
            ["<strong>Differentiation</strong>", "160", "32.9%", "13.5%", "5.3%"],
            ["<strong>Overall Cost Leadership</strong>", "100", "30.2%", "13.5%", "<span class='hi'>5.5%</span>"],
            ["<strong>Stuck in the Middle</strong>", "Remainder", "<span class='lo'>Lowest</span>", "<span class='lo'>Lowest</span>", "<span class='lo'>Lowest</span>"]
          ] }
      ],
      example: {
        title: "Applied case: Department Stores “Stuck in the Middle”",
        context: "Why have mid-market U.S. department stores struggled for over a decade?",
        steps: [
          "<strong>Attack from above (Differentiation):</strong> Luxury retailers like <strong>Saks Fifth Avenue</strong> win affluent, style-focused buyers with exclusive designers, prestige, and white-glove service.",
          "<strong>Attack from below (Cost Leadership):</strong> Off-price chains like <strong>TJ Maxx</strong> and <strong>Ross</strong> win price-sensitive shoppers with lean stores and deep discounts.",
          "<strong>Trapped in between:</strong> Mid-tier chains like <strong>JCPenney</strong> and <strong>Macy’s</strong> have neither the lowest cost structure nor the prestige/uniqueness to command full-price loyalty — leaving them <em>stuck in the middle</em> with shrinking margins and store closures."
        ],
        takeaway: "Trying to be “everything to everyone” without a clear cost or value edge invites attacks from both ends of the market."
      },
      examTip: "Know both axes of Exhibit 5.1 (Competitive Advantage × Markets Served) and remember Exhibit 5.2’s key empirical finding: <strong>Combination (35.5% ROI) > Differentiation (32.9%) > Cost Leadership (30.2%) > Stuck in the Middle</strong>."
    },

    /* ---------------------------------------------------------------- T2 */
    {
      id: "t2", lo: "LO 5-1, 5-2, 5-3", short: "Overall Cost Leadership",
      title: "Overall Cost Leadership: Tactics, Five Forces & Pitfalls",
      summary: `<strong>Overall cost leadership</strong> aims to become the lowest-cost producer across a broad market while still achieving <strong>competitive parity</strong> on differentiation (good enough quality so buyers actually want the product). Firms build this advantage through efficient-scale facilities, moving down the <strong>experience curve</strong>, tight overhead control, and disciplined cost reduction across every primary and support activity in the value chain. A strong cost leader gains structural protection against all five competitive forces, but must guard against six major pitfalls — including over-focusing on one activity, rising input costs, easy imitation, and technological obsolescence.`,
      keyPoints: [
        "<strong>Five core tactics:</strong> (1) aggressive construction of efficient-scale facilities, (2) vigorous cost reductions from the <strong>experience curve</strong>, (3) tight cost and overhead control, (4) avoiding marginal customer accounts, and (5) cost minimization across R&amp;D, service, sales force, and advertising.",
        "<strong>Experience curve (Boston Consulting Group, 1968):</strong> each doubling of cumulative production experience cuts unit costs and labor hours by <strong>10% to 30%</strong> (via worker learning, simplified product designs, and automation) — but only yields an advantage if kept proprietary.",
        "<strong>Competitive parity on differentiation is mandatory:</strong> cutting costs too far destroys demand. Former Continental Airlines CEO <strong>Gordon Bethune</strong> warned: <em>“You can make a pizza so cheap nobody will buy it.”</em> <strong>Nissan’s</strong> dated, unappealing lineup caused a <strong>46% U.S. sales plunge (2018–2024)</strong>.",
        "<strong>Aldi</strong> nails cost leadership: narrow SKU count, mostly private-label brands, compact efficient stores, shoppers bring bags and bag groceries themselves — delivering prices roughly <strong>40% lower</strong> than traditional supermarkets.",
        "<strong>Spotlight 5.1 (AI &amp; Defense — Anduril):</strong> Founded by <strong>Palmer Luckey</strong>, Anduril challenges traditional cost-plus defense contractors ($100M fighter jets, $2M–$4M missiles) using commercial off-the-shelf hardware + AI software — building the <strong>Barracuda</strong> cruise missile for <strong>$150,000</strong> (1/10th typical cost), winning an autonomous fighter-jet prototype over Boeing/Lockheed, building “ghost shark” robotic subs for Australia, and supplying drones in Ukraine.",
        "<strong>Five Forces protection (LO 5-2):</strong> lowest costs beat rivals in price wars; powerful buyers can only bargain prices down to the <em>next most efficient producer’s</em> level; wider margins absorb supplier price hikes; scale/cost barriers deter new entrants and substitutes (e.g., <strong>Primark</strong>; <strong>Aldi</strong> vs. Walmart &amp; dollar stores).",
        "<strong>Six Pitfalls (LO 5-3, Exhibit 5.5):</strong> (1) focusing on too few value-chain activities, (2) rising input costs (e.g., China’s working-age population projected to fall by <strong>100M+ between 2025 and 2040</strong>), (3) easily imitated strategy (<strong>200+ online brokers</strong> on allstocks.com in early 2025 vs. Morgan Stanley’s Henry McVey saying the market needs 5–10), (4) failing differentiation parity (online degrees still need accreditation &amp; reputation), (5) reduced flexibility (<strong>Coors’</strong> mega-brewery in Golden, CO couldn’t brew small craft batches, forcing craft acquisitions), and (6) obsolescence of the cost basis (<strong>Charles Schwab</strong> &amp; <strong>TD Ameritrade</strong> disrupted by robo-advisor <strong>Betterment</strong>)."
      ],
      definitions: [
        { term: "Overall cost leadership", def: "A generic strategy in which a firm creates a low-cost position relative to peers by managing value-chain relationships and driving down costs across all activities while maintaining acceptable quality." },
        { term: "Experience curve", def: "A pattern (popularized by BCG in 1968) where unit costs and labor hours decline systematically — typically 10% to 30% — each time cumulative production experience doubles." },
        { term: "Competitive parity", def: "Matching competitors’ performance on a secondary dimension (e.g., a cost leader offering acceptable quality/features, or a differentiator keeping costs reasonable) so customers are not driven away." }
      ],
      formulas: [
        { name: "Experience Curve Rule of Thumb", formula: "Cumulative Output × 2  ⇒  Unit Cost & Labor Hours ↓ 10%–30%", explain: "Driven by worker learning, simplified designs, and process automation — yields advantage ONLY if rivals cannot copy the learning." },
        { name: "Cost Leader’s Profit Condition", formula: "Profit Advantage = (Industry Price ≈ Parity) − (Firm’s Much Lower Unit Cost)", explain: "Cost leaders earn above-average profits even at average or slightly below-average prices, provided they keep differentiation parity." }
      ],
      tables: [
        { title: "Exhibit 5.3 — Value-Chain Activities for Overall Cost Leadership",
          headers: ["Value-Chain Activity", "How Cost Leaders Drive Down Cost"],
          rows: [
            ["<strong>Firm Infrastructure</strong>", "Few management layers to cut overhead; standardized accounting &amp; simplified planning"],
            ["<strong>Human Resource Mgmt</strong>", "Policies to minimize costly turnover; focused orientation &amp; training to maximize worker productivity"],
            ["<strong>Technology Development</strong>", "Manufacturing automation to cut scrap &amp; labor; process engineering to simplify designs"],
            ["<strong>Procurement</strong>", "Low-cost raw materials with acceptable quality; shared purchasing across business units"],
            ["<strong>Inbound Logistics</strong>", "Efficient receiving-dock layouts and inventory handling"],
            ["<strong>Operations</strong>", "Dedicated quality-control inspectors to eliminate costly rework and scrap"],
            ["<strong>Outbound Logistics</strong>", "Optimized delivery fleets and consolidated shipping schedules"],
            ["<strong>Marketing &amp; Sales</strong>", "Bulk national media buys; disciplined sales territory management"],
            ["<strong>Service</strong>", "Standardized repair guidelines to cut repeat service calls; single standardized service vehicle type"]
          ] },
        { title: "Overall Cost Leadership vs. Porter’s Five Forces (LO 5-2)",
          headers: ["Competitive Force", "How Low-Cost Leadership Protects the Firm"],
          rows: [
            ["<strong>Rivalry among competitors</strong>", "Can still earn positive returns after rivals have competed their profits away in price wars"],
            ["<strong>Bargaining power of buyers</strong>", "Powerful buyers can only push prices down to the cost level of the <em>next most efficient</em> rival"],
            ["<strong>Bargaining power of suppliers</strong>", "Wider cost cushion gives more flexibility to absorb input cost hikes"],
            ["<strong>Threat of new entrants</strong>", "Scale economies and experience-curve cost advantages erect high entry barriers"],
            ["<strong>Threat of substitutes</strong>", "Low prices make switching to substitutes unattractive (e.g., Primark; Aldi vs. dollar stores)"]
          ] },
        { title: "Exhibit 5.5 (Part 1) — Six Pitfalls of Overall Cost Leadership (LO 5-3)",
          headers: ["Pitfall", "Why It Fails &amp; Textbook Example"],
          rows: [
            ["<strong>1. Too much focus on 1 or a few value-chain activities</strong>", "Cutting only manufacturing labor misses huge costs in procurement, logistics, or service"],
            ["<strong>2. Increase in cost of inputs</strong>", "Rising wages/materials erode margins (China’s working-age population set to drop <strong>100M+</strong> in 2025–2040)"],
            ["<strong>3. Strategy is imitated too easily</strong>", "No barrier = price war (<strong>200+ online brokers</strong> listed on allstocks.com in early 2025; only 5–10 needed)"],
            ["<strong>4. Lack of parity on differentiation</strong>", "Product becomes unacceptable (Nissan −46% sales; Gordon Bethune’s cheap pizza; unaccredited online degrees)"],
            ["<strong>5. Reduced flexibility</strong>", "Giant dedicated plants can’t pivot (<strong>Coors’</strong> massive Golden, CO brewery couldn’t make small craft batches)"],
            ["<strong>6. Obsolescence of basis of cost advantage</strong>", "New tech undercuts your model (robo-advisors like <strong>Betterment</strong> disrupting Schwab &amp; TD Ameritrade)"]
          ] }
      ],
      example: {
        title: "Applied case: Anduril’s AI-Powered Cost Disruption in Defense (Spotlight 5.1)",
        context: "Traditional defense primes operate on cost-plus contracts producing ultra-expensive, slow-to-build weapons ($100M fighter jets, $2M–$4M missiles).",
        steps: [
          "<strong>Reinvent the value chain:</strong> Instead of bespoke military-only hardware, Palmer Luckey’s Anduril combines <em>commercial off-the-shelf components</em> with proprietary <em>AI autonomy software</em>.",
          "<strong>Dramatic cost breakthrough:</strong> Anduril’s <strong>Barracuda</strong> cruise missile costs roughly <strong>$150,000</strong> — about 1/10th the price of legacy missiles — and can be manufactured rapidly at scale.",
          "<strong>Maintain differentiation parity (and beyond):</strong> Rather than sacrificing capability, Anduril’s autonomous fighter prototype beat Boeing and Lockheed, while its robotic “ghost shark” subs (Australia) and Ukraine drones complement pricey legacy systems."
        ],
        takeaway: "Modern cost leadership isn’t just squeezing wages — rethinking technology and procurement can slash costs 90% while beating incumbents on speed and scale."
      },
      examTip: "Don’t confuse <em>low cost</em> with <em>low quality</em>! Exam questions love testing <strong>competitive parity on differentiation</strong> (Gordon Bethune’s pizza quote, Nissan’s 46% drop) and why <strong>buyers can only bargain down to the next most efficient producer</strong>."
    },

    /* ---------------------------------------------------------------- T3 */
    {
      id: "t3", lo: "LO 5-1, 5-2, 5-3", short: "Differentiation Strategy",
      title: "Differentiation Strategy: Sources, Five Forces & Pitfalls",
      summary: `A <strong>differentiation strategy</strong> creates products or services perceived as unique and valuable across a broad market, allowing the firm to command a price premium and strong customer loyalty. Firms differentiate across many dimensions — brand prestige, technology, quality, features, innovation, service, dealer networks, and modern <strong>connected strategies</strong> — while still maintaining <strong>cost parity</strong> in non-differentiating activities. Although strong differentiation insulates a firm against all five competitive forces, managers must avoid six dangerous traps such as adding features customers don’t value, overpricing, or diluting brand equity.`,
      keyPoints: [
        "<strong>Seven major forms of differentiation:</strong> Prestige/brand image (<strong>Hotel Monaco</strong>, <strong>BMW</strong>), Quality (<strong>Apple</strong>, <strong>Ruth’s Chris</strong>, <strong>Michelin</strong>), Technology (<strong>Martin guitars</strong>, <strong>The North Face</strong>), Innovation (<strong>Medtronic</strong>, <strong>Tesla</strong>), Features (<strong>Cannondale</strong>, <strong>Ducati</strong>), Customer service (<strong>Nordstrom</strong>, <strong>USAA</strong>), and Dealer network (<strong>Lexus</strong>, <strong>Caterpillar</strong>).",
        "<strong>Profitability rule:</strong> Differentiation only works when the <em>price premium exceeds the extra cost</em> of creating uniqueness — so firms must maintain <strong>cost parity</strong> by trimming spending in areas that don’t matter to buyers (e.g., <strong>Porsche</strong> invests heavily in engines and handling, far less in radio switches and instrument panels).",
        "<strong>Connected strategies:</strong> Using digital connectivity and data for both <em>customer-specific learning</em> and <em>population-level learning</em> — e.g., <strong>Nike</strong> embeds chips in shoes for personal coaching while spotting an early-COVID surge in walking/hiking; <strong>Activision Blizzard</strong> tunes game difficulty per player and adjusts features by demographic.",
        "<strong>Spotlight 5.2 (ESG Differentiation — Graphenstone):</strong> 95% of world paint contains plastic polymers (causing mold, VOCs, and <strong>58% of ocean microplastics</strong> per a 2022 Environmental Action report). Founded in Spain (2013), <strong>Graphenstone</strong> blends natural lime/minerals with <strong>graphene</strong> (discovered 2004, Univ. of Manchester) for durable, low-carbon, odor-absorbing paint (Gold Cradle-to-Cradle awards; used at Oxford’s Ashmolean Museum &amp; Grosvenor Estates). Despite pricing at <strong>$34–$114/gal</strong> (vs. $10–$50 conventional), it achieved <strong>100% annual sales growth</strong>.",
        "<strong>Five Forces protection (LO 5-2):</strong> Brand loyalty lowers price sensitivity and reduces rivalry; loyalty &amp; uniqueness create high entry barriers; higher margins + supplier prestige reduce supplier power (Porsche); lack of close substitutes weakens buyer bargaining power; strong customer loyalty lowers substitute threat (e.g., <strong>Zappos</strong>).",
        "<strong>Six Pitfalls (LO 5-3, Exhibit 5.5):</strong> (1) Uniqueness that isn’t valued (<strong>Gibson Dobro</strong> acoustic bass guitar — bluegrass players preferred upright bass with mic), (2) too much differentiation (<strong>Rivian R1T</strong> at $100K+ priced out buyers → flat growth), (3) too high a price premium (airlines created <em>Premium Select / Premium Plus</em> mid-tiers), (4) easily imitated differentiation (<strong>Cereality</strong> $4 cereal bars quickly copied by Cereal Cabinet, Cereal Bowl, Bowls: A Cereal Joint), (5) dilution of brand identification through extensions (<strong>1980s Gucci</strong> licensed cheap canvas items to department stores, hurting luxury sales), and (6) perception gap between firm and buyers (commoditization)."
      ],
      definitions: [
        { term: "Differentiation strategy", def: "A generic strategy in which a firm creates products or services perceived industrywide as unique and valued by customers, enabling above-average returns via price premiums and customer loyalty." },
        { term: "Connected strategies", def: "Differentiation approaches using sensors, software, and continuous customer data to combine customer-specific learning with population-level learning (e.g., Nike smart shoes, Activision Blizzard)." },
        { term: "Brand dilution", def: "Weakening a prestigious brand’s image and pricing power by overextending its name into lower-tier, mass-market, or unrelated product lines (e.g., 1980s Gucci)." }
      ],
      formulas: [
        { name: "Differentiation Profitability Rule", formula: "Price Premium Earned  >  Extra Cost of Differentiation  (with Cost Parity elsewhere)", explain: "Adding uniqueness that costs more than buyers will pay destroys profit (e.g., Rivian R1T at $100K+)." }
      ],
      tables: [
        { title: "Exhibit 5.4 — Value-Chain Activities for Differentiation",
          headers: ["Value-Chain Activity", "How Differentiators Build Unique Value"],
          rows: [
            ["<strong>Firm Infrastructure</strong>", "Superior MIS to monitor quality/service; prestigious facilities; respected CEO image"],
            ["<strong>Human Resource Mgmt</strong>", "Programs to attract top scientists/engineers; customer-service training &amp; quality incentives"],
            ["<strong>Technology Development</strong>", "Superior material handling/sorting tech; applications engineering for tailored solutions"],
            ["<strong>Procurement</strong>", "Highest-quality components and inputs; exclusive/prestigious retail outlets"],
            ["<strong>Inbound Logistics</strong>", "Careful handling to minimize damage; rapid material transfer into production"],
            ["<strong>Operations</strong>", "High flexibility and speed to meet custom customer specs; near-zero defect rates"],
            ["<strong>Outbound Logistics</strong>", "Fast, accurate, responsive order processing; rapid replenishment that lowers customer inventory"],
            ["<strong>Marketing &amp; Sales</strong>", "Creative, image-building advertising; close personal relationships with key buyers"],
            ["<strong>Service</strong>", "Rapid response to customer inquiries; complete replacement-parts inventory"]
          ] },
        { title: "Differentiation vs. Porter’s Five Forces (LO 5-2)",
          headers: ["Competitive Force", "How Differentiation Protects the Firm"],
          rows: [
            ["<strong>Rivalry among competitors</strong>", "Brand loyalty insulates against price wars and lowers customer price sensitivity"],
            ["<strong>Bargaining power of buyers</strong>", "Fewer comparable alternatives exist, raising switching costs and reducing buyer leverage"],
            ["<strong>Bargaining power of suppliers</strong>", "Higher profit margins absorb input hikes; prestige attracts eager suppliers (e.g., Porsche)"],
            ["<strong>Threat of new entrants</strong>", "Established customer loyalty and unique brand equity force entrants to spend heavily to break in"],
            ["<strong>Threat of substitutes</strong>", "Strong emotional &amp; functional loyalty makes buyers reluctant to switch (e.g., Zappos)"]
          ] },
        { title: "Exhibit 5.5 (Part 2) — Six Pitfalls of Differentiation (LO 5-3)",
          headers: ["Pitfall", "Why It Fails &amp; Textbook Example"],
          rows: [
            ["<strong>1. Uniqueness that is not valuable</strong>", "Being different doesn’t guarantee demand (<strong>Gibson Dobro</strong> acoustic bass guitar rejected by bluegrass players)"],
            ["<strong>2. Too much differentiation</strong>", "Over-engineering drives price past willingness to pay (<strong>Rivian R1T</strong> $100K+ → flat growth)"],
            ["<strong>3. Too high a price premium</strong>", "Even loyal buyers defect if gap grows too wide (airlines added <em>Premium Select / Plus</em> between coach &amp; business)"],
            ["<strong>4. Easily imitated differentiation</strong>", "Rivals copy the concept fast (<strong>Cereality</strong> $4 cereal bars cloned by Cereal Cabinet, Cereal Bowl, etc.)"],
            ["<strong>5. Dilution of brand via extensions</strong>", "Downmarket licensing ruins prestige (<strong>1980s Gucci</strong> cheap canvas goods &amp; department-store deals)"],
            ["<strong>6. Firm vs. buyer perception gap</strong>", "Managers think product is special while customers view it as a commodity"]
          ] }
      ],
      example: {
        title: "Applied case: Graphenstone’s Green Paint Premium (Spotlight 5.2)",
        context: "Paint is normally a mature, low-margin commodity ($10–$50/gallon) dominated by plastic-polymer formulas.",
        steps: [
          "<strong>Spot an unaddressed pain point:</strong> Conventional plastic paints trap moisture/mold, emit VOCs, and account for <strong>58% of ocean microplastics</strong>.",
          "<strong>Differentiate via Technology + Quality + ESG:</strong> Graphenstone combines natural lime/minerals with ultra-strong <em>graphene</em> — creating durable, breathable, low-carbon paint that absorbs odors and pollutants and won Gold Cradle-to-Cradle awards.",
          "<strong>Earn prestige &amp; a huge premium:</strong> Prestige clients (Oxford’s Ashmolean Museum, Grosvenor Estates) validate the brand, enabling <strong>$34–$114/gallon</strong> pricing and <strong>100% annual sales growth</strong>."
        ],
        takeaway: "True differentiation solves a real buyer problem in a hard-to-copy way — turning a commodity into a high-growth, premium brand."
      },
      examTip: "Always remember <strong>cost parity</strong> for differentiators (Porsche saving on radio switches) and memorize the concrete textbook cases for the 6 pitfalls: <em>Gibson Dobro, Rivian R1T, Airlines Premium Plus, Cereality, and 1980s Gucci</em>."
    },

    /* ---------------------------------------------------------------- T4 */
    {
      id: "t4", lo: "LO 5-1, 5-2, 5-3", short: "Focus Strategy",
      title: "Focus Strategy: Cost Focus, Differentiation Focus & Pitfalls",
      summary: `A <strong>focus strategy</strong> concentrates a firm’s resources on a narrow competitive scope — a specific buyer group, product-line segment, or geographic market — rather than trying to serve the whole industry. It comes in two variants: <strong>cost focus</strong> (exploiting unique cost behavior in a niche) and <strong>differentiation focus</strong> (serving specialized buyer needs that broad rivals overlook or under-serve). Focusers gain strong Five Forces protection inside their chosen niche, yet face three distinct risks: eroding niche cost advantages, new niche entrants or imitation, and becoming so narrowly specialized that broader full-line rivals outmaneuver them.`,
      keyPoints: [
        "<strong>Narrow scope is the essence of focus:</strong> targeting a specific customer group, geographic region, or specialized product niche where broad-market rivals either <em>overperform</em> (charging too much) or <em>underperform</em> (missing specialized needs).",
        "<strong>Two variants:</strong> (1) <strong>Cost focus</strong> seeks a cost advantage in a narrow segment by exploiting unusual segment cost behavior; (2) <strong>Differentiation focus</strong> tailors products/services to specialized niche requirements.",
        "<strong>LinkedIn (Differentiation Focus):</strong> Focuses strictly on professional careers and recruiting rather than general social networking. Earns revenue from 3 streams — paid member subscriptions, targeted B2B ads, and recruiter search tools (up to <strong>$9,000/yr</strong>) — generating <strong>$1.30 per user-hour vs. Facebook’s 6.2¢</strong> (over 20× higher!).",
        "<strong>Marlin Steel Wire Products (Differentiation Focus pivot):</strong> Baltimore firm led by <strong>Drew Greenblatt</strong> escaped cheap Chinese commodity wire baskets by investing in automation and custom-engineered, antimicrobial, high-end restaurant/industrial wire baskets — now exported to <strong>36 countries</strong> and named a <em>Forbes</em> “Small Giant.”",
        "<strong>Spotlight 5.3 (Delta 360 — “Secret Status”):</strong> Beyond published Medallion tiers ($5K Silver, $10K Gold, $15K Platinum, $28K Diamond), Delta’s invite-only <strong>Delta 360</strong> targets ultra-high-value flyers (estimated <strong>$70,000+/year</strong>, even higher at Atlanta/Detroit hubs) with proactive rebooking before pilots know of delays, private check-in, holding seats/doors, Tiffany gifts, and <strong>Porsche SUV tarmac transfers</strong>.",
        "<strong>Five Forces protection (LO 5-2):</strong> Focus insulates against broad rivals (who ignore small niches), lowers buyer power (few tailored alternatives), cushions supplier costs (via niche margins or efficiency), creates loyalty/specialization barriers against entrants, and reduces substitute appeal.",
        "<strong>Three Pitfalls (LO 5-3, Exhibit 5.5):</strong> (1) <strong>Erosion of cost advantages</strong> inside the narrow segment (<strong>University of Phoenix</strong> lost its online-education lead as traditional universities launched online programs), (2) <strong>New entrants &amp; imitation</strong> (dot-com niche shakeouts in pet supplies, ethnic foods, vintage auto parts), and (3) <strong>Becoming too focused</strong> to satisfy broader buyer needs (<strong>Ace Hardware</strong> &amp; <strong>True Value</strong> losing shoppers to full-line big-box chains <strong>Lowe’s</strong> and <strong>Home Depot</strong>)."
      ],
      definitions: [
        { term: "Focus strategy", def: "A generic strategy targeting a narrow competitive scope (specific buyer group, product segment, or geographic region) to achieve either a cost advantage (cost focus) or tailored uniqueness (differentiation focus) within that niche." },
        { term: "Cost focus", def: "A focus variant that exploits differences in cost behavior within a narrow target segment to serve that niche at lower cost than broad-market competitors." },
        { term: "Differentiation focus", def: "A focus variant that exploits the special needs of buyers in a narrow segment (e.g., LinkedIn for professionals, Marlin Steel for precision wire baskets, Delta 360 for top-tier flyers)." }
      ],
      formulas: [
        { name: "LinkedIn Niche Monetization Edge", formula: "LinkedIn ($1.30 / user-hour)  ÷  Facebook ($0.062 / user-hour)  ≈  21× Revenue per Hour", explain: "Serving a high-willingness-to-pay professional niche yields far higher monetization than a mass general audience." }
      ],
      tables: [
        { title: "Cost Focus vs. Differentiation Focus",
          headers: ["Variant", "Source of Niche Edge", "Broad Competitor Blind Spot", "Examples"],
          rows: [
            ["<strong>Cost Focus</strong>", "Tailored lean cost structure for one segment", "Broad rivals carry extra overhead or features the niche doesn’t need", "Low-cost regional niche carriers, bare-bones local budget services"],
            ["<strong>Differentiation Focus</strong>", "Deep customization &amp; specialty expertise", "Broad rivals offer generic solutions that under-serve demanding niche buyers", "<strong>LinkedIn</strong>, <strong>Marlin Steel</strong>, <strong>Delta 360</strong>"]
          ] },
        { title: "Exhibit 5.5 (Part 3) — Three Pitfalls of Focus Strategies (LO 5-3)",
          headers: ["Pitfall", "Mechanism", "Textbook Example"],
          rows: [
            ["<strong>1. Erosion of cost advantages within the narrow segment</strong>", "Broad rivals adopt the same technology/delivery model, wiping out the focuser’s edge", "<strong>University of Phoenix</strong> vs. traditional universities moving online"],
            ["<strong>2. Focused products/services still subject to competition from new entrants &amp; imitation</strong>", "Profitable niches attract floods of look-alike startups or sub-focusers", "Dot-com niche shakeouts (pet supplies, ethnic foods, vintage auto parts)"],
            ["<strong>3. Focusers can become too focused to satisfy buyer needs</strong>", "Customers prefer one-stop convenience or broader selection over narrow specialty", "<strong>Ace Hardware</strong> &amp; <strong>True Value</strong> vs. <strong>Home Depot</strong> &amp; <strong>Lowe’s</strong>"]
          ] }
      ],
      example: {
        title: "Applied case: Marlin Steel’s Pivot from Commodity to Differentiation Focus",
        context: "Baltimore-based Marlin Steel originally made basic commodity wire bagel baskets — and was nearly wiped out by ultra-cheap Chinese imports.",
        steps: [
          "<strong>Recognize untenable cost war:</strong> Competing on broad low cost against Chinese labor was impossible.",
          "<strong>Narrow the scope (Focus):</strong> CEO <strong>Drew Greenblatt</strong> targeted demanding industrial, pharmaceutical, and upscale restaurant clients needing precision, antimicrobial, custom-engineered steel baskets.",
          "<strong>Upgrade capabilities:</strong> Invested heavily in CNC automation and mechanical engineers — turning Marlin Steel into a high-margin exporter to <strong>36 countries</strong> and a <em>Forbes</em> “Small Giant.”"
        ],
        takeaway: "When a broad low-cost competitor undercuts your commodity business, pivoting to a <em>differentiation focus</em> niche can rescue margins and spark global growth."
      },
      examTip: "Be ready to explain <em>why</em> LinkedIn makes $1.30/user-hour vs. Facebook’s 6.2¢ (focus on high-value professional/recruiter niche) and know the 3 Focus pitfalls (especially Ace/True Value vs. Home Depot/Lowe’s)."
    },

    /* ---------------------------------------------------------------- T5 */
    {
      id: "t5", lo: "LO 5-4", short: "Combination Strategies",
      title: "Combination Strategies: Integrating Low Cost & Differentiation",
      summary: `Although Porter originally warned that pursuing low cost and differentiation simultaneously risks getting stuck in the middle, modern technologies and business models allow top firms to execute <strong>combination strategies</strong> that achieve both — earning the highest ROI (35.5% in Exhibit 5.2). These advantages are <em>additive</em> (for instance, high quality cuts rework and warranty costs) and much harder for rivals to imitate. Managers build combination strategies through four main approaches — <strong>mass customization</strong>, <strong>data analytics</strong>, <strong>profit pools</strong>, and <strong>unscaling</strong> — while guarding against three specific execution pitfalls.`,
      keyPoints: [
        "<strong>Why combination wins:</strong> Benefits are <strong>additive</strong> (higher quality lowers scrap, rework, and warranty costs while boosting reputation and market share) and far harder for competitors to copy than a single strategy.",
        "<strong>Approach 1 — Automated/flexible manufacturing &amp; Mass customization:</strong> Computer-aided design/manufacturing (CAD/CAM), robotics, and 3D printing let firms deliver custom-tailored products at near-mass-production unit costs.",
        "<strong>Approach 2 — Exploiting Data Analytics:</strong> Using real-time product usage data cuts R&amp;D waste while sharpening differentiation — e.g., <strong>Caterpillar</strong> analyzes sensor data from tractors in the field to design better features at lower R&amp;D cost.",
        "<strong>Approach 3 — Exploiting a Profit Pool:</strong> Mapping total profits across every stage of an industry’s value chain (which often looks very different from the revenue pattern) and shifting into higher-margin segments — e.g., <strong>Boeing</strong> expanding beyond plane manufacturing into higher-margin airline maintenance and repair.",
        "<strong>Approach 4 — Unscaling:</strong> Leveraging AI, digital platforms, and external user/supplier networks to create personalized offerings at small scale without giant legacy bureaucracy — e.g., <strong>Waze</strong> (crowdsourced traffic + AI routing), <strong>P&amp;G’s Connect + Develop</strong> (shifting after 175 years to external innovation to fight agile upstarts like Dollar Shave Club &amp; Honest Co.).",
        "<strong>Spotlight 5.4 (Indochino — Unscaling Custom Menswear):</strong> Sells made-to-measure suits from ~$400 delivered in 4 weeks using a <strong>“virtual inventory model”</strong> (zero finished suit inventory in showrooms — slashing inventory &amp; real-estate costs). Physical showrooms with “style guides” measurably lift local online sales after 1 year, while dwell-time and Wi-Fi location analytics optimize showroom performance.",
        "<strong>Five Forces protection:</strong> <strong>Walmart</strong> (<strong>$648B+</strong> sales in 2024) integrates IT, supply-chain logistics, low prices, and vast assortment to dominate suppliers, rivals, entrants, substitutes, and buyers simultaneously.",
        "<strong>Three Pitfalls of Combination Strategies:</strong> (1) Failing at both and ending up <strong>stuck in the middle</strong> (traditional mainline grocers squeezed by discounters and Whole Foods), (2) <strong>underestimating coordination costs</strong> across an extended value chain, and (3) <strong>miscalculating profit pools</strong> — due to functional bias, internal politics (“fudging” numbers), or chasing downstream financing/warranty profits while neglecting core product quality and cost."
      ],
      definitions: [
        { term: "Combination strategies", def: "Integrated business-level strategies that simultaneously achieve both low cost and differentiation, providing additive advantages and superior returns (e.g., Walmart, Indochino, Caterpillar)." },
        { term: "Mass customization", def: "Using flexible automated manufacturing (CAD/CAM, robotics, 3D printing) and modular design to produce individualized goods and services at close to mass-production costs." },
        { term: "Profit pool", def: "The total profits earned across an industry at all points along its value chain — whose distribution often differs dramatically from where industry revenues are concentrated." },
        { term: "Unscaling", def: "Operating at smaller, more tailored scale by using AI, crowdsourced user inputs, and external partner networks to deliver customized value without the high fixed costs of massive vertical scale." },
        { term: "Virtual inventory model", def: "Retail approach (used by Indochino) where showrooms hold sample fabrics and fit garments rather than finished stock, producing each item to order to slash inventory and warehousing costs." }
      ],
      formulas: [
        { name: "Four Paths to a Combination Strategy", formula: "1. Mass Customization  |  2. Data Analytics  |  3. Profit Pool Mapping  |  4. Unscaling", explain: "Each path lowers unit/coordination costs WHILE boosting customization, quality, or customer value." }
      ],
      tables: [
        { title: "Four Approaches to Achieving a Combination Strategy (LO 5-4)",
          headers: ["Approach", "How It Cuts Cost", "How It Differentiates", "Textbook Examples"],
          rows: [
            ["<strong>1. Automated / Flexible Mfg &amp; Mass Customization</strong>", "Eliminates retooling waste &amp; excess inventory via CAD/CAM &amp; 3D printing", "Tailors exact specs to individual customer preferences", "Custom apparel, 3D-printed parts, modular electronics"],
            ["<strong>2. Data Analytics</strong>", "Pinpoints where to spend R&amp;D and avoids costly trial-and-error", "Builds features customers actually use &amp; improves reliability", "<strong>Caterpillar</strong> (tractor usage telemetry)"],
            ["<strong>3. Profit Pool Exploitation</strong>", "Shares brand &amp; customer acquisition across downstream services", "Creates fuller end-to-end lifecycle value for buyers", "<strong>Boeing</strong> (expanding into high-margin airline maintenance/repair)"],
            ["<strong>4. Unscaling</strong>", "Avoids huge fixed plants/inventories via AI, crowd data &amp; partners", "Delivers personalized, agile products &amp; rapid innovation", "<strong>Waze</strong>, <strong>P&amp;G Connect + Develop</strong>, <strong>Indochino</strong>"]
          ] },
        { title: "Three Pitfalls of Combination Strategies",
          headers: ["Pitfall", "What Goes Wrong", "Example / Warning"],
          rows: [
            ["<strong>1. Stuck in the middle</strong>", "Firm fails to reach either low cost or true uniqueness", "Mainline grocery chains squeezed by Aldi/Walmart &amp; Whole Foods"],
            ["<strong>2. Underestimating coordination costs</strong>", "Managing extended value chains &amp; custom flows proves costlier than forecast", "Complex global partner networks and customized fulfillment"],
            ["<strong>3. Miscalculating profit pools</strong>", "Functional bias or internal politics (“fudging” numbers); chasing high-margin warranties/financing while core product rots", "Neglecting core product quality/cost because downstream services look richer"]
          ] }
      ],
      example: {
        title: "Applied case: Indochino’s “Virtual Inventory” Unscaling Model (Spotlight 5.4)",
        context: "Traditional custom tailoring is slow and very expensive ($1,500+), while off-the-rack menswear fits poorly and forces retailers to hold massive unsold inventory.",
        steps: [
          "<strong>Cut costs radically:</strong> Indochino keeps <em>zero finished suit inventory</em> in stores (<strong>virtual inventory model</strong>), eliminating markdowns and bloated store footprints, and manufactures on demand.",
          "<strong>Differentiate via fit &amp; experience:</strong> Customers get custom-measured suits starting around <strong>$400</strong> delivered in <strong>4 weeks</strong>, guided by in-store “style guides.”",
          "<strong>Combine physical + digital analytics:</strong> Showrooms boost nearby online sales significantly after year one, while Wi-Fi location and dwell-time analytics continuously refine store operations."
        ],
        takeaway: "Indochino proves a small, digitally enabled “unscaled” firm can beat both luxury tailors on price and mass retailers on fit."
      },
      examTip: "Remember that a <strong>profit pool</strong> maps where industry <em>profits</em> live along the value chain — NOT just where revenues live (Boeing’s move into aircraft maintenance/repair is the classic example)."
    },

    /* ---------------------------------------------------------------- T6 */
    {
      id: "t6", lo: "LO 5-5", short: "Sustainability & Platforms",
      title: "Sustaining Competitive Advantage & Platform Market Strategies",
      summary: `Competitive advantages rarely last forever — rivals imitate winning moves and disruptive shifts can wipe out icons like <strong>BlackBerry</strong> in just a few years. As the <strong>Atlas Door</strong> synthesis shows, truly sustainable advantage requires integrating Chapters 2–5: Five Forces positioning, tightly linked JIT value-chain activities with path dependency and causal ambiguity, deep social capital, and a combination strategy. Today, the most durable combination advantages often emerge in <strong>platform (two-sided) markets</strong> like Amazon, Visa, and Uber — though complementors must guard against platform power, and highly regulated sectors like <strong>healthcare</strong> require specialized platform playbooks.`,
      keyPoints: [
        "<strong>Advantages erode quickly:</strong> <strong>BlackBerry</strong> commanded <strong>20%</strong> global smartphone share in 2009, collapsed to <strong>0.1%</strong> by 2016, and exited phones in 2017. Similarly, Amazon disrupted Barnes &amp; Noble, and Netflix/Hulu disrupted cable TV.",
        "<strong>Atlas Door integrative synthesis (Chapters 2–5):</strong> Sustains advantage by weaving together Five Forces defense (Ch. 2: rapid quality delivery creates buyer value &amp; entry barriers), JIT value-chain integration with <em>path dependency</em> &amp; <em>causal ambiguity</em> (Ch. 3), strong stakeholder <em>social capital</em> &amp; “coming through in the clutch” (Ch. 4), and low-cost + fast-delivery <em>combination strategy</em> (Ch. 5).",
        "<strong>Platform (two-sided) markets:</strong> Intermediaries connecting buyers and sellers (<strong>Visa</strong>, <strong>Amazon</strong>, <strong>Facebook</strong>, <strong>Airbnb</strong>, <strong>Uber</strong>, <strong>Spotify</strong>, <strong>Etsy</strong>) combine <em>differentiation</em> (massive network size &amp; variety) with <em>cost leadership</em> (huge digital scale economies).",
        "<strong>Four keys to Platform success:</strong> (1) <strong>Draw in users</strong> (subsidize the price-sensitive side — <strong>Adobe</strong> gives away PDF Reader and charges for PDF Editor; recruit <strong>“marquee” users</strong> — <strong>YouTube</strong> pays top creators), (2) <strong>Easy/informative interfaces</strong> (<strong>Quicken Loans Rocket Mortgage</strong> &lt;10 min; Uber live ETA; Apple iOS SDK/libraries), (3) <strong>Superior matchmaking via data</strong> (Google ad targeting; <strong>Airbnb</strong> host-renter matching raised conversion <strong>+4%</strong>), and (4) <strong>Sequence growth strategically</strong> (<strong>Uber</strong> targeted taxi-shortage cities &amp; concerts/sports first; <strong>Facebook</strong> &amp; <strong>Spotify</strong> expanded scope to squeeze narrow rivals like X).",
        "<strong>Spotlight 5.5 (Ethics — Dark Side of Platforms):</strong> Platforms give startups instant reach (<strong>Allbirds’</strong> co-founder Joey Zwillinger), but wield huge power: steep nonnegotiable fees (<strong>YouTube 45%</strong> ad cut, <strong>Google Play 30%</strong>, <strong>Etsy 20¢ + 5%</strong> including shipping), strict pricing rules (<strong>Amazon Kindle</strong> penalizes e-books &lt;$2.99 or &gt;$9.99), withholding customer data/direct contact, and entering top third-party sellers’ niches (Amazon).",
        "<strong>Counter-strategies for firms using platforms:</strong> (1) <strong>Platform multihoming</strong> (selling across multiple platforms), (2) <strong>Channel multihoming</strong> (<strong>Allbirds</strong> sells on Walmart.com + its own website + physical stores), and (3) <strong>Direct brand building</strong> (<strong>Patagonia’s</strong> values &amp; <strong>Domino’s</strong> $10K Instagram contest).",
        "<strong>Healthcare platforms (&gt;18% of U.S. economy; 27% global annual growth projected to 2030):</strong> Heavy regulation, face-to-face care, long-term doctor-patient ties, and privacy/liability risks prevent standard “winner-take-all” disruption. Winners apply <strong>3 healthcare adaptations</strong>: (1) <em>Complementor mindset</em> (<strong>Avegen Health</strong> analytics helping hospitals/insurers/Medicare Advantage), (2) <em>Scale for learning</em> not just network effects (<strong>Amalgam Rx</strong> AI predictive analytics for diabetes, hypertension, asthma), and (3) <em>Collaborative governance</em> instead of Apple-style unilateral control (<strong>Kry</strong> in Sweden published antibiotic prescription data matching public clinics)."
      ],
      definitions: [
        { term: "Platform (two-sided market)", def: "A business model acting as a digital or transactional intermediary linking two or more interdependent groups (e.g., buyers and sellers, riders and drivers) whose value grows through network effects." },
        { term: "Marquee users", def: "High-profile, influential platform participants (such as star YouTube creators or top game developers) whose presence attracts massive numbers of users on the other side of the market." },
        { term: "Platform multihoming", def: "Selling or participating across multiple competing platforms simultaneously (e.g., listing on Amazon, Etsy, and Walmart.com) to reduce dependence on any single gatekeeper." },
        { term: "Channel multihoming", def: "Combining third-party platforms with owned direct-to-consumer websites and physical retail stores (e.g., Allbirds) to retain customer relationships and data." }
      ],
      formulas: [
        { name: "Four Keys to Winning a Platform Market", formula: "1. Draw Users (Subsidize + Marquee) → 2. Frictionless Interface → 3. Data Matchmaking → 4. Sequenced Growth & Scope", explain: "Once network effects lock in both sides, a platform achieves both massive differentiation and ultra-low marginal cost." }
      ],
      visual: `
        <div class="exb-box">
          <div class="exb-row">
            <div class="exb-node p"><b>Side A: Buyers / Users</b><small>Attracted by free/low price (subsidy) &amp; huge variety</small></div>
            <div class="exb-arr">⇄</div>
            <div class="exb-node solid"><b>Two-Sided Platform</b><small>Frictionless UX · Data Matchmaking · Network Effects<br/>(Amazon · Uber · Airbnb · YouTube)</small></div>
            <div class="exb-arr">⇄</div>
            <div class="exb-node t"><b>Side B: Sellers / Creators</b><small>Marquee stars &amp; vendors drawn by mass buyer reach</small></div>
          </div>
        </div>
        <p class="caption">Two-Sided Platform Flywheel — Combining Massive Scale (Low Cost) with Network Variety (Differentiation)</p>`,
      tables: [
        { title: "Atlas Door — Integrating Chapters 2–5 for Sustainable Advantage",
          headers: ["Chapter / Lens", "How Atlas Door Built Hard-to-Copy Advantage"],
          rows: [
            ["<strong>Ch. 2 — External / Five Forces</strong>", "Ultra-fast, reliable delivery of custom industrial doors lowers buyer price sensitivity and raises entry barriers"],
            ["<strong>Ch. 3 — Internal / Value Chain &amp; RBV</strong>", "Tightly linked JIT order-entry, manufacturing, and shipping create <em>path dependency</em> and <em>causal ambiguity</em> rivals can’t copy"],
            ["<strong>Ch. 4 — Intellectual &amp; Social Capital</strong>", "Deep stakeholder relationships and a culture of “coming through in the clutch” build trust and tacit coordination"],
            ["<strong>Ch. 5 — Business-Level Strategy</strong>", "Executes a <strong>combination strategy</strong>: low inventory/production cost + industry-leading delivery speed"]
          ] },
        { title: "Platform Power Risks &amp; Complementor Counter-Strategies (Spotlight 5.5)",
          headers: ["Platform Risk / Fee", "Concrete Example", "Seller Counter-Strategy"],
          rows: [
            ["<strong>Steep nonnegotiable fees</strong>", "YouTube (45% ad rev), Google Play (30%), Etsy (20¢ + 5% incl. shipping)", "<strong>Platform multihoming</strong> to diversify fee exposure"],
            ["<strong>Restrictive pricing rules</strong>", "Amazon Kindle royalty penalty on e-books &lt;$2.99 or &gt;$9.99", "<strong>Channel multihoming</strong> (own DTC website + physical stores, like <strong>Allbirds</strong>)"],
            ["<strong>Blocked customer data &amp; cloning</strong>", "Amazon blocking seller-buyer contact &amp; launching rival private labels", "<strong>Independent brand building</strong> (<strong>Patagonia</strong> values; <strong>Domino’s</strong> $10K Instagram contest)"]
          ] },
        { title: "Three Healthcare Platform Adaptations",
          headers: ["Adaptation", "Why Healthcare Is Different", "Real-World Example"],
          rows: [
            ["<strong>1. Complementor mindset</strong>", "Hospitals &amp; insurers are entrenched and regulated — partner rather than attack", "<strong>Avegen Health</strong> (analytics aiding hospitals, insurers &amp; Medicare Advantage)"],
            ["<strong>2. Scale for learning</strong>", "Clinical outcomes require deep AI/patient insights, not mere user count", "<strong>Amalgam Rx</strong> (AI predictive analytics for diabetes, hypertension &amp; asthma)"],
            ["<strong>3. Collaborative governance</strong>", "Apple-style strict control alienates clinicians &amp; regulators; trust requires transparency", "<strong>Kry</strong> (Sweden — published antibiotic data proving parity with public clinics)"]
          ] }
      ],
      example: {
        title: "Applied case: How Airbnb, Adobe &amp; Uber Engineered Two-Sided Platforms",
        context: "Starting a two-sided platform faces a classic chicken-and-egg problem: buyers won’t join without sellers, and sellers won’t join without buyers.",
        steps: [
          "<strong>Subsidize the price-sensitive side (Adobe):</strong> Give PDF Reader away free to build ubiquity so businesses gladly pay for the PDF Editor.",
          "<strong>Sequence initial launch niches (Uber):</strong> Rather than launching everywhere at once, Uber targeted cities with severe taxi shortages and high-spike events (concerts, sports) where riders desperately needed rides.",
          "<strong>Improve matchmaking with data (Airbnb):</strong> Upgrading its host-to-renter matching algorithm lifted booking conversion by <strong>+4%</strong>, reinforcing network effects for both hosts and travelers."
        ],
        takeaway: "Sustainable platform winners solve the chicken-and-egg problem early, remove friction, and continuously compound value through data-driven matchmaking."
      },
      examTip: "Distinguish <strong>platform multihoming</strong> (multiple third-party platforms) from <strong>channel multihoming</strong> (platforms + own website + physical stores like Allbirds), and memorize the 3 healthcare platform principles (<em>Complementor mindset, Scale for learning, Collaborative governance</em>)."
    },

    /* ---------------------------------------------------------------- T7 */
    {
      id: "t7", lo: "LO 5-6", short: "Life Cycle: Intro & Growth",
      title: "Industry Life Cycle: Overview, Introduction & Growth Stages",
      summary: `The <strong>industry life cycle</strong> traces an industry’s evolution through four predictable stages — <strong>introduction</strong>, <strong>growth</strong>, <strong>maturity</strong>, and <strong>decline</strong> — each demanding a distinct generic strategy, primary functional emphasis, and competitive objective. In the <strong>introduction stage</strong>, R&amp;D dominates as pioneers fight to establish product design and market awareness, weighing first-mover advantages against late-mover learning. Once demand surges in the <strong>growth stage</strong>, sales and marketing take center stage to build brand preference (<em>selective demand</em>) and secure repeat purchases before rivals flood the market.`,
      keyPoints: [
        "<strong>Industry life cycle (Exhibit 5.6):</strong> Maps how growth rate, number of segments, intensity of competition, emphasis on product vs. process design, primary functional area, strategic objective, and generic strategy shift across 4 stages.",
        "<strong>Important caveat — cycles are not irreversible:</strong> Industries can <em>rejuvenate</em> after demand shifts or new research (e.g., <strong>Quaker Oats</strong> saw a dramatic sales resurgence after medical studies linked oatmeal to lower cholesterol).",
        "<strong>Introduction stage traits:</strong> Low market growth, very few segments, low competition, <strong>very high emphasis on product design</strong>, low emphasis on process design, primary functional area = <strong>R&amp;D</strong>, overall objective = <strong>increase market awareness</strong>, generic strategy = <strong>Differentiation</strong> (examples: space tourism, self-driving cars).",
        "<strong>First-mover vs. Late-mover trade-off (Intro):</strong> First movers capture lasting brand loyalty and standards (<strong>Coca-Cola</strong>, <strong>Caterpillar</strong>), while smart late movers avoid costly pioneering mistakes and copy proven models (<strong>Target</strong> watched Walmart and Kmart struggle early in e-commerce before refining its own online rollout).",
        "<strong>Growth stage traits:</strong> Very large market growth, expanding segments, increasing competition, high product-design emphasis, low-to-moderate process design, primary functional area = <strong>Sales &amp; Marketing</strong>, objective = <strong>create consumer demand</strong>, generic strategy = <strong>Differentiation</strong> (examples: solar power equipment, VR software).",
        "<strong>Selective demand &amp; repeat purchases (Growth):</strong> Early on, firms benefit from surging <em>aggregate demand</em>; as rivals enter, firms must stimulate <strong>selective demand</strong> (choose <em>our</em> brand) and drive repeat buying. <strong>Alberto-Culver’s Mr. Culver’s Sparklers</strong> (decorative air fresheners) failed because customers kept them permanently as window ornaments and never bought refills!",
        "<strong>Strategic implication:</strong> A winning strategy in Introduction (R&amp;D-heavy experimentation) fails if leaders do not pivot smoothly into Growth (marketing, distribution, and brand building)."
      ],
      definitions: [
        { term: "Industry life cycle", def: "The four-stage progression of an industry over time — introduction, growth, maturity, and decline — that shapes competitive dynamics, generic strategy choices, and functional priorities." },
        { term: "Introduction stage", def: "The initial life-cycle stage where products are unfamiliar to consumers, sales growth is low, product design changes rapidly, R&amp;D is the dominant function, and the goal is building market awareness." },
        { term: "Growth stage", def: "The second life-cycle stage characterized by surging sales, rising entry of competitors, expanding segments, emphasis on sales &amp; marketing, and shifting from aggregate demand to brand-specific selective demand." },
        { term: "Selective demand", def: "Customer demand for a specific firm’s brand rather than the overall product category — critical during the growth stage as competitors enter." },
        { term: "First-mover advantage", def: "Benefits gained by entering a new market first, such as setting technological standards, locking in early distribution, and building lasting brand loyalty (e.g., Coca-Cola, Caterpillar)." }
      ],
      visual: `
        <div class="ilc-wrap">
          <svg class="ilc-svg" viewBox="0 0 680 285" role="img" aria-label="Exhibit 5.6 Industry Life Cycle Curve showing Sales and Profits across Introduction, Growth, Maturity, and Decline">
            <!-- Stage background zones -->
            <rect x="52" y="18" width="132" height="202" class="ilc-zone z1" />
            <rect x="184" y="18" width="166" height="202" class="ilc-zone z2" />
            <rect x="350" y="18" width="174" height="202" class="ilc-zone z3" />
            <rect x="524" y="18" width="136" height="202" class="ilc-zone z4" />
            <!-- Vertical dividers -->
            <line x1="184" y1="18" x2="184" y2="220" class="ilc-div" />
            <line x1="350" y1="18" x2="350" y2="220" class="ilc-div" />
            <line x1="524" y1="18" x2="524" y2="220" class="ilc-div" />
            <!-- Zero profit baseline -->
            <line x1="52" y1="184" x2="660" y2="184" class="ilc-zero" />
            <!-- Axes -->
            <line x1="52" y1="18" x2="52" y2="220" class="ilc-axis" />
            <line x1="52" y1="220" x2="660" y2="220" class="ilc-axis" />
            <!-- Stage Headers -->
            <text x="118" y="36" text-anchor="middle" class="ilc-stage">1. Introduction</text>
            <text x="118" y="51" text-anchor="middle" class="ilc-fn">R&amp;D · Diff</text>
            <text x="267" y="36" text-anchor="middle" class="ilc-stage">2. Growth</text>
            <text x="267" y="51" text-anchor="middle" class="ilc-fn">Sales &amp; Mktg · Diff</text>
            <text x="437" y="36" text-anchor="middle" class="ilc-stage">3. Maturity</text>
            <text x="437" y="51" text-anchor="middle" class="ilc-fn">Production · Cost / Diff</text>
            <text x="592" y="36" text-anchor="middle" class="ilc-stage">4. Decline</text>
            <text x="592" y="51" text-anchor="middle" class="ilc-fn">Gen Mgmt &amp; Fin · Cost/Focus</text>
            <!-- Industry Sales Curve -->
            <path d="M 56 182 C 120 180, 158 168, 195 144 C 245 108, 290 74, 360 66 C 430 58, 485 68, 535 90 C 585 112, 622 140, 654 162" class="ilc-sales" fill="none" />
            <!-- Industry Profits Curve -->
            <path d="M 56 196 C 115 200, 162 192, 204 170 C 258 136, 312 106, 368 104 C 425 102, 478 124, 530 152 C 580 178, 622 192, 654 200" class="ilc-profit" fill="none" />
            <!-- Labels on curves -->
            <text x="436" y="80" text-anchor="middle" class="ilc-lbl sales">Industry Sales</text>
            <text x="378" y="124" text-anchor="middle" class="ilc-lbl profit">Industry Profits</text>
            <text x="114" y="214" text-anchor="middle" class="ilc-sub">Loss / High R&amp;D</text>
            <!-- Axis titles -->
            <text x="20" y="122" text-anchor="middle" transform="rotate(-90 20 122)" class="ilc-axlbl">Sales &amp; Profits ↑</text>
            <text x="356" y="242" text-anchor="middle" class="ilc-axlbl">Time →</text>
            <!-- Legend -->
            <line x1="210" y1="266" x2="242" y2="266" class="ilc-sales" />
            <text x="250" y="270" class="ilc-sub">Industry Unit Sales</text>
            <line x1="392" y1="266" x2="424" y2="266" class="ilc-profit" />
            <text x="432" y="270" class="ilc-sub">Industry Profits (baseline = 0)</text>
          </svg>
        </div>
        <p class="caption">Exhibit 5.6 — The Industry Life Cycle: Sales, Profits, Primary Functions &amp; Generic Strategies Across Stages</p>`,
      tables: [
        { title: "Exhibit 5.6 — Complete Industry Life-Cycle Matrix (All Four Stages)",
          headers: ["Factor", "Introduction", "Growth", "Maturity", "Decline"],
          rows: [
            ["<strong>Generic strategy</strong>", "Differentiation", "Differentiation", "Differentiation &amp; Overall cost leadership", "Overall cost leadership &amp; Focus"],
            ["<strong>Market growth rate</strong>", "Low", "<span class='hi'>Very large</span>", "Low to moderate", "<span class='lo'>Negative</span>"],
            ["<strong>Number of segments</strong>", "Very few", "Some", "Many", "Few"],
            ["<strong>Intensity of competition</strong>", "Low", "Increasing", "<span class='lo'>Very intense</span>", "Changing"],
            ["<strong>Emphasis on product design</strong>", "<span class='hi'>Very high</span>", "High", "Low to moderate", "Low"],
            ["<strong>Emphasis on process design</strong>", "Low", "Low to moderate", "<span class='hi'>High</span>", "Low"],
            ["<strong>Major functional area(s)</strong>", "<strong>R&amp;D</strong>", "<strong>Sales &amp; marketing</strong>", "<strong>Production</strong>", "<strong>General management &amp; finance</strong>"],
            ["<strong>Overall objective</strong>", "Increase market awareness", "Create consumer demand", "Defend market share &amp; extend life cycles", "Consolidate, maintain, harvest, or exit"],
            ["<strong>Example industries</strong>", "Space tourism, self-driving cars", "Solar power equipment, VR software", "Cell phones, autos, athletic shoes", "Cable TV, hard disk drives, taxis"]
          ] }
      ],
      example: {
        title: "Applied case: First-Mover vs. Late-Mover &amp; The Repeat-Purchase Trap",
        context: "Compare how firms navigate the transition from Introduction into Growth.",
        steps: [
          "<strong>Smart late-mover (Target):</strong> Instead of burning capital first in early e-commerce, Target watched early pioneers <strong>Walmart</strong> and <strong>Kmart</strong> make costly fulfillment mistakes — then launched a cleaner, lower-risk digital rollout.",
          "<strong>Growth-stage mistake (Mr. Culver’s Sparklers):</strong> Alberto-Culver launched pretty, crystal-like decorative air fresheners. Initial trial sales surged, but consumers hung them permanently as window decorations instead of replacing them — killing <em>repeat purchases</em> and dooming the product.",
          "<strong>Renewal reminder (Quaker Oats):</strong> Even old industries aren’t locked in decline forever — new clinical evidence on oatmeal’s cholesterol benefits triggered a major new growth wave."
        ],
        takeaway: "In Introduction, decide whether to pioneer or learn from first movers; in Growth, winning requires brand-level <em>selective demand</em> and reliable repeat buying."
      },
      examTip: "Memorize the <strong>Major Functional Area</strong> row of Exhibit 5.6 — it’s a classic multiple-choice favorite: <strong>Intro = R&amp;D → Growth = Sales &amp; Marketing → Maturity = Production → Decline = General Management &amp; Finance</strong>."
    },

    /* ---------------------------------------------------------------- T8 */
    {
      id: "t8", lo: "LO 5-6", short: "Life Cycle: Maturity & Decline",
      title: "Industry Life Cycle: Maturity, Escaping Maturity & Decline Strategies",
      summary: `In the <strong>maturity stage</strong>, growth slows, products standardize, and competition turns fiercely price-driven — pushing firms to emphasize <strong>production efficiency</strong> and both cost leadership and differentiation, or to escape maturity altogether through <strong>reverse positioning</strong> or <strong>breakaway positioning</strong>. Once an industry enters the <strong>decline stage</strong> (negative growth), general management and finance take charge using four classic strategic options: <strong>maintaining</strong>, <strong>harvesting</strong>, <strong>exiting</strong>, or <strong>consolidation</strong>. Even firms holding “old technologies” can often orchestrate a profitable “last gasp” rather than surrendering immediately.`,
      keyPoints: [
        "<strong>Maturity stage traits:</strong> Low-to-moderate growth, many segments, <strong>very intense competition</strong>, shift from product design to <strong>high emphasis on process design</strong>, primary function = <strong>Production</strong>, objective = <strong>defend market share &amp; extend product life cycles</strong> (e.g., cell phones, autos, athletic shoes).",
        "<strong>Intense maturity rivalry:</strong> With few new buyers, growth comes only by stealing rivals’ share — e.g., <strong>AB InBev</strong> (Bud Light) running aggressive attack ads highlighting corn syrup in <strong>MillerCoors’</strong> beers.",
        "<strong>Escaping maturity — Reverse positioning:</strong> Stepping off the costly “augmentation treadmill” (constantly adding bells and whistles) by stripping away sacred category attributes while adding select unexpected augmented features — while <em>staying within the same product category</em>.",
        "<strong>Escaping maturity — Breakaway positioning:</strong> Escaping maturity by redefining the product into a <em>radically different product category</em> — e.g., traditional watches transforming into <strong>smartwatches</strong> (health, communication, and online information devices).",
        "<strong>Decline stage traits:</strong> Negative growth, few segments, changing competition, low product &amp; process design emphasis, primary function = <strong>General Management &amp; Finance</strong>, generic strategies = <strong>Overall Cost Leadership</strong> &amp; <strong>Focus</strong> (examples: cable TV, hard disk drives, taxis).",
        "<strong>Four Decline Strategies:</strong> (1) <strong>Maintaining</strong> (hold product/niche without big new spend — e.g., <strong>fax machines</strong> still used for secure legal &amp; investment documents), (2) <strong>Harvesting</strong> (slash primary &amp; support budgets fast to wring maximum remaining cash), (3) <strong>Exiting</strong> (drop the product/business — must weigh portfolio, brand, and talent repercussions), and (4) <strong>Consolidation</strong> (acquire weakened rivals to gain scale — e.g., <strong>Gannett</strong> owns 200+ dailies / ~25% of U.S. dailies; top 3 chains hold 50% of circulation after 25%+ of U.S. newspapers closed in 2004–2020).",
        "<strong>Profitable “Last Gasp” of Old Technologies</strong> (disposable batteries, bypass surgery, vinyl records): 3 tactics — (1) <em>Retreat to defensible ground</em> (coronary bypass surgery focusing on sicker, higher-risk patients where angioplasty fails), (2) <em>Use the new to improve the old</em> (European railroads adopting discount-airline pricing &amp; booking models), and (3) <em>Improve the price-performance trade-off</em> (<strong>IBM mainframes</strong> adopting low-cost microprocessors + updated banking software)."
      ],
      definitions: [
        { term: "Maturity stage", def: "The third industry life-cycle stage where growth slows to low/moderate, products standardize, rivalry turns intense, process design and production dominate, and firms defend share or extend life cycles." },
        { term: "Reverse positioning", def: "A strategy to escape maturity by stepping off the feature-augmentation treadmill — stripping away sacred industry attributes while adding carefully selected augmented features within the same category." },
        { term: "Breakaway positioning", def: "A strategy to escape maturity by associating a product with a radically different category to redefine how buyers see and use it (e.g., watches → smartwatches as health/communication hubs)." },
        { term: "Decline stage", def: "The fourth industry life-cycle stage marked by negative sales growth, shrinking segments, focus on general management &amp; finance, and strategic choices to maintain, harvest, exit, or consolidate." },
        { term: "Harvesting strategy", def: "A decline-stage strategy that aggressively cuts primary and support activity budgets to maximize short-term cash flow before eventually exiting the industry." },
        { term: "Consolidation strategy", def: "A decline-stage strategy in which a stronger surviving firm acquires smaller or weaker competitors to achieve scale economies and dominate remaining demand (e.g., Gannett in newspapers)." },
        { term: "Maintaining strategy", def: "A decline-stage strategy of keeping a product line running steadily with minimal new investment to serve a loyal remaining niche (e.g., fax machines for secure legal/financial documents)." }
      ],
      formulas: [
        { name: "Reverse vs. Breakaway Positioning", formula: "Reverse = Strip sacred features + add select extras (STAY in category)  |  Breakaway = Jump into a NEW category", explain: "Both break mature price wars, but Breakaway changes the buyer’s mental category completely." }
      ],
      tables: [
        { title: "Four Strategic Options in a Declining Industry",
          headers: ["Strategy", "Core Action", "When It Works Best / Key Risk", "Textbook Example"],
          rows: [
            ["<strong>Maintaining</strong>", "Hold position with minimal new investment", "Stable residual niche values security or legacy compatibility", "<strong>Fax machines</strong> (legal &amp; investment firms)"],
            ["<strong>Harvesting</strong>", "Rapidly cut R&amp;D, marketing, and support budgets to milk cash", "Demand is falling irreversibly; careful not to collapse quality too abruptly", "Legacy consumer products phased out over time"],
            ["<strong>Exiting</strong>", "Divest, liquidate, or drop the product line", "No viable niche or cash flow; watch for brand, customer-portfolio &amp; talent fallout", "Exiting obsolete hardware lines"],
            ["<strong>Consolidation</strong>", "Buy weakened rivals to gain share &amp; scale economies", "Fragmented declining market with loyal remaining buyers", "<strong>Gannett</strong> (200+ dailies / ~25% of U.S. dailies; top 3 = 50% share)"]
          ] },
        { title: "Three Tactics for a Profitable “Last Gasp” of Old Technology",
          headers: ["Tactic", "How It Works", "Textbook Example"],
          rows: [
            ["<strong>1. Retreat to defensible ground</strong>", "Cede easy segments to new tech; dominate high-complexity niches where old tech excels", "<strong>Coronary bypass surgery</strong> focusing on sicker, higher-risk patients vs. angioplasty"],
            ["<strong>2. Use the new to improve the old</strong>", "Borrow the disruptor’s best business-model innovations", "<strong>European trains</strong> adopting discount-airline dynamic pricing &amp; booking"],
            ["<strong>3. Improve price-performance trade-off</strong>", "Upgrade old tech using cheaper modern components and software", "<strong>IBM mainframes</strong> integrating low-cost microprocessors &amp; modern bank software"]
          ] }
      ],
      example: {
        title: "Applied case: Gannett’s Consolidation vs. IBM Mainframes’ “Last Gasp”",
        context: "Both print newspapers and mainframe computers faced severe technological disruption from the internet and distributed computing.",
        steps: [
          "<strong>Consolidation (Gannett):</strong> Between 2004 and 2020, over <strong>25%</strong> of U.S. newspapers shut down. Gannett consolidated distressed local papers — accumulating <strong>200+ dailies</strong> (~25% of U.S. dailies, with the top 3 chains controlling 50% of circulation) to share printing, digital infrastructure, and national ad sales.",
          "<strong>Last Gasp (IBM Mainframes):</strong> Instead of abandoning mainframes when PCs/servers arrived, IBM rebuilt them with <em>low-cost microprocessors</em> and upgraded software — keeping mainframes indispensable for high-security, high-volume bank processing."
        ],
        takeaway: "Decline doesn’t automatically mean immediate death — smart managers consolidate scale, retreat to defensible niches, or upgrade old tech to extend profitability for decades."
      },
      examTip: "Don’t mix up <strong>Reverse positioning</strong> (stays in the same category, strips sacred features) vs. <strong>Breakaway positioning</strong> (jumps into a radically new category like smartwatches). Also know all 4 decline options (Maintain, Harvest, Exit, Consolidate)."
    },

    /* ---------------------------------------------------------------- T9 */
    {
      id: "t9", lo: "LO 5-7", short: "Retrenchment Strategies",
      title: "Retrenchment Strategies: Reversing Declining Performance",
      summary: `When a firm’s performance deteriorates — whether from industry decline, fierce maturity rivalry, or poor strategic execution — managers often need a <strong>retrenchment strategy</strong> (also called a turnaround strategy) to halt losses and restore profitability. Effective retrenchment starts with a brutally honest external and internal diagnosis so leaders fix root causes rather than making blind across-the-board cuts. Based on a landmark study of <strong>260 mature businesses</strong>, successful turnarounds rely on three core approaches: <strong>asset and cost surgery</strong>, <strong>selective product and market pruning</strong>, and <strong>piecemeal productivity improvements</strong>.`,
      keyPoints: [
        "<strong>Purpose of retrenchment:</strong> Reversing declining sales and profits by trimming waste, shedding unprofitable operations, and rebuilding core efficiency before attempting renewed growth.",
        "<strong>Diagnosis comes first:</strong> Managers must conduct both <strong>external analysis</strong> (is the whole industry shrinking or shifting?) and <strong>internal analysis</strong> (where are our costs bloated or products unprofitable?) before cutting.",
        "<strong>Empirical foundation:</strong> Research on <strong>260 mature businesses</strong> identified three primary retrenchment approaches that consistently reverse poor performance.",
        "<strong>Approach 1 — Asset &amp; cost surgery:</strong> Aggressive, rapid financial stabilization — selling or doing sale-leasebacks on idle real estate/equipment, deferring capital expenditures, slashing administrative overhead, trimming excess inventory, accelerating accounts receivable collection, and outsourcing non-core tasks.",
        "<strong>Approach 2 — Selective product &amp; market pruning:</strong> Eliminating low-margin, low-volume SKUs, brands, or customer segments so resources concentrate on high-return winners — e.g., <strong>Coca-Cola in 2020</strong> cut roughly <strong>200 underperforming brands</strong> (which together accounted for only <strong>2% of total sales</strong> and were unprofitable).",
        "<strong>Approach 3 — Piecemeal productivity improvements:</strong> Step-by-step operational upgrades across existing processes — business process reengineering, benchmarking against best-in-class peers, soliciting employee cost-saving ideas, and raising plant/equipment capacity utilization.",
        "<strong>Beware careless cuts:</strong> Retrenchment must preserve core competencies and differentiating attributes (recall Smart Balance’s skimpflation disaster in the opening case — cutting quality in a flagship product is <em>not</em> smart retrenchment)."
      ],
      definitions: [
        { term: "Retrenchment strategy", def: "A turnaround strategy used to reverse declining sales and profits through deliberate cost and asset reductions, selective pruning of weak products/markets, and operational productivity improvements." },
        { term: "Asset and cost surgery", def: "A retrenchment approach focused on rapid financial stabilization by selling idle assets, cutting administrative overhead and inventory, deferring capex, speeding receivables, and outsourcing." },
        { term: "Selective product and market pruning", def: "A retrenchment approach that discontinues unprofitable or marginal products, brands, and customer segments so capital focuses on core winners (e.g., Coca-Cola cutting 200 brands in 2020)." },
        { term: "Piecemeal productivity improvements", def: "A retrenchment approach targeting incremental operational gains via process reengineering, benchmarking, employee cost-reduction ideas, and higher capacity utilization." }
      ],
      formulas: [
        { name: "Three Pillars of Turnaround Retrenchment (260-Firm Study)", formula: "Retrenchment = Asset & Cost Surgery  +  Selective Product/Market Pruning  +  Piecemeal Productivity", explain: "Always preceded by rigorous external + internal diagnosis so cuts target waste, not core strengths." }
      ],
      tables: [
        { title: "Three Approaches to Executing a Retrenchment Strategy (LO 5-7)",
          headers: ["Retrenchment Approach", "Concrete Management Actions", "Primary Goal", "Example"],
          rows: [
            ["<strong>1. Asset &amp; cost surgery</strong>", "Sell/leaseback idle real estate; defer capex; cut admin overhead &amp; inventory; speed up receivables; outsource non-core work", "Stop cash bleeding &amp; shrink fixed cost base fast", "Selling unused warehouses &amp; tightening working capital"],
            ["<strong>2. Selective product &amp; market pruning</strong>", "Drop unprofitable SKUs, weak brands, and marginal geographic/customer segments", "Refocus capital &amp; marketing on high-margin winners", "<strong>Coca-Cola (2020)</strong> cut 200 brands (= only 2% of sales, unprofitable)"],
            ["<strong>3. Piecemeal productivity improvements</strong>", "Process reengineering, benchmarking, frontline employee cost ideas, higher capacity utilization", "Squeeze steady unit-cost &amp; efficiency gains from core ops", "Benchmarking plant utilization &amp; redesigning workflows"]
          ] }
      ],
      example: {
        title: "Applied case: Coca-Cola’s 2020 Selective Brand Pruning",
        context: "Over decades, Coca-Cola accumulated hundreds of regional and niche beverage brands — creating massive supply-chain, marketing, and inventory complexity.",
        steps: [
          "<strong>Diagnose the portfolio:</strong> Internal analysis revealed that roughly <strong>200 smaller brands</strong> generated just <strong>2% of total revenue</strong> while draining management time and losing money.",
          "<strong>Execute selective product pruning:</strong> In 2020, Coca-Cola discontinued ~200 underperforming brands (about half its portfolio count) instead of cutting corners on flagship Coca-Cola’s formula.",
          "<strong>Reinvest in core winners:</strong> Freed manufacturing capacity, shelf space, and marketing dollars flowed straight into high-growth, high-margin global brands."
        ],
        takeaway: "Great retrenchment cuts the deadweight (200 zombie brands = 2% of sales) while fiercely protecting the flagship products customers love."
      },
      examTip: "Be able to name and distinguish all <strong>three retrenchment approaches</strong> from the 260-firm study — and explain why Coca-Cola’s 2020 brand pruning is a textbook example of <em>selective product and market pruning</em>."
    }
  ],

  extraFlashcards: [
    { topic: "t1", front: "Smart Balance / Conagra Opening Case (Mid-2022)", back: "Cut olive oil from 64% to 39% (water became #1 ingredient — “skimpflation”). Sparked >99% 1-star reviews (“yellow water spread”), mocked by Consumer World’s Edgar Dworsky, forced rapid reversal, damaged brand equity." },
    { topic: "t1", front: "Exhibit 5.2 (Miller & Dess, 1993 — 1,789 SBUs): ROI Ranking", back: "1. Differentiation + Cost (35.5% ROI, 15.1% sales growth)\n2. Differentiation (32.9% ROI, 13.5% growth)\n3. Cost Leadership (30.2% ROI, 13.5% growth, 5.5% share gain)\n4. Stuck in the Middle (lowest)" },
    { topic: "t1", front: "Examples of Firms “Stuck in the Middle”", back: "Mid-tier department stores like JCPenney and Macy’s — squeezed between luxury differentiators (Saks Fifth Avenue) and off-price discounters (TJ Maxx, Ross)." },
    { topic: "t2", front: "5 Core Tactics of Overall Cost Leadership", back: "1) Efficient-scale facilities, 2) Experience curve reductions (10–30% per doubling), 3) Tight cost/overhead control, 4) Avoid marginal accounts, 5) Minimize costs across R&D, service, sales, and ads." },
    { topic: "t2", front: "Gordon Bethune’s (Continental Airlines) Cost Parity Quote", back: "“You can make a pizza so cheap nobody will buy it.” — Warns that cost leaders MUST maintain competitive parity on differentiation." },
    { topic: "t2", front: "Nissan (2018–2024) — Cost Leadership Parity Warning", back: "A dated, unappealing vehicle lineup violated differentiation parity, triggering a 46% drop in U.S. sales between 2018 and 2024." },
    { topic: "t2", front: "How Aldi Achieves ~40% Lower Prices", back: "Limited SKU count, mostly private-label brands, compact efficient stores, and shoppers bringing their own bags and bagging groceries themselves." },
    { topic: "t2", front: "Spotlight 5.1: Anduril (Palmer Luckey)", back: "Uses commercial off-the-shelf hardware + AI software to disrupt cost-plus defense: Barracuda cruise missile at $150,000 (1/10th legacy cost), autonomous fighter prototype (beat Boeing/Lockheed), “ghost shark” subs (Australia), drones in Ukraine." },
    { topic: "t2", front: "How Cost Leadership Protects Against Powerful Buyers", back: "Powerful buyers can only bargain prices down to the cost level of the NEXT most efficient producer — leaving the lowest-cost leader still profitable." },
    { topic: "t2", front: "6 Pitfalls of Overall Cost Leadership (Exhibit 5.5)", back: "1) Focus on too few value-chain activities, 2) Rising input costs (China working-age pop −100M+ in 2025–2040), 3) Easy imitation (200+ online brokers), 4) Lack of differentiation parity, 5) Reduced flexibility (Coors Golden brewery), 6) Obsolescence of cost basis (Betterment vs. Schwab/TD Ameritrade)." },
    { topic: "t3", front: "7 Forms of Differentiation + Examples", back: "Prestige/brand (Hotel Monaco, BMW), Quality (Apple, Ruth’s Chris, Michelin), Tech (Martin guitars, North Face), Innovation (Medtronic, Tesla), Features (Cannondale, Ducati), Service (Nordstrom, USAA), Dealer network (Lexus, Caterpillar)." },
    { topic: "t3", front: "Porsche’s Lesson on Cost Parity for Differentiators", back: "Porsche invests heavily in engines and driving performance (core differentiators) while keeping spending modest on non-differentiating areas like radio switches and instrument panels." },
    { topic: "t3", front: "Connected Strategies: Nike & Activision Blizzard", back: "Combine customer-specific + population-level learning: Nike shoe chips coach individual runners & spotted early-COVID walking/hiking shift; Activision Blizzard tunes game difficulty per player & features by demographic." },
    { topic: "t3", front: "Spotlight 5.2: Graphenstone (ESG Differentiation)", back: "Spanish firm (2013) blending natural lime/minerals + graphene to replace plastic paints (58% of ocean microplastics). Durable, low-VOC, Gold Cradle-to-Cradle, $34–$114/gal (vs. $10–$50), 100% annual sales growth." },
    { topic: "t3", front: "6 Pitfalls of Differentiation (Exhibit 5.5)", back: "1) Uniqueness not valued (Gibson Dobro bass), 2) Too much differentiation (Rivian R1T $100K+), 3) Too high a price premium (airlines added Premium Plus), 4) Easily imitated (Cereality $4 cereal bars), 5) Brand dilution (1980s Gucci), 6) Buyer/seller perception gap." },
    { topic: "t4", front: "LinkedIn vs. Facebook — Focus Strategy Power", back: "By focusing narrowly on professionals/recruiters (subscriptions, targeted ads, $9,000/yr recruiter search), LinkedIn earns $1.30 per user-hour vs. Facebook’s 6.2¢." },
    { topic: "t4", front: "Marlin Steel Wire Products (Drew Greenblatt)", back: "Escaped cheap Chinese commodity wire by pivoting to Differentiation Focus: CNC automation + custom antimicrobial restaurant/industrial baskets exported to 36 countries (Forbes “Small Giant”)." },
    { topic: "t4", front: "Spotlight 5.3: Delta 360 (“Secret Status”)", back: "Invite-only ultra-niche tier (est. $70K+/yr spend, higher at Atlanta/Detroit hubs) above Diamond ($28K): proactive rebooking, private check-in, holding doors/seats, Tiffany gifts, Porsche SUV tarmac transfers." },
    { topic: "t4", front: "3 Pitfalls of Focus Strategies (Exhibit 5.5)", back: "1) Erosion of segment cost advantage (Univ. of Phoenix vs. traditional unis online), 2) New entrants & imitation (dot-com niche shakeouts), 3) Becoming too focused (Ace & True Value losing to full-line Lowe’s & Home Depot)." },
    { topic: "t5", front: "4 Approaches to Combination Strategies", back: "1) Automated/flexible mfg & Mass customization (CAD/CAM, 3D printing), 2) Data analytics (Caterpillar tractors), 3) Profit pool mapping (Boeing airline maintenance), 4) Unscaling (Waze, P&G Connect+Develop, Indochino)." },
    { topic: "t5", front: "Spotlight 5.4: Indochino’s Virtual Inventory Model", back: "Custom suits from ~$400 in 4 wks; zero finished suit stock in showrooms; “style guides” lift local online sales after year 1; dwell-time & Wi-Fi location analytics optimize operations." },
    { topic: "t5", front: "Walmart ($648B+ sales in 2024) & Five Forces", back: "Combines IT, logistics, scale, and wide product selection to execute a combination strategy that defends against all five competitive forces simultaneously." },
    { topic: "t5", front: "3 Pitfalls of Combination Strategies", back: "1) Failing both → stuck in the middle (mainline grocers), 2) Underestimating extended value-chain coordination costs, 3) Miscalculating profit pools (bias/politics or neglecting core product quality for downstream warranties/financing)." },
    { topic: "t6", front: "BlackBerry’s Rapid Erosion of Advantage", back: "Held 20% global smartphone share in 2009 → plunged to 0.1% by 2016 → exited phones in 2017. Shows competitive advantage is rarely permanent." },
    { topic: "t6", front: "Atlas Door — Integrative Synthesis (Ch. 2–5)", back: "Ch. 2 (fast quality delivery → Five Forces defense) + Ch. 3 (JIT value-chain integration, path dependency, causal ambiguity) + Ch. 4 (stakeholder social capital) + Ch. 5 (low-cost + fast-delivery combination)." },
    { topic: "t6", front: "4 Keys to Winning a Platform (Two-Sided) Market", back: "1) Draw in users (subsidize price-sensitive side like Adobe Reader; recruit marquee users like YouTube creators), 2) Easy/informative interfaces (Rocket Mortgage <10m, Uber ETA, Apple SDK), 3) Data matchmaking (Airbnb +4% conversion), 4) Sequence growth & scope (Uber cities/events; Facebook/Spotify)." },
    { topic: "t6", front: "Spotlight 5.5: Platform Fees & Seller Counter-Strategies", back: "Fees/control: YouTube 45% ad cut, Google Play 30%, Etsy 20¢ + 5% (incl. shipping), Amazon Kindle <$2.99/>$9.99 penalty & cloning. Counters: Platform multihoming, Channel multihoming (Allbirds), Brand building (Patagonia, Domino’s)." },
    { topic: "t6", front: "3 Healthcare Platform Adaptations", back: "Healthcare (>18% U.S. GDP, 27% global annual growth to 2030): 1) Complementor mindset (Avegen Health), 2) Scale for learning (Amalgam Rx AI for diabetes/hypertension/asthma), 3) Collaborative governance (Kry in Sweden publishing antibiotic data)." },
    { topic: "t7", front: "Industry Life Cycle: Major Functional Area by Stage", back: "Introduction = R&D\nGrowth = Sales & Marketing\nMaturity = Production\nDecline = General Management & Finance" },
    { topic: "t7", front: "Industry Life Cycle: Generic Strategy by Stage", back: "Introduction = Differentiation\nGrowth = Differentiation\nMaturity = Differentiation & Overall Cost Leadership\nDecline = Overall Cost Leadership & Focus" },
    { topic: "t7", front: "Mr. Culver’s Sparklers (Growth Stage Lesson)", back: "Alberto-Culver’s decorative air fresheners had strong initial trial, but buyers kept them permanently as window ornaments — failing to generate repeat purchases required in the Growth stage." },
    { topic: "t7", front: "Quaker Oats — Life-Cycle Renewal Caveat", back: "Proves industry life cycles aren’t irreversible: new medical research linking oatmeal to lower cholesterol rejuvenated a mature/declining staple." },
    { topic: "t8", front: "4 Decline-Stage Strategies", back: "1) Maintaining (fax machines for secure legal/investment docs), 2) Harvesting (slash budgets fast to milk cash), 3) Exiting (drop product, watch portfolio/brand fallout), 4) Consolidation (Gannett owns 200+ / ~25% of U.S. dailies)." },
    { topic: "t8", front: "3 Tactics for a Profitable “Last Gasp” of Old Tech", back: "1) Retreat to defensible ground (bypass surgery for high-risk patients vs. angioplasty), 2) Use new to improve old (European trains copying discount airlines), 3) Improve price-performance (IBM mainframes w/ cheap microprocessors + bank software)." },
    { topic: "t9", front: "Coca-Cola (2020) — Selective Product Pruning", back: "Cut ~200 underperforming brands that together accounted for only 2% of sales and were unprofitable — freeing resources for high-margin core brands." },
    { topic: "t9", front: "On Running’s CloudNeo Subscription (Issue for Debate)", back: "$30/mo closed-loop recyclable shoe (100% single-plastic Pebax Rnew, swap every 3 mos, 20–30% less carbon, all-white dye-free look). Differentiates on sustainability, though less “turbo-boosting” than Nike ZoomX Vaporfly Next%." }
  ],

  quiz: [
    { topic: "t1", q: "A premium food brand quietly replaces expensive olive oil with water as its #1 ingredient (“skimpflation”), triggering a wave of 1-star customer reviews. Which strategic mistake did it commit?", options: ["Pursuing overall cost leadership without achieving scale economies", "Undermining the quality attribute behind its price premium", "Focusing on a customer niche that is too narrow to stay profitable", "Adopting a combination strategy across unrelated product lines"], answer: 1, explain: "Cutting costs on the exact feature buyers pay a premium for destroys differentiation and brand equity (as happened to Smart Balance in 2022)." },
    { topic: "t1", q: "In Porter’s Exhibit 5.1, the two dimensions defining the three generic strategies are:", options: ["Relative market share and stage of the industry life cycle", "Source of competitive advantage and scope of markets served", "Annual R&D intensity and corporate financial leverage ratio", "Degree of global expansion and vertical supply integration"], answer: 1, explain: "Competitive Advantage × Markets Served yields Overall Cost Leadership, Broad Differentiation, Cost Focus, and Differentiation Focus." },
    { topic: "t1", q: "Why can a successful Combination Strategy (achieving BOTH low cost and high differentiation) outperform pure Cost Leadership or pure Differentiation?", options: ["It automatically eliminates rival entry barriers across every segment", "It pairs superior value with low prices via a hard-to-imitate value chain", "It lets the firm avoid major investments in operations and marketing", "It insulates mature firms from changing customer tastes and inflation"], answer: 1, explain: "Combining cost efficiency with differentiation attracts wider demand and builds a more complex, harder-to-imitate advantage (Miller & Dess found combination SBUs earned the highest ROI)." },
    { topic: "t1", q: "Mid-tier department stores like JCPenney and Macy’s — squeezed between Saks Fifth Avenue and TJ Maxx/Ross — are classic examples of being:", options: ["Cost focusers", "Breakaway positioners", "Stuck in the middle", "Platform orchestrators"], answer: 2, explain: "Firms that achieve neither the lowest cost structure nor clear differentiation get “stuck in the middle” with weak performance." },
    { topic: "t2", q: "According to the BCG experience curve (1968), each doubling of cumulative production experience typically reduces unit costs and labor hours by:", options: ["1% to 5%", "10% to 30%", "50% to 75%", "0% unless wages fall"], answer: 1, explain: "Worker learning, simplified designs, and automation cut unit costs and labor hours by 10%–30% per doubling — if kept proprietary." },
    { topic: "t2", q: "Former Continental Airlines CEO Gordon Bethune said, “You can make a pizza so cheap nobody will buy it.” Which concept does this illustrate?", options: ["Diluting a luxury brand through downmarket licensing extensions", "Cost leaders still need competitive parity on differentiation", "Using breakaway positioning to escape a mature product category", "Executing a harvesting strategy in a rapidly declining industry"], answer: 1, explain: "Cutting costs past acceptable quality/value destroys customer demand (as also seen in Nissan’s 46% sales drop)." },
    { topic: "t2", q: "How does overall cost leadership protect a firm against powerful buyers (Porter’s Five Forces)?", options: ["Buyers sign long-term contracts that legally prevent price bargaining", "Buyers can only push prices down to the second-lowest rival’s cost", "Buyers willingly pay premium markups to dominant low-cost producers", "Cost leaders bypass downstream buyers by vertically integrating retail"], answer: 1, explain: "Even powerful buyers can only bargain prices down to the second-most-efficient rival’s level, leaving the lowest-cost leader profitable." },
    { topic: "t2", q: "A defense startup uses commercial off-the-shelf hardware paired with proprietary AI software to build cruise missiles at one-tenth the cost of legacy contractors. Which business-level strategy does this best illustrate?", options: ["Overall cost leadership via simplified inputs and software", "Differentiation focus aimed exclusively at high-budget buyers", "Harvesting cash flow in a slowly declining defense industry", "Brand dilution caused by licensing core hardware components"], answer: 0, explain: "Using off-the-shelf components and software innovation to slash unit cost dramatically is a modern overall cost-leadership play (e.g., Anduril)." },
    { topic: "t2", q: "Coors’ giant single brewery in Golden, Colorado struggled to brew small craft-beer batches, forcing Coors to buy craft brewers. Which cost-leadership pitfall is this?", options: ["Rising input costs", "Reduced flexibility", "Brand dilution", "Uniqueness not valuable"], answer: 1, explain: "Huge dedicated efficient-scale plants lock in rigid processes and reduce flexibility when buyer tastes shift." },
    { topic: "t2", q: "Betterment’s robo-advisors undercutting Charles Schwab and TD Ameritrade illustrates which cost-leadership pitfall?", options: ["Obsolescence of the cost-advantage basis", "Over-differentiation beyond buyer needs", "Inability to neutralize supplier power", "Excessive selective pruning of segments"], answer: 0, explain: "New technology (automated robo-advising) rendered incumbents’ older cost basis obsolete." },
    { topic: "t3", q: "Why does Porsche spend heavily on engines and driving dynamics while spending much less on radio switches and instrument panels?", options: ["To execute a harvesting strategy across older sports-car lines", "To keep non-differentiating costs low so premiums exceed costs", "To shift from differentiation into an overall cost-leadership model", "Because tier-one auto suppliers refuse to sell premium electronics"], answer: 1, explain: "Differentiators must trim costs in areas customers don’t prize so total differentiation costs don’t wipe out the price premium." },
    { topic: "t3", q: "Nike embedding chips in shoes for personal workout coaching while spotting an early-COVID shift toward walking/hiking exemplifies:", options: ["Asset and cost surgery during a downturn", "Connected strategies using real-time data", "Narrow cost focus in athletic footgear", "Reverse positioning in mature apparel"], answer: 1, explain: "Connected strategies turn continuous digital usage data into both personalized value and population-level insights." },
    { topic: "t3", q: "A paint manufacturer blends natural minerals with graphene to create a durable, plastic-free, low-carbon paint and charges double the price of conventional paint while doubling sales yearly. Which strategy is this?", options: ["Overall cost leadership using low-cost mineral fillers", "Differentiation built on sustainability and innovation", "Cost focus aimed at budget-conscious commercial painters", "Consolidation of struggling regional paint producers"], answer: 1, explain: "Charging a healthy price premium for unique, valued environmental and technical benefits is a classic differentiation strategy (e.g., Graphenstone)." },
    { topic: "t3", q: "Which differentiation pitfall did 1980s Gucci fall into when it licensed its logo onto inexpensive canvas goods in department stores?", options: ["Uniqueness that buyers do not value enough", "Brand dilution from product-line extensions", "Reduced manufacturing flexibility in plants", "Erosion of a narrow segment’s cost advantage"], answer: 1, explain: "Overextending a luxury name into downmarket items eroded Gucci’s prestige and hurt high-margin luxury sales." },
    { topic: "t3", q: "Bluegrass musicians ignored Gibson’s unique Dobro acoustic bass guitar because they preferred upright bass with a microphone. Which pitfall is this?", options: ["Setting an excessive price premium", "Uniqueness not valuable to buyers", "Differentiation too easily imitated", "Rising raw material and labor costs"], answer: 1, explain: "Being different creates zero advantage unless customers actually value that uniqueness." },
    { topic: "t3", q: "Cereality’s $4 cereal bars were rapidly copied by Cereal Cabinet, Cereal Bowl, and Bowls: A Cereal Joint. This illustrates:", options: ["Obsolescence of the firm’s cost basis", "Differentiation too easily imitated", "Over-differentiation beyond customer needs", "Brand dilution via downmarket licensing"], answer: 1, explain: "Without protective barriers (patents, causal ambiguity, scale), rivals copy novel concepts immediately." },
    { topic: "t4", q: "Why does LinkedIn earn roughly $1.30 per user-hour compared to Facebook’s 6.2¢?", options: ["Running higher-volume video advertisements to younger teens", "Differentiation focus on a lucrative professional niche", "Maintaining lower cloud server and content-moderation costs", "Operating in a growing segment while Facebook is declining"], answer: 1, explain: "Focusing on high-willingness-to-pay professionals and corporate recruiters yields over 20× higher revenue per user-hour." },
    { topic: "t4", q: "Delta’s invite-only “Delta 360” tier (est. $70K+/yr flyers, Porsche SUV tarmac transfers, proactive rebooking) is an example of:", options: ["Cost focus serving price-sensitive leisure routes", "Differentiation focus on ultra-high-value flyers", "Harvesting cash from legacy international routes", "Reverse positioning by stripping out core perks"], answer: 1, explain: "Delta tailors extraordinary service specifically to its narrowest, most lucrative flyer segment to lock in loyalty." },
    { topic: "t4", q: "Ace Hardware and True Value losing shoppers to full-line big-box chains Lowe’s and Home Depot illustrates which focus pitfall?", options: ["Becoming too focused to meet broad buyer needs", "Rising overseas manufacturing and shipping costs", "Charging a price premium that exceeds perceived value", "Miscalculating downstream service profit pools"], answer: 0, explain: "When customers prefer broad one-stop selection, an overly narrow focuser loses traffic to full-line rivals." },
    { topic: "t5", q: "Boeing expanding from aircraft manufacturing into higher-margin airline maintenance and repair is an example of:", options: ["Virtual unscaling", "Exploiting a profit pool", "Reverse market positioning", "Asset and cost surgery"], answer: 1, explain: "A profit pool maps where total industry profits sit across the value chain — often richer in downstream service/maintenance than manufacturing." },
    { topic: "t5", q: "A custom-suit retailer keeps zero finished suits in its showrooms, takes measurements in person, and manufactures each suit to order so it can offer tailored fit at roughly $400. Which combination-strategy approach is this?", options: ["Mass-producing standard garment sizes stored across giant regional warehouses", "An unscaled virtual inventory model enabling low-cost tailoring", "Harvesting a mature retail brand by cutting showroom staffing", "Consolidating struggling bespoke tailors to boost buying power"], answer: 1, explain: "Eliminating finished-goods store stock and markdowns while offering made-to-order fit combines differentiation with low cost (e.g., Indochino)." },
    { topic: "t5", q: "Which of the following is a key pitfall when trying to exploit a profit pool in a combination strategy?", options: ["Building excessive customer loyalty in the core business", "Biased pool estimates or neglecting core product quality", "Underspending on national mass-market brand advertising", "Competing inside a rapidly expanding growth-stage market"], answer: 1, explain: "Functional bias can “fudge” profit-pool numbers, and starving the core product ruins the very foundation that generates downstream profit." },
    { topic: "t6", q: "In the Atlas Door synthesis, which Chapter 3 concepts explain why rivals cannot easily copy Atlas Door’s JIT value chain?", options: ["Experience-curve economies and targeted ingredient skimpflation", "Path dependency and causal ambiguity across linked activities", "Reverse positioning and breakaway category redefinition", "Harvesting cash flow and exiting marginal industrial lines"], answer: 1, explain: "Tightly interwoven order-entry, manufacturing, and shipping activities create path dependency and causal ambiguity." },
    { topic: "t6", q: "Adobe giving away PDF Reader for free while charging for PDF Editor illustrates which platform strategy?", options: ["Subsidizing one side of a two-sided market", "Channel multihoming across third-party stores", "Breakaway positioning into adjacent software", "Selective pruning of low-margin enterprise apps"], answer: 0, explain: "Subsidizing one side builds mass adoption, making the platform highly valuable to paying users on the other side." },
    { topic: "t6", q: "Allbirds selling shoes via Walmart.com, its own DTC website, AND physical stores (Spotlight 5.5) is an example of:", options: ["Exclusive reliance on third-party marketplaces", "Channel multihoming to curb platform power", "Industry consolidation across footwear retail", "Harvesting physical stores ahead of a web exit"], answer: 1, explain: "Channel multihoming pairs third-party platforms with owned online and physical channels to protect brand equity and customer data." },
    { topic: "t6", q: "Swedish digital health platform Kry published its antibiotic prescription data to prove parity with public clinics. Which healthcare platform principle is this?", options: ["Apple-style unilateral control", "Collaborative governance", "Cost focus", "Skimpflation"], answer: 1, explain: "Highly regulated healthcare requires transparent, collaborative governance with clinicians and regulators rather than unilateral platform rules." },
    { topic: "t7", q: "In Exhibit 5.6, which functional area is MOST critical during the Introduction stage, and which takes over in the Growth stage?", options: ["Production → Finance", "R&D → Sales & Marketing", "Sales & Marketing → R&D", "General Management → Production"], answer: 1, explain: "Introduction prioritizes R&D (product design & awareness); Growth shifts to Sales & Marketing (creating selective consumer demand)." },
    { topic: "t7", q: "Why did Alberto-Culver’s “Mr. Culver’s Sparklers” air fresheners fail during the Growth stage?", options: ["Initial consumer awareness and trial stayed near zero", "Buyers kept them as decor rather than repurchasing", "Retail prices exceeded $100 per decorative unit", "Federal environmental bans outlawed home fragrances"], answer: 1, explain: "Sustaining growth requires repeat buying and selective demand — not just one-time novelty trials." },
    { topic: "t8", q: "Smartwatches shifting timepieces into health, communication, and online information devices is the textbook example of:", options: ["Reverse positioning", "Breakaway positioning", "Harvesting strategy", "Asset and cost surgery"], answer: 1, explain: "Breakaway positioning escapes maturity by moving a product into a radically different category (unlike reverse positioning, which stays in the same category)." },
    { topic: "t8", q: "Gannett acquiring weakened newspapers until it owned 200+ dailies (~25% of U.S. dailies) exemplifies which decline-stage strategy?", options: ["Maintaining position", "Harvesting cash flow", "Exiting immediately", "Consolidation"], answer: 3, explain: "Consolidation buys struggling competitors in a declining industry to gain scale economies and share of remaining demand." },
    { topic: "t8", q: "IBM revitalizing mainframes with low-cost microprocessors and updated banking software exemplifies which “last gasp” tactic?", options: ["Improve price-performance trade-off", "Retreat to a defensible market niche", "Exit the legacy segment immediately", "Dilute the brand via licensing deals"], answer: 0, explain: "Upgrading legacy tech with cheaper modern components and software dramatically improves its price-performance ratio." },
    { topic: "t9", q: "Coca-Cola discontinuing ~200 underperforming brands in 2020 (representing just 2% of sales and unprofitable) is a prime example of:", options: ["Asset and cost surgery", "Selective product and market pruning", "Piecemeal productivity improvements", "Breakaway positioning"], answer: 1, explain: "Selective product and market pruning drops marginal, unprofitable brands/segments to focus resources on core winners." }
  ],

  exercises: [
    {
      id: "ex-ch5-gen", type: "drill", title: "Generic Strategy Classifier (Exhibit 5.1)",
      intro: "Classify each company or scenario into its exact business-level position.",
      options: ["Overall Cost Leadership", "Broad Differentiation", "Cost Focus", "Differentiation Focus", "Combination Strategy", "Stuck in the Middle"],
      items: [
        { text: "<strong>Aldi</strong> — narrow SKU count, private labels, small stores, BYO bags, prices ~40% below rivals", answer: "Overall Cost Leadership" },
        { text: "<strong>Graphenstone</strong> — plastic-free lime + graphene paint at $34–$114/gal with 100% annual sales growth", answer: "Broad Differentiation" },
        { text: "<strong>LinkedIn</strong> — targeting professionals &amp; recruiters ($1.30/user-hour vs. Facebook’s 6.2¢)", answer: "Differentiation Focus" },
        { text: "<strong>JCPenney &amp; Macy’s</strong> — squeezed between Saks Fifth Avenue upmarket and TJ Maxx/Ross downmarket", answer: "Stuck in the Middle" },
        { text: "<strong>Walmart</strong> ($648B+ sales) — IT, logistics, wide selection, and everyday low prices across all five forces", answer: "Combination Strategy" },
        { text: "<strong>Marlin Steel</strong> — custom CNC-engineered antimicrobial wire baskets for specialized industrial/restaurant buyers in 36 countries", answer: "Differentiation Focus" },
        { text: "<strong>Anduril</strong> — off-the-shelf hardware + AI software cutting cruise-missile cost by 90% ($150K Barracuda)", answer: "Overall Cost Leadership" },
        { text: "<strong>Indochino</strong> — custom-tailored suits from ~$400 using a zero-stock virtual inventory model", answer: "Combination Strategy" },
        { text: "<strong>Delta 360</strong> — invite-only $70K+/yr tier with Porsche tarmac transfers and proactive rebooking", answer: "Differentiation Focus" },
        { text: "A bare-bones regional carrier exploiting unique local airport cost advantages for one small corridor", answer: "Cost Focus" }
      ]
    },
    {
      id: "ex-ch5-pit", type: "drill", title: "Strategic Pitfalls Diagnostic (Exhibit 5.5)",
      intro: "Identify which generic strategy’s pitfall is illustrated in each failure case.",
      options: ["Cost Leadership Pitfall", "Differentiation Pitfall", "Focus Pitfall", "Combination Pitfall"],
      items: [
        { text: "<strong>Coors’</strong> massive Golden, CO brewery couldn’t brew small craft-beer batches (reduced flexibility)", answer: "Cost Leadership Pitfall" },
        { text: "<strong>1980s Gucci</strong> licensed cheap canvas items to department stores, diluting luxury brand equity", answer: "Differentiation Pitfall" },
        { text: "<strong>Ace Hardware &amp; True Value</strong> lost shoppers to full-line <strong>Lowe’s</strong> and <strong>Home Depot</strong> (too focused)", answer: "Focus Pitfall" },
        { text: "<strong>Rivian’s R1T</strong> truck crossed $100,000+, pricing out buyers (too much differentiation)", answer: "Differentiation Pitfall" },
        { text: "<strong>Betterment</strong> robo-advisors undercut Schwab &amp; TD Ameritrade (obsolescence of cost basis)", answer: "Cost Leadership Pitfall" },
        { text: "<strong>University of Phoenix</strong> lost its online-learning edge as traditional universities moved online", answer: "Focus Pitfall" },
        { text: "<strong>Cereality’s</strong> $4 cereal bars were immediately cloned by Cereal Cabinet &amp; Cereal Bowl", answer: "Differentiation Pitfall" },
        { text: "A manufacturer chased downstream financing profits while letting core product quality decay (profit-pool miscalculation)", answer: "Combination Pitfall" },
        { text: "<strong>Nissan’s</strong> dated lineup caused a 46% sales plunge (lack of parity on differentiation)", answer: "Cost Leadership Pitfall" },
        { text: "<strong>Gibson Dobro</strong> acoustic bass guitar ignored by bluegrass players (uniqueness not valuable)", answer: "Differentiation Pitfall" }
      ]
    },
    {
      id: "ex-ch5-comb", type: "drill", title: "Combination & Platform Tactics Matcher",
      intro: "Match each real-world tactic to the exact concept from LO 5-4 and LO 5-5.",
      options: ["Mass Customization", "Data Analytics", "Profit Pool", "Unscaling", "Platform Growth / Subsidization", "Multihoming"],
      items: [
        { text: "<strong>Caterpillar</strong> analyzing tractor field-usage telemetry to sharpen R&amp;D at lower cost", answer: "Data Analytics" },
        { text: "<strong>Boeing</strong> pushing beyond plane sales into higher-margin airline maintenance and repair", answer: "Profit Pool" },
        { text: "<strong>Adobe</strong> offering PDF Reader free while charging businesses for PDF Editor", answer: "Platform Growth / Subsidization" },
        { text: "<strong>Waze</strong> combining crowdsourced user traffic reports with AI routing — and <strong>P&amp;G Connect + Develop</strong>", answer: "Unscaling" },
        { text: "<strong>Allbirds</strong> selling via Walmart.com, its own DTC website, and physical retail stores", answer: "Multihoming" },
        { text: "Using CAD/CAM, robotics, and 3D printing to tailor individual items at near-mass-production costs", answer: "Mass Customization" },
        { text: "<strong>YouTube</strong> paying marquee creators &amp; <strong>Uber</strong> launching first in taxi-shortage cities and concerts", answer: "Platform Growth / Subsidization" },
        { text: "<strong>Airbnb</strong> improving host-renter matching algorithms to boost conversion by +4%", answer: "Platform Growth / Subsidization", explain: "Data-driven matchmaking is Key #3 of platform strategy." }
      ]
    },
    {
      id: "ex-ch5-ilc", type: "drill", title: "Industry Life-Cycle Stage Classifier (Exhibit 5.6)",
      intro: "Match each industry clue or strategic priority to its Industry Life-Cycle stage.",
      options: ["Introduction", "Growth", "Maturity", "Decline"],
      items: [
        { text: "Primary functional area is <strong>R&amp;D</strong>; very high product-design emphasis; space tourism &amp; self-driving cars", answer: "Introduction" },
        { text: "Primary functional area is <strong>Sales &amp; Marketing</strong>; shifting from aggregate to <em>selective demand</em>; solar &amp; VR software", answer: "Growth" },
        { text: "Primary functional area is <strong>Production</strong>; high process-design emphasis; AB InBev vs. MillerCoors attack ads", answer: "Maturity" },
        { text: "Primary functional area is <strong>General Management &amp; Finance</strong>; negative growth; cable TV, hard drives, taxis", answer: "Decline" },
        { text: "Weighing first-mover (Coca-Cola) vs. late-mover (Target e-commerce) entry; goal is market awareness", answer: "Introduction" },
        { text: "Repeat purchases become essential (why Alberto-Culver’s Mr. Culver’s Sparklers failed)", answer: "Growth" },
        { text: "Escaping intense rivalry via <strong>reverse positioning</strong> or <strong>breakaway positioning</strong> (smartwatches)", answer: "Maturity" },
        { text: "Generic strategies narrow to <strong>Overall Cost Leadership</strong> and <strong>Focus</strong>; objective is consolidate, maintain, harvest, or exit", answer: "Decline" }
      ]
    },
    {
      id: "ex-ch5-ret", type: "drill", title: "Decline & Retrenchment Strategy Sorter (LO 5-6 & 5-7)",
      intro: "Classify each action as a specific <strong>Decline Strategy</strong> or <strong>Retrenchment Approach</strong>.",
      options: ["Maintaining", "Harvesting", "Consolidation", "Asset & Cost Surgery", "Selective Product/Market Pruning", "Piecemeal Productivity"],
      items: [
        { text: "Keeping <strong>fax machines</strong> running with minimal new investment for secure legal &amp; investment documents", answer: "Maintaining" },
        { text: "Rapidly slashing primary and support budgets to wring maximum cash before closing down a line", answer: "Harvesting" },
        { text: "<strong>Gannett</strong> acquiring struggling dailies until it owned 200+ (~25% of U.S. dailies)", answer: "Consolidation" },
        { text: "Selling idle real estate, deferring capex, speeding up receivables, and cutting admin overhead", answer: "Asset & Cost Surgery" },
        { text: "<strong>Coca-Cola (2020)</strong> discontinuing ~200 unprofitable brands that made up only 2% of sales", answer: "Selective Product/Market Pruning" },
        { text: "Benchmarking best practices, process reengineering, soliciting employee cost ideas, and boosting plant utilization", answer: "Piecemeal Productivity" }
      ]
    },
    {
      id: "ex-ch5-debate", type: "case", title: "Issue for Debate: On Running’s CloudNeo Subscription Shoe",
      scenario: `<p>Swiss running brand <strong>On Running</strong> launched the <strong>Cyclon / CloudNeo</strong> subscription program: runners pay <strong>$30/month</strong> to lease a running shoe and swap it for a fresh pair every <strong>3 months</strong>. Made 100% from a single recyclable bio-based plastic (<strong>Pebax Rnew</strong>), returned shoes are ground up into new shoes in a closed-loop circular model — cutting carbon emissions by <strong>20%–30%</strong>. To keep recycling pure, the shoes come strictly in an <strong>all-white, Spartan, dye-free</strong> look. Reviewers praise the ride, though note it lacks the “turbo-boosting” speed of super-shoes like the <strong>Nike ZoomX Vaporfly Next%</strong>.</p>`,
      questions: [
        { q: "1. Which generic strategy is On Running pursuing with CloudNeo — and how does it compare to Graphenstone (Spotlight 5.2)?", model: "On Running is pursuing a <strong>Differentiation Focus</strong> strategy (targeting eco-conscious, high-mileage runners who replace shoes frequently and value closed-loop circularity). Like <strong>Graphenstone</strong>, it turns ESG/sustainability into a genuine product differentiator — though On goes further by innovating the <em>business model</em> (subscription leasing rather than one-off ownership)." },
        { q: "2. What differentiation pitfalls (Exhibit 5.5) threaten CloudNeo’s long-term success?", model: "Three pitfalls stand out: (1) <strong>Too high a price premium</strong> ($30/month = $360/year — steep for casual runners who buy one $150 pair a year); (2) <strong>Uniqueness vs. core performance trade-off</strong> (all-white Spartan look limits style appeal, and less “turbo-boosting” speed than Nike’s Vaporfly Next% risks failing competitive parity for elite racers); and (3) <strong>Easy imitation</strong> if Nike or Adidas launch recyclable subscriptions at scale." },
        { q: "3. Does a subscription shoe make strategic sense in a mature athletic-shoe industry?", model: "Yes, as an attempt to <strong>escape maturity</strong> (similar to <em>breakaway positioning</em> — reframing shoes from disposable goods into a circular mobility service). It locks in recurring revenue and high switching costs, <em>provided</em> On focuses strictly on dedicated frequent runners who burn through 3–4 pairs/year and value eco-impact over color variety." }
      ]
    },
    {
      id: "ex-ch5-case2", type: "case", title: "Applied Case: Smart Balance’s Skimpflation vs. Platform Seller Defense",
      scenario: `<p>Consider two modern strategic dilemmas from Chapter 5: (A) <strong>Conagra Brands</strong> facing ingredient inflation on its premium <em>Smart Balance</em> olive-oil spread, and (B) a fast-growing DTC consumer brand like <strong>Allbirds</strong> deciding how heavily to rely on <em>Amazon</em>, <em>Etsy</em>, or <em>YouTube</em> for distribution.</p>`,
      questions: [
        { q: "1. Instead of cutting olive oil from 64% to 39% (“skimpflation”), how should Conagra have protected Smart Balance’s margins using Chapter 5 principles?", model: "1) Maintain <strong>differentiation integrity</strong> (never cut the core attribute buyers pay for); 2) Seek <strong>cost parity</strong> in <em>non-differentiating</em> value-chain activities (packaging efficiency, logistics, overhead — like Porsche saving on radio switches); 3) If inflation still outstrips savings, implement a transparent modest price increase or launch a clearly labeled value sub-brand rather than secretly degrading the flagship product." },
        { q: "2. Using Spotlight 5.5, what risks does Allbirds face on big digital platforms, and how does it protect itself?", model: "<strong>Risks:</strong> Steep nonnegotiable fees (YouTube 45%, Google Play 30%, Etsy 20¢+5%), restrictive pricing rules (Amazon Kindle), blocked customer data/contact, and platform private-label cloning. <strong>Defense:</strong> Combine <strong>platform multihoming</strong>, <strong>channel multihoming</strong> (selling on Walmart.com + its own DTC site + physical stores), and direct <strong>brand building</strong> (like Patagonia or Domino’s) so no single platform can hold margins hostage." }
      ]
    },
    {
      id: "ex-ch5-review", type: "case", title: "Summary Review Questions (All 7 from the Textbook)",
      scenario: "<p>Write or outline your answer to each end-of-chapter review question before revealing the model answer.</p>",
      questions: [
        { q: "1. Explain why the concept of competitive advantage is central to the study of strategic management.", model: "Strategic management seeks to explain why some firms consistently outperform others. A firm achieves <strong>competitive advantage</strong> when it creates more economic value than rivals — either by operating at lower cost or delivering superior perceived value. Without a sustainable competitive advantage, rivalry erodes profits down to (or below) average returns." },
        { q: "2. Briefly describe the three generic strategies—overall cost leadership, differentiation, and focus.", model: "<strong>Overall cost leadership</strong> achieves the lowest industry cost across a broad market through scale, experience-curve learning, and tight value-chain cost control (while maintaining differentiation parity). <strong>Differentiation</strong> creates products/services perceived industrywide as unique (brand, quality, tech, service, features) to earn price premiums and loyalty (with cost parity elsewhere). <strong>Focus</strong> targets a narrow buyer group, product segment, or geography via either <em>cost focus</em> or <em>differentiation focus</em>." },
        { q: "3. Explain the relationship between the three generic strategies and the five forces that determine the average profitability within an industry.", model: "<strong>Cost leadership</strong> survives price wars, caps buyer bargaining at the next most efficient rival’s cost, absorbs supplier hikes, and deters entrants/substitutes via low prices. <strong>Differentiation</strong> builds brand loyalty that lowers price sensitivity, raises switching costs/entry barriers, gives margins + prestige against suppliers, and blunts substitutes. <strong>Focus</strong> insulates a firm inside a tailored niche that broad rivals neglect, creating strong niche loyalty and barriers." },
        { q: "4. What are some of the ways in which a firm can attain a successful retrenchment strategy?", model: "After rigorous external and internal diagnosis, firms combine three approaches (from the 260-firm study): (1) <strong>Asset &amp; cost surgery</strong> (sell/leaseback idle real estate, defer capex, cut overhead &amp; inventory, speed receivables, outsource), (2) <strong>Selective product &amp; market pruning</strong> (drop unprofitable SKUs/brands — e.g., Coca-Cola cutting 200 brands = 2% of sales), and (3) <strong>Piecemeal productivity improvements</strong> (reengineering, benchmarking, employee cost ideas, higher capacity utilization)." },
        { q: "5. Describe some of the pitfalls associated with each of the three generic strategies.", model: "<strong>Cost leadership (6):</strong> focusing on too few value-chain activities, rising input costs (China workforce drop), easy imitation (200+ online brokers), failing differentiation parity (Nissan), reduced flexibility (Coors), and cost-basis obsolescence (Betterment). <strong>Differentiation (6):</strong> unvalued uniqueness (Gibson Dobro), over-differentiation (Rivian R1T $100K+), excessive price premium (airlines), easy imitation (Cereality), brand dilution (1980s Gucci), and buyer/seller perception gaps. <strong>Focus (3):</strong> segment cost erosion (Univ. of Phoenix), niche entrants/imitation (dot-coms), and becoming too focused (Ace/True Value vs. Home Depot/Lowe’s)." },
        { q: "6. Can firms combine the generic strategies of overall cost leadership and differentiation? Why or why not?", model: "<strong>Yes</strong> — and Exhibit 5.2 (Miller &amp; Dess, 1993) shows combination firms earn the highest ROI (<strong>35.5%</strong>) and sales growth (<strong>15.1%</strong>). Quality and low cost can be <em>additive</em> (less rework/warranty waste), and firms achieve integration via <strong>mass customization</strong>, <strong>data analytics</strong> (Caterpillar), <strong>profit pools</strong> (Boeing), and <strong>unscaling</strong> (Indochino, Waze, P&amp;G) — as well as Walmart’s integrated IT/logistics. However, poor execution risks ending up <em>stuck in the middle</em>, high coordination costs, or miscalculated profit pools." },
        { q: "7. Explain why the industry life-cycle concept is an important factor in determining a firm’s business-level strategy.", model: "Competitive dynamics, growth rates, and customer needs change dramatically across <strong>Introduction</strong>, <strong>Growth</strong>, <strong>Maturity</strong>, and <strong>Decline</strong> (Exhibit 5.6). Managers must realign their generic strategy (Diff → Diff → Diff/Cost → Cost/Focus), functional priority (<strong>R&amp;D → Sales &amp; Marketing → Production → General Management &amp; Finance</strong>), and tactics (first/late-mover, selective demand, reverse/breakaway positioning, or maintain/harvest/exit/consolidate) as the industry evolves." }
      ]
    }
  ],

  careerTips: [
    { title: "Know your employer’s generic strategy before pitching ideas", text: "A brilliant proposal that adds high cost to a cost leader (or cheapens quality at a differentiator like Smart Balance) will fail. Align your work directly with whether your firm wins on low cost, uniqueness, focus, or combination." },
    { title: "Match your skills to your industry’s life-cycle stage", text: "In Introduction industries, R&amp;D and product-building roles lead; in Growth, sales &amp; marketing surge; in Maturity, operations/production efficiency dominates; in Decline, finance and turnaround skills are prized." },
    { title: "Look for hidden profit pools in your industry", text: "Don’t just follow headline revenue — map where the highest margins sit along the value chain (like Boeing shifting into maintenance/repair) to spot faster-growing departments and business units." },
    { title: "Avoid single-platform career or business dependence", text: "Just as smart firms use platform and channel multihoming (Allbirds), build transferable skills and an independent professional brand (e.g., via LinkedIn) rather than relying solely on one proprietary platform or employer." }
  ]
});
