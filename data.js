/* ==========================================================================
   Foundation Model Principal PM Playbook — Content & Scenario Data
   ========================================================================== */

const GLOSSARY_TERMS = [
  // PM & Scheduling
  { term: "Gantt", cat: "PM Craft", def: "A horizontal bar chart showing project tasks over time, including start dates, durations, and which tasks depend on others." },
  { term: "Critical Path", cat: "PM Craft", def: "The longest chain of dependent tasks in a project. If anything on the Critical Path slips by 1 week, the entire launch date slips by 1 week." },
  { term: "Dual-Track Roadmapping", cat: "PM Craft", def: "Running two tracks in parallel: a long-term R&D track (building the big AI model) and a fast-win track (shipping small revenue improvements every 6 weeks)." },
  { term: "Stage-Gate", cat: "PM Craft", def: "An objective Go/No-Go checkpoint between project phases where leadership verifies proof before unlocking the next chunk of budget or traffic." },
  { term: "Brooks's Law", cat: "PM Craft", def: "The classic software rule: 'Adding manpower to a late project makes it later' — because onboarding and extra meetings slow everyone down." },
  { term: "LOE", cat: "PM Craft", def: "Level of Effort — the total amount of work (usually measured in Engineer-Months) needed to complete a project, separate from calendar time." },
  { term: "P50", cat: "PM Craft", def: "50th-percentile estimate — the 'coin-flip' expected finish date where you have a 50% chance of finishing on time." },
  { term: "P90", cat: "PM Craft", def: "90th-percentile estimate — a safer, buffered date (usually +30% longer than P50) that Principal PMs commit to executives." },
  { term: "OKR", cat: "PM Craft", def: "Objectives and Key Results — the quarterly goal-setting framework teams are graded on." },
  { term: "QBR", cat: "PM Craft", def: "Quarterly Business Review — the executive meeting where teams present progress, business impact, and asks to VPs/SVPs." },
  { term: "RAG", cat: "PM Craft", def: "Red / Amber / Green — a traffic-light status format used in executive updates to flag whether a project is on track (Green), at risk (Amber), or blocked (Red)." },
  { term: "Pre-Mortem", cat: "PM Craft", def: "A planning exercise done BEFORE launch where the team imagines the project failed and works backward to prevent every likely cause." },
  { term: "Lighthouse", cat: "PM Craft", def: "The first eager partner team you co-build with to prove a big win, creating organic excitement so other teams want to adopt your platform." },
  { term: "Holiday Code Freeze", cat: "Retail Ops", def: "The blackout window (typically Oct 15 – Nov 30 at major retailers) when risky software launches are paused to protect Black Friday & Cyber Monday uptime." },
  { term: "Time to First Dollar", cat: "PM Craft", def: "How quickly a project generates its first real measurable revenue — critical for keeping executive support during multi-quarter AI builds." },

  // Business & Finance
  { term: "GMV", cat: "Business", def: "Gross Merchandise Value — total dollar value of all goods sold on the site (before subtracting product cost or shipping)." },
  { term: "Contribution Margin", cat: "Finance", def: "The actual profit left from a sale after subtracting variable costs (like cost of goods, shipping, and GPU serving costs)." },
  { term: "ROAS", cat: "Ads Business", def: "Return on Ad Spend — how many dollars in sales an advertiser earns for every $1 they spend on Walmart Connect ads." },
  { term: "RPM", cat: "Ads Business", def: "Revenue Per Mille (1,000 views) — how much ad revenue the platform earns per 1,000 page views or searches." },
  { term: "CapEx", cat: "Finance", def: "Capital Expenditure — big upfront investments in long-term assets like buying GPU server clusters." },
  { term: "OpEx", cat: "Finance", def: "Operating Expenditure — ongoing monthly running costs like cloud GPU rentals, electricity, and team salaries." },
  { term: "COGS", cat: "Finance", def: "Cost of Goods Sold — direct costs required to deliver the service (for AI models, the GPU electricity & server bill to answer shopper requests)." },
  { term: "P&L", cat: "Finance", def: "Profit and Loss statement — the financial scorecard a VP owns, showing revenue minus costs." },
  { term: "LTV", cat: "Business", def: "Lifetime Value — the total profit a customer generates over months or years of repeat shopping, not just one click." },
  { term: "Global Holdout", cat: "Experimentation", def: "A small slice of shoppers (e.g., 2%) kept on the old experience for months to measure true long-term profit and catch hidden side effects." },
  { term: "Whole-Page Optimization", cat: "Strategy", def: "Choosing the best mix of organic items and sponsored ads on a single page together, balancing short-term ad profit against long-term shopper trust." },
  { term: "Cannibalization", cat: "Business", def: "When a paid ad simply steals a sale that the shopper would have bought organically anyway — creating zero net new revenue." },
  { term: "WMC", cat: "Retail Media", def: "Walmart Connect — Walmart's high-margin retail media & sponsored advertising business." },
  { term: "SKU", cat: "Retail", def: "Stock Keeping Unit — a unique product ID (for example, 'Tide Pods 42-count' is a different SKU from 'Tide Pods 81-count')." },
  { term: "OOS", cat: "Retail", def: "Out of Stock — when an item is unavailable at a shopper's local store or warehouse. Recommending OOS items hurts trust and conversion." },

  // ML, Data & Infra
  { term: "Foundation Model", cat: "AI / ML", def: "One large generalist AI brain trained across massive combined data (Search + RecSys + Store Receipts) that can power many different products." },
  { term: "Transformer", cat: "AI / ML", def: "The modern AI neural-network design behind LLMs and Foundation Models that excels at spotting patterns across long sequences of shopper actions." },
  { term: "Kafka", cat: "Data Infra", def: "A real-time digital conveyor belt that streams every shopper click, search, and add-to-cart to downstream systems within milliseconds." },
  { term: "Flink", cat: "Data Infra", def: "A live stream processor that sits on top of Kafka and summarizes raw clicks on the fly (e.g., 'shopper viewed 4 running shoes in the last 3 minutes')." },
  { term: "Spark", cat: "Data Infra", def: "An overnight batch data engine that crunches hundreds of millions of historical orders and store receipts to prepare AI training tables." },
  { term: "Feature Store", cat: "ML Infra", def: "A shared ingredient pantry ensuring that offline model training and live production serving read the exact same shopper and item facts." },
  { term: "Embeddings", cat: "AI / ML", def: "A compact list of numbers that places every shopper and item onto a 'vibe map' so similar tastes sit right next to each other." },
  { term: "Vector Search", cat: "ML Infra", def: "A super-fast GPS lookup on the embedding map that finds the 200 most relevant products out of 100 million in milliseconds." },
  { term: "ANN", cat: "ML Infra", def: "Approximate Nearest Neighbor — the speed trick behind Vector Search that finds 99%-accurate matches 1,000x faster than checking every item." },
  { term: "Distillation", cat: "ML Infra", def: "Teaching a tiny, lightning-fast 'Student' model to copy the answers of a giant, slow 'Teacher' model so it can run cheaply in real time." },
  { term: "Quantization", cat: "ML Infra", def: "Shrinking a model's internal numbers (e.g., to FP8 or INT8) to cut GPU memory and serving bills in half with minimal accuracy loss." },
  { term: "P99", cat: "Reliability", def: "99th-percentile latency — the speed experienced by the slowest 1% of shoppers. Retail teams watch P99 because slow pages kill checkout conversion." },
  { term: "QPS", cat: "Scale", def: "Queries Per Second — how many shopper requests per second a system must answer (major retailers hit 100,000+ QPS during peak)." },
  { term: "GBDT", cat: "AI / ML", def: "Gradient Boosted Decision Trees (like XGBoost) — classic, super-fast tabular ranking models widely used in legacy Search and Ads." },
  { term: "LoRA", cat: "AI / ML", def: "Low-Rank Adaptation — tiny, cheap 'specialist hats' attached to a shared Foundation Model so Search, RecSys, and Ads can customize it independently." },
  { term: "Semantic ID", cat: "AI / ML", def: "A short 3-part 'postal code' (like [14, 88, 07]) representing a product's meaning and shopping occasion, instead of a meaningless random SKU number." },
  { term: "RQ-VAE", cat: "AI / ML", def: "Residual Quantized Variational Autoencoder — the neural-network postal-code maker that turns an item's embedding into a 3-part Semantic ID." },
  { term: "Calibration", cat: "Ads ML", def: "Ensuring predicted click probabilities match reality (if the model says 20% chance of a click, 20 out of 100 shoppers actually click). Vital for ad auctions." },
  { term: "pCTR", cat: "Ads ML", def: "Predicted Click-Through Rate — the model's estimate of how likely a shopper is to click an ad, directly used to price ad auctions." },
  { term: "ECE", cat: "Ads ML", def: "Expected Calibration Error — the report card measuring how far off a model's predicted click percentages are from reality (lower is better; Ads wants <0.3%)." },
  { term: "NDCG", cat: "Search ML", def: "Normalized Discounted Cumulative Gain — a ranking report card that rewards putting the best, most relevant items at the very top of Search results." },
  { term: "AUC", cat: "AI / ML", def: "Area Under the Curve — an offline accuracy score (0.5 = random guessing, 1.0 = perfect) measuring how well a model separates clicks from non-clicks." },
  { term: "Shadow Serving", cat: "Launch Safety", def: "A silent dress rehearsal: running the new AI model backstage on live traffic without showing results to shoppers yet, to test speed and stability." },
  { term: "Canary", cat: "Launch Safety", def: "Releasing a new model to a tiny slice of live traffic (like 1%) first to catch bugs before rolling out widely." },
  { term: "Cold-Start", cat: "RecSys", def: "The challenge of recommending brand-new products (or new shoppers) that have zero past clicks or purchase history yet." },
  { term: "SLA", cat: "Platform", def: "Service Level Agreement — a formal reliability promise (e.g., '99.95% uptime and <40ms speed') between a platform team and its internal customers." },
  { term: "SDK", cat: "Platform", def: "Software Development Kit — a ready-made toolkit that lets partner engineering teams plug into your platform in days instead of months." },
  { term: "SRE", cat: "Engineering", def: "Site Reliability Engineering — the engineers responsible for keeping the site fast, up 24/7, and surviving Black Friday traffic spikes." }
];

