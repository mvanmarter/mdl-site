// All copy for the Vector CMO one-pager, from the "High fidelity" artboards.
// Edit text here; components in components/vector/ only handle layout.

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Prefix a /public path with the GitHub Pages base path (/mdl-site) when needed. */
export const asset = (p: string) => `${base}${p}`;

export const contact = {
  email: "deleon.melanie@gmail.com",
  linkedin: "https://www.linkedin.com/in/melaniedeleon/",
};

export const photos = {
  hero: {
    src: "/images/photos/hero-headshot-4x5.jpg",
    alt: "Melanie de Leon, fractional CMO",
  },
  about: {
    src: "/images/photos/about-half-body-mirrored.jpg",
    alt: "Melanie de Leon in a navy blazer",
  },
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#results", label: "Results" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#work", label: "Work with me" },
];

export const proof = [
  {
    n: "$0 → 8 figures",
    d: "Annual revenue at a two-sided marketplace, where I was the founding marketing lead",
  },
  {
    n: "Top 5",
    d: "App Store Lifestyle ranking for Kraft's iFood Assistant, the first paid mobile app from a major CPG brand",
  },
  {
    n: "20%",
    d: "Lift in SaaS subscription activation and premium-feature adoption",
  },
  {
    n: "77%",
    d: "Med-tech revenue growth at UL after a repositioning and demand generation program",
  },
  {
    n: "3M+",
    d: "Bingo card downloads for ABC's National Bingo Night before it premiered",
  },
];

/**
 * Brand logos. `h` is the display height in px from the design.
 * Leave `src` empty to show the name as a text wordmark; drop a logo file in
 * public/logos/ and set `src` (e.g. "/logos/sony.svg") to use it.
 */
export const logos: { name: string; h: number; src?: string }[] = [
  { name: "Kraft", h: 50, src: "/logos/kraft.svg" },
  { name: "Warner Bros.", h: 60, src: "/logos/warnerbros.svg" },
  { name: "ABC", h: 54, src: "/logos/abc.svg" },
  { name: "Sony", h: 26, src: "/logos/sony.svg" },
  { name: "CBS", h: 52, src: "/logos/cbs.svg" },
  { name: "CNN", h: 40, src: "/logos/cnn.svg" },
  { name: "Discovery", h: 48, src: "/logos/discovery.svg" },
  { name: "Motorola", h: 54, src: "/logos/motorola.svg" },
  { name: "Purina", h: 36, src: "/logos/purina.svg" },
  { name: "UL", h: 56, src: "/logos/ul.svg" },
  { name: "KPMG", h: 48, src: "/logos/kpmg.svg" },
  { name: "Kearney", h: 22, src: "/logos/kearney.svg" },
];

export const industries = [
  "Consumer tech",
  "B2B SaaS",
  "Health tech",
  "Marketplaces",
  "Digital media & entertainment",
  "CPG",
  "Professional services",
  "Agencies",
];

export const about = [
  "Most marketers inherit what they're asked to sell. I've spent my career on both sides: helping steer what a team ships, then building the engine that makes it grow. The gap between the two is where momentum usually stalls, and it's where I do my best work.",
  "I launched interactive TV and early streaming experiences for ABC, CNN and Warner Bros. As a client partner, I worked with Fortune 500 brands on digital products, including the first paid mobile app by a major CPG brand. I led product strategy and UX for a newly acquired practice marketing module on a B2B healthcare SaaS platform. Then, as Platphorm's founding marketing lead reporting to the CEO, I helped shape the roadmap and built the engine that took a two-sided marketplace from $0 to eight-figure annual revenue.",
  "PULL:The through-line across it all: shaping how breakthrough products are positioned, experienced and adopted.",
  "I've assembled and coached teams from the ground up across product marketing, creative, content, lifecycle and analytics, and I care as much about how a team operates as what it delivers. I work closely with Product, Engineering, Sales and Operations to turn complex ideas into a clear, compelling story, and I stay hands-on.",
  "Today, through Vector CMO, I partner with founders and executive teams on positioning, go-to-market strategy and product-led growth, so new technology becomes indispensable to its customers. I'm also open to the right full-time leadership role at a company using AI to change how people create, connect or buy.",
];

