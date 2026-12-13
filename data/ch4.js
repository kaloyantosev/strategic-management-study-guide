/* Chapter 4 — Recognizing a Firm’s Intellectual Assets: Moving Beyond a Firm’s Tangible Resources
   Source: Dess et al., Strategic Management: Text & Cases (McGraw Hill) */
window.STUDY_CHAPTERS = window.STUDY_CHAPTERS || [];
window.STUDY_CHAPTERS.push({
  id: "ch4",
  number: 4,
  title: "Recognizing a Firm’s Intellectual Assets",
  tagline: "In the knowledge economy, wealth comes from human capital, social capital, technology, protected IP, and dynamic capabilities — not just physical factories.",

  objectives: [
    { code: "LO 4-1", text: "Explain why the management of knowledge professionals and knowledge itself is so critical in today’s organizations.", topics: ["t1"] },
    { code: "LO 4-2", text: "Understand the importance of recognizing the interdependence of attracting, developing, and retaining human capital.", topics: ["t2", "t3", "t4"] },
    { code: "LO 4-3", text: "Describe the key role of social capital in leveraging human capital within and across the firm.", topics: ["t5"] },
    { code: "LO 4-4", text: "Explain the importance of social networks in knowledge management and in promoting career success.", topics: ["t6"] },
    { code: "LO 4-5", text: "Describe the vital role of technology in leveraging knowledge and human capital.", topics: ["t7"] },
    { code: "LO 4-6", text: "Explain why “virtual” teams are critical in combining and leveraging knowledge in organizations and how they can be made more effective.", topics: ["t8"] },
    { code: "LO 4-7", text: "Identify the challenge of protecting intellectual property and the importance of a firm’s dynamic capabilities.", topics: ["t9", "t10"] }
  ],

  bigPicture: `
    <p>Chapter 4 goes deeper inside the firm into its <strong>intellectual assets</strong>. In today’s knowledge economy, simply owning top talent isn’t enough — firms must <strong>build, leverage, and protect</strong> knowledge:</p>
    <div class="layers">
      <div class="layer outer"><span>1. Build Human Capital</span><small>Three-legged stool: Attract ↔ Develop ↔ Retain + Diversity &amp; Social Class Inclusion</small>
        <div class="layer inner"><span>2. Leverage via Social Capital &amp; Technology</span><small>Social networks (Closure &amp; Bridging) · Knowledge codification &amp; flows · Virtual teams</small>
          <div class="layer core"><span>3. Protect &amp; Renew</span><small style="color:#e0e7ff;margin:4px 0 0">IP Rights + Dynamic Capabilities</small></div>
        </div>
      </div>
    </div>
    <p>Together, <strong>human capital + social capital + technology</strong> create intellectual capital — while <strong>IP rights</strong> and <strong>dynamic capabilities</strong> protect and renew it in volatile markets.</p>`,

  openingCase: {
    title: "Learning from Mistakes: Boeing Loses Touch with Its Engineering Talent",
    html: `<p>Founded in 1916, Boeing built an iconic reputation for engineering excellence and led commercial jet sales for decades. That unraveled after two <strong>737 Max crashes</strong> (2018–2019 — flight-control software changes weren’t disclosed to regulators or pilots, grounding the plane for 1.5 years) and a <strong>2024 mid-flight door blowout</strong> on a Boeing 777 (missing contractor bolts missed by Boeing inspectors).</p>
    <p><strong>Fallout:</strong> Airbus passed Boeing as the #1 plane maker, Boeing lost <strong>over $24 billion</strong> (2021–2024), and its stock lost <strong>half its value</strong> since early 2019. Why? Leaders prioritized cost-cutting and short-term profit over engineering safety, moved corporate HQ from Seattle to Chicago (isolating executives from shop floors), and silenced/punished whistleblowers — crushing engineers’ motivation to share knowledge and flag problems.</p>
    <p>In late 2024, new CEO <strong>Kelly Ortberg</strong> relocated his office back to Seattle, began walking shop floors and meeting junior staff, and pledged to cut bureaucracy.</p>
    <p class="lesson"><strong>Lesson:</strong> Attracting talent is <em>necessary but not sufficient</em>. If leaders undervalue and disengage employees, intellectual capital erodes — with catastrophic results.</p>`
  },

  topics: [
    /* ---------------------------------------------------------------- T1 */
    {
      id: "t1", lo: "LO 4-1", short: "Knowledge Economy & IC",
      title: "The Knowledge Economy & Intellectual Capital",
      summary: `For most of the twentieth century, managers focused on tangible assets like land, factories, and money. In today’s <strong>knowledge economy</strong>, wealth is created mainly by effectively managing knowledge workers and intangible ideas — which now represent the vast majority of corporate market value. Firms create value by combining <strong>human capital</strong>, <strong>social capital</strong>, and the continual interaction of <strong>explicit</strong> and <strong>tacit knowledge</strong>, held together by socially complex processes like leadership, culture, and trust.`,
      keyPoints: [
        "Structural shift in U.S. employment: manufacturing fell from <strong>21% (1980) to 8.5%</strong> today; services rose from <strong>73% (1980) to 78.7% (2019)</strong>. Knowledge workers now outnumber other U.S. workers by at least <strong>4 to 1</strong>.",
        "Intangible assets (mostly from human capital) soared from <strong>17% of S&amp;P 500 market value (1975) to 84% (2020)</strong> (Ocean Tomo). Even manufacturer <strong>Stryker</strong> (artificial joints) gets <strong>70%</strong> of its value from intangibles.",
        "Traditional financial statements lag behind reality: in <strong>1978</strong>, book value equaled <strong>95%</strong> of market value; by late <strong>2024</strong>, S&amp;P 500 firms traded at <strong>5.1× book value</strong>. (Robert Howell: financial statements are “as useful as an 80-year-old Los Angeles road map.”)",
        "Knowledge-intensive firms have much higher <strong>market-to-book ratios</strong> (Exhibit 4.1: Tesla 15.4, Netflix 15.2, Microsoft 11.3) than physical-asset firms (Nucor 1.8, GM 0.8).",
        "<strong>Intellectual capital = Market value − Book value</strong> — capturing reputation, loyalty, customer ties, culture, brands, and employee skills.",
        "Value creation rests on three pillars: <strong>human capital</strong> (individual skills/experience + learning capacity), <strong>social capital</strong> (network of relationships inside &amp; outside the firm), and <strong>knowledge</strong> (explicit + tacit).",
        "New knowledge emerges from the continual interaction of <strong>explicit</strong> (codified) and <strong>tacit</strong> (personal, experiential) knowledge (e.g., two engineers discussing software code), glued together by <strong>socially complex processes</strong> (leadership, culture, trust).",
        "Protecting human capital (Tom Stewart): <strong>diversify ownership of vital knowledge</strong> via teamwork, <strong>guard against obsolescence</strong> via learning programs, and use <strong>“golden handcuffs”</strong> (retention incentives) alongside strong culture and ethics."
      ],
      definitions: [
        { term: "Knowledge economy", def: "An economy where wealth is increasingly created by the effective management of knowledge workers rather than the efficient control of physical and financial assets." },
        { term: "Intellectual capital", def: "The difference between a firm’s market value and book value — a measure of the value of a firm’s intangible assets (talents, capabilities, skills, ideas, reputation, loyalty, brands)." },
        { term: "Human capital", def: "The individual capabilities, knowledge, skills, and experience of a company’s employees and managers, plus their capacity to add to this reservoir through learning." },
        { term: "Social capital", def: "The network of relationships (friendships and working ties) that individuals have throughout the organization and with external stakeholders like suppliers, customers, and alliance partners." },
        { term: "Explicit knowledge", def: "Knowledge that is codified, documented, easily reproduced, and widely distributed (e.g., engineering drawings, software code, patents)." },
        { term: "Tacit knowledge", def: "Knowledge embedded in the minds of employees based on their personal experiences and backgrounds; shared only with the consent and participation of the individual." },
        { term: "Golden handcuffs", def: "Financial incentives (such as deferred bonuses or vesting stock options) designed to discourage key employees from leaving the firm." }
      ],
      formulas: [
        { name: "Intellectual Capital", formula: "Intellectual Capital = Market Value of Firm − Book Value of Firm", explain: "Market value looks forward (incorporating intangibles); book value looks backward (accounting assets on the balance sheet)." },
        { name: "New Knowledge Creation", formula: "Explicit Knowledge (codified) ⇄ Tacit Knowledge (experiential) + Socially Complex Processes (leadership, culture, trust) → New Knowledge", explain: "Example: two engineers sharing tacit experience to improve explicit software code." }
      ],
      tables: [
        { title: "Exhibit 4.1 — Ratio of Market Value to Book Value (Feb 2025)",
          headers: ["Company", "Annual Sales ($B)", "Market Value ($B)", "Book Value ($B)", "Market / Book Ratio", "Asset profile"],
          rows: [
            ["<strong>Tesla</strong>", "$97.7", "$1,120.0", "$72.9", "<span class='hi'>15.4×</span>", "Knowledge &amp; tech intensive"],
            ["<strong>Netflix</strong>", "$39.0", "$452.8", "$29.7", "<span class='hi'>15.2×</span>", "Knowledge, content &amp; data intensive"],
            ["<strong>Microsoft</strong>", "$245.1", "$3,040.0", "$268.5", "<span class='hi'>11.3×</span>", "Software, cloud &amp; IP intensive"],
            ["<strong>Nucor</strong>", "$34.7", "$32.5", "$18.4", "<span class='lo'>1.8×</span>", "Physical steel mills"],
            ["<strong>General Motors</strong>", "$187.4", "$48.1", "$63.1", "<span class='lo'>0.8×</span>", "Heavy physical manufacturing"]
          ] },
        { title: "Explicit vs. Tacit Knowledge",
          headers: ["Dimension", "Explicit Knowledge", "Tacit Knowledge"],
          rows: [
            ["Where it lives", "Documents, code, blueprints, patents", "Inside employees’ minds &amp; personal experience"],
            ["Transferability", "Easily documented, reproduced &amp; distributed", "Shared <em>only</em> with the individual’s consent &amp; participation"],
            ["Risk of loss", "IP theft / copying (needs patents/copyrights)", "Employee quitting or disengaging (needs social capital &amp; retention)"]
          ] }
      ],
      example: {
        title: "Applied case: Calculating Intellectual Capital (Microsoft vs. GM) & Boeing’s Culture Breakdown",
        context: "Use Exhibit 4.1 to see intellectual capital in dollars — and contrast it with Boeing’s opening case.",
        steps: [
          "<strong>Microsoft’s intellectual capital:</strong> Market value ($3,040.0B) − Book value ($268.5B) = <strong>$2,771.5 billion</strong> (11.3× ratio — driven by software engineers, AI/cloud IP, and ecosystem ties).",
          "<strong>GM’s market-to-book gap:</strong> Market value ($48.1B) − Book value ($63.1B) = <strong>−$15.0 billion</strong> (0.8× ratio — heavy physical factories, thin intangible premium).",
          "<strong>Boeing’s warning:</strong> Boeing still owned massive factories and talented engineers, but broke its <em>socially complex processes</em> (leadership proximity, safety culture, trust) — proving tacit knowledge only creates value when employees are willing and empowered to share it."
        ],
        takeaway: "In the knowledge economy, a company’s true worth is mostly intangible — and vanishes fast if leadership breaks trust with its knowledge workers."
      },
      examTip: "Memorize the exact formula <strong>Intellectual Capital = Market Value − Book Value</strong> and know why Tesla/Netflix/Microsoft have much higher Market-to-Book ratios than Nucor/GM."
    },

    /* ---------------------------------------------------------------- T2 */
    {
      id: "t2", lo: "LO 4-2", short: "Attracting Human Capital",
      title: "Human Capital: The Three-Legged Stool & Attracting Talent",
      summary: `Building superior human capital rests on three interdependent processes — <strong>attracting</strong>, <strong>developing</strong>, and <strong>retaining</strong> talent — pictured as a <strong>three-legged stool</strong> (if any leg is weak, the stool collapses). Attracting talent is the crucial first step of input control. Rather than relying only on narrow “lock and key” skill matching, leading firms <strong>hire for attitude and train for skill</strong>, meet talent where they want to live, and carefully deploy selection algorithms without letting AI amplify bias.`,
      keyPoints: [
        "Andrew Carnegie: “Take away my factories but leave my people and soon we will have a new and better factory.” Tech giants (Microsoft, Google, Facebook) even <strong>acq-hire</strong> entire startups just to keep the teams and engineers.",
        "<strong>Engagement pays off:</strong> Gallup found highly engaged workplaces achieve <strong>+16% profitability</strong>, <strong>+18% productivity</strong>, and <strong>25–49% lower turnover</strong>. <strong>SAP</strong> calculated every 1 percentage point in retention swings operating profit by <strong>~$81 million</strong>.",
        "<strong>Three-legged stool (Exhibit 4.2):</strong> Attracting, Developing, and Retaining are interdependent. Jeffrey Pfeffer’s San Francisco law-firm story (turnover 25% → 30%, response = recruit faster): “increasing the speed of the transfusion” while the patient bleeds — stepped-up recruiting can’t fix weak retention.",
        "<strong>“Lock and key”</strong> focuses on narrow task-specific skills; modern firms prefer <strong>“hire for attitude, train for skill”</strong> (values, social skills, problem-solving; task skills are necessary but not sufficient).",
        "Creative selection: <strong>Southwest Airlines</strong> watches who enthusiastically supports peers during group presentations; <strong>Alan Cooper (Cooper Software)</strong> uses an online <strong>“bozo filter”</strong> (problem-solving tests like marketing a touch-tone phone in 1850) that makes 90% of weak applicants self-select out.",
        "<strong>Geographic preferences:</strong> mobility has declined, so <strong>Toyota Research Institute (TRI)</strong> placed its 300 researchers (half PhDs) near <strong>Stanford, MIT, and U. of Michigan</strong> so top scientists can keep university ties (e.g., John Leonard still teaches at MIT).",
        "<strong>Selection algorithms:</strong> handle massive volume (Kraft Heinz: 12,000 apps for 40–50 trainee slots) via keyword screens, gap checks, and behavioral games.",
        "<strong>Spotlight 4.1 (Promise &amp; Peril of Recruiting Algorithms):</strong> <em>Promise:</em> faster screening, behavioral games cut elite-school bias, ignore demographics. <em>Peril:</em> degree screens hurt minorities (<strong>IBM</strong> saw a <strong>+63%</strong> jump in minority candidates after removing degree requirements); gap filters penalize women/veterans; <strong>Amazon</strong> scrapped a resume AI that learned from male-dominated history to prefer men."
      ],
      definitions: [
        { term: "Acq-hire", def: "Acquiring an entire startup primarily to obtain its founders, teams, and engineers — often discarding the startup’s product." },
        { term: "Three-legged stool (Human Capital)", def: "Metaphor (Exhibit 4.2) emphasizing that attracting, developing, and retaining human capital are highly interdependent — weakness in any one leg causes the whole system to fail." },
        { term: "“Lock and key” mentality", def: "Traditional hiring approach focused on matching a candidate’s narrow task-specific skills precisely to a job profile, often overlooking attitudes, values, and social skills." },
        { term: "Hire for attitude, train for skill", def: "Recruiting philosophy prioritizing mindset, values, social skills, and problem-solving ability because specific technical tasks can be taught quickly." },
        { term: "Bozo filter", def: "Alan Cooper’s online pre-interview problem-solving test that screens out low-capability applicants (90% turn away on their own) before managers spend interview time." }
      ],
      formulas: [
        { name: "Interdependence Rule (Exhibit 4.2)", formula: "Effective Human Capital = Attracting ⇄ Developing ⇄ Retaining", explain: "Poor hiring ruins development & retention; weak retention overloads recruiting." },
        { name: "Task Skills vs. Attitude", formula: "Task-specific skills = Necessary, NOT sufficient\nValues + Attitude + Social Skills + Problem-Solving → Top Performers", explain: "Collaborative teams need people who fit the culture and work well with others." }
      ],
      visual: `
        <div class="stool">
          <div class="st-node n1"><b>1. Attracting</b><small>Hire for attitude · Geography · Fair AI</small></div>
          <div class="st-arr a12">⇄</div>
          <div class="st-node n2"><b>2. Developing</b><small>Training · Mentoring · 360° Feedback</small></div>
          <div class="st-arr a13">⤢</div>
          <div class="st-center">Three-Legged<br>Stool<small>Exhibit 4.2</small></div>
          <div class="st-arr a23">⤡</div>
          <div class="st-node n3"><b>3. Retaining</b><small>Mission · Challenge · Fair Pay</small></div>
        </div>
        <p class="caption">Exhibit 4.2 — Human Capital: Three Interdependent Activities (if one leg breaks, the stool collapses)</p>`,
      tables: [
        { title: "Strategy Spotlight 4.1 — Recruiting Algorithms: Promise vs. Peril",
          headers: ["Promise (Upside)", "Peril (Downside &amp; Examples)"],
          rows: [
            ["Frees HR from manually reading thousands of resumes (e.g., Kraft Heinz’s 12,000 apps)", "<strong>Degree screens</strong> filter out minorities — dropping the requirement raised IBM minority candidates passing screening by <strong>63%</strong>"],
            ["Behavioral games test real problem-solving rather than noisy credentials like elite universities", "<strong>Employment-gap filters</strong> disproportionately penalize women (caregiving) and military veterans (Verina LeGrand)"],
            ["Doesn’t directly input race or gender, potentially reducing implicit human bias", "<strong>Historical training bias:</strong> Amazon scrapped its resume-screening AI after it taught itself to prefer men from past hiring data"]
          ] }
      ],
      example: {
        title: "Applied case: Fixing a Leaky Talent Bucket (San Francisco Law Firm vs. Toyota)",
        context: "Compare two recruiting approaches from the chapter.",
        steps: [
          "<strong>The broken stool (Pfeffer’s law firm):</strong> Associates were treated poorly, driving turnover from 25% to 30%. Management’s only fix was ramping up recruiting — like speeding up a blood transfusion instead of stopping the bleeding.",
          "<strong>The smart attraction move (Toyota TRI):</strong> Recognized scarce robotics/AI PhDs wouldn’t uproot their lives, so Toyota opened labs right next to Stanford, MIT, and Michigan and let professors keep teaching.",
          "<strong>The smart screening move (Southwest &amp; Cooper):</strong> Filter for collaboration and creative problem-solving first, then train job-specific tasks."
        ],
        takeaway: "Great attracting strategies combine culture/attitude fit, meeting scarce talent geographically, and auditing AI filters — backed up by strong development and retention."
      },
      examTip: "Know Pfeffer’s transfusion metaphor and Exhibit 4.2: exams love asking <em>why</em> attracting, developing, and retaining are interdependent (weakness in one undermines the other two)."
    },

    /* ---------------------------------------------------------------- T3 */
    {
      id: "t3", lo: "LO 4-2", short: "Developing & Retaining Talent",
      title: "Developing & Retaining Human Capital",
      summary: `Hiring top people is wasted if their skills grow stale or if they quickly leave (“frogs in a wheelbarrow”). <strong>Developing human capital</strong> requires continuous training, active involvement by top leaders, mentoring (including reverse mentoring), structured career tracking, and collaborative <strong>360-degree evaluations</strong> instead of divisive forced rankings. <strong>Retaining talent</strong> depends less on money alone and more on mission identification, challenging/intrinsically motivating work, visible career paths, nonfinancial perks, and <strong>internal pay equity</strong>.`,
      keyPoints: [
        "Peter Baeklund quote — CFO: “What happens if we invest in developing our people and then they leave?” CEO: <strong>“What happens if we don’t and they stay?”</strong> At <strong>Solectron (Flex)</strong>, 20% of an engineer’s knowledge becomes obsolete each year → 95 hrs/yr of training.",
        "<strong>Widespread leader involvement:</strong> not just HR’s job! Former P&amp;G CEO <strong>A. G. Lafley</strong> spent <strong>40%</strong> of his time developing talent; Intel’s <strong>Andy Grove</strong> required all senior execs to teach 1 week/yr; Unilever’s CPO regularly visits high-potentials.",
        "<strong>Mentoring &amp; Reverse Mentoring:</strong> benefits firm (recruiting, lower turnover, succession, diversity, change) &amp; individuals. <strong>Intel</strong> uses its intranet to match mentors by in-demand skills with written contracts; Intel’s <strong>reverse mentoring</strong> paired junior TAs with execs (Dennis Carter taught CEO Andy Grove branding → “Intel Inside”).",
        "<strong>Tracking development:</strong> <strong>GlaxoSmithKline (GSK)</strong> uses a <strong>2+2+2 formula</strong> (2 business units, 2 functions, 2 countries); <strong>Alcoa</strong> holds a 2-day executive “Talent Marketplace.”",
        "<strong>Evaluating human capital:</strong> <strong>360-degree evaluation</strong> gathers feedback from superiors, direct reports, peers, internal/external customers, and self — fitting flat, team-based firms. Contrast: <strong>Microsoft’s</strong> old <strong>stack ranking</strong> forced teams into fixed curves, making employees compete against each other and driving “A” players away from joining teams with other “A” players.",
        "<strong>Retaining — carrots over sticks:</strong> talented workers are “frogs in a wheelbarrow.” Legal tools (employment contracts, noncompetes) protect secrets, but primary effort should go to mission, challenge, and rewards.",
        "<strong>Mission &amp; intrinsic motivation:</strong> Steve Jobs wanted senior hires to “fall in love with Apple”; <strong>Brian Hall</strong> notes a shift from <em>task-first</em> (1950s) to <em>relationship-first</em> values; <strong>Arthur Schawlow</strong> stressed “labor of love” / curiosity; <strong>Novo Nordisk</strong> brings patients to meet employees; <strong>Shell</strong> lets staff switch internal jobs with 2 months’ notice; <strong>Schneider Electric (Spotlight 4.2)</strong> uses 2-yr rotations, external upskilling, open internal mobility, and project freelancers.",
        "<strong>Rewards &amp; Internal Pay Equity (Spotlight 4.3):</strong> money is often not even in the top 10 reasons people stay/leave (family balance matters hugely), <em>yet unfair pay drives quits</em>! Visier Insights: when a higher-paid newcomer joins, incumbents adjusted within 1 month stayed <strong>2.5 years</strong>; if delayed &gt;1 year, they quit in <strong>13 months</strong> — especially top performers."
      ],
      definitions: [
        { term: "Reverse mentoring", def: "A mentoring arrangement where junior professionals with updated technical or market skills mentor senior executives (e.g., Intel technical assistants mentoring executives)." },
        { term: "360-degree evaluation and feedback systems", def: "Performance appraisal system in which superiors, direct reports, colleagues, internal/external customers, and the manager themselves rate performance — supporting teamwork and flatter hierarchies." },
        { term: "Stack ranking", def: "A forced-curve evaluation system (formerly used at Microsoft) requiring fixed percentages of every team to be rated top, good, average, below average, and poor — often harming collaboration." },
        { term: "Intrinsic motivation", def: "The motivation to work on something because it is exciting, satisfying, meaningful, or personally challenging (“labor of love”)." },
        { term: "Internal pay equity", def: "Ensuring existing employees’ compensation stays fair relative to newly hired coworkers — critical to preventing high-performer resignations." }
      ],
      formulas: [
        { name: "GSK Leadership Track", formula: "2 + 2 + 2 Formula = 2 Business Units + 2 Functions + 2 Countries", explain: "Builds broad, organization-wide perspective for future top executives." },
        { name: "Retention Triad", formula: "Retention = Mission & Values Fit + Challenging Work / Career Path + Competitive & Fair (Financial + Nonfinancial) Rewards", explain: "Legal noncompetes are a backup — never a substitute for engagement." }
      ],
      tables: [
        { title: "360-Degree Evaluation vs. Traditional Top-Down & Stack Ranking",
          headers: ["System", "Who rates?", "Strengths", "Limitations"],
          rows: [
            ["<strong>Traditional top-down</strong>", "Supervisor only", "Simple in tall hierarchies", "Misses soft/social skills; breaks down when a manager oversees 10+ reports"],
            ["<strong>360-degree feedback</strong>", "Boss, direct reports, peers, internal/external customers, self", "Captures collaboration, communication, values; fits flat orgs", "Requires trust &amp; honest participation"],
            ["<strong>Stack ranking</strong> (old Microsoft)", "Forced curve per team", "Clear differentiation in rare cases", "Breeds internal backstabbing; “A” players avoid teaming with other “A” players"]
          ] },
        { title: "Spotlight 4.2 (Schneider Electric) & Spotlight 4.3 (Pay Equity) Playbooks",
          headers: ["Challenge", "4 Concrete Actions from the Text"],
          rows: [
            ["<strong>Upskilling &amp; career paths</strong> (Schneider Electric)", "1) 2-yr job rotation for new hires · 2) Revamped academies with external off-the-shelf generalizable training · 3) Open internal job marketplace + special projects/mentors · 4) Internal “freelancer” role for agile projects"],
            ["<strong>Maintaining internal pay equity</strong> (Visier / Spotlight 4.3)", "1) Larger regular merit raises for top performers · 2) Hold back merit budget for rapid new-hire alignment · 3) Assess pay-equity impact during hiring with finance/execs · 4) Run annual (or more frequent) pay-equity audits"]
          ] }
      ],
      example: {
        title: "Applied case: Schneider Electric Stops Talent Drain with Visible Career Paths",
        context: "Jean Pelletier (VP of Digital Transformation Talent) observed: “the number one reason people left is that they didn’t see a career path forward.”",
        steps: [
          "<strong>Diagnosis:</strong> Employees feared getting stuck in narrow, firm-specific roles without transferable skills.",
          "<strong>Development moves:</strong> Replaced narrow internal-only courses with scalable external training for transferable skills; gave new hires a 2-year rotational program.",
          "<strong>Retention moves:</strong> Opened an internal talent marketplace so staff could apply for internal roles, join special projects, or act as internal project freelancers.",
          "<strong>Payoff:</strong> Simultaneously upgraded its human capital base, built agile teams, and reduced voluntary turnover."
        ],
        takeaway: "Development and retention reinforce each other — giving employees transferable skills and internal mobility actually makes them <em>more</em> likely to stay, not leave."
      },
      examTip: "Remember why <strong>Microsoft’s stack ranking</strong> backfired (internal competition + “A” players avoiding other “A” players) and why <strong>360-degree systems</strong> work better in flat, team-based firms."
    },

    /* ---------------------------------------------------------------- T4 */
    {
      id: "t4", lo: "LO 4-2", short: "Workforce & Class Diversity",
      title: "Deriving the Benefits of Workforce & Social Class Diversity",
      summary: `Demographic shifts and globalization are making both labor pools and customer bases far more diverse. Effectively managing diversity is not just socially responsible — it drives competitive advantage across <strong>six areas</strong> (cost, resource acquisition, marketing, creativity, problem solving, and organizational flexibility). Beyond race and gender (including building a pipeline for women in STEM), forward-thinking firms also tap overlooked talent through <strong>social class diversity</strong> by hiring for skills rather than rigid bachelor’s-degree screens.`,
      keyPoints: [
        "U.S. demographic shifts: Hispanic population grew from 6.9M (1960) to <strong>60M+ (2020)</strong> (projected 111M+ by 2060); Asian Americans grew from 1.5M (1970) to <strong>20M (2020)</strong>; Black Americans grew from 36M (2000) to <strong>47M (2020)</strong>.",
        "<strong>Six competitive arguments for diversity:</strong> (1) <em>Cost</em> (lower turnover), (2) <em>Resource acquisition</em> (winning top talent in shrinking pools), (3) <em>Marketing</em> (cultural insight for global &amp; domestic markets), (4) <em>Creativity</em> (less conformity, diverse viewpoints), (5) <em>Problem solving</em> (PwC CEO Jim Schiro: “six people with different perspectives beat sixty who all think alike”), (6) <em>Organizational flexibility</em> (less standardized, more fluid systems react faster).",
        "<strong>Insights from Executives 4.1 (Kelly Sepcic Pfeil — STEM Diversity):</strong> Over 70% of STEM workers are men due to lack of role models and early stereotypes; women in orgs are often clustered in admin rather than P&amp;L/operations/R&amp;D, and often don’t apply unless they meet 100% of criteria. Solution: early STEM education, women faculty/role models, and reaching a <strong>critical mass</strong> of women on boards &amp; in leadership to raise R&amp;D/innovation.",
        "<strong>Social class origins</strong> (Paul Ingram — measured by early family income, parents’ education &amp; occupation) leave a lasting imprint: U.S. workers from lower social-class origins are <strong>32% less likely to become managers</strong> — a bigger gap than women vs. men (27%) or Black vs. white workers (23%).",
        "Less formal education explains <strong>60%</strong> of the class gap — NOT intelligence! Disparity is driven by context, expectations, and <strong>stereotype threat</strong> (performing worse due to negative stereotypes).",
        "Lower-class origins can yield <em>stronger</em> leaders (less self-centered military soldiers; more motivated UK lawyers), yet arbitrary <strong>bachelor’s-degree screens</strong> exclude a huge pool of capable workers (“majority among minorities”).",
        "Proactive social-mobility leaders: <strong>JPMorgan Chase</strong> (Advancing Black Pathways — “diversity within diversity” at HBCUs), <strong>PwC UK</strong> (#1 UK Social Mobility Index, 1,000-member community support group), and <strong>Walmart</strong> (<strong>75%</strong> of salaried store managers started hourly; 100 Walmart Academies; U.S. COO Dacona Smith started hourly at 17).",
        "<strong>Spotlight 4.4 (IBM SkillsFirst):</strong> previously &lt;10% of U.S. IBM jobs were open without a 4-year degree. CEO Ginni Rometty revamped job descriptions around specific skills (cybersecurity, cloud), co-created <strong>P-TECH</strong> early-college high schools (300+ schools in 27 countries), gave managers extra budget lines to reduce hiring risk, and launched Dept. of Labor IT apprenticeships (7 apprentices in 2017 → 20+ IT roles in 3 yrs)."
      ],
      definitions: [
        { term: "Social class origins", def: "Conditions of birth and upbringing — measured by early family income, parents’ education, and parents’ occupations — affecting access to money, upward-mobility contacts, and cultural know-how." },
        { term: "Stereotype threat", def: "The phenomenon whereby individuals perform worse than their true ability because of awareness of negative stereotypes associated with their group identity." },
        { term: "Critical mass (in leadership)", def: "Having enough diverse leaders (e.g., women executives and board members) to limit majority biases and meaningfully influence innovation and R&D decisions." },
        { term: "Skills-first hiring", def: "Hiring based on specific requisite abilities, certifications, and apprenticeships rather than requiring a four-year bachelor’s degree as an unverified proxy (e.g., IBM’s SkillsFirst Initiative)." }
      ],
      formulas: [
        { name: "6 Arguments for Workforce Diversity (Mnemonic)", formula: "C · R · M · C · P · F\nCost · Resource Acquisition · Marketing · Creativity · Problem Solving · Flexibility", explain: "“Smart CRM Creates Powerful Flexibility.”" }
      ],
      tables: [
        { title: "The Six Competitive Arguments for Diversity",
          headers: ["Argument", "How effective diversity management creates advantage"],
          rows: [
            ["<strong>1. Cost</strong>", "Reduces employee turnover costs as workforces become more heterogeneous"],
            ["<strong>2. Resource acquisition</strong>", "Reputation as an inclusive employer wins top women &amp; minority talent in tight labor markets"],
            ["<strong>3. Marketing</strong>", "Cultural sensitivity and insight improve global and domestic subpopulation marketing"],
            ["<strong>4. Creativity</strong>", "Less conformity to past norms + diverse viewpoints spark novel ideas"],
            ["<strong>5. Problem solving</strong>", "Wider range of perspectives yields more thorough analysis (6 diverse thinkers &gt; 60 identical ones)"],
            ["<strong>6. Organizational flexibility</strong>", "Systems become less rigid and more fluid → faster, cheaper adaptation to environmental shifts"]
          ] },
        { title: "How Leading Firms Tap Social Class Diversity",
          headers: ["Company", "Program / Initiative", "How it works"],
          rows: [
            ["<strong>IBM</strong> (Spotlight 4.4)", "SkillsFirst, P-TECH, IT Apprenticeships", "Dropped unnecessary 4-yr degree screens; 300+ P-TECH schools in 27 countries; extra budget lines for managers"],
            ["<strong>Walmart</strong>", "Walmart Academies (100 centers)", "75% of salaried store managers started hourly (including COO Dacona Smith at age 17)"],
            ["<strong>JPMorgan Chase</strong>", "Advancing Black Pathways (ABP)", "Focuses on first-gen &amp; low-income HBCU students (“diversity within diversity”)"],
            ["<strong>PwC (UK)</strong>", "Social Mobility Team (#1 UK Index)", "1,000-member support group bridging schools and lower-class communities"]
          ] }
      ],
      example: {
        title: "Applied case: IBM’s SkillsFirst Unlocks “New-Collar” Talent",
        context: "IBM faced severe shortages in cybersecurity, cloud, and digital design — yet &lt;10% of its U.S. roles were open to applicants without a bachelor’s degree.",
        steps: [
          "<strong>Remove proxy barriers:</strong> HR and business units rewrote postings around real abilities (hypothesis development, programming languages, certifications) instead of 4-year degrees.",
          "<strong>Build an early pipeline:</strong> Co-developed <strong>P-TECH</strong> (high school + STEM associate-degree credits) across 300+ schools in 27 countries.",
          "<strong>Align manager incentives:</strong> Added dedicated budget lines and peer models + Dept. of Labor apprenticeships so hiring managers wouldn’t see nondegreed hires as risky."
        ],
        takeaway: "Dropping unnecessary degree proxies expands the talent pool, improves social mobility, and directly strengthens competitive advantage."
      },
      examTip: "Be able to list all <strong>six diversity arguments</strong> AND explain why <strong>social class origin</strong> (32% lower management odds) is an overlooked source of leadership talent."
    },

    /* ---------------------------------------------------------------- T5 */
    {
      id: "t5", lo: "LO 4-3", short: "Social Capital & Its Downsides",
      title: "The Vital Role of Social Capital — and Its Potential Downsides",
      summary: `Attracting, developing, and retaining talent is <em>necessary but not sufficient</em> — in the knowledge economy, what matters is how well human capital is combined and leveraged through <strong>social capital</strong> (the network of friendships and working relationships inside and outside the firm). Strong social ties bind mobile “free-agent” knowledge workers to the firm, help attract teams via personal networks, and turn former employees into valuable alumni. Yet excessive or unbalanced social capital carries <strong>four serious downsides</strong>, including <strong>groupthink</strong> and self-interested gaming.`,
      keyPoints: [
        "Knowledge workers behave like <strong>free agents</strong> who often feel greater loyalty to their colleagues and profession than to an “amorphous, distant” employer.",
        "<strong>Nobel scientists example:</strong> a lone scientist given high pay and a great lab will easily leave for a higher offer; a scientist embedded with <strong>10 collaborative peers</strong> builds firm-specific tacit ties and unique RBV resource bundles that are hard to copy and hard to leave.",
        "<strong>“Pied Piper effect” (hiring via personal networks):</strong> recruiting a star at the center of social ties who brings whole teams along. Example: <strong>Third Millennium Communications</strong> pursued <strong>Michael Reene</strong> (Andersen/IBM star) for 15 years → he joined for $120K + 20% equity and brought IBM/Andersen colleagues including EVP <strong>Mary Goode</strong>, who brought her own network.",
        "<strong>Alumni employees (offboarding matters!):</strong> former staff can become suppliers, boomerang employees, mentors, referrals, or brand ambassadors. Examples: <strong>HubSpot</strong> (“graduation parties”), <strong>Cleveland Fed</strong> (alumni milestone spotlights), <strong>eBay</strong> (“Class of…” dinners), <strong>LinkedIn</strong> (free premium), <strong>Nestlé</strong> (discounts) → higher Glassdoor ratings &amp; boomerang returns.",
        "<strong>Downside 1 — Groupthink:</strong> excessive closure discourages questioning shared beliefs and kills Dorothy Leonard’s <strong>“creative abrasion”</strong> (the clash of ideas that fuels innovation). Collegial giants <strong>Digital Equipment</strong> and <strong>Polaroid</strong> suffered major strategic blunders partly from this.",
        "<strong>Downside 2 — Dysfunctional HR practices:</strong> deep-rooted mindsets lead firms to keep hiring, rewarding, and promoting <em>like-minded people</em> → homogeneity, inertia, weaker decisions.",
        "<strong>Downside 3 — Expensive socialization:</strong> orientation, training, and bonding events consume heavy money and executive time (opportunity cost) that can hurt profitability if excessive.",
        "<strong>Downside 4 — Self-interested agendas:</strong> individuals may withhold or distort information to boost personal power — especially when an organization has <strong>too many bridging ties and too little closure</strong> (easy to play groups off each other without peer oversight)."
      ],
      definitions: [
        { term: "Pied Piper effect", def: "Phenomenon in which whole teams or networks of talented employees leave one company for another by following a well-connected star leader (hiring via personal networks)." },
        { term: "Alumni employees", def: "Former employees with whom the firm maintains positive relationships through formal offboarding, networks, events, and perks — generating referrals, boomerang hires, and partners." },
        { term: "Groupthink", def: "A tendency in tightly knit, high-closure groups not to question shared beliefs — stifling open challenge and leading to poor strategic decisions." },
        { term: "Creative abrasion", def: "Harvard scholar Dorothy Leonard’s term for constructive friction and debate among diverse perspectives — a key source of innovation suppressed by groupthink." }
      ],
      formulas: [
        { name: "Social Capital Trade-off", formula: "Too little social capital → Free agents quit &amp; tacit knowledge sits siloed\nToo much closure → Groupthink &amp; inertia\nToo many bridges w/o closure → Opportunistic gaming", explain: "Firms need a healthy balance of closure (trust/solidarity) and bridging (fresh ideas) plus behavioral controls." }
      ],
      tables: [
        { title: "Four Potential Downsides of Very High Social Capital",
          headers: ["Downside", "Mechanism", "Example / Warning"],
          rows: [
            ["<strong>1. Groupthink</strong>", "High closure suppresses dissent and kills “creative abrasion”", "Digital Equipment &amp; Polaroid — collegial cultures blinded to market shifts"],
            ["<strong>2. Dysfunctional HR</strong>", "Hiring, rewarding &amp; promoting like-minded clones increases inertia", "Growing homogeneity erodes innovation &amp; decision quality"],
            ["<strong>3. Expensive socialization</strong>", "Heavy financial &amp; managerial costs for orientation/events", "Opportunity cost can drag down profitability"],
            ["<strong>4. Personal agendas</strong>", "Distorting/withholding info for personal power (too many bridges, too little closure)", "Playing unconnected groups off each other; requires behavioral controls (Ch. 9)"]
          ] }
      ],
      example: {
        title: "Applied case: Turning Departures into Assets (Alumni Social Capital)",
        context: "Most firms spend heavily on onboarding new hires but treat departing staff coldly — throwing away years of accumulated social capital.",
        steps: [
          "<strong>Formal sendoff:</strong> HubSpot throws a “graduation party” instead of a quiet box-packing exit.",
          "<strong>Stay connected:</strong> Invite alumni to a dedicated social network, newsletters, workshops, and eBay-style “Class of…” dinners.",
          "<strong>Ongoing perks:</strong> Free LinkedIn Premium or Nestlé product/travel discounts.",
          "<strong>Return on investment:</strong> Higher Glassdoor scores, stronger talent referrals, boomerang rehires, project-based contractors, and new client/supplier partnerships."
        ],
        takeaway: "Social capital doesn’t end when an employee resigns — smart offboarding converts former staff into an extended network for the firm."
      },
      examTip: "Remember the <strong>exact structural link</strong> for two downsides: <em>Groupthink</em> arises from <strong>too much closure</strong>, while <em>playing groups off each other for self-interest</em> arises from <strong>too many bridging ties without enough closure</strong>."
    },

    /* ---------------------------------------------------------------- T6 */
    {
      id: "t6", lo: "LO 4-4", short: "Social Networks & Careers",
      title: "Social Network Analysis, Knowledge Flows & Career Success",
      summary: `As organizations shift from top-down “command and control” to flat, decentralized “coordinate and cultivate” models (Tom Malone), formal job titles alone don’t get things done — informal networks do. <strong>Social network analysis (SNA)</strong> maps who actually interacts with whom, revealing isolates, tight <strong>closure</strong> clusters (great for trust, norms, and support), and <strong>bridging relationships</strong> (great for timely, diverse information). For individuals, strong networks unlock three career advantages: <strong>private information</strong>, <strong>diverse skill sets</strong>, and <strong>brokerage power</strong>.`,
      keyPoints: [
        "Tom Malone (<em>The Future of Work</em>): shift from <strong>command and control</strong> to <strong>coordinate and cultivate</strong> — “the best way to gain power is sometimes to give it away.”",
        "<strong>UK National Health Care Service (NHS) story:</strong> John, a newly hired senior doctor with high formal rank, hit heavy resistance to a nurse-led assessment clinic — until <strong>Carol</strong>, a lower-ranking but deeply connected nurse, tapped her informal network and won everyone over.",
        "<strong>Social network analysis (SNA)</strong> maps communication, support, and advice ties to identify clusters, linkers, and <strong>“isolates”</strong> (people with zero ties, like Fred in Exhibit 4.3). Social capital requires <em>interdependence</em> — it erodes when members become independent.",
        "<strong>Closure (Crystal, Frank, Jorge, Susan in Exhibit 4.3):</strong> many members connected to each other → strong ties, high trust, easy norm enforcement, less free-riding/shirking, reciprocity of favors, and emotional support during setbacks. <em>Risk:</em> insularity (cutting off outside learning).",
        "<strong>Bridging relationships (Mary in Exhibit 4.3):</strong> ties connecting otherwise disconnected groups → access to timely, diverse, heterogeneous information flows and fresh ideas.",
        "<strong>Three career advantages of effective networks:</strong> (1) <strong>Private information</strong> (unreleased product dates, what an interviewer wants — subjective, so value depends on trust), (2) <strong>Access to diverse skill sets</strong> (solving interdisciplinary problems through others), and (3) <strong>Power</strong> (in flatter orgs, power sits with network <em>brokers</em> who link specialists and synthesize opposing views).",
        "<strong>Women &amp; Networking:</strong> Sheryl Sandberg &amp; Korn Ferry note only ~<strong>1 in 4 senior executives</strong> is a woman. Two barriers: (1) fewer female leaders to act as sponsors/referrers, (2) male managers often exclude women from informal networks.",
        "<strong>Three actions for women to network effectively:</strong> (1) <strong>Be a bridge</strong> (connect diverse circles, e.g., via LinkedIn), (2) <strong>Do it your way</strong> (leverage authentic interests like theater rather than forcing traditional golf outings), (3) <strong>Join a women’s professional network</strong> (plus balance masculine and feminine leadership skills)."
      ],
      definitions: [
        { term: "Social network analysis", def: "A graphic/analytical technique depicting the pattern of informal interactions (communication, support, advice) among individuals to diagnose effective and ineffective patterns." },
        { term: "Isolates", def: "Individuals in a social network who have literally no linkages to others (e.g., Fred in Exhibit 4.3)." },
        { term: "Closure", def: "The degree to which members of a social network have relationships (ties) with one another — building trust, solidarity, norm enforcement, reciprocity, and emotional support (but risking insularity if too high)." },
        { term: "Bridging relationships", def: "Relationships in a social network that connect otherwise disconnected individuals or groups, providing access to timely, diverse, heterogeneous information flows (e.g., Mary in Exhibit 4.3)." },
        { term: "Network broker", def: "A person who bridges multiple disconnected networks, gaining influence by adapting to change, developing clients, and synthesizing opposing viewpoints — even without top formal rank." }
      ],
      formulas: [
        { name: "3 Career Advantages of Social Networks", formula: "Career Edge = Private Information + Diverse Skill Sets + Brokerage Power", explain: "Public information is available to everyone; private, trusted, cross-silo ties create real advantage." }
      ],
      visual: `
        <div class="sna-wrap">
          <svg viewBox="0 0 640 310" class="sna-svg" role="img" aria-label="Exhibit 4.3 Simplified Social Network">
            <!-- Bridging edges from Mary -->
            <line x1="265" y1="115" x2="320" y2="62" class="sna-edge bridge"/>
            <line x1="265" y1="115" x2="170" y2="230" class="sna-edge bridge"/>
            <line x1="265" y1="115" x2="345" y2="215" class="sna-edge bridge"/>
            <line x1="265" y1="115" x2="490" y2="178" class="sna-edge bridge"/>
            <!-- Jorge cluster -->
            <line x1="320" y1="62" x2="275" y2="48" class="sna-edge"/><line x1="320" y1="62" x2="320" y2="24" class="sna-edge"/><line x1="275" y1="48" x2="320" y2="24" class="sna-edge"/>
            <line x1="320" y1="62" x2="365" y2="35" class="sna-edge"/><line x1="320" y1="62" x2="355" y2="92" class="sna-edge"/>
            <!-- Crystal cluster (dense closure) -->
            <line x1="170" y1="230" x2="115" y2="230" class="sna-edge"/><line x1="170" y1="230" x2="142" y2="190" class="sna-edge"/>
            <line x1="170" y1="230" x2="138" y2="274" class="sna-edge"/><line x1="115" y1="230" x2="142" y2="190" class="sna-edge"/>
            <line x1="115" y1="230" x2="138" y2="274" class="sna-edge"/><line x1="142" y1="190" x2="138" y2="274" class="sna-edge"/>
            <line x1="170" y1="230" x2="215" y2="215" class="sna-edge"/><line x1="170" y1="230" x2="198" y2="276" class="sna-edge"/><line x1="215" y1="215" x2="198" y2="276" class="sna-edge"/>
            <!-- Frank cluster -->
            <line x1="345" y1="215" x2="305" y2="205" class="sna-edge"/><line x1="345" y1="215" x2="315" y2="255" class="sna-edge"/><line x1="305" y1="205" x2="315" y2="255" class="sna-edge"/>
            <line x1="345" y1="215" x2="352" y2="176" class="sna-edge"/><line x1="345" y1="215" x2="375" y2="188" class="sna-edge"/><line x1="352" y1="176" x2="375" y2="188" class="sna-edge"/>
            <line x1="345" y1="215" x2="345" y2="262" class="sna-edge"/><line x1="345" y1="215" x2="380" y2="242" class="sna-edge"/>
            <!-- Susan cluster -->
            <line x1="490" y1="178" x2="480" y2="132" class="sna-edge"/><line x1="490" y1="178" x2="522" y2="145" class="sna-edge"/><line x1="480" y1="132" x2="522" y2="145" class="sna-edge"/>
            <line x1="490" y1="178" x2="440" y2="202" class="sna-edge"/><line x1="490" y1="178" x2="490" y2="232" class="sna-edge"/><line x1="440" y1="202" x2="490" y2="232" class="sna-edge"/>
            <line x1="490" y1="178" x2="540" y2="192" class="sna-edge"/>
            <!-- Nodes -->
            <circle cx="275" cy="48" r="5" class="sna-dot"/><circle cx="320" cy="24" r="5" class="sna-dot"/><circle cx="365" cy="35" r="5" class="sna-dot"/><circle cx="355" cy="92" r="5" class="sna-dot"/>
            <circle cx="115" cy="230" r="5" class="sna-dot"/><circle cx="142" cy="190" r="5" class="sna-dot"/><circle cx="138" cy="274" r="5" class="sna-dot"/><circle cx="215" cy="215" r="5" class="sna-dot"/><circle cx="198" cy="276" r="5" class="sna-dot"/>
            <circle cx="305" cy="205" r="5" class="sna-dot"/><circle cx="315" cy="255" r="5" class="sna-dot"/><circle cx="352" cy="176" r="5" class="sna-dot"/><circle cx="375" cy="188" r="5" class="sna-dot"/><circle cx="345" cy="262" r="5" class="sna-dot"/><circle cx="380" cy="242" r="5" class="sna-dot"/>
            <circle cx="480" cy="132" r="5" class="sna-dot"/><circle cx="522" cy="145" r="5" class="sna-dot"/><circle cx="440" cy="202" r="5" class="sna-dot"/><circle cx="490" cy="232" r="5" class="sna-dot"/><circle cx="540" cy="192" r="5" class="sna-dot"/>
            <!-- Highlighted nodes -->
            <circle cx="265" cy="115" r="9" class="sna-bridge"/><text x="208" y="112" class="sna-lbl main">Mary</text><text x="155" y="127" class="sna-sub">(Bridging)</text>
            <circle cx="320" cy="62" r="7" class="sna-close"/><text x="334" y="68" class="sna-lbl">Jorge</text>
            <circle cx="170" cy="230" r="7" class="sna-close"/><text x="148" y="250" class="sna-lbl">Crystal</text>
            <circle cx="345" cy="215" r="7" class="sna-close"/><text x="357" y="220" class="sna-lbl">Frank</text>
            <circle cx="490" cy="178" r="7" class="sna-close"/><text x="502" y="174" class="sna-lbl">Susan</text>
            <circle cx="515" cy="48" r="7" class="sna-iso"/><text x="528" y="53" class="sna-lbl">Fred</text><text x="528" y="67" class="sna-sub">(Isolate)</text>
          </svg>
        </div>
        <p class="caption">Exhibit 4.3 — A Simplified Social Network: Closure Clusters (Crystal, Frank, Jorge, Susan), Bridging Broker (Mary), and Isolate (Fred)</p>`,
      tables: [
        { title: "Closure vs. Bridging Relationships",
          headers: ["Feature", "Closure Relationships", "Bridging Relationships"],
          rows: [
            ["Exhibit 4.3 example", "Crystal, Frank, Jorge, Susan (dense internal ties)", "Mary (connects all four separate groups)"],
            ["Main benefits", "High trust, solidarity, easy norm enforcement, less free-riding, favor reciprocity, emotional support", "Timely, diverse, heterogeneous information; fresh ideas; brokerage power"],
            ["Main risk if extreme", "Insularity &amp; groupthink — cut off from outside learning", "Harder peer monitoring — easier for self-interested individuals to play groups off each other"],
            ["Manager’s goal", "Encourage closure up to a point for trust &amp; execution", "Open up overly closed groups with bridges to infuse new ideas"]
          ] }
      ],
      example: {
        title: "Applied case: Position Power vs. Network Power (UK NHS Hospital)",
        context: "John (senior doctor, newly hired) wanted to launch a cost-saving, nurse-led preoperative assessment service in a 1-million-employee bureaucracy.",
        steps: [
          "<strong>Why formal rank failed:</strong> Despite sitting near the top of the hospital hierarchy, John was essentially an <em>isolate</em> in the informal network and met wall-to-wall resistance.",
          "<strong>How network power succeeded:</strong> Carol, a respected nurse with far less seniority, sat at the center of advice and trust ties (high closure + bridging across doctors and nurses).",
          "<strong>Outcome:</strong> Carol leveraged her social capital to win over key resisters and make the change happen."
        ],
        takeaway: "In modern organizations, knowing <em>who bridges whom</em> is often more powerful than your title on the org chart."
      },
      examTip: "Always remember <strong>Mary = Bridging</strong> (links separate clusters → diverse info &amp; power), <strong>Crystal/Frank/Jorge/Susan = Closure</strong> (dense group ties → trust &amp; support), and <strong>Fred = Isolate</strong> (no ties)."
    },

    /* ---------------------------------------------------------------- T7 */
    {
      id: "t7", lo: "LO 4-5", short: "Technology & Codifying Knowledge",
      title: "Using Technology to Leverage & Codify Knowledge",
      summary: `Technology dramatically multiplies the value of human capital by letting firms share, codify, and reuse knowledge internally and across customers and suppliers. Digital channels help senior leaders cut through noise to build shared purpose, while enterprise social platforms like Cisco’s IWE push relevant information directly to employees. By <strong>codifying</strong> tacit expertise into reusable explicit systems (like Access Health) and tapping external <strong>knowledge flows</strong> (like SAP’s 3-million-member community), firms avoid “reinventing the wheel” and stay ahead in fast-changing markets.`,
      keyPoints: [
        "Electronic channels (email, blogs, vlogs, social sites, webinars) make sharing easy — though they can also spread rumors and gossip if poorly managed.",
        "<strong>Cutting through the noise:</strong> next-gen workers want companies that both succeed and build a better society (<strong>Nick Nagano</strong>, Tokio Marine). Leaders use short videos, electronic forums, focus groups, and tech-enabled <strong>reverse mentoring</strong> to stay connected.",
        "<strong>Cisco’s Integrated Workforce Experience (IWE):</strong> an enterprise social platform facilitating internal/external collaboration and decentralized decision making — acts like Amazon by pushing role-relevant recommendations so “appropriate information finds you.”",
        "<strong>Codifying knowledge:</strong> capturing tacit knowledge from employees’ minds into explicit software/processes stops the firm from constantly <strong>“reinventing the wheel”</strong> (expensive, inefficient, and the “new wheel” may not even be better).",
        "<strong>Economics of codified knowledge:</strong> expensive to build once, then reusable thousands of times at very low marginal cost (if little modification is needed).",
        "<strong>Access Health</strong> (telehealth): built a “clinical decision architecture” with algorithms for <strong>500+ illnesses</strong>. Its first 300 algorithms were each used ~<strong>8,000 times/year</strong>, saving insurers millions in unnecessary ER and doctor visits.",
        "<strong>Knowledge Stocks vs. Knowledge Flows (Spotlight 4.5 — SAP):</strong> static proprietary <em>knowledge stocks</em> (like training manuals) lose value quickly in turbulent environments. Competitive advantage increasingly hinges on <strong>knowledge flows</strong> that rapidly replenish stocks.",
        "<strong>SAP Community Network:</strong> open to ~<strong>3 million</strong> customers, partners, and newcomers — 1.2M unique monthly visitors, <strong>4,000 forum posts/day</strong>, and 115 blogs/day sharing solutions, code, wikis, and e-learning."
      ],
      definitions: [
        { term: "Codifying knowledge", def: "Capturing tacit knowledge residing in employees’ minds and converting it into explicit, documented processes or software that can be cheaply reused across the firm." },
        { term: "Knowledge stocks", def: "Static, proprietary repositories of knowledge a firm builds and protects (e.g., training manuals) — which depreciate quickly when environments change fast." },
        { term: "Knowledge flows", def: "Dynamic, ongoing exchanges of diverse perspectives, learning, and problem-solving inside and beyond the firm’s boundaries that rapidly replenish knowledge stocks." }
      ],
      formulas: [
        { name: "Economics of Codified Knowledge", formula: "High Up-Front Development Cost + Near-Zero Reuse Cost × Thousands of Uses = Massive ROI", explain: "Access Health: 300 symptom algorithms × ~8,000 uses/yr each." },
        { name: "Exhibit 4.4 — 3-Pillar Audit", formula: "Value Creation = Human Capital (Recruit/Develop/Retain) + Social Capital (Closure/Bridges) + Technology (Share/Codify/Collaborate)", explain: "Use Exhibit 4.4’s checklist questions to audit any company’s intellectual-asset system." }
      ],
      tables: [
        { title: "How Firms Use Technology to Leverage Knowledge",
          headers: ["Company", "Technology / Platform", "How it creates competitive advantage"],
          rows: [
            ["<strong>Cisco</strong>", "Integrated Workforce Experience (IWE)", "Amazon-style real-time feed pushing projects, communities &amp; partner info to employees; decentralizes decisions"],
            ["<strong>Access Health</strong>", "Clinical Decision Architecture", "Codified 500+ illness algorithms reused ~8,000×/yr each by nurses → saves insurers ER/clinic costs"],
            ["<strong>SAP</strong> (Spotlight 4.5)", "SAP Community Network", "Open ecosystem of ~3M users (4,000 posts/day) generating continuous <em>knowledge flows</em> beyond firm boundaries"]
          ] },
        { title: "Exhibit 4.4 — Manager’s Checklist Summary (Human Capital, Social Capital, Technology)",
          headers: ["Pillar", "Key diagnostic questions to ask"],
          rows: [
            ["<strong>Human capital</strong>", "Do we hire for attitude &amp; creativity? Are top execs teaching? Do we track succession &amp; use 360° feedback? Do we retain via mission, challenge, amenities &amp; pay?"],
            ["<strong>Social capital</strong>", "Do employees forge positive ties? Are we hurt/helped by en-masse hiring/turnover? Do we balance closure &amp; bridging while avoiding groupthink &amp; excess cost?"],
            ["<strong>Technology</strong>", "Do we use tech to build products, transfer best practices, connect customers/suppliers, codify knowledge, and retain departing employees’ knowledge?"]
          ] }
      ],
      example: {
        title: "Applied case: Strategy Spotlight 4.5 — SAP Shifts from Stocks to Flows",
        context: "Enterprise software changes so fast that static manuals quickly become outdated.",
        steps: [
          "<strong>Old mindset (Knowledge Stocks):</strong> Keep proprietary know-how locked inside manuals and internal support teams.",
          "<strong>New mindset (Knowledge Flows):</strong> SAP opened its Community Network to everyone — customers, partners, and newcomers (~3M members).",
          "<strong>Scale of flow:</strong> 1.2M unique monthly visitors, 4,000 forum posts/day, 115 blogs/day, plus code-sharing galleries, wikis, and web training.",
          "<strong>Strategic payoff:</strong> Users co-create implementation solutions and replenish SAP’s knowledge far faster than SAP’s internal staff ever could alone."
        ],
        takeaway: "In turbulent environments, winning firms don’t just hoard static knowledge stocks — they orchestrate vibrant knowledge flows inside and outside their walls."
      },
      examTip: "Contrast <strong>Access Health</strong> (codifying tacit clinical judgment into reusable <em>explicit</em> algorithms) with <strong>SAP</strong> (tapping external <em>knowledge flows</em> to continuously refresh <em>knowledge stocks</em>)."
    },

    /* ---------------------------------------------------------------- T8 */
    {
      id: "t8", lo: "LO 4-6", short: "Virtual Teams",
      title: "Virtual Teams: Enhancing Collaboration Across Boundaries",
      summary: `Modern platforms like Slack, Zoom, and Microsoft Teams let professionals collaborate in <strong>virtual teams</strong> across cities and time zones to develop products, improve processes, and solve complex client problems. Virtual teams offer two huge advantages — access to a wider global pool of <strong>human capital</strong> and broader <strong>social capital</strong> — but face two critical challenges known as <strong>“identification and combination.”</strong> When dispersed teams stumble on trust, norms, or shared understanding, they suffer costly <strong>process loss</strong>.`,
      keyPoints: [
        "<strong>Microsoft</strong> concentrates much of its software development in networked virtual teams — accelerating design and testing while spreading specialized expertise rapidly into cloud, video, social, and entertainment ventures.",
        "Virtual teams handle complex, knowledge-based tasks (new products, process improvement, tough customer problems) and help firms cope with global challenges.",
        "<strong>Advantage 1 — Broader human capital:</strong> unrestricted by geographic boundaries → leaders tap a far larger talent pool and can flexibly rotate members in/out as project objectives shift.",
        "<strong>Advantage 2 — Richer social capital:</strong> wider boundaries expose team members to a broader range of social contacts, clients, customers, and stakeholders than local face-to-face teams.",
        "<strong>Challenge 1 — Identification:</strong> members must accurately identify <em>who among them</em> holds the right knowledge and resources.",
        "<strong>Challenge 2 — Combination:</strong> leaders and key members must know how to <em>combine</em> individual contributions effectively into a coordinated response.",
        "<strong>Process loss:</strong> failure at identification and combination drains energy into fixing team inefficiencies (e.g., one member fails to share crucial info → wasted work, conflict, resentment, lower motivation).",
        "<strong>Why process loss hits virtual teams harder:</strong> geographic and temporal dispersion raises the risk of <strong>low cohesion, low trust, missing norms/SOPs, and lack of shared understanding</strong> — worsened if members lack strong competencies or social skills."
      ],
      definitions: [
        { term: "Virtual teams", def: "Groups of geographically and/or temporally dispersed professionals networked together via electronic communication tools (Slack, Zoom, Teams) to collaborate on complex tasks." },
        { term: "Identification and combination", def: "Group psychologists’ term for the two essential team challenges: (1) identifying who possesses the right knowledge/resources and (2) effectively combining individual inputs into a coordinated output." },
        { term: "Process loss", def: "Performance loss caused by inefficient interaction dynamics among team members — diverting collective time and energy away from objectives due to low trust, low cohesion, weak norms, or poor communication." }
      ],
      formulas: [
        { name: "Virtual Team Balance Sheet", formula: "Actual Team Output = Potential Output (wider Human + Social Capital) − Process Loss (failures in Identification &amp; Combination)", explain: "Great virtual leaders establish clear norms, SOPs, shared understanding, and trust to minimize process loss." }
      ],
      tables: [
        { title: "Virtual Teams — Advantages vs. Challenges",
          headers: ["Two Primary Advantages", "Two Primary Challenges (“Identification &amp; Combination”)"],
          rows: [
            ["<strong>1. Broader Human Capital:</strong> Not limited by geography; larger talent pool; easy to rotate members as objectives change", "<strong>1. Identification:</strong> Knowing <em>who</em> on a dispersed team actually has the right knowledge and resources"],
            ["<strong>2. Broader Social Capital:</strong> Wider boundaries connect members to a larger network of clients, customers, and stakeholders", "<strong>2. Combination:</strong> Integrating individual contributions effectively into a coordinated response without <em>process loss</em>"]
          ] }
      ],
      example: {
        title: "Applied case: Preventing Process Loss in a Global Software Launch",
        context: "Imagine a virtual team spanning Seattle, Bangalore, and Berlin building a new cloud feature (similar to Microsoft’s networked virtual teams).",
        steps: [
          "<strong>Risk of process loss:</strong> Because members sit in three time zones, a Berlin engineer changes an API spec without notifying Bangalore → two days of wasted coding, frustration, and falling trust.",
          "<strong>Fix Identification:</strong> Maintain a clear team directory/map showing each member’s exact technical expertise and decision rights.",
          "<strong>Fix Combination:</strong> Set explicit standard operating procedures (SOPs) for handoffs, shared documentation in Slack/Teams, regular overlap syncs, and clear task ownership.",
          "<strong>Outcome:</strong> The team captures global 24-hour talent and diverse market contacts while minimizing wasted coordination energy."
        ],
        takeaway: "Virtual teams unlock global human and social capital, but only outperform face-to-face teams when leaders actively engineer trust, norms, and clear “identification &amp; combination” routines."
      },
      examTip: "Be ready to name the exact <strong>2 advantages</strong> (geographic freedom → human capital; wider contacts → social capital) and <strong>2 challenges</strong> (<em>identification</em> and <em>combination</em> → avoiding <em>process loss</em>)."
    },

    /* ---------------------------------------------------------------- T9 */
    {
      id: "t9", lo: "LO 4-7", short: "Intellectual Property Rights",
      title: "Protecting Intellectual Assets: Intellectual Property Rights",
      summary: `Because rivals can also hire talent and buy technology, companies must actively defend their innovations through <strong>intellectual property (IP) rights</strong> — patents, copyrights, trademarks, trade secrets, and confidentiality/noncompete agreements. Yet IP is far harder to define and protect than physical property like land or machinery: it costs a fortune to develop but almost nothing to copy and broadcast online, and multiple people can use an idea simultaneously. Without reliable state IP enforcement, investors and entrepreneurs lose the incentive to innovate.`,
      keyPoints: [
        "IP management toolkit: <strong>patents</strong>, <strong>copyrights</strong>, <strong>trademarks</strong>, <strong>trade secrets</strong>, plus <strong>employment contracts with confidentiality and noncompete clauses</strong> (since employees can become disgruntled and patents eventually expire).",
        "If the state doesn’t reliably protect IP rights, firms and investors have far less incentive to fund new products, software, pharmaceuticals, or biotech.",
        "<strong>Cost structure of IP:</strong> very high up-front <strong>development costs</strong> paired with near-zero <strong>marginal costs</strong> of reproduction and distribution (especially over the Internet).",
        "<strong>Hard to police &amp; observe:</strong> unlike a stolen truck, IP can be stolen simply by broadcasting it; possession and deployment aren’t easily visible.",
        "<strong>Simultaneous use (non-rivalrous):</strong> one person using an idea doesn’t stop others from using it at the exact same time — unlike physical assets.",
        "<strong>Hard to trace:</strong> new ideas routinely build on older ideas, making ownership lines blurry and legal battles frequent in IP-heavy sectors (telecom, e-commerce, software, biotech).",
        "<strong>IBM vs. Groupon:</strong> IBM held foundational e-commerce patents from 1990s online pioneer Prodigy. Amazon ($49.8M), Google ($35M), and X ($36M) paid licensing fees; Groupon refused (calling IBM a “patent troll”), went to a 2-week trial in July 2018, and lost — a jury awarded IBM <strong>$83.5 million</strong> after just 6 hours.",
        "IBM holds <strong>100,000+ patents</strong>, generating <strong>$366 million in licensing revenue in 2023</strong> — enforcing IP both earns revenue and deters free-riders."
      ],
      definitions: [
        { term: "Intellectual property rights", def: "Legal rights protecting intangible knowledge resources owned by a firm — including patents, copyrights, trademarks, and trade secrets — essential to preserving incentives to innovate." },
        { term: "Marginal cost of IP", def: "The extra cost of reproducing and distributing one more copy of an idea, software, or digital good — typically almost zero once developed." },
        { term: "Patent troll", def: "A pejorative label for a company accused of using a large patent portfolio primarily as a legal club to extract money from other firms (Groupon’s accusation against IBM)." }
      ],
      formulas: [
        { name: "The IP Economics Paradox", formula: "High Fixed Development Cost + ≈$0 Marginal Reproduction Cost + Simultaneous Use → Easy Piracy → Requires Legal IP Protection to Attract Investors", explain: "Explains why software, drugs, and digital media rely heavily on patents, copyrights, and litigation." }
      ],
      tables: [
        { title: "Physical Property vs. Intellectual Property",
          headers: ["Characteristic", "Physical Assets (plant, land, equipment)", "Intellectual Property (software, ideas, patents)"],
          rows: [
            ["Reproduction / marginal cost", "High (must build another factory/machine)", "Near zero — especially over the Internet"],
            ["Simultaneous use", "Impossible (if I drive the truck, you can’t)", "Possible — many can use the same idea at once"],
            ["Theft &amp; policing", "Visible physical removal; easy to detect", "Stolen simply by broadcasting; hard to observe"],
            ["Origin / traceability", "Clear physical ownership", "New ideas build on old ideas; hard to trace"]
          ] }
      ],
      example: {
        title: "Applied case: IBM vs. Groupon — The High Cost of Ignoring IP Precedent",
        context: "IBM partnered on 1990s online service Prodigy and retained foundational e-commerce patents.",
        table: { headers: ["Company", "Response to IBM’s Patents", "Financial Outcome"], rows: [
          ["Amazon.com", "Negotiated license", "Paid <strong>$49.8M</strong>"],
          ["Google / X", "Negotiated licenses", "Paid <strong>$35M</strong> / <strong>$36M</strong>"],
          ["Groupon", "Refused to license; called IBM a “patent troll”", "Lost 2018 jury trial in 6 hours → ordered to pay <strong>$83.5M</strong>"]
        ] },
        steps: [
          "<strong>IBM’s winning argument:</strong> Industry precedent — major peers already paid to license the exact same foundational patents.",
          "<strong>Strategic signal:</strong> Beyond the $83.5M award, IBM signaled to the market that its 100,000+ patent portfolio ($366M revenue in 2023) will be aggressively enforced."
        ],
        takeaway: "Intellectual property isn’t just defensive paperwork — actively licensing and enforcing IP creates revenue and protects R&amp;D investments."
      },
      examTip: "Be able to list the <strong>four unique reasons IP is harder to protect than physical property</strong>: (1) high development / near-zero marginal cost, (2) hard to observe/police (stolen by broadcast), (3) simultaneous use, and (4) new ideas build on old ideas."
    },

    /* ---------------------------------------------------------------- T10 */
    {
      id: "t10", lo: "LO 4-7", short: "Dynamic Capabilities",
      title: "Dynamic Capabilities: Winning in Volatile Industries",
      summary: `In fast-changing, Internet- and tech-disrupted markets, traditional <strong>baseline capabilities</strong> (like supply-chain routines or distribution access) can quickly become obsolete — and patents eventually expire. <strong>Dynamic capabilities</strong> explain sustained success in volatile industries: they are a firm’s adaptive capacity to continuously <strong>sense</strong> opportunities and threats, <strong>seize</strong> value by mobilizing resources, and <strong>transform</strong> (reconfigure) its assets over time. Rather than defending one static advantage forever, dynamic capabilities generate a <strong>series of temporary advantages</strong>.`,
      keyPoints: [
        "Even rare, hard-to-imitate <strong>baseline capabilities</strong> (supply chain, manufacturing, distribution) can be eroded by disruptive technologies and shifting consumer demands.",
        "<strong>Dynamic capabilities</strong> define a firm’s ability to <em>innovate, adapt, and foster change</em> that is favorable to customers and unfavorable to competitors (examples: Apple, Alphabet/Google, Meta).",
        "<strong>Activity 1 — Sensing:</strong> identifying, developing, and assessing technological opportunities (and threats) tied to uncertain future customer needs.",
        "<strong>Activity 2 — Seizing:</strong> mobilizing resources to focus on those needs and opportunities in order to capture value.",
        "<strong>Activity 3 — Transforming (or Shifting):</strong> continuing the ongoing process of renewal — reconfiguring existing assets, baseline capabilities, and knowledge.",
        "Dynamic capabilities span many strategic activities: <strong>product development</strong>, <strong>strategic decision making</strong>, and <strong>acquisitions</strong>.",
        "<strong>Cisco Systems</strong> built a standout dynamic capability in <em>identifying, evaluating, and seamlessly integrating acquired companies</em> — rivals can copy pieces, but Cisco’s cumulative configuration keeps it ahead.",
        "<strong>Core shift in volatile markets:</strong> traditional permanent advantages become less relevant — instead, dynamic capabilities enable a <strong>series of temporary advantages</strong> through continual new resource configurations."
      ],
      definitions: [
        { term: "Dynamic capabilities", def: "A firm’s capacity to sense and seize new opportunities, generate new knowledge, and reconfigure (transform) existing assets and capabilities — enabling it to innovate and adapt in volatile industries." },
        { term: "Baseline capabilities", def: "Functional and operational routines (e.g., supply chain management, manufacturing, distribution access) that drive success in stable markets but can quickly become obsolete in volatile markets." },
        { term: "Sensing", def: "First activity of dynamic capabilities: identifying, developing, and assessing technological opportunities and threats related to uncertain future customer needs." },
        { term: "Seizing", def: "Second activity of dynamic capabilities: mobilizing resources and structures to focus on sensed opportunities and capture value." },
        { term: "Transforming (Shifting)", def: "Third activity of dynamic capabilities: continuous renewal and reconfiguration of existing assets, knowledge, and baseline capabilities as markets evolve." }
      ],
      formulas: [
        { name: "Dynamic Capabilities Cycle", formula: "Sensing (spot shift) → Seizing (mobilize &amp; capture) → Transforming (renew &amp; reconfigure) → Series of Temporary Advantages", explain: "In volatile markets, sustainable performance comes from stringing together temporary advantages." }
      ],
      visual: `
        <div class="dc-cycle">
          <div class="dc-box d1"><div class="dc-badge">1</div><b>Sensing</b><p>Identify &amp; assess emerging tech opportunities, threats, and customer shifts.</p></div>
          <div class="dc-arr">➜</div>
          <div class="dc-box d2"><div class="dc-badge">2</div><b>Seizing</b><p>Mobilize resources, investments, and teams to capture value from the opportunity.</p></div>
          <div class="dc-arr">➜</div>
          <div class="dc-box d3"><div class="dc-badge">3</div><b>Transforming</b><p>Continuously renew and reconfigure baseline assets, knowledge &amp; capabilities.</p></div>
        </div>
        <p class="caption">The Three Primary Activities of Dynamic Capabilities → Building a Series of Temporary Advantages</p>`,
      tables: [
        { title: "Baseline Capabilities vs. Dynamic Capabilities",
          headers: ["Dimension", "Baseline Capabilities", "Dynamic Capabilities"],
          rows: [
            ["Best suited for", "Stable, predictable markets", "Volatile, fast-changing, tech-disrupted industries"],
            ["Examples", "Supply chain management, manufacturing, distribution access", "Sensing shifts, product development, strategic decision making, acquisition integration (Cisco)"],
            ["Nature of advantage", "Defending a single static competitive advantage", "Creating a continuous <strong>series of temporary advantages</strong> via resource reconfiguration"]
          ] }
      ],
      example: {
        title: "Applied case: Cisco Systems’ Acquisition Dynamic Capability",
        context: "In networking and enterprise tech, technologies shift faster than any single firm can invent everything in-house.",
        steps: [
          "<strong>Sensing:</strong> Cisco continuously scans emerging networking/cloud technologies and identifies promising startup acquisition targets.",
          "<strong>Seizing:</strong> Moves rapidly to evaluate and acquire selected firms before rivals do.",
          "<strong>Transforming:</strong> Seamlessly integrates acquired teams, IP, and products into Cisco’s existing portfolio and sales channels.",
          "<strong>Why rivals struggle to copy it:</strong> Even if competitors imitate Cisco’s acquisition checklist, Cisco’s cumulative resource configuration and integration routines keep it ahead through wave after wave of temporary advantages."
        ],
        takeaway: "In volatile industries, the ultimate advantage isn’t what you know today — it’s how fast you can sense, seize, and reconfigure what you know tomorrow."
      },
      examTip: "Memorize the exact trio <strong>Sensing → Seizing → Transforming</strong> and the key exam phrase: in volatile markets, dynamic capabilities create a <strong>“series of temporary advantages.”</strong>"
    }
  ],

  /* Extra flashcards beyond all topic definitions */
  extraFlashcards: [
    { topic: "t1", front: "Formula for Intellectual Capital (LO 4-1)", back: "Intellectual capital = Market value of firm − Book value of firm." },
    { topic: "t1", front: "How did intangible assets’ share of S&P 500 market value change from 1975 to 2020?", back: "Soared from 17% (1975) to 84% (2020) (Ocean Tomo). S&P 500 traded at 5.1× book value by late 2024 vs. book = 95% of market value in 1978." },
    { topic: "t1", front: "Boeing (opening case) illustrates…", back: "Degrading engineering culture & silencing workers (moving HQ Seattle→Chicago, cutting costs over safety) ruined intellectual capital: 737 Max crashes, 2024 door blowout, >$24B loss." },
    { topic: "t1", front: "Tom Stewart’s three ways to protect human capital", back: "1) Diversify ownership of vital knowledge via teamwork, 2) Guard against obsolescence with learning programs, 3) Use “golden handcuffs” (plus strong culture/ethics)." },
    { topic: "t2", front: "What are the three legs of the Human Capital “three-legged stool” (Exhibit 4.2)?", back: "Attracting, Developing, and Retaining human capital — if any leg is weak, the stool collapses." },
    { topic: "t2", front: "SAP’s retention impact & Gallup’s engagement numbers", back: "SAP: ±1 percentage point in retention = ~$81M operating profit. Gallup: engaged firms get +16% profitability, +18% productivity, 25–49% lower turnover." },
    { topic: "t2", front: "Recruiting Algorithms (Spotlight 4.1): name two perils from IBM and Amazon.", back: "IBM: dropping degree requirement raised minority candidates passing screening by +63%. Amazon: scrapped resume AI after it learned from male-heavy history to prefer men." },
    { topic: "t3", front: "Name GSK’s leadership development formula and Microsoft’s cautionary evaluation system.", back: "GSK: 2+2+2 formula (2 business units, 2 functions, 2 countries). Microsoft: stack ranking forced internal competition and deterred “A” players from teaming together." },
    { topic: "t3", front: "Visier Insights finding on Internal Pay Equity (Spotlight 4.3)", back: "When incumbents’ pay was adjusted within 1 month of a higher-paid new hire, they stayed 2.5 years; if delayed >1 year, they quit in 13 months — especially top performers." },
    { topic: "t4", front: "List the six competitive arguments for a diverse workforce.", back: "Cost, Resource acquisition, Marketing, Creativity, Problem solving, and Organizational flexibility (C-R-M-C-P-F)." },
    { topic: "t4", front: "Key finding on Social Class Diversity (Paul Ingram)", back: "U.S. workers from lower social-class origins are 32% less likely to become managers (bigger gap than women 27% or Black workers 23%); 60% explained by formal education, NOT intelligence." },
    { topic: "t4", front: "IBM’s SkillsFirst Initiative (Spotlight 4.4) used what three main tools?", back: "1) Skills-based job descriptions without 4-yr degree screens, 2) P-TECH early-college high schools (300+ schools, 27 countries), 3) Manager budget incentives & Dept. of Labor IT apprenticeships." },
    { topic: "t5", front: "List the four potential downsides of very high social capital.", back: "1) Groupthink (kills creative abrasion), 2) Dysfunctional HR (hiring like-minded clones → inertia), 3) Expensive socialization costs, 4) Self-interested agendas/gaming (too many bridges, too little closure)." },
    { topic: "t5", front: "Why do firms invest in Alumni Employees?", back: "Formal offboarding (HubSpot), networks (Cleveland Fed), dinners (eBay), and perks (LinkedIn/Nestlé) raise Glassdoor ratings and generate referrals, boomerang hires, and alliance partners." },
    { topic: "t6", front: "In Exhibit 4.3, who represents Bridging, Closure, and an Isolate?", back: "Mary = Bridging (connects 4 clusters); Crystal, Frank, Jorge, Susan = Closure (tight internal groups); Fred = Isolate (no ties)." },
    { topic: "t6", front: "List the three career advantages of effective social networks.", back: "1) Access to private information, 2) Access to diverse skill sets, 3) Greater power and influence (brokerage)." },
    { topic: "t6", front: "Three actions research suggests for women to network effectively", back: "1) Be a bridge (connect diverse circles), 2) Do it your way (use authentic personal interests like theater), 3) Join a women’s professional network." },
    { topic: "t7", front: "Access Health illustrates…", back: "Codifying tacit knowledge: 500+ illness algorithms (first 300 used ~8,000×/yr each) reused at near-zero marginal cost to save insurers ER/doctor visits." },
    { topic: "t7", front: "SAP Community Network (Spotlight 4.5) illustrates…", back: "Shifting from static Knowledge Stocks to dynamic Knowledge Flows (~3M participants, 4,000 forum posts/day) beyond firm boundaries." },
    { topic: "t8", front: "Virtual teams: name the 2 primary advantages and 2 primary challenges.", back: "Advantages: 1) Wider human capital (no geographic constraint), 2) Richer social capital. Challenges (“identification & combination”): 1) Identifying who has the right knowledge, 2) Combining contributions without process loss." },
    { topic: "t9", front: "Why is Intellectual Property harder to protect than physical assets?", back: "High development cost + near-zero marginal reproduction cost, hard to observe/police (stolen by broadcasting), simultaneous use by many, and new ideas build on old ideas." },
    { topic: "t9", front: "IBM vs. Groupon (2018) illustrates…", back: "Enforcing IP rights: Amazon/Google/X licensed IBM’s Prodigy e-commerce patents, Groupon refused and lost an $83.5M jury verdict in 6 hours." },
    { topic: "t10", front: "Name the three primary activities of Dynamic Capabilities.", back: "1) Sensing (spot opportunities/threats), 2) Seizing (mobilize resources to capture value), 3) Transforming/Shifting (ongoing renewal & reconfiguration)." },
    { topic: "t10", front: "What kind of advantage do Dynamic Capabilities create in volatile markets?", back: "A series of temporary advantages through continual new resource configurations (e.g., Cisco’s acquisition & integration capability)." }
  ],

  quiz: [
    { topic: "t1", q: "According to the chapter, intellectual capital is often simplified as:", options: ["Total assets minus total liabilities", "Firm market value minus book value", "Total revenue minus cost of goods sold", "Total book value divided by market value"], answer: 1, explain: "Intellectual capital = Market value − Book value, capturing intangible assets like talent, reputation, and brands." },
    { topic: "t1", q: "Why do Tesla (15.4×), Netflix (15.2×), and Microsoft (11.3×) have much higher market-to-book ratios than Nucor (1.8×) and GM (0.8×)?", options: ["They invest more heavily in tangible plants and factories", "Knowledge assets drive more value than physical assets", "They carry higher short-term debt relative to equity", "They exclude intangible R&D spending from public filings"], answer: 1, explain: "Knowledge-intensive firms create most of their market value from intangible intellectual capital rather than physical book assets." },
    { topic: "t1", q: "Knowledge that is embedded in employees’ minds from personal experience and shared only with their consent and participation is called:", options: ["Explicit knowledge", "Codified knowledge", "Tacit knowledge", "Baseline knowledge"], answer: 2, explain: "Tacit knowledge resides in people’s heads; explicit knowledge is documented/codified (code, drawings, patents)." },
    { topic: "t2", q: "Viewing attracting, developing, and retaining human capital as a “three-legged stool” emphasizes that:", options: ["Firms should sequence each HR stage one step at a time", "Aggressive recruiting can offset chronic employee turnover", "All three human-capital processes are interdependent", "Retaining veterans outweighs hiring in knowledge firms"], answer: 2, explain: "Just as a stool collapses if one leg breaks, weak retention overloads recruiting and poor hiring undermines development." },
    { topic: "t2", q: "Southwest Airlines watching which applicants enthusiastically support peers during group presentations best illustrates:", options: ["Rigid “lock and key” job-fit screening", "“Hire for attitude, train for skill”", "Forced-curve performance stack ranking", "Targeted competitor team acq-hiring"], answer: 1, explain: "Southwest prioritizes values, attitudes, and teamwork over narrow task-specific skills." },
    { topic: "t2", q: "A firm removes unnecessary college-degree filters from its software recruiting process so capable candidates without four-year degrees can be evaluated on actual technical skills. This practice best illustrates:", options: ["Narrowing the applicant pool via strict credentialism", "Widening talent pools by dropping degree proxies", "Applying forced-curve employee stack ranking", "Executing strategic competitor team acq-hiring"], answer: 1, explain: "Removing unnecessary degree proxies (as IBM did in cybersecurity/software) widens the talent pool and increases access for qualified underrepresented candidates." },
    { topic: "t2", q: "A company trains an AI resume-screening tool on 10 years of male-dominated hiring records and discovers the tool systematically downgrades female applicants. Which hiring risk does this illustrate?", options: ["Cross-generational reverse mentoring", "Algorithmic bias from skewed hiring data", "Early-career graduate program hiring", "Prohibitive employee exit and switching costs"], answer: 1, explain: "AI screening models trained on biased historical data inherit and amplify past discrimination (why Amazon scrapped its experimental hiring AI)." },
    { topic: "t3", q: "When Intel paired junior technical assistants with senior executives so executives could learn updated technical or marketing skills, it used:", options: ["Forced stack ranking", "Reverse mentoring", "Online bozo filtering", "Cohort program hiring"], answer: 1, explain: "Reverse mentoring lets lower-ranking specialists share fresh technical/market insights with senior leaders (e.g., Dennis Carter mentoring Andy Grove)." },
    { topic: "t3", q: "Which performance evaluation system gathers ratings from superiors, direct reports, peers, internal/external customers, and self?", options: ["Forced-curve stack ranking system", "2+2+2 rotational tracking program", "360-degree feedback evaluation", "Rigid lock-and-key job appraisal"], answer: 2, explain: "360-degree feedback supports teamwork, employee involvement, and flatter hierarchies." },
    { topic: "t3", q: "Why do forced-curve (“stack ranking”) performance systems — which require managers to rank a fixed percentage of every team as poor performers — often backfire in knowledge firms?", options: ["They eliminate all meaningful performance differentiation", "They spark internal rivalry and deter stars from top teams", "They guarantee equal year-end bonuses across all departments", "They strengthen internal social capital across business units"], answer: 1, explain: "Forced curves create internal zero-sum rivalry instead of collaboration against external competitors (as seen under Microsoft’s former stack-ranking system)." },
    { topic: "t3", q: "A software firm hires a junior engineer at a higher salary than a top-performing veteran engineer, and waits over a year to adjust the veteran’s pay. What is the most likely strategic consequence?", options: ["Higher retention since veterans value tenure over base pay", "Voluntary turnover of top incumbents over pay inequity", "Stronger bridging social capital across engineering teams", "Lower external recruiting expenses over the next decade"], answer: 1, explain: "Delayed pay-equity adjustments trigger rapid resignations among high performers (Visier found incumbents left within ~13 months vs. 2.5 years when adjusted promptly)." },
    { topic: "t4", q: "PwC former CEO Jim Schiro said “six people with different perspectives have a better shot at solving complex problems than sixty people who all think alike.” This illustrates which diversity argument?", options: ["Cost argument", "Marketing argument", "Problem-solving argument", "Resource acquisition argument"], answer: 2, explain: "Heterogeneous groups analyze problems more thoroughly from diverse angles." },
    { topic: "t4", q: "Why does overlooking social-class diversity (such as favoring elite educational pedigrees over demonstrated ability) weaken an organization’s human capital?", options: ["Workers from modest origins lack core managerial aptitude", "It excludes capable talent and narrows strategic viewpoints", "It artificially reduces voluntary turnover rates to near zero", "It builds excessive external bridging social capital ties"], answer: 1, explain: "Research shows lower social-class origins create a major managerial advancement barrier largely driven by formal education filters rather than ability." },
    { topic: "t4", q: "A tech company removes strict four-year college degree requirements from cybersecurity job postings and evaluates candidates on demonstrated technical skills and apprenticeships instead. What strategic advantage does this create?", options: ["It narrows the candidate pool to reduce HR screening time", "It widens talent pools by dropping unneeded degree filters", "It replaces internal social capital with explicit knowledge", "It removes any ongoing need for formal employee development"], answer: 1, explain: "Skills-first hiring (like IBM’s SkillsFirst Initiative) unlocks overlooked human capital and improves workforce diversity without sacrificing capability." },
    { topic: "t5", q: "Why is a Nobel Prize–winning scientist working collaboratively with 10 peers far more likely to stay than one given identical pay and a solo lab?", options: ["Significantly lower base salary expectations", "Firm-specific social ties bind them to peers", "Strict long-term noncompete legal agreements", "Greater access to codified explicit knowledge"], answer: 1, explain: "Social capital ties mobile knowledge workers to colleagues and creates unique, hard-to-copy RBV bundles." },
    { topic: "t5", q: "Recruiting a well-connected star (like Michael Reene at Third Millennium) who brings whole teams of former colleagues along is called:", options: ["Organizational groupthink", "The Pied Piper effect", "Tight network closure", "Virtual process loss"], answer: 1, explain: "Hiring via personal networks leverages the Pied Piper effect." },
    { topic: "t5", q: "Which downside of very high social capital suppresses Dorothy Leonard’s “creative abrasion” and contributed to blunders at Digital Equipment and Polaroid?", options: ["Isolate syndrome", "Groupthink", "Process loss", "Stereotype threat"], answer: 1, explain: "Excessive closure breeds groupthink — reluctance to challenge shared beliefs." },
    { topic: "t5", q: "Self-interested individuals playing groups off one another is MOST likely when an organization has:", options: ["High network closure and very few external bridges", "High bridging ties without sufficient closure", "Mostly disconnected isolates across departments", "Zero reliance on geographically dispersed teams"], answer: 1, explain: "Without closure’s peer visibility, brokers can distort or withhold information across disconnected groups." },
    { topic: "t6", q: "In Exhibit 4.3’s simplified social network, Mary connects four otherwise disconnected clusters. Mary illustrates:", options: ["An unlinked network isolate", "High internal group closure", "Bridging relationships", "Cohesive team groupthink"], answer: 2, explain: "Bridging relationships link separate groups, giving brokers timely, diverse information and influence." },
    { topic: "t6", q: "In Exhibit 4.3, Fred has zero connections to anyone else. In social network analysis, Fred is labeled:", options: ["A broker", "A bridge", "An isolate", "A closed node"], answer: 2, explain: "Individuals with no linkages in a network map are called isolates." },
    { topic: "t6", q: "Which is NOT one of the three unique career advantages provided by effective social networks?", options: ["Access to private information", "Access to diverse skill sets", "Greater power and influence (brokerage)", "Guaranteed lifetime employment"], answer: 3, explain: "The three career advantages are private information, diverse skill sets, and power." },
    { topic: "t7", q: "Access Health’s “clinical decision architecture” (500+ illness algorithms reused ~8,000 times/yr each) is a prime example of:", options: ["Codifying tacit into explicit knowledge", "Insular clinical groupthink in healthcare", "Forced-curve stack ranking of nursing staff", "Defensive patent-portfolio litigation trolling"], answer: 0, explain: "Capturing clinical knowledge into software lets nurses reuse it cheaply without reinventing the wheel." },
    { topic: "t7", q: "A software company runs an open online community where millions of users and engineers solve thousands of technical questions daily rather than relying solely on static printed manuals. This prioritizes:", options: ["Hoarding static knowledge stocks away from outsiders", "Dynamic flows that replenish knowledge stocks", "Eliminating codified explicit knowledge from operations", "Prioritizing physical book assets over human capital"], answer: 1, explain: "In fast-moving industries, static knowledge stocks go stale quickly; dynamic knowledge flows (like SAP’s Community Network) keep knowledge fresh." },
    { topic: "t8", q: "What are the two primary ADVANTAGES of virtual teams?", options: ["Zero team process loss and stronger in-person cohesion", "Broader geographic human capital and richer social ties", "Lower enterprise IT spending and fewer external stakeholders", "Guaranteed career advancement and zero proximity bias"], answer: 1, explain: "Virtual teams transcend geography to tap wider talent pools and broader stakeholder networks." },
    { topic: "t8", q: "When a virtual team fails at “identification and combination” due to low trust, weak norms, or dispersion, it suffers from:", options: ["Closure", "Process loss", "Creative abrasion", "Acq-hiring"], answer: 1, explain: "Process loss occurs when inefficient interaction dynamics divert team time and energy away from goals." },
    { topic: "t9", q: "Which characteristic makes intellectual property fundamentally harder to protect than physical assets?", options: ["High marginal cost of copying physical blueprints", "Low up-front research and development investment", "Simultaneous use and near-zero copying cost", "Easy visual tracking of who holds an invention"], answer: 2, explain: "IP has high development cost, near-zero reproduction/distribution cost, and can be used simultaneously by anyone who gets it." },
    { topic: "t9", q: "When a competitor uses a firm’s patented e-commerce technology without paying licensing fees while major rivals already pay to license it, what does actively enforcing the patent achieve?", options: ["It converts explicit code into proprietary tacit knowledge", "It protects R&D returns and signals strong IP defense", "It removes the ongoing need for dynamic capabilities", "It lowers the firm’s overall market-to-book ratio"], answer: 1, explain: "Enforcing patents against unlicensed rivals protects R&D returns and signals serious IP commitment (as IBM demonstrated in its licensing dispute with Groupon)." },
    { topic: "t10", q: "What are the three primary activities of dynamic capabilities?", options: ["Attracting, developing, and retaining", "Sensing, seizing, and transforming", "Narrowing, slowing, and closing", "Scanning, monitoring, and auditing"], answer: 1, explain: "Sensing opportunities/threats, seizing value by mobilizing resources, and transforming/reconfiguring assets." },
    { topic: "t10", q: "In highly volatile markets, dynamic capabilities enable a firm to create:", options: ["A single permanent, unassailable market advantage", "A series of temporary competitive advantages", "Zero ongoing need for internal product development", "Complete insulation from technological disruption"], answer: 1, explain: "Static advantages erode quickly in turbulent industries; dynamic capabilities string together temporary advantages (e.g., Cisco)." },
    { topic: "t10", q: "In the Issue for Debate on Remote Work, what is “proximity bias”?", options: ["Remote employees choosing homes near corporate hubs", "Managers favoring on-site staff over remote peers", "Software engineers refusing to share peer code reviews", "Executives outlawing flexible hybrid work schedules"], answer: 1, explain: "Proximity bias leads managers to overlook remote staff for tasks, mentoring, raises, and promotions (30% lower promotion likelihood)." }
  ],

  exercises: [
    {
      id: "ex-ch4-know", type: "drill", title: "Explicit vs. Tacit Knowledge Sorter",
      intro: "Classify each item as <strong>Explicit knowledge</strong> or <strong>Tacit knowledge</strong>.",
      options: ["Explicit knowledge", "Tacit knowledge"],
      items: [
        { text: "Engineering drawings and CAD blueprints", answer: "Explicit knowledge" },
        { text: "A veteran nurse’s intuitive judgment built over 20 years", answer: "Tacit knowledge" },
        { text: "Access Health’s documented 500-illness diagnostic software algorithms", answer: "Explicit knowledge" },
        { text: "A star consultant’s personal feel for reading client politics", answer: "Tacit knowledge" },
        { text: "Registered patents, written SOP manuals, and source code", answer: "Explicit knowledge" },
        { text: "Creative insights shared between two engineers only when they trust each other", answer: "Tacit knowledge" },
        { text: "SAP’s published technical library and e-learning catalog", answer: "Explicit knowledge" },
        { text: "Unwritten craft know-how that walks out the door when an employee quits", answer: "Tacit knowledge" }
      ]
    },
    {
      id: "ex-ch4-stool", type: "drill", title: "Three-Legged Stool: Attract, Develop, or Retain?",
      intro: "Classify each company practice into its leg of the Human Capital stool (Exhibit 4.2).",
      options: ["Attracting", "Developing", "Retaining"],
      items: [
        { text: "Alan Cooper’s online “bozo filter” pre-interview test", answer: "Attracting" },
        { text: "Toyota placing research labs next to Stanford, MIT, and U. of Michigan", answer: "Attracting" },
        { text: "GlaxoSmithKline’s 2+2+2 formula (2 units, 2 functions, 2 countries)", answer: "Developing" },
        { text: "Intel’s intranet skill-based mentoring &amp; reverse mentoring program", answer: "Developing" },
        { text: "Adjusting an incumbent’s salary within 1 month of a higher-paid new hire (pay equity)", answer: "Retaining" },
        { text: "Novo Nordisk bringing patients to meet employees so they see the lives they save", answer: "Retaining" },
        { text: "Southwest observing peer support during group applicant presentations", answer: "Attracting" },
        { text: "Solectron providing 95 hours of annual training to fight 20% skill obsolescence", answer: "Developing" },
        { text: "Shell letting employees switch internal jobs with 2 months’ notice", answer: "Retaining" },
        { text: "Using 360-degree evaluation and feedback systems", answer: "Developing" },
        { text: "IBM removing 4-year degree filters via SkillsFirst to expand its candidate pool", answer: "Attracting" },
        { text: "Accommodating working families and offering nonfinancial amenities", answer: "Retaining" }
      ]
    },
    {
      id: "ex-ch4-div", type: "drill", title: "Match the Six Diversity Arguments",
      intro: "Match each scenario to the exact competitive argument for workforce diversity.",
      options: ["Cost", "Resource acquisition", "Marketing", "Creativity", "Problem solving", "Organizational flexibility"],
      items: [
        { text: "Effective diversity management lowers expensive employee turnover", answer: "Cost" },
        { text: "A strong inclusive reputation helps win top women &amp; minority talent in shrinking pools", answer: "Resource acquisition" },
        { text: "Employees with global roots bring cultural insight to foreign &amp; domestic campaigns", answer: "Marketing" },
        { text: "Less conformity to past norms sparks novel ideas and fresh approaches", answer: "Creativity" },
        { text: "Six people with different perspectives analyze complex client issues better than sixty who think alike", answer: "Problem solving" },
        { text: "Less rigid, more fluid internal systems react faster and more cheaply to market changes", answer: "Organizational flexibility" }
      ]
    },
    {
      id: "ex-ch4-soc", type: "drill", title: "Social Capital & Network Diagnostic",
      intro: "Identify the exact social-capital or network concept shown in each situation.",
      options: ["Closure", "Bridging", "Isolate", "Groupthink", "Pied Piper effect", "Alumni social capital"],
      items: [
        { text: "Mary connects four otherwise separate clusters in Exhibit 4.3, gaining diverse info", answer: "Bridging" },
        { text: "Crystal’s tightly linked group enforces norms easily, stops free-riding, and supports members in crises", answer: "Closure" },
        { text: "Fred has zero ties to anyone in the network map", answer: "Isolate" },
        { text: "Collegial firms like Digital Equipment and Polaroid stop questioning shared beliefs, killing creative abrasion", answer: "Groupthink" },
        { text: "Michael Reene joins Third Millennium and brings a wave of former IBM &amp; Andersen colleagues", answer: "Pied Piper effect" },
        { text: "HubSpot throws “graduation parties” and eBay hosts “Class of…” dinners for former staff", answer: "Alumni social capital" },
        { text: "A broker with too little oversight plays two unconnected departments off each other", answer: "Bridging", explain: "Excessive bridging without enough closure enables opportunistic gaming." },
        { text: "Former employees return as boomerang hires or recommend their old firm as a supplier", answer: "Alumni social capital" }
      ]
    },
    {
      id: "ex-ch4-ipdc", type: "drill", title: "IP Protection & Dynamic Capabilities Classifier",
      intro: "Classify each action into <strong>IP Rights</strong>, <strong>Sensing</strong>, <strong>Seizing</strong>, <strong>Transforming</strong>, or <strong>Process Loss</strong>.",
      options: ["IP Rights", "Sensing", "Seizing", "Transforming", "Process Loss"],
      items: [
        { text: "IBM licensing Prodigy e-commerce patents and suing Groupon for infringement", answer: "IP Rights" },
        { text: "Identifying and assessing emerging AI threats and shifts in customer demand", answer: "Sensing" },
        { text: "Mobilizing R&amp;D capital and teams to acquire and scale a promising startup", answer: "Seizing" },
        { text: "Continuously reconfiguring baseline manufacturing and product assets as markets evolve", answer: "Transforming" },
        { text: "Using confidentiality and noncompete clauses to stop departing staff from sharing secrets", answer: "IP Rights" },
        { text: "A global virtual team wastes days because poor norms and low trust block information sharing", answer: "Process Loss" },
        { text: "Cisco seamlessly integrating acquired firms’ resources into a new portfolio configuration", answer: "Transforming" },
        { text: "Tracking uncertain future technologies before rivals spot customer shifts", answer: "Sensing" }
      ]
    },
    {
      id: "ex-ch4-remote", type: "case", title: "Issue for Debate: The Career Implications of Remote Work",
      scenario: `<p>About 20% of college-educated workers work fully remotely for location freedom, work-life balance, and fewer distractions. Yet research shows remote workers are <strong>30% less likely to be promoted</strong>; nearly <strong>90% of CEOs</strong> prioritize on-site staff for projects, raises, and promotions; <strong>72% of managers</strong> prefer staff in-office; and <strong>42% admit sometimes forgetting remote workers</strong> (<strong>proximity bias</strong>). At one Fortune 500 firm, on-site software engineers got <strong>22% more code feedback</strong> (female engineers got <strong>40% less</strong> remotely). Remote staff also struggle to build social networks — especially junior/new hires.</p>`,
      questions: [
        { q: "1. Connect the remote-work debate to Chapter 4’s concepts of Human Capital, Social Capital, and Virtual Teams.", model: "<strong>Human capital (developing):</strong> remote workers receive less mentoring and code feedback (22%–40% gap), slowing skill growth. <strong>Social capital:</strong> weaker informal ties reduce access to <em>private information</em>, <em>bridging opportunities</em>, and leadership visibility — hurting early-career workers most. <strong>Virtual teams:</strong> proximity bias creates <em>process loss</em> when managers forget remote contributors during “identification and combination.”" },
        { q: "2. Is it appropriate for firms to penalize remote workers, or is it a management failure?", model: "While some face-to-face spontaneity aids tacit knowledge sharing, <em>forgetting</em> remote staff (42%) or giving female engineers 40% less feedback is an unfair <strong>proximity bias</strong> and poor virtual-team leadership. Firms should judge output objectively (e.g., 360-degree feedback, structured mentoring) rather than mere “face time.”" },
        { q: "3. What concrete actions can remote workers take to limit these career costs?", model: "1) Proactively build <strong>bridging ties</strong> across teams via video check-ins, internal forums, and mentors; 2) Make deliverables visible to senior leaders; 3) Request regular structured feedback; 4) Consider strategic hybrid/in-person visits for key milestones (like Marylynn Rodriguez’s twice-weekly commute early in her career) while weighing personal work-life tradeoffs (like Christy Tabors)." }
      ]
    },
    {
      id: "ex-ch4-boeing", type: "case", title: "Applied Case: Rebuilding Boeing’s Intellectual Assets",
      scenario: `<p>Recall Boeing’s opening case: HQ moved from Seattle to Chicago, cost-cutting eclipsed engineering safety, whistleblowers were punished, two 737 Max jets crashed, a 2024 777 door blew off mid-flight, losses topped $24B, and new CEO Kelly Ortberg relocated back to Seattle to walk shop floors.</p>`,
      questions: [
        { q: "1. Use Chapter 4’s concepts (tacit knowledge, socially complex processes, social capital) to diagnose why Boeing failed.", model: "Building safe jetliners depends on <strong>tacit engineering knowledge</strong> and <strong>socially complex processes</strong> (leadership proximity, safety culture, psychological trust). Moving HQ to Chicago broke <em>social capital</em> between executives and engineers; punishing whistleblowers destroyed trust so workers stopped sharing tacit safety concerns." },
        { q: "2. Evaluate CEO Kelly Ortberg’s turnaround moves using Exhibit 4.4 (Human Capital, Social Capital, Technology).", model: "Moving back to Seattle, meeting junior staff, walking shop floors, and cutting bureaucracy directly rebuild <strong>social capital</strong> and <strong>closure/trust</strong>. To sustain recovery, Ortberg should also pair this with <strong>360-degree evaluations</strong> (rewarding safety/values, not just cost cuts), transparent digital reporting channels (technology), and rebuilding Boeing’s <strong>dynamic capabilities</strong> to sense and fix quality risks before crises." }
      ]
    },
    {
      id: "ex-ch4-review", type: "case", title: "Summary Review Questions (from the textbook)",
      scenario: "<p>Practice answering each question thoroughly before revealing the model answer.</p>",
      questions: [
        { q: "1. Explain the role of knowledge in today’s competitive environment.", model: "In the knowledge economy, wealth comes from managing knowledge workers and intellectual capital rather than physical/financial assets. Intangibles jumped from 17% (1975) to 84% (2020) of S&amp;P 500 value, pushing market-to-book ratios far above 1 (e.g., Tesla 15.4×, Microsoft 11.3×). New knowledge arises from the ongoing interaction of <em>explicit</em> and <em>tacit</em> knowledge supported by leadership, culture, and trust." },
        { q: "2. Why must managers recognize the interdependence of attracting, developing, and retaining talented professionals?", model: "They operate like a <strong>three-legged stool</strong> (Exhibit 4.2): weakness in any one collapses the system. Poor hiring undermines development and retention; weak retention forces endless recruiting (“speeding up a transfusion” while bleeding) and wastes training investments (at SAP, 1% retention = ~$81M operating profit)." },
        { q: "3. What are some potential downsides for firms that engage in a “war for talent”?", model: "1) Overpaying newcomers creates <strong>internal pay inequity</strong>, causing loyal top performers to quit (Visier Insights: 13 months if unadjusted); 2) Paying solely via bidding wars ignores that money isn’t the top retention driver; 3) Divisive evaluation tools like <strong>stack ranking</strong> pit stars against one another; 4) Relying on hasty recruiting algorithms can amplify bias (Amazon, degree screens); 5) Hiring “free agents” without building <strong>social capital</strong> means they quickly leave for the next higher bid." },
        { q: "4. Discuss the need for managers to use social capital in leveraging human capital both within and across the firm.", model: "Human capital stock alone is necessary but not sufficient — knowledge is tacit and workers are mobile free agents. Internal <strong>social capital</strong> (team ties, closure) fosters trust, knowledge sharing, and retention (Nobel scientists example), while <strong>bridging relationships</strong> and external ties (alumni, customers, suppliers) infuse diverse ideas and resources. Managers must balance closure and bridging to avoid <em>groupthink</em> or opportunistic gaming." },
        { q: "5. Discuss the key role of technology in leveraging knowledge and human capital.", model: "Technology (1) connects leaders and staff to build shared purpose and decentralize decisions (Cisco’s IWE), (2) enables <strong>virtual teams</strong> (Slack, Zoom, Teams; Microsoft) to tap global human &amp; social capital, (3) <strong>codifies</strong> tacit expertise into cheap, reusable explicit systems (Access Health’s 500+ algorithms), and (4) powers external <strong>knowledge flows</strong> (SAP’s 3M-member Community Network) that continuously replenish knowledge stocks." }
      ]
    }
  ],

  careerTips: [
    { title: "Audit how your employer invests in Human Capital", text: "Check whether your firm actively attracts, develops, and retains talent — and take full advantage of tuition reimbursement, mentoring, and rotational programs." },
    { title: "Value workplace diversity", text: "Notice whether gender, age, ethnicity, and social-class diversity are encouraged; homogeneous workplaces limit strategic perspectives and career growth." },
    { title: "Build a broad social network (watch for groupthink)", text: "Cultivate both strong trusted ties and wide bridging connections across silos to gain private information, diverse skills, and visibility — especially if working remotely." },
    { title: "Leverage technology to expand your knowledge", text: "Master your firm’s collaboration and knowledge-management tools (or external platforms/communities if your firm lags) to multiply the value of your own human capital." }
  ]
});