const DECISION_ROADMAP = [
  {
    id: "phase-0",
    pill: "0. Before Kickoff (M-2 → M0)",
    headline: "Lock the Money, GPUs & Lighthouse Partner",
    timing: "6–12 weeks BEFORE training starts",
    forum: "VP / Finance CapEx Review",
    decisions: [
      "Which single domain goes first as the 'lighthouse' (usually RecSys or Long-Tail Search — not all 3 at once)?",
      "How much GPU budget is committed upfront (Tranche 1 pilot) vs. gated on proof?",
      "Are we fine-tuning an open-weight model for text/catalog and building custom only for shopper behavior?"
    ],
    owners: [
      "<strong>Final Call:</strong> VP of Tech + VP Finance (for GPU CapEx)",
      "<strong>Recommender / Driver:</strong> Principal PM + Distinguished Scientist",
      "<strong>Must Sign Off:</strong> ML Infra Director (confirms GPUs actually exist on the schedule)"
    ],
    watchouts: [
      "Kicking off without reserved GPUs — waiting 8 weeks in a hardware queue kills the whole year's plan.",
      "Signing up for a 'Big Bang' 3-domain launch instead of picking one hungry lighthouse partner."
    ],
    goRule: "Signed 1-page charter, locked Tranche-1 GPU quota, and 1 named lighthouse partner VP."
  },
  {
    id: "phase-1",
    pill: "1. Setup & Data (M1–M2)",
    headline: "Agree on Data Boundaries, Privacy & How We Measure Success",
    timing: "Weeks 1–8 (Gate 0)",
    forum: "Cross-Domain SteerCo + Legal Review",
    decisions: [
      "Which data sources can legally feed the shared model (e.g., exclude Pharmacy/PII and keep proprietary Ads signals isolated)?",
      "What is the agreed 'scorecard' (offline metrics + live guardrails) that Search, RecSys, and Ads all trust?",
      "Phase-1 data freshness: start with cheaper overnight batch (Spark) or invest in real-time streams (Kafka/Flink) now?"
    ],
    owners: [
      "<strong>Final Call:</strong> Privacy Legal (data walls) + Search/RecSys/Ads Directors (metric contract)",
      "<strong>Recommender / Driver:</strong> Principal PM + Staff Data Engineer",
      "<strong>Must Sign Off:</strong> Experimentation Platform Lead (confirms eval harness is unbiased)"
    ],
    watchouts: [
      "Skipping Legal review until Month 6 — forces an expensive full retrain from scratch.",
      "Disagreeing on success metrics *after* the model finishes training ('moving the goalposts')."
    ],
    goRule: "Written Data & Privacy sign-off + live offline scorecard agreed by all 3 domain leads."
  },
  {
    id: "phase-2",
    pill: "2. First Proof (M3–M4)",
    headline: "Prove the Model Works & Ship the First Business Win",
    timing: "Months 3–4 (Gate 1 + Track B Launch)",
    forum: "Monthly VP QBR",
    decisions: [
      "Does the 10% pilot clearly beat our legacy models enough to unlock Tranche-2 full pre-training GPUs?",
      "Should we ship fast 'frozen embeddings' into existing legacy rankers right now for an early Month-4 revenue win?",
      "If accuracy is flat, do we fix data quality first instead of throwing more GPUs at a bigger model?"
    ],
    owners: [
      "<strong>Final Call:</strong> VP of Tech + VP Finance (unlocks Tranche-2 compute)",
      "<strong>Recommender / Driver:</strong> Principal PM + Applied Science Lead",
      "<strong>Must Sign Off:</strong> Lighthouse Domain PM (accepts Track-B embeddings into their sprint)"
    ],
    watchouts: [
      "Going dark for 6 months with zero visible business wins — executives lose patience and cut funding.",
      "Sunk-cost fallacy: scaling up a bigger model when the 10% pilot hasn't proven clear lift."
    ],
    goRule: "Pilot beats baseline on agreed scorecard AND Track-B quick win is queued for live traffic."
  },
  {
    id: "phase-3",
    pill: "3. Speed & Safety (M5–M6)",
    headline: "Make It Fast, Affordable & Safe for Live Traffic",
    timing: "Months 5–6 (Gate 2)",
    forum: "Production Readiness & Shadow Review",
    decisions: [
      "Does the fast 'student' (distilled) model hit our speed target (<40ms) and stay inside our GPU serving cost budget?",
      "Does Ads Shadow Auction Replay show ad pricing accuracy stayed within 0.3%?",
      "Are we still safely ahead of the Oct 15 Holiday Code Freeze — or do we trigger our Q4 fallback plan now?"
    ],
    owners: [
      "<strong>Final Call:</strong> ML Infra / SRE Director (speed & stability) + Walmart Connect Science Lead (Ads pricing)",
      "<strong>Recommender / Driver:</strong> Principal PM + Staff Serving MLE",
      "<strong>Must Sign Off:</strong> Release Management (Holiday Freeze calendar check)"
    ],
    watchouts: [
      "Ignoring GPU serving bills until launch — a model that costs more to serve than the profit it adds gets killed by Finance.",
      "Waiting until October to admit a schedule slip into Holiday Freeze instead of calling it in August."
    ],
    goRule: "Shadow traffic passes speed (<40ms), cost cap, and Ads pricing checks with 1-click rollback tested."
  },
  {
    id: "phase-4",
    pill: "4. Live Ramp (M7–M8)",
    headline: "Gradual Rollout & Real-World Trade-Off Calls",
    timing: "Months 7–8 (Gates 3 & 4)",
    forum: "Weekly Launch War Room",
    decisions: [
      "At 1% and 10% live traffic: are all veto guardrails green (speed, zero-results, out-of-stock clicks, ad fatigue)?",
      "If Search wins (+0.9% conversion) while Ads needs calibration tuning, do we decouple releases so Search keeps ramping?",
      "Is the incremental profit audited against the 2% Global Holdout strong enough to ramp to 100%?"
    ],
    owners: [
      "<strong>Final Call:</strong> Domain VP (Search / RecSys / Ads — each owns their own traffic ramp)",
      "<strong>Recommender / Driver:</strong> Principal PM + Experimentation Analytics Lead",
      "<strong>Must Sign Off:</strong> Finance Analytics (verifies incremental contribution margin)"
    ],
    watchouts: [
      "Ramping past a red latency or out-of-stock guardrail just to hit a quarterly OKR date.",
      "Letting one domain's issue block another domain's proven win because releases weren't decoupled."
    ],
    goRule: "Statistically significant lift on primary KPIs, zero red guardrails, and positive net margin after GPU costs."
  },
  {
    id: "phase-5",
    pill: "5. Scale & Sustain (M9+)",
    headline: "100% Launch, Legacy Cleanup & Next-Year Roadmap",
    timing: "Month 9+ (Gate 5)",
    forum: "Quarterly Executive Business Review",
    decisions: [
      "What is the exact retirement date for the old legacy models so we actually reclaim their GPU/maintenance savings?",
      "What is our predictable upgrade cadence (e.g., quarterly backbone refresh) so partner teams aren't surprised?",
      "Based on audited 90-day holdout ROI, what earns funding next year (e.g., multi-modal images, store-pickup personalization)?"
    ],
    owners: [
      "<strong>Final Call:</strong> SVP of Tech + Partner Domain VPs",
      "<strong>Recommender / Driver:</strong> Principal PM",
      "<strong>Must Sign Off:</strong> Engineering Managers (commit sprint capacity to retire legacy stacks)"
    ],
    watchouts: [
      "Launching the new FM without turning off old models — you end up paying double infra cost forever.",
      "Pushing unannounced model refreshes that silently break downstream Ads or Search tuning."
    ],
    goRule: "100% GA live, legacy deprecation calendar signed, and published versioning SLA for partner teams."
  }
];