export const expertise = [
  {
    title: "Product Marketing & Positioning",
    body: "Segmentation, value propositions, messaging, pricing and packaging, and competitive intelligence that sharpen differentiation.",
  },
  {
    title: "Brand, Creative & Content",
    body: "Campaign concepts, storytelling and content programs that give a multi-product portfolio one clear voice across every channel.",
  },
  {
    title: "Customer Experience & UX",
    body: "Customer interviews, usability testing, journey mapping and user flows, grounded in hands-on product design and formal UX training.",
  },
  {
    title: "Product-Led Growth & Lifecycle",
    body: "Onboarding, activation, expansion and retention loops built into the experience itself.",
  },
  {
    title: "Omnichannel GTM",
    body: "Full-funnel acquisition across paid social, search, programmatic, app store, affiliate, influencer and organic channels, with AI embedded in creative development and testing.",
  },
  {
    title: "Growth Analytics & MarTech",
    body: "A unified measurement framework built on attribution, marketing mix modeling and incrementality testing, so budget follows what actually drives return.",
  },
  {
    title: "0→1 Launches & Transformation",
    body: "Taking products and platforms from concept to launch, and repositioning established businesses for their next market.",
  },
  {
    title: "Team Leadership & Scale",
    body: "Recruiting and developing marketing leaders across PMM, growth, lifecycle, creative, content and analytics, and directing the agency partners that extend the team.",
  },
];

export type CaseStudy = {
  title: string;
  metric: string;
  challenge: string;
  approach: string;
  result: string;
  why?: string;
};

export const cases: CaseStudy[] = [
  {
    title: "Platphorm: from first marketing hire to eight figures",
    metric: "$0 to eight-figure annual revenue",
    challenge:
      "Platphorm was heading into beta with a two-sided web and mobile marketplace, and beyond some early social media activity, it had no formal team or plan for bringing in users. Success required building supply and demand simultaneously.",
    approach:
      "I joined reporting to the CEO, and treated the experience itself as our strongest channel. Alongside Product and Engineering, I helped shape onboarding and checkout experiences, using A/B tests on those flows and our promotions to learn what converted sign-ups into paying customers. In parallel, I built a team across PMM, creative, content, growth, lifecycle and analytics, owned brand and launches for the portfolio, and directed a seven-figure budget, with mix modeling and incrementality measurement steering spend toward what worked. Most recently, I brought AI into research, creative and experimentation to move faster.",
    result:
      "$0 to eight-figure annual revenue and a 47% gain in marketing efficiency (MER). Every dollar of revenue across the product portfolio I led came through marketing.",
  },
  {
    title: "Kraft: the first paid mobile app from a major CPG brand",
    metric: "Top 5 in App Store Lifestyle and 90% CRM opt-in",
    challenge:
      'Most CPG brands reached consumers through TV advertising and retailer data. Kraft wanted a direct relationship, and the opening was a question every household asks: "What\'s for dinner tonight?"',
    approach:
      "As strategic lead and client partner at Genex, I worked with the head of Kraft's Digital Innovations Group to test a simple idea: make the marketing useful enough that people would pay for it. The iFood Assistant brought recipe discovery, meal planning, shopping lists and store locators into one app, following consumers from inspiration to the store to the stove.",
    result:
      "The first paid native mobile app from a major CPG brand. It reached the Top 5 in App Store Lifestyle, was featured in Apple's own App Store promotion, earned 90% CRM opt-in, and won a Bronze Clio and Ad Age recognition.",
    why: "Meal inspiration, shopping help and simpler household decisions are the same problems today's AI-powered commerce platforms are working on.",
  },
  {
    title: "Kareo: onboarding that increased adoption",
    metric: "20% lift in activation and premium-feature adoption",
    challenge:
      "After Kareo acquired DoctorBase, its new practice marketing module had to be introduced to customers and integrated into the Kareo platform. New features only pay off when customers find them and see the value quickly.",
    approach:
      "I led product strategy and UX design for the module, starting with the people who would use it. Customer interviews and usability tests showed where users stalled before reaching value, so I redesigned onboarding, the customer journey and bundled upsell paths around those moments. I also helped unify the information architecture, messaging, sales enablement and workflows across the two products.",
    result: "Subscription activation and premium-feature adoption rose 20%.",
  },
  {
    title:
      "Underwriters Laboratories: from testing provider to strategic partner",
    metric: "77% med-tech revenue growth",
    challenge:
      "UL's High Tech business was seen as a testing and certification vendor, and it reached customers mainly through direct mail and trade shows. To grow, it had to become a strategic partner in clients' eyes and reach a web-centric audience online.",
    approach:
      "I led go-to-market strategy for the global High Tech business unit, starting with the story: new positioning, service offerings and messaging for IT, med-tech, telecom and consumer electronics clients, carried to events and trade shows through brand videos I directed. I also built the unit's digital marketing and demand generation capability, with targeted lead generation, ABM, and client events featuring expert speakers, workshops and roundtables. To make the change stick, I rolled out messaging and sales enablement to 5,000+ customer-facing employees.",
    result:
      "Med-tech revenue grew 77%, with UL positioned as a regulatory thought leader in the medical device industry.",
  },
  {
    title: "ABC National Bingo Night: real-time viewer engagement at scale",
    metric: "3M+ cards downloaded before launch",
    challenge:
      "ABC needed its new primetime game show to win an audience that would play along, not just watch.",
    approach:
      "At Genex (later Meredith Xcelerated Marketing), I led the team that turned viewers into players. We created downloadable bingo cards synchronized to the live broadcast, so people at home could compete in real time, and I oversaw the infrastructure that kept that live participation running.",
    result:
      "More than 3 million cards downloaded before the show premiered, an early model for second-screen engagement.",
  },
];

