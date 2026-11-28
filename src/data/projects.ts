export type Project = {
  slug: string;
  index: string;
  client: string;
  title: string;
  summary: string;
  category: string;
  role: string;
  timeline: string;
  team: string;
  platform: string;
  year: string;
  accent: string;
  cover: string;
  tall?: boolean;
  challenge: string;
  insight: string;
  approach: string;
  exploration: string;
  evolution: string;
  interaction: string;
  outcome: { label: string; value: string }[];
  gallery: { src: string; caption: string; ratio: "wide" | "tall" | "square" }[];
};

// NOTE: Placeholder case-study content. Metrics are illustrative, not real
// results — replace with verified data before publishing.
const img = (id: string, w = 1400, h = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

export const projects: Project[] = [
  {
    slug: "swiggy-discovery",
    index: "01",
    client: "Swiggy",
    title: "Reimagining food discovery",
    summary:
      "Turning an overwhelming restaurant list into a guided, craving-led journey.",
    category: "Consumer · Marketplace",
    role: "Lead Product Designer",
    timeline: "8 months",
    team: "4 designers · 11 engineers",
    platform: "iOS · Android",
    year: "2024",
    accent: "#ff5b29",
    cover: img("1504674900247-0877df9cc836"),
    tall: true,
    challenge:
      "Users opened the app hungry but decision-fatigued. The home feed listed thousands of restaurants with no point of view, and drop-off before checkout was the single biggest leak in the funnel.",
    insight:
      "People don't shop for restaurants — they shop for cravings. Watching 30 order sessions, the real question was never “which restaurant” but “what do I feel like eating right now.”",
    approach:
      "We reframed the home surface around intent: mood-led entry points, time-of-day context, and a discovery rail that learns. Ranking moved from proximity-first to craving-first, with restaurants as the supporting layer.",
    exploration:
      "Twelve home-feed directions, three rounds of unmoderated testing, and a stripped grayscale prototype to pressure-test hierarchy before a single pixel of color went in.",
    evolution:
      "The old feed buried decisions under filters. The new one leads with a single confident recommendation, then widens the aperture — progressive disclosure instead of a wall of choice.",
    interaction:
      "A springy craving switcher at the top: tap a mood and the entire feed recomposes with a staggered reveal, so the interface feels like it's thinking with you rather than reloading.",
    outcome: [
      { label: "Time to first tap", value: "-34%" },
      { label: "Discovery CTR", value: "+22%" },
      { label: "Repeat orders", value: "+11%" },
    ],
    gallery: [
      { src: img("1517248135467-4c7edcad34c4", 1400, 900), caption: "Craving-led home feed", ratio: "wide" },
      { src: img("1600891964599-f61ba0e24092", 800, 1100), caption: "Mood switcher detail", ratio: "tall" },
      { src: img("1526367790999-0150786686a2", 800, 1100), caption: "Restaurant story view", ratio: "tall" },
    ],
  },
  {
    slug: "atlas-journeys",
    index: "02",
    client: "Atlas",
    title: "Making complex journeys effortless",
    summary: "A multi-step onboarding rebuilt around momentum, not forms.",
    category: "Consumer · Onboarding",
    role: "Product Designer",
    timeline: "5 months",
    team: "2 designers · 6 engineers",
    platform: "Web · Mobile web",
    year: "2023",
    accent: "#f2c14e",
    cover: img("1551650975-87deedd944c3"),
    challenge:
      "A 9-step account setup asked for everything up front. Completion sat at just over half, and support tickets clustered around the same two screens.",
    insight:
      "Abandonment wasn't about length — it was about uncertainty. Users couldn't tell how far they'd come or why each field mattered.",
    approach:
      "We rebuilt onboarding as a paced narrative with a persistent progress spine, just-in-time explanations, and deferred fields that only appear when they're actually needed.",
    exploration:
      "Journey maps, a friction audit of every field, and a clickable prototype tested with 18 first-time users.",
    evolution:
      "From a monolithic form to a sequence of small, confident decisions — each screen doing exactly one job.",
    interaction:
      "The progress spine animates as a continuous line that fills between steps, giving a physical sense of forward motion.",
    outcome: [
      { label: "Completion rate", value: "+41%" },
      { label: "Setup-related tickets", value: "-58%" },
      { label: "Median time", value: "-2.4m" },
    ],
    gallery: [
      { src: img("1460925895917-afdab827c52f", 1400, 900), caption: "Paced onboarding flow", ratio: "wide" },
      { src: img("1522199755839-a2bacb67c546", 800, 800), caption: "Progress spine", ratio: "square" },
      { src: img("1531403009284-440f080d1e12", 800, 800), caption: "Deferred fields", ratio: "square" },
    ],
  },
  {
    slug: "meridian-system",
    index: "03",
    client: "Meridian",
    title: "A scalable design language",
    summary: "One system, 40+ teams, shipping consistently across surfaces.",
    category: "Design Systems · Platform",
    role: "Design Systems Lead",
    timeline: "14 months",
    team: "5 designers · 3 eng · 1 PM",
    platform: "Web · iOS · Android",
    year: "2023",
    accent: "#ff764a",
    cover: img("1618005182384-a83a8bd57fbe"),
    tall: true,
    challenge:
      "Seven product teams had drifted into seven visual languages. Every new surface re-solved the same problems, and accessibility was inconsistent.",
    insight:
      "Adoption fails when a system feels like a tax. It has to be faster to use than to ignore.",
    approach:
      "Token-first architecture, a single source of truth wired into code, and component APIs designed around real team workflows — with contribution paths so the system stayed alive.",
    exploration:
      "Audited 400+ screens, mapped component overlap, and prototyped theming across three brands from one token set.",
    evolution:
      "From copy-pasted components to a governed library with versioning, docs, and automated design-to-code hand-off.",
    interaction:
      "A live theming playground where changing one token cascades across every component in real time.",
    outcome: [
      { label: "Design-to-ship", value: "-45%" },
      { label: "Teams adopted", value: "40+" },
      { label: "A11y coverage", value: "100%" },
    ],
    gallery: [
      { src: img("1545235617-9465d2a55698", 1400, 900), caption: "Component library", ratio: "wide" },
      { src: img("1558655146-9f40138edfeb", 800, 1100), caption: "Token architecture", ratio: "tall" },
      { src: img("1587440871875-191322ee64b0", 800, 1100), caption: "Theming playground", ratio: "tall" },
    ],
  },
  {
    slug: "pulse-mobile",
    index: "04",
    client: "Pulse",
    title: "Designing for speed and retention",
    summary: "A mobile experience tuned for glance-and-go moments.",
    category: "Mobile · Consumer",
    role: "Senior Product Designer",
    timeline: "6 months",
    team: "3 designers · 8 engineers",
    platform: "iOS · Android",
    year: "2022",
    accent: "#f2c14e",
    cover: img("1512941937669-90a1b58e7e9c"),
    challenge:
      "The app was feature-rich but slow to feel. Users bounced before the core value ever landed.",
    insight:
      "Perceived speed beats raw speed. The first 400ms decides whether people stay.",
    approach:
      "Optimistic UI, skeleton choreography, and a ruthless edit of the first-run experience down to a single hero action.",
    exploration:
      "Motion studies for loading states and a haptic language mapped to key moments.",
    evolution:
      "From a busy dashboard to a focused, one-thumb primary flow.",
    interaction:
      "Content settles in with a soft, staggered rise so the screen feels alive the instant it opens.",
    outcome: [
      { label: "D7 retention", value: "+18%" },
      { label: "Perceived load", value: "-1.1s" },
      { label: "Session length", value: "+9%" },
    ],
    gallery: [
      { src: img("1526498460520-4c246339dccb", 800, 1100), caption: "Glance dashboard", ratio: "tall" },
      { src: img("1616348436168-de43ad0db179", 800, 1100), caption: "Optimistic states", ratio: "tall" },
      { src: img("1611162617213-7d7a39e9b1d7", 1400, 900), caption: "Motion study", ratio: "wide" },
    ],
  },
  {
    slug: "vault-fintech",
    index: "05",
    client: "Vault",
    title: "Turning complexity into confidence",
    summary: "A fintech dashboard that makes money legible at a glance.",
    category: "Fintech · Commerce",
    role: "Lead Product Designer",
    timeline: "7 months",
    team: "3 designers · 9 engineers",
    platform: "Web · iOS",
    year: "2022",
    accent: "#ff5b29",
    cover: img("1620121684840-edffcfc4b878"),
    challenge:
      "Power users loved the depth; everyone else felt lost. Financial data was accurate but intimidating.",
    insight:
      "Confidence comes from a clear default view, not from more controls.",
    approach:
      "A layered information model: a calm summary first, drill-down on demand, and consistent, honest data visualization.",
    exploration:
      "Chart audits, a shared viz spec, and progressive-disclosure prototypes tested with two user tiers.",
    evolution:
      "From a control panel to a narrative that answers “how am I doing?” before “what can I change?”",
    interaction:
      "Numbers count up on reveal and charts draw in, so data arrives with intent instead of all at once.",
    outcome: [
      { label: "Task success", value: "+29%" },
      { label: "Support contacts", value: "-33%" },
      { label: "NPS", value: "+14" },
    ],
    gallery: [
      { src: img("1551288049-bebda4e38f71", 1400, 900), caption: "Portfolio overview", ratio: "wide" },
      { src: img("1554260570-9140fd3b7614", 800, 800), caption: "Data viz spec", ratio: "square" },
      { src: img("1543286386-713bdd548da4", 800, 800), caption: "Drill-down view", ratio: "square" },
    ],
  },
  {
    slug: "orbit-growth",
    index: "06",
    client: "Orbit",
    title: "Experiences that drive conversion",
    summary: "Growth design grounded in behavior, not dark patterns.",
    category: "Growth · Conversion",
    role: "Product Designer",
    timeline: "Ongoing",
    team: "2 designers · growth pod",
    platform: "Web",
    year: "2023",
    accent: "#ff764a",
    cover: img("1533750349088-cd871a92f312"),
    challenge:
      "Growth wanted lift; users deserved respect. Previous experiments leaned on pressure tactics that hurt trust.",
    insight:
      "The most durable conversion comes from clarity and momentum, not manufactured urgency.",
    approach:
      "A principled experiment framework, cleaner value framing, and friction removed from the highest-intent moments.",
    exploration:
      "40+ A/B tests, funnel teardown, and a copy system for honest, motivating microcopy.",
    evolution:
      "From aggressive nudges to earned momentum — fewer interruptions, clearer payoff.",
    interaction:
      "Key CTAs use a subtle magnetic pull on cursor approach, rewarding intent without shouting.",
    outcome: [
      { label: "Signup conversion", value: "+26%" },
      { label: "Trust score", value: "+0.6" },
      { label: "Winning tests", value: "17" },
    ],
    gallery: [
      { src: img("1460925895917-afdab827c52f", 1400, 900), caption: "Conversion surface", ratio: "wide" },
      { src: img("1517245386807-bb43f82c33c4", 800, 1100), caption: "Experiment framework", ratio: "tall" },
      { src: img("1499750310107-5fef28a66643", 800, 1100), caption: "Microcopy system", ratio: "tall" },
    ],
  },
  {
    slug: "sage-ai",
    index: "07",
    client: "Sage",
    title: "Designing intelligent interactions",
    summary: "Bringing an AI copilot into a workflow without breaking flow.",
    category: "AI · Productivity",
    role: "Senior Product Designer",
    timeline: "9 months",
    team: "4 designers · ML + eng",
    platform: "Web · Desktop",
    year: "2024",
    accent: "#f2c14e",
    cover: img("1655720828018-edd2daec9349"),
    tall: true,
    challenge:
      "The model was powerful but the interaction was a blank text box. Users didn't know what to ask or trust what came back.",
    insight:
      "Trust in AI is a UI problem. People need visible reasoning, gentle guardrails, and easy repair.",
    approach:
      "Suggested next actions, inline citations, streaming responses with graceful correction, and clear control over the model's scope.",
    exploration:
      "Prompt-pattern studies, latency choreography, and a confidence-signaling visual language.",
    evolution:
      "From an empty prompt to a guided copilot that meets users where the work already is.",
    interaction:
      "Responses stream in token by token with a calm cursor, and suggested actions surface with a soft, staggered entrance.",
    outcome: [
      { label: "Feature adoption", value: "+52%" },
      { label: "Task completion", value: "+31%" },
      { label: "Trust rating", value: "4.4/5" },
    ],
    gallery: [
      { src: img("1677442136019-21780ecad995", 1400, 900), caption: "Copilot surface", ratio: "wide" },
      { src: img("1676299081847-824916de030a", 800, 1100), caption: "Streaming responses", ratio: "tall" },
      { src: img("1620712943543-bcc4688e7485", 800, 1100), caption: "Confidence signals", ratio: "tall" },
    ],
  },
  {
    slug: "horizon-concept",
    index: "08",
    client: "Horizon",
    title: "Exploring what comes next",
    summary: "A speculative spatial interface for ambient computing.",
    category: "Concept · Experimental",
    role: "Design Director (self-directed)",
    timeline: "Concept",
    team: "Solo exploration",
    platform: "Spatial · Concept",
    year: "2024",
    accent: "#ff5b29",
    cover: img("1636633762833-5d1658f1e29b"),
    challenge:
      "What does software feel like when it steps off the screen? A self-directed exploration of ambient, glanceable computing.",
    insight:
      "Ambient interfaces succeed when they earn attention instead of demanding it.",
    approach:
      "A calm information hierarchy for peripheral vision, gesture-first interaction, and depth used as a genuine organizing principle.",
    exploration:
      "Spatial sketches, motion prototypes, and a depth-and-focus system for layered content.",
    evolution:
      "From flat panels floating in space to content that responds to gaze and proximity.",
    interaction:
      "Panels parallax gently with a simulated head movement, and focus shifts blur the periphery.",
    outcome: [
      { label: "Format", value: "Concept" },
      { label: "Prototypes", value: "6" },
      { label: "Published", value: "Case study" },
    ],
    gallery: [
      { src: img("1633355444132-695d5876cd00", 1400, 900), caption: "Spatial layout", ratio: "wide" },
      { src: img("1617802690992-15d93263d3a9", 800, 800), caption: "Depth system", ratio: "square" },
      { src: img("1634986666676-ec8fd927c23d", 800, 800), caption: "Gesture study", ratio: "square" },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNext = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