const STAGE_GATES = [
  {
    num: "GATE 0 · M1",
    title: "Data & Eval Contract",
    desc: "Unified event schema signed off; offline replay test harness live; GPU quota locked."
  },
  {
    num: "GATE 1 · M3",
    title: "Small-Scale Pilot",
    desc: "10% data pilot proves accuracy scales cleanly and beats legacy models in offline tests."
  },
  {
    num: "GATE 2 · M5",
    title: "Shadow Serving & Speed",
    desc: "Fast 'student' model hits <40ms speed in dark traffic; Ads shadow auction shows stable pricing."
  },
  {
    num: "GATE 3 · M6",
    title: "1% Canary & Guardrails",
    desc: "Live 1% A/B verifies zero Sev-1 regressions on Latency, Zero-Result Rate, and OOS clicks."
  },
  {
    num: "GATE 4 · M7",
    title: "10% Cross-Domain Ramp",
    desc: "Stat-sig GMV + Ad RPM lift validated against 2% global holdout; GPU COGS within ROI budget."
  },
  {
    num: "GATE 5 · M9",
    title: "100% GA & Deprecation",
    desc: "Full traffic cutover before Holiday Freeze; legacy model retirement schedule locked."
  }
];

const ALIGNMENT_CONFLICTS = [
  {
    id: "ads-calibration",
    title: "Shared Backbone Update Breaks Ads Auction Pricing",
    tags: "Ads (WMC) vs. Central FM Platform",
    severity: "Critical · Revenue Risk",
    cause:
      "When the central team retrains the shared model, its confidence scores shift slightly. Search and RecSys only care about which item is #1 vs #2, so they look great — but Sponsored Ads uses the exact predicted click probability to price ad auctions. Even a small +3% over-estimate causes advertisers to overpay and pull budgets.",
    impact:
      "Potential $10M–$30M quarterly advertiser budget pullback, ROAS drops, and immediate VP of Walmart Connect escalation.",
    resolution:
      "Enforce the 'Shared Trunk, Sovereign Heads' contract: (1) Freeze shared backbone versions on a predictable quarterly cadence; (2) Give Ads its own isolated 'price-check' calibration layer retrained on fresh Ads logs; (3) Block any release unless an automated Shadow Auction Replay confirms ad pricing accuracy stayed within 0.3%."
  },
  {
    id: "search-exact-match",
    title: "FM Semantic Fuzziness Dilutes Exact-Match Search Queries",
    tags: "Search vs. RecSys Semantics",
    severity: "High · Conversion Risk",
    cause:
      "Behavioral Foundation Models excel at semantic similarity ('organic milk' ≈ 'almond milk' ≈ 'oat milk'). In RecSys discovery feeds, that's a feature. In Search, if a shopper types 'Tide Pods 42ct Free & Gentle' and the FM retrieves scented Gain Pods because users co-browse them, precision collapses and shoppers bounce.",
    impact:
      "Drop in Search-to-Order rate on high-intent head/navigational queries, angry merchandising partners, and brand-compliance complaints.",
    resolution:
      "Use Query Intent Routing: keep lexical/exact-attribute constraints (BM25 + structured SKU filters for size/brand/dietary) as hard guardrails for navigational queries, and unleash the Foundation Model on broad, long-tail, and zero-result queries ('easy weeknight keto dinner', 'patio setup under $200') where semantic recall drives +15–25% lift."
  },
  {
    id: "grocery-vs-gm",
    title: "7-Day Grocery Replenishment vs. 3-Year General Merchandise",
    tags: "RecSys Omnichannel Horizon Tension",
    severity: "High · LTV & Diversity Risk",
    cause:
      "Walmart's unique omnichannel reality mixes high-frequency weekly grocery trips (bananas, milk, paper towels) with low-frequency durable goods (65-inch TVs, strollers). A naive sequential FM trained on raw next-item prediction over-indexes on bananas because they appear 50x more often than TVs.",
    impact:
      "Homepage feeds turn into boring grocery lists; high-margin General Merchandise discovery stalls.",
    resolution:
      "Design multi-horizon training objectives & explicit task tokens: condition the FM on surface context ([GROCERY_REORDER] vs. [GM_DISCOVERY] vs. [CROSS_SELL]) and apply inverse-frequency / margin-aware loss weighting so high-margin durable discovery isn't drowned out by weekly staples."
  },
  {
    id: "ad-load-cannibalization",
    title: "Ads Wants More Sponsored Slots vs. Organic Search/RecSys Trust",
    tags: "Sponsored Ads vs. Organic Experience",
    severity: "Critical · Executive P&L Tug-of-War",
    cause:
      "Sponsored Ads delivers ~70%+ contribution margin vs. ~3–8% on retail grocery. In the short term, pushing more Sponsored Products into top Search and RecSys slots boosts quarterly profit — until shoppers notice irrelevant ads, stop clicking, and churn to competitors.",
    impact:
      "Short-term Ad RPM spikes while 90-day customer retention and organic conversion silently erode.",
    resolution:
      "Move from fixed slot quotas to Whole-Page Optimization (WPO) powered by the unified FM: score organic and sponsored items in a shared utility function (Expected Retail Margin + Ad Bid × pCTR − Relevance Disutility Penalty), governed by a 2% Global Long-Term Holdout co-owned by Search, RecSys, and Ads VPs."
  },
  {
    id: "privacy-data-wall",
    title: "Cross-Domain Data Sharing vs. Advertiser & Privacy Walls",
    tags: "Ads Legal / Clean Room vs. Unified Pre-Training",
    severity: "High · Compliance Blocker",
    cause:
      "Pre-training a single Foundation Model on Search queries, Store receipts, and Ads impressions yields massive transfer learning — but advertiser-specific campaign data, pharmacy/health purchases, and clean-room cohorts have strict contractual and regulatory walls.",
    impact:
      "Late-stage Legal stop-ship 2 weeks before launch, forcing an expensive full model re-training from scratch (3+ months lost).",
    resolution:
      "Run Privacy & Data-Lineage Architecture Review at Gate 0 (Month 1). Exclude sensitive categories (OTC/Pharmacy/PII) at the tokenizer ingestion layer, enforce strict tenant isolation for proprietary advertiser signals (only allowed inside the Ads fine-tuned adapter, never baked into the shared trunk), and document data provenance for Legal sign-off."
  }
];