export const featuredTestimonial = {
  quote:
    "She sets clear expectations and holds people to them. Ownership is explicit, follow-through is real, and risks are surfaced early… Melanie moves fluidly between strategy and execution. She knows when to lean in, when to delegate, and how to align stakeholders around outcomes rather than activity. The result is a more focused operating environment, faster decisions, and stronger delivery. Our team has a lot of respect for how she leads and how she operates.",
  name: "Dan Sava",
  role: "Founder, Neon Growth",
};

export const testimonials = [
  {
    quote:
      "From an engineering perspective she was one of my favorite cross-functional partners. We were philosophically aligned on how to build products and grow the business, and I always valued her perspective and counsel. Melanie is a thoughtful leader who built and managed her marketing team carefully, and she always kept her eye on the bigger picture. She was collaborative in the best sense — focused on outcomes rather than dictating how to get there, which made her a great partner to work with across disciplines.",
    name: "Jim Edelstein",
    role: "VP of Product and Business Intelligence, Platphorm",
  },
  {
    quote:
      "Melanie was quickly able to get her arms around the complexities of our social conferencing product, including some detailed information architecture, and identified high-priority issues to address. She showed initiative in leading our team through the design process that included stakeholder/customer interviews, user research, feature prioritization, concepting, wireframing, prototyping and usability tests—all within a very short timeline. I was incredibly impressed by her ability to gather and address feedback from a variety of stakeholders into design iterations without compromising focus on the customer.",
    name: "Katharine Bierce",
    role: "MaestroConference (client)",
  },
  {
    quote:
      "Melanie's a killer client partner and an amazing team leader… She has a great ability to cut through the nonsense and focus on what's most critical at the moment. She's a brilliant communicator, she gets things done, and she puts clients at ease while developing lasting relationships.",
    name: "Deena Varshavskaya",
    role: "Founder & CEO, Wanelo (colleague at Genex)",
  },
];

export const fractional = {
  helps: [
    "New sign-ups aren't becoming paying, loyal customers",
    "Positioning hasn't kept pace as AI reshapes your category",
    "Product and Marketing are working toward different goals",
    "A launch is coming, and the plan behind it isn't ready",
    "Acquisition spend is rising without a clear read on what works",
  ],
  modes: [
    {
      name: "Fractional CMO.",
      body: "Ongoing leadership on a set schedule: strategy, team, budget, KPIs and executive updates.",
    },
    {
      name: "GTM sprint.",
      body: "A fixed-scope project with a deadline, such as a launch, a repositioning or an onboarding fix, ending in a plan your team can run.",
    },
    {
      name: "Advisory.",
      body: "Regular working sessions with a founder or marketing lead, plus async review.",
    },
  ],
};

export const fullTime = {
  brings: [
    "A product thinker with the go-to-market command to scale what gets built",
    "Equal parts strategist, analyst and creative",
    "A team builder who stays close to the work",
    "An operator focused on return, not just activity",
    "A partner to Product, Engineering and Sales, not a silo",
  ],
};

export const contactReasons = [
  "Fractional or project work",
  "A full-time leadership role",
  "Advisory",
  "Something else",
];