const STAKEHOLDERS = [
  {
    id: "vp-search",
    avatar: "🔍",
    role: "VP of Search",
    org: "Core E-Commerce Discovery",
    power: "High Power · High Interest",
    keepsUp: "P99 latency spikes during peak traffic, zero-result rate on long-tail queries, and losing control of their ranking roadmap.",
    objection: "\"My team already has a battle-tested GBDT + BERT stack at 35ms P99. Your Foundation Model is slower, opaque, and will derail my Q3 OKRs.\"",
    pitch: "\"We aren't ripping out your stack in Q3. In Week 6, we drop a 128-dim pre-computed FM embedding into your existing GBDT for long-tail queries only — zero P99 risk, +0.4% Search conversion upside, and your team keeps full ownership of the L3 ranker and exact-match guardrails.\"",
    kpiHook: "Long-Tail Recall + Search-to-Order Lift with <5ms latency budget"
  },
  {
    id: "vp-ads",
    avatar: "💰",
    role: "VP of Walmart Connect (Ads)",
    org: "Retail Media & Monetization",
    power: "Very High Power · Skeptical",
    keepsUp: "Quarterly ad revenue targets, advertiser ROAS, auction calibration stability, and legal/privacy isolation.",
    objection: "\"I can't afford an experimental ML platform shifting my pCTR calibration before Q4 peak bookings. Give me stability, not science projects.\"",
    pitch: "\"Unified user understanding across Store + Search + RecSys unlocks high-intent audiences your competitors can't see — boosting Ad RPM by 3–5%. We guarantee a frozen quarterly trunk, an isolated Ads calibration head, and an automated shadow-auction gate that blocks any release with >0.3% ECE drift.\"",
    kpiHook: "Incremental Ad RPM + Advertiser ROAS + Zero Calibration Regressions"
  },
  {
    id: "distinguished-sci",
    avatar: "🧠",
    role: "Distinguished ML Scientist",
    org: "Central AI / Science Org",
    power: "High Influence · Technical Gatekeeper",
    keepsUp: "Scaling laws, architectural elegance, benchmark SOTA, and avoiding duct-tape hacks that accrue tech debt.",
    objection: "\"If we compromise on a distilled 300M student and frozen embeddings just to hit Month 4 wins, we'll never build a true multi-modal Foundation Model.\"",
    pitch: "\"Dual-Track Roadmapping protects your Horizon-2 pre-training budget! Shipping Track-B embeddings in Month 4 buys us the executive air cover and $15M GPU renewal needed to fund your full 7B multi-modal pre-training run in H2.\"",
    kpiHook: "Protected H2 Compute Budget + Scaling-Law Publication & SOTA Benchmarks"
  },
  {
    id: "infra-dir",
    avatar: "🖥️",
    role: "Director of ML Infra & SRE",
    org: "Cloud & Serving Platform",
    power: "High Veto Power · Capacity Owner",
    keepsUp: "GPU cluster utilization, Black Friday uptime, inference cost per million queries, and on-call pager fatigue.",
    objection: "\"You want to serve a transformer at 120,000 QPS? That's $30M in new GPUs we don't have in our data centers, and it'll melt on Black Friday.\"",
    pitch: "\"We're designing for unit economics from Day 1: FM scores only the top-200 candidates after ANN retrieval, distilled to FP8/INT8, with semantic caching on head queries. Total serving cost stays under 18% of incremental profit, and we're locking a hard Oct 1 cutover well ahead of Holiday Freeze.\"",
    kpiHook: "Cost/1M QPS Cap + Pre-Freeze Cutover + Automated Canary Rollback"
  },
  {
    id: "finance",
    avatar: "📊",
    role: "VP Finance / CFO Partner",
    org: "Corporate FP&A",
    power: "Budget Gatekeeper",
    keepsUp: "CapEx payback period, margin dilution (Grocery vs. GM vs. Ads), and avoiding runaway AI spend with fuzzy ROI.",
    objection: "\"Every AI team asks for $20M in GPUs and promises 'strategic lift.' Show me hard P&L payback inside 12 months or we cut the ask in half.\"",
    pitch: "\"We're structuring this in 3 gated compute tranches — only $3M committed upfront for Gate 1 proof. Because Ads carries 70%+ margin and Search/RecSys lifts GM basket mix, steady-state payback is ~6.5 months with a 2% global holdout auditing every dollar of incremental contribution margin.\"",
    kpiHook: "Tranched CapEx + <9 Month Payback + Audited Holdout Contribution Margin"
  },
  {
    id: "merch",
    avatar: "🛒",
    role: "SVP Merchandising",
    org: "Category & Private Brands",
    power: "High Business Influence",
    keepsUp: "Inventory sell-through, seasonal promotions, private-label visibility, and new item cold-start.",
    objection: "\"Black-box AI always favors bestsellers and buries our new seasonal launches and private-label items.\"",
    pitch: "\"Legacy collaborative filtering actually has that exact cold-start flaw! Our Foundation Model reads product attributes, images, and cross-category semantics so brand-new SKUs get surfaced to the right shoppers on Day 1 — plus we expose clean merchandising boost/pin guardrails.\"",
    kpiHook: "Cold-Start SKU Velocity + Seasonal Launch Discovery + Clean Override Controls"
  }
];

const CRISIS_SCENARIOS = [
  {
    id: "holiday-freeze",
    title: "Scenario 1: The Q4 Holiday Freeze Crunch",
    tag: "Scheduling & Executive Escalation",
    situation:
      "It is September 28. Walmart's strict Q4 Holiday Code Freeze begins October 15. Your unified Foundation Model pre-training just finished 3 weeks behind schedule due to a data-pipeline bug. Distillation is done, but you only have 17 days left — barely enough for a 1% canary, NOT enough for a safe 10% → 50% → 100% ramp across Search and RecSys. The VP of Science urges you to 'push straight to 50% to hit our Q3 OKR.'",
    choices: [
      {
        label: "A) Push straight to 50% traffic on Oct 10 to hit the Q3 OKR before freeze.",
        tier: "bad",
        xp: 10,
        outcome: "Sev-1 Outage Risk!",
        debrief:
          "Skipping ramp gates right before Black Friday is career-limiting at retail scale. A subtle memory leak or latency tail under peak holiday load could cost tens of millions in lost GMV."
      },
      {
        label: "B) Pause the entire launch until January and mark the Q3 OKR as missed.",
        tier: "mid",
        xp: 25,
        outcome: "Safe, but leaves $15M+ on the table.",
        debrief:
          "Respecting the freeze is smart, but an all-or-nothing delay loses momentum and gives skeptical stakeholders 3 months to question your team's ROI."
      },
      {
        label: "C) Activate your pre-planned 'Embeddings-Only' fallback for Q4 (offline batch features into existing rankers — zero infra risk), capture ~40% of the lift during Peak, and schedule the full online FM cutover for Jan 15.",
        tier: "best",
        xp: 60,
        outcome: "Principal PM Mastery! (+60 XP)",
        debrief:
          "Textbook Dual-Track & Risk Management. You protect Black Friday uptime, deliver real incremental Q4 revenue via low-risk batch embeddings, and present executives a clean, controlled January GA plan."
      }
    ]
  },
  {
    id: "offline-online-gap",
    title: "Scenario 2: The Offline-Online Disconnect",
    tag: "Metrics & Scientific Debugging",
    situation:
      "Your new RecSys Foundation Model crushed offline benchmarks: +4.2% Recall@20 and +3.1% NDCG@10. You launch a 1% online A/B test. After 7 days, Add-to-Cart is FLAT (-0.1%), GMV is -0.8% (stat-sig negative), and P99 latency jumped +18ms. Engineering wants to 'train a bigger 7B model for 2 more weeks.'",
    choices: [
      {
        label: "A) Approve 2 more weeks of 7B training — scaling laws will fix the online dip.",
        tier: "bad",
        xp: 10,
        outcome: "Classic Sunk-Cost Trap!",
        debrief:
          "A bigger model will make P99 latency even worse and won't fix a structural offline-online mismatch. Throwing more GPUs at an undiagnosed metric drop burns millions."
      },
      {
        label: "B) Halt the test, run a 3-prong root-cause audit: (1) isolate the +18ms latency tax via synthetic delay test, (2) check exposure/position bias & out-of-stock filtering, (3) segment Grocery vs. General Merchandise lift.",
        tier: "best",
        xp: 60,
        outcome: "Principal PM Mastery! (+60 XP)",
        debrief:
          "At retail scale, +18ms latency alone can explain -0.5% conversion, and offline logs often miss real-time local store inventory (OOS) or price sensitivity! Diagnosing the exact causal leak before retraining is pure Principal signal."
      },
      {
        label: "C) Keep the 1% test running for 30 more days hoping novelty/long-term LTV turns positive.",
        tier: "mid",
        xp: 20,
        outcome: "Too passive.",
        debrief:
          "While long-term holdouts matter, a stat-sig -0.8% GMV drop paired with +18ms latency regression requires immediate decomposition, not passive waiting."
      }
    ]
  },
  {
    id: "ads-calibration-meltdown",
    title: "Scenario 3: The Ads Calibration Meltdown",
    tag: "Cross-Domain Governance (Search + Ads)",
    situation:
      "Your shared FM trunk v1.1 rolls out to 10% traffic. Search conversion jumps +0.9% — the Search VP is ecstatic! Two days later, the Ads Analytics Director pings you in red alert: Ads pCTR is over-predicting by +7.5% on the treatment slice, causing automated advertiser bids to spike and threatening $15M in Q3 bookings if ramped.",
    choices: [
      {
        label: "A) Immediately decouple Ads from the v1.1 rollout (keep Ads on v1.0), keep Search ramping on v1.1, and mandate an isolated Ads post-hoc calibration layer + automated ECE < 0.3% shadow gate before Ads adopts v1.1.",
        tier: "best",
        xp: 60,
        outcome: "Principal PM Mastery! (+60 XP)",
        debrief:
          "You protect high-margin Ads revenue instantly without punishing Search's +0.9% win, and you fix the systemic platform contract ('Shared Trunk, Sovereign Calibration Heads') so it never recurs."
      },
      {
        label: "B) Roll back v1.1 completely across Search, RecSys, and Ads until everyone is fixed.",
        tier: "mid",
        xp: 25,
        outcome: "Safe, but unnecessarily slows Search.",
        debrief:
          "Coupling all domains' release velocity to the strictest domain kills platform adoption. Proper versioning lets Search keep shipping while Ads calibrates."
      },
      {
        label: "C) Tell Ads to wait 2 weeks for the market auction to self-correct.",
        tier: "bad",
        xp: 10,
        outcome: "VP Escalation & Advertiser Churn!",
        debrief:
          "Never gamble with advertiser trust or auction pricing integrity. High-margin retail media revenue is the financial engine funding your entire FM program."
      }
    ]
  },
  {
    id: "gpu-budget-cut",
    title: "Scenario 4: The 40% Mid-Quarter GPU Cut",
    tag: "LOE, Prioritization & CFO Negotiation",
    situation:
      "Mid-way through Q2, Corporate Finance announces an emergency 40% reduction in unallocated GPU OpEx across Tech. Your pre-training + multi-modal image encoder + 3-domain online serving plan suddenly has a $9M compute shortfall.",
    choices: [
      {
        label: "A) Trim 40% evenly across every workstream (smaller batch sizes, fewer eval runs, slower cadence).",
        tier: "bad",
        xp: 10,
        outcome: "Peanut-Butter Death!",
        debrief:
          "Peanut-buttering cuts across an ML roadmap leaves you with an undertrained model AND broken evals — failing every single domain instead of winning one."
      },
      {
        label: "B) Ruthlessly re-scope to highest ROI/GPU-dollar: cut multi-modal image pre-training (defer to next year), focus 100% of compute on the high-margin Ads + Search text/behavior backbone, and adopt FP8 quantization + top-200 tiered serving to slash inference GPU spend by 55%.",
        tier: "best",
        xp: 60,
        outcome: "Principal PM Mastery! (+60 XP)",
        debrief:
          "Principal PMs make crisp trade-offs anchored in marginal profit per GPU dollar. Cutting expensive image pre-training while protecting high-margin Ads+Search lift wins immediate CFO respect."
      },
      {
        label: "C) Escalate to the CTO demanding an exception because Foundation Models are 'strategic.'",
        tier: "mid",
        xp: 20,
        outcome: "Low credibility without a Plan B.",
        debrief:
          "Escalating without showing capital efficiency first signals Senior-level entitlement rather than Principal-level ownership."
      }
    ]
  },
  {
    id: "nih-revolt",
    title: "Scenario 5: The 'Not Invented Here' Revolt",
    tag: "Platform Adoption & Org Politics",
    situation:
      "You've built a strong v1 Foundation Model, but the Search Science Lead quietly launches a competing 'Search-Only Transformer' project and refuses to allocate sprint capacity to integrate your platform. You have zero direct authority over their org.",
    choices: [
      {
        label: "A) Ask the SVP of Tech to issue a top-down mandate killing their project and forcing migration.",
        tier: "bad",
        xp: 10,
        outcome: "Passive-Aggressive Sabotage!",
        debrief:
          "Top-down mandates in engineering orgs breed malicious compliance. They'll integrate poorly, blame your model for every latency blip, and win the political war."
      },
      {
        label: "B) Propose a transparent 3-week head-to-head shadow benchmark on Search's own toughest long-tail queries, offer to embed 2 of your platform MLEs to do the integration work for free, and co-author a shared OKR where their team gets full credit for the GMV lift.",
        tier: "best",
        xp: 60,
        outcome: "Principal PM Mastery! (+60 XP)",
        debrief:
          "Removing integration friction + letting objective data speak + sharing credit turns a rival into your strongest lighthouse champion. That's textbook Principal PM influence."
      },
      {
        label: "C) Ignore Search completely and build only for RecSys.",
        tier: "mid",
        xp: 20,
        outcome: "Fragmented Strategy.",
        debrief:
          "Sequencing RecSys first is fine, but walking away from Search permanently breaks the cross-domain unified FM thesis and weakens your ROI case."
      }
    ]
  }
];

const INTERVIEW_QUIZ = [
  {
    q: "Why do standard 2-week Scrum sprints fail for Foundation Model pre-training, and what should a Principal PM use instead?",
    options: [
      "Because ML engineers dislike Jira; switch to pure Kanban with no dates.",
      "Because pre-training has non-linear R&D discovery & GPU bottlenecks; use Dual-Track Roadmapping with objective Stage-Gate checkpoints every 6–8 weeks.",
      "Because sprints are too long; switch to daily waterfall milestones.",
      "Standard 2-week sprints actually work best if you double story-point buffers."
    ],
    correct: 1,
    explanation:
      "Dual-Track Roadmapping separates Horizon-2 pre-training (managed by Go/No-Go scaling & eval gates) from Horizon-1 business wins (shipped every 6–8 weeks via embeddings/distillation) so executives see continuous ROI."
  },
  {
    q: "In a realistic Cross-Domain Foundation Model LOE estimate (Search + RecSys + Ads), roughly what percentage of total engineering effort is spent on model architecture vs. surrounding systems (data, eval, distillation, serving, privacy)?",
    options: [
      "80% model architecture / 20% surrounding systems",
      "50% model architecture / 50% surrounding systems",
      "20% model architecture / 80% surrounding systems",
      "95% model architecture / 5% surrounding systems"
    ],
    correct: 2,
    explanation:
      "The 80/20 FM Rule: cross-domain ID stitching, taxonomy cleanup, counterfactual eval harnesses, P99 distillation, and Ads calibration walls dominate 80% of real engineering effort."
  },
  {
    q: "You are sizing a unified FM rollout and the VP asks to double the team from 18 FTEs to 36 FTEs to cut the 9-month schedule in half. What is the Principal PM response?",
    options: [
      "Agree immediately — 2x headcount equals 0.5x calendar time.",
      "Explain Brooks's Law & serial critical-path constraints (GPU training runs, A/B traffic ramp windows, data stitching); doubling FTEs adds coordination tax and maybe saves 15–20%, not 50%.",
      "Refuse any extra headcount under all circumstances.",
      "Hire 18 contractors to train the model faster."
    ],
    correct: 1,
    explanation:
      "Calendar time in FM programs is bounded by serial dependencies (GPU wall-clock time, experiment statistical power windows, Holiday freezes) plus cross-pod coordination tax."
  },
  {
    q: "What is the single biggest technical/business risk when a shared Foundation Model backbone pushes an update to Sponsored Ads (Walmart Connect)?",
    options: [
      "The model might run out of disk space.",
      "Subtle logit distribution drift breaks pCTR/pCVR auction calibration, causing advertisers to overpay or under-deliver.",
      "Ads creatives might change font colors.",
      "Search queries will become slower."
    ],
    correct: 1,
    explanation:
      "Search and RecSys care mainly about rank order (NDCG), whereas Ads auctions rely on exact probability calibration (pCTR × Bid). Always isolate Ads calibration heads and gate on Shadow Auction ECE."
  },
  {
    q: "When pitching a $20M GPU investment for a Walmart Foundation Model to the CFO, what financial framing is strongest?",
    options: [
      "Highlight a +4.5% improvement in offline NDCG@10 and state-of-the-art transformer architecture.",
      "Model incremental contribution margin (blending lower-margin Grocery with high-margin General Merchandise & ~70% margin Ads) net of GPU serving COGS, structured in gated compute tranches with a global holdout.",
      "Focus solely on top-line GMV without mentioning retail margins or GPU OpEx.",
      "Argue that competitors are spending $50M so Walmart must spend $20M."
    ],
    correct: 1,
    explanation:
      "CFOs evaluate contribution margin net of serving COGS and payback period. Ads margin + General Merchandise mix shift are often what make retail FM unit economics wildly positive."
  },
  {
    q: "Why does Walmart's Q4 Holiday Code Freeze (mid-Oct to late-Nov) radically change how you schedule an FM launch?",
    options: [
      "Engineers take 2 months of vacation in October.",
      "No risky serving infra swaps are allowed during peak retail traffic — missing a late-September cutover means a 3-month slip to January unless you have a low-risk batch-embedding fallback.",
      "GPUs cannot run during cold weather.",
      "A/B tests run faster during Black Friday so you should launch on Nov 20."
    ],
    correct: 1,
    explanation:
      "Retail peak freezes create a hard cliff. Principal PMs work backward from Oct 1 (leaving 4–6 weeks for 1%→10%→100% ramp) and pre-plan a zero-risk fallback."
  },
  {
    q: "What is the recommended 'Shared Trunk, Sovereign Heads' architecture pattern for Search, RecSys, and Ads?",
    options: [
      "One giant monolithic model directly outputs final Search, RecSys, and Ads pages with no domain code.",
      "Every domain builds its own completely separate model from scratch.",
      "A shared pre-trained behavioral/semantic trunk generates rich representations, while Search, RecSys, and Ads each own lightweight fine-tuned heads, business guardrails, and calibration layers.",
      "Only Ads uses the Foundation Model; Search and RecSys stay on rules."
    ],
    correct: 2,
    explanation:
      "Shared Trunk + Sovereign Heads captures cross-domain transfer learning (Store + Search + RecSys + Ads) while preserving domain autonomy, latency SLAs, and Ads auction calibration."
  },
  {
    q: "When should you 'Build from Scratch' vs. 'Fine-Tune Open-Weight' vs. 'Buy Commercial API' for a retail Search/RecSys/Ads Foundation Model?",
    options: [
      "Buy a commercial LLM API for all 120,000 QPS real-time ranking calls.",
      "Train English language understanding from scratch on Walmart's internal servers.",
      "Hybrid: Fine-tune/distill open-weight models for text/catalog semantics, and build proprietary behavioral sequence FMs on Walmart's unique omnichannel click + receipt data.",
      "Always build 100% from scratch to maximize headcount."
    ],
    correct: 2,
    explanation:
      "Commercial APIs fail on 100k+ QPS latency/cost and data privacy; training English from scratch wastes millions. Your true moat is proprietary omnichannel behavioral data."
  },
  {
    q: "Your offline eval shows +3.8% Recall, but online 1% A/B test shows -0.5% GMV and +20ms P99 latency. What is your FIRST move?",
    options: [
      "Immediately train a 3x larger model.",
      "Decompose the regression: measure pure latency tax, check real-time local inventory (OOS) filtering, and inspect position/exposure bias in offline logs.",
      "Declare the Foundation Model a failure and cancel the program.",
      "Remove latency from the guardrail dashboard."
    ],
    correct: 1,
    explanation:
      "Offline-to-online gaps in e-commerce almost always trace back to latency tax, missing real-time inventory/price features, or logged-policy exposure bias."
  },
  {
    q: "What is the best way to drive adoption of your internal Foundation Model platform across skeptical Search and RecSys teams?",
    options: [
      "Send a weekly email reminding them of the CTO's vision.",
      "Build a frictionless 'Golden Path' (self-serve SDK, clear SLA/versioning), win 1 hungry lighthouse team first to publish a real GMV lift, and co-own shared OKRs.",
      "Block their GPU requests until they migrate.",
      "Wait until the model is 100% perfect in 18 months before talking to them."
    ],
    correct: 1,
    explanation:
      "Internal platforms win through pull, not push: low integration friction + undeniable lighthouse proof + shared credit."
  },
  {
    q: "How do you prevent Sponsored Ads from silently cannibalizing organic Search/RecSys long-term retention?",
    options: [
      "Ban Sponsored Ads on the first page of Search.",
      "Let Ads optimize purely for short-term clicks.",
      "Use Whole-Page Optimization (shared utility = Retail Margin + Ad Revenue − Relevance Disutility) audited by a 2% Global Long-Term Holdout.",
      "Ask shoppers in a monthly survey if they like ads."
    ],
    correct: 2,
    explanation:
      "Whole-Page Optimization + a Global Long-Term Holdout aligns short-term monetization with 90-day customer LTV objectively, replacing VP opinion battles with math."
  },
  {
    q: "When communicating a 3-week schedule slip to SVPs in a monthly QBR, what distinguishes a Principal PM?",
    options: [
      "Keep the status GREEN and hope engineering catches up next month.",
      "Send a 12-page technical post-mortem blaming Data Engineering.",
      "Mark status AMBER early, state root cause in 1 sentence, quantify Holiday Freeze impact, and present 2 concrete options with a clear recommendation and decision deadline.",
      "Wait until the slip becomes 6 weeks so you have complete certainty."
    ],
    correct: 2,
    explanation:
      "Executives hate surprises, not problems. Early AMBER flags paired with crisp trade-off options and a clear recommendation build massive executive trust."
  }
];

const PANEL_QUESTIONS = [
  {
    persona: "VP of Search / RecSys",
    tags: "org strategy alignment search recsys",
    q: "How is the P&L and OKR ownership currently structured between the central Foundation Model team and the downstream Search, RecSys, and Walmart Connect orgs?"
  },
  {
    persona: "VP of Walmart Connect (Ads)",
    tags: "ads calibration privacy revenue wmc",
    q: "What are the biggest data-governance or auction-calibration constraints we need to design around before sharing a unified representation with Sponsored Ads?"
  },
  {
    persona: "Distinguished ML Scientist",
    tags: "gpu scaling data architecture model",
    q: "Where do you see the biggest bottleneck over the next 12 months: unified omnichannel data stitching (Store + E-comm), GPU training capacity, or <50ms online serving distillation?"
  },
  {
    persona: "Hiring Manager (Product Leader)",
    tags: "scheduling roadmap quick wins freeze",
    q: "Looking ahead to next year's peak Holiday Freeze, what would a 'home run' first 6 months look like for this role in terms of Horizon-1 quick wins vs. Horizon-2 platform milestones?"
  },
  {
    persona: "Director of ML Infra / SRE",
    tags: "infra cost gpu serving latency",
    q: "How are GPU inference COGS currently attributed back to Search, RecSys, and Ads P&Ls, and what unit-economics threshold makes an online FM model a 'go'?"
  },
  {
    persona: "Cross-Functional Eng Lead",
    tags: "adoption platform sdk migration",
    q: "What has made previous internal ML platform migrations succeed — or stall — when rolling out to established ranking teams?"
  },
  {
    persona: "Finance / Strategy Partner",
    tags: "roi metrics holdout margin",
    q: "Do we currently maintain a unified global long-term holdout across Search, RecSys, and Ads to measure whole-page incrementality and cannibalization?"
  },
  {
    persona: "Merchandising / Business Lead",
    tags: "omnichannel grocery cold-start catalog",
    q: "How do you balance weekly Grocery replenishment predictability with General Merchandise discovery and new-SKU cold-start on the same digital shelf?"
  }
];

const PROGRAM_DIRECTORY = [
  {
    item: "GPU Cluster Quota & Compute Budget",
    primary: "ML Infrastructure Director & Cloud FinOps Lead",
    secondary: "VP Finance / CapEx Committee",
    when: "Month 0 (1–2 quarters BEFORE kickoff)",
    ask: "Reserved GPU training capacity + monthly burn forecast so training doesn't stall in a queue."
  },
  {
    item: "Real-Time Click & Cart Streams (Kafka / Flink)",
    primary: "Real-Time Data Platform Team (Staff Data Engineer)",
    secondary: "App/Web Telemetry Instrumentation Team",
    when: "Month 1 (Gate 0)",
    ask: "Clean, low-latency event streams (clicks, searches, add-to-carts) with consistent User/Session IDs."
  },
  {
    item: "Historical Data & Store Receipt Stitching (Spark / Lakehouse)",
    primary: "Enterprise Data Engineering & Omnichannel Identity Team",
    secondary: "Store POS Data Owners",
    when: "Month 1 (Gate 0)",
    ask: "Unified 12-month training table joining Search, RecSys, Ads, and Store Receipts safely."
  },
  {
    item: "Model Architecture & Pre-Training Runs",
    primary: "Central Applied Science Lead / Distinguished Scientist",
    secondary: "Research Engineering Pod",
    when: "Month 1–5 (Track A)",
    ask: "10% pilot proof (Gate 1), scaling roadmap, and frozen embedding exports for Track-B quick wins."
  },
  {
    item: "Making the Model Fast & Cheap (<40ms Serving / Distillation)",
    primary: "ML Serving & Inference Platform Team (Staff MLE / SRE)",
    secondary: "Search & RecSys Production SREs",
    when: "Month 3–6 (Gate 2)",
    ask: "Distilled fast 'student' model, caching plan, and cost-per-million-requests forecast."
  },
  {
    item: "Search Integration & Exact-Match Guardrails",
    primary: "Search Ranking PM & Search Engineering Manager",
    secondary: "VP of Search",
    when: "Month 2 (co-design) → Month 6 (ramp)",
    ask: "Query routing rules (protect exact brand/SKU searches) and shared OKR on long-tail conversion."
  },
  {
    item: "RecSys Integration (Grocery vs. General Merchandise)",
    primary: "Personalization / Homepage PM & RecSys Science Lead",
    secondary: "Merchandising & Private Brands Lead",
    when: "Month 2 (lighthouse partner) → Month 5 (ramp)",
    ask: "Lighthouse pilot surface (e.g., Cold-Start or Homepage) and basket-diversity guardrails."
  },
  {
    item: "Sponsored Ads Auction Calibration & Privacy Walls",
    primary: "Walmart Connect (Ads) PM, Ads Science Lead & Privacy Legal",
    secondary: "VP of Walmart Connect",
    when: "Month 1 (Legal Gate 0) → Month 7 (Ads ramp)",
    ask: "Data-exclusion rules (no Pharmacy/PII), isolated Ads calibration head, and Shadow Auction sign-off."
  },
  {
    item: "A/B Testing, Traffic Allocation & Global Holdout",
    primary: "Experimentation Platform PM & Analytics / Data Science Lead",
    secondary: "Finance Analytics (for audited ROI)",
    when: "Month 2 (design) → Month 6–9 (ramps)",
    ask: "1% → 10% → 100% ramp slots, metric guardrail dashboard, and 2% Global Long-Term Holdout."
  },
  {
    item: "Holiday Code Freeze Exceptions & Rollback Readiness",
    primary: "Release Management / Site Reliability (SRE) Director",
    secondary: "SVP of E-Commerce Engineering",
    when: "Month 6 (90 days before Oct 15 Freeze)",
    ask: "Hard cutover deadline, automated 1-click rollback test, and pre-approved Q4 fallback plan."
  }
];

const JARGON_CARDS = [
  {
    term: "Apache Kafka",
    tag: "Real-Time Data Pipe",
    analogy: "🏪 The Store Conveyor Belt (or Live Kitchen Order Ticket Rail): Every time a shopper searches, clicks, or adds milk to their cart, Kafka instantly puts that event onto a giant, ultra-reliable conveyor belt so downstream systems can react within milliseconds.",
    whyPmCares: "If Kafka topics have messy schemas or missing IDs, your 'real-time' recommendations won't know what a shopper clicked 10 seconds ago — adding 4–6 weeks of Data Eng cleanup.",
    whoToCall: "Real-Time Data Platform Team (Staff Data Engineer)",
    ask: "\"Are Search clicks, RecSys add-to-carts, and Ads impressions already flowing into unified Kafka topics with the same shopper ID, or do we need to budget 4 weeks for schema alignment?\""
  },
  {
    term: "Apache Flink",
    tag: "Live Stream Processor",
    analogy: "🔪 The Live Kitchen Prep Station sitting right next to the Kafka conveyor belt: Raw clicks are noisy. Flink watches the Kafka belt in real time and instantly chops/summarizes them — e.g., 'this shopper viewed 4 running shoes in the last 3 minutes' — and hands that fresh summary to the ranking model.",
    whyPmCares: "Flink jobs are what make Search and RecSys feel magically 'in-the-moment' during a shopping session. They also require SRE on-call support so they don't fall behind during Black Friday spikes.",
    whoToCall: "Streaming / Data Platform Engineering & Feature Platform Team",
    ask: "\"Which session signals genuinely need real-time Flink processing (higher infra cost), versus signals we can compute overnight in batch?\""
  },
  {
    term: "Apache Spark (Batch Processing)",
    tag: "Overnight Heavy Lifter",
    analogy: "🚚 The Overnight Warehouse Restock Crew: While Kafka + Flink handle live seconds-old clicks, Spark runs overnight to crunch 100 million historical orders, store receipts, and catalog updates to prepare huge training datasets.",
    whyPmCares: "Batch jobs are way cheaper and simpler than real-time Flink jobs. Smart PMs push everything that doesn't change minute-to-minute (like 90-day purchase history) into Spark batch to cut LOE and cost.",
    whoToCall: "Enterprise Data Engineering / Lakehouse Team",
    ask: "\"Can we ship Phase 1 using overnight Spark batch features to hit Month 4 revenue, and add real-time Flink features in Phase 2?\""
  },
  {
    term: "Foundation Model / Transformer / LLM",
    tag: "Core AI Brain",
    analogy: "🧠 A Super-Experienced Retail General Manager vs. 20 Siloed Clerks: Historically, Search, RecSys, and Ads each had their own narrow model that never talked to each other. A Foundation Model is one generalist brain that studies ALL shopping behavior together (searches + clicks + store receipts) so it spots patterns across the entire business.",
    whyPmCares: "You don't need to know the matrix math inside it! Your job is deciding what data feeds it, how to ship interim value while it trains, and how Search/RecSys/Ads customize it without stepping on each other.",
    whoToCall: "Central Applied Science Lead / Distinguished Scientist",
    ask: "\"What specific cross-domain signal (like Store Receipts helping Online Search) makes this Foundation Model beat our current specialized models?\""
  },
  {
    term: "Feature Store",
    tag: "Shared Ingredient Pantry",
    analogy: "🥫 The Standardized Kitchen Pantry: Ensures that the exact same shopper/item facts ('average basket size', 'item in stock') used when training the model offline are served identically when the shopper opens the app live.",
    whyPmCares: "Without a Feature Store, you get 'training-serving skew' — the model looks amazing in offline tests and mysteriously flops in live A/B tests.",
    whoToCall: "ML Platform / Feature Store Team",
    ask: "\"Are all our new FM features registered in the shared Feature Store so offline training and online serving see the exact same values?\""
  },
  {
    term: "Embeddings & Vector Search (ANN)",
    tag: "Vibe-Based Store Map",
    analogy: "🗺️ Organizing a Store by 'Vibe' Instead of Alphabetical Order: An embedding turns every product and shopper into a location on a map where similar tastes sit right next to each other. Vector Search (ANN) is the fast GPS that grabs the 200 closest matching items out of 100 million in milliseconds.",
    whyPmCares: "Shipping 'frozen embeddings' into existing legacy rankers is the #1 fastest Horizon-1 quick win (4–8 weeks, tiny infra risk) while your big online model is still being built.",
    whoToCall: "Search Retrieval Team & Applied Science",
    ask: "\"Can we export pre-computed embeddings from Month 3's pilot right into our existing Search and RecSys rankers for an early revenue win?\""
  },
  {
    term: "Distillation & Quantization",
    tag: "Speed & Cost Shrink-Ray",
    analogy: "👨‍🍳 Master Chef → Fast Line Cook: A giant Foundation Model ('Teacher') is brilliant but way too slow and expensive to run on 100,000 shoppers per second. Distillation trains a tiny, lightning-fast 'Student' model to mimic the Master Chef's answers in <40ms at 1/10th the GPU cost.",
    whyPmCares: "This is the make-or-break step for CFO ROI and P99 latency. Always budget 6–8 weeks of ML Infra LOE for distillation — never assume the research model can go straight to production!",
    whoToCall: "ML Serving / Inference Optimization Team",
    ask: "\"How much accuracy do we retain after distilling to our <40ms latency target, and what does that drop our annual GPU serving bill to?\""
  },
  {
    term: "Ads Calibration (pCTR / ECE)",
    tag: "Honest Weather Forecast",
    analogy: "🌦️ The Honest Weather Forecaster: If a model predicts a 20% chance a shopper clicks an ad, out of 100 impressions it must actually get ~20 clicks. Search only cares which item is #1 vs #2; Ads uses the exact percentage to charge advertisers money.",
    whyPmCares: "If a shared FM update shifts click predictions by even 3–5%, advertisers overpay, ROAS drops, and Walmart Connect loses millions. Always keep Ads calibration isolated!",
    whoToCall: "Walmart Connect (Ads) Science Lead & Auction Team",
    ask: "\"Do we have an automated Shadow Auction check that blocks any FM update if Ads calibration drifts more than 0.3%?\""
  },
  {
    term: "Shadow Serving, Canary & Global Holdout",
    tag: "Safety & Proof Nets",
    analogy: "🎭 Dress Rehearsal → Soft Opening → Control Group: Shadow Serving runs the new model backstage on live traffic without shoppers seeing it (checks speed/crashes). Canary shows it to 1% of shoppers. Global Holdout keeps 2% of shoppers on the old experience for months to prove real long-term profit.",
    whyPmCares: "This is how you prevent Black Friday outages and prove audited contribution margin to the CFO.",
    whoToCall: "Experimentation Platform Team & Production SRE",
    ask: "\"Have we reserved our 1% → 10% ramp calendar slots and aligned Finance on the 2% Global Holdout methodology?\""
  },
  {
    term: "LoRA / Adapters ('Sovereign Heads')",
    tag: "Clip-On Specialist Hats",
    analogy: "🎩 One Core Brain, Three Specialist Hats: Instead of maintaining three giant, expensive models for Search, RecSys, and Ads, you keep one shared core brain and attach tiny, fast 'specialist hats' (adapters) for each domain.",
    whyPmCares: "Solves the #1 organizational politics problem: Search, RecSys, and Ads each keep autonomy over their own KPIs and release cadence while sharing the cross-domain intelligence.",
    whoToCall: "Central FM Platform Lead + Domain Engineering Managers",
    ask: "\"Can Search and Ads retrain their own lightweight adapter heads independently without waiting for a full quarterly backbone retrain?\""
  }
];

const TALKING_POINTS = {
  scheduling: {
    title: "Principal PM Interview Talking Points — Scheduling & Roadmapping",
    weak: "\"We'll run 2-week Agile sprints, train the Foundation Model in Q1–Q2, and launch to Search, RecSys, and Ads together in Q3.\"",
    strong: "\"I structure Foundation Model execution as a Dual-Track Roadmap: Track A manages Horizon-2 pre-training through objective Stage-Gates (Data/Eval → 10% Scaling Pilot → Shadow P99), while Track B ships Horizon-1 value every 6–8 weeks (frozen embeddings into legacy rankers first) to pay the rent and de-risk Walmart's Oct 15 Holiday Code Freeze.\"",
    bullets: [
      "Always quote **P50 (expected)** vs. **P90 (executive-committed)** dates — never commit to a single optimistic date on R&D work.",
      "Call out **invisible critical-path items** proactively: GPU quota lead times (4–12 wks), cross-domain ID stitching, and traffic-ramp holdout windows.",
      "Show you know **retail seasonality**: work backward from Oct 1 cutover and always carry a pre-approved Q4 fallback plan."
    ]
  },
  loe: {
    title: "Principal PM Interview Talking Points — LOE & Team Sizing",
    weak: "\"The applied scientists said pre-training takes 2 months, so I'll add 2 weeks of buffer and commit to a 10-week launch.\"",
    strong: "\"Model training is only ~20% of total LOE. I build bottom-up estimates across 5 workstreams — Data Stitching, Core Science, Distillation/Serving Infra, Counterfactual Eval, and Ads Compliance — and explicitly account for Brooks's Law coordination tax when scaling past 20 FTEs.\"",
    bullets: [
      "Use **T-Shirt sizing (S/M/L/XL)** for early exec alignment, then convert to **Engineer-Months by discipline** before locking quarterly OKRs.",
      "Separate **Calendar Time** from **Total Effort**: you cannot parallelize a 4-week GPU pre-training run or a 3-week statistical power A/B test by adding more engineers.",
      "Always include **GPU Compute Burn (Train + Eval + Shadow Serving)** alongside FTE headcount in your LOE proposal."
    ]
  },
  alignment: {
    title: "Principal PM Interview Talking Points — Search vs. RecSys vs. Ads",
    weak: "\"One unified Foundation Model will replace Search, RecSys, and Ads rankers so everything uses the same score.\"",
    strong: "\"I advocate a 'Shared Trunk, Sovereign Heads' architecture: we share cross-domain user/item representations across Store, Search, RecSys, and Ads to unlock transfer learning, while giving each domain sovereign heads, exact-match guardrails (Search), and isolated auction calibration layers (Ads).\"",
    bullets: [
      "Demonstrate fluency in **Ads auction mechanics**: knowing that a 1% pCTR calibration shift breaks VCG/second-price auctions immediately signals Principal-level depth.",
      "Highlight **Walmart's omnichannel edge**: unifying 7-day Grocery replenishment with 3-year General Merchandise discovery using surface-conditioned task tokens.",
      "Resolve Search vs. Ads slot battles mathematically via **Whole-Page Optimization + a 2% Global Long-Term Holdout**."
    ]
  },
  roi: {
    title: "Principal PM Interview Talking Points — Metrics & CFO ROI",
    weak: "\"Our Foundation Model improves offline NDCG by 4%, which should drive strong GMV growth.\"",
    strong: "\"Offline NDCG is an engineering proxy, not a business case. Because retail Grocery runs ~3% margin while Ads runs ~70%+, I build a blended P&L model netting incremental contribution margin against GPU serving COGS, funded in gated compute tranches with a 6–9 month payback target.\"",
    bullets: [
      "Always define **4 metric layers**: Offline Proxy → Online Primary → Hard Veto Guardrails (P99, OOS, Calibration, Fatigue) → Long-Term North Star.",
      "Explicitly mention **Unit Economics (Cost per 1M QPS)**: a model that adds $10M in Grocery margin but costs $14M in GPU inference is a net loss.",
      "Tie **Ads & GM margin** to the business case — that's how top retail PMs fund expensive Foundation Model infrastructure."
    ]
  },
  stakeholders: {
    title: "Principal PM Interview Talking Points — Org Politics & Executive Comms",
    weak: "\"If Search or Ads pushes back on migrating to our Foundation Model, I'll escalate to the SVP to enforce the roadmap.\"",
    strong: "\"Influence without authority comes from translating our platform into each VP's P&L language, co-owning shared OKRs, removing integration friction with a 2-day SDK, and celebrating partner engineers loudly in executive QBRs.\"",
    bullets: [
      "Tailor your pitch per persona: **Latency & Precision** for Search, **Calibration & RPM** for Ads, **Payback & Tranched CapEx** for Finance, **Protected H2 Compute** for Science.",
      "Run a crisp **RAG (Red/Amber/Green)** monthly QBR: flag AMBER early with 1-sentence root cause, Holiday Freeze impact, and 2 options with your recommendation.",
      "Use **live before/after query & feed demos** every 6 weeks — executives remember visceral product improvements 10x better than loss curves."
    ]
  },
  crisis: {
    title: "Principal PM Interview Talking Points — Risk & Crisis Management",
    weak: "\"We'll monitor the launch closely and fix any issues that come up in production.\"",
    strong: "\"Before writing a line of training code, I run a cross-domain Pre-Mortem mapping the top 5 failure modes — Holiday Freeze collision, offline-online gap, Ads calibration drift, GPU cuts, and NIH resistance — each with an early-warning signal and a pre-authorized fallback.\"",
    bullets: [
      "In behavioral interviews ('Tell me about a launch that went wrong'), show **calm causal decomposition** (e.g., isolating latency tax vs. OOS filtering) rather than panic or blame.",
      "Never peanut-butter budget cuts: cut entire low-ROI scopes (like image pre-training) to protect the highest-margin core.",
      "Decouple domain release trains so an Ads calibration issue never stalls a winning Search rollout."
    ]
  },
  platform: {
    title: "Principal PM Interview Talking Points — Platform Strategy & Build/Buy",
    weak: "\"We should build everything from scratch internally so we own all the IP.\"",
    strong: "\"I apply a strict Moat vs. Commodity lens: fine-tune and distill open-weight models for general language/catalog understanding, and invest our precious GPU CapEx in proprietary behavioral Foundation Models trained on Walmart's unmatched omnichannel click + store-receipt data.\"",
    bullets: [
      "Treat internal Search, RecSys, and Ads teams as **platform customers**: measure Platform Adoption Time (days to shadow test) and Developer NPS.",
      "Win with a **Lighthouse Team** first (e.g., Cold-Start RecSys or Long-Tail Search) to create organic internal pull rather than top-down mandates.",
      "Publish clear **Model Versioning & 90-Day Deprecation SLAs** so downstream teams trust your platform as production infrastructure."
    ]
  },
  translator: {
    title: "Principal PM Interview Talking Points — Leading Technical Teams Without Being a PhD",
    weak: "\"I'll defer all Kafka, Flink, and model architecture decisions completely to engineering and just track their launch date.\"",
    strong: "\"My job isn't to write Flink jobs or derive transformer math — it's to ask the business-critical trade-off questions: Do we truly need real-time Flink in Phase 1 or will overnight Spark batch unlock 80% of the value 2 months faster? Does distillation keep GPU serving COGS under 20% of incremental margin?\"",
    bullets: [
      "Using **crisp business analogies** in cross-functional meetings aligns Merchandising, Finance, Legal, and Science faster than any slide full of equations.",
      "Always map every technical component (**Kafka, Flink, Feature Store, Distillation**) directly to **Schedule Risk, Serving Cost, and Team Ownership**.",
      "Never bluff on deep math — ask sharp, structured questions ('What happens to P99 latency and Ads calibration if we ship this?') and engineers will deeply respect your leadership."
    ]
  },
  interview: {
    title: "The 5-Step Principal PM Answer Framework (For Any Open-Ended Case)",
    weak: "Jumping straight into features or transformer architectures without clarifying business goals, constraints, or org dynamics.",
    strong: "Pause 10 seconds, structure on the whiteboard, and walk cleanly through: (1) Clarify Scope & P&L North Star → (2) Architecture & 3-Domain Trade-offs → (3) Dual-Track Schedule & LOE Reality → (4) Metrics, Guardrails & CFO Unit Economics → (5) Org Alignment & Pre-Mortem Risks.",
    bullets: [
      "**Step 1 (2 min):** Anchor on Walmart's omnichannel advantage (Store + Online + WMC Ads) and clarify which domain is the Phase-1 lighthouse.",
      "**Step 2 (3 min):** Pitch 'Shared Trunk, Sovereign Heads' + Open-Weight Text / Proprietary Behavioral hybrid.",
      "**Step 3 (4 min):** Lay out Dual-Track Schedule (Month 4 quick win + Month 9 GA before Oct 15 Freeze) and 80/20 LOE breakdown.",
      "**Step 4 (3 min):** Define the 4-layer metric hierarchy, P99/ECE guardrails, and Contribution Margin net of GPU COGS.",
      "**Step 5 (2 min):** Close proactively with top 2 risks (Ads calibration, NIH resistance) and how you'd mitigate them on Day 1."
    ]
  }
};
