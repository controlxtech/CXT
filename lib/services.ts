export interface ServiceData {
  slug: string;
  color: string;
  label: string;
  tagline: string;
  navIcon: string;
  metaTitle: string;
  metaDescription: string;
  heroLine1: string;
  heroLine2: string;
  heroDesc: string;
  painPoints: { title: string; body: string }[];
  process: { step: string; title: string; body: string }[];
  capabilities: { title: string; body: string; icon: string }[];
  results: { value: string; label: string; sub: string }[];
  tech: { name: string; category: string }[];
  why: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  ctaLine: string;
}

export const ALL_SERVICES: ServiceData[] = [
  {
    slug: "seo",
    color: "#E7EB7A",
    label: "SEO",
    tagline: "Search Engine Optimisation",
    navIcon: "ri-seo-line",
    metaTitle: "SEO Services — Control X Tech",
    metaDescription: "Technical SEO, content strategy, link building, and local SEO. Drive organic traffic and convert it into revenue.",
    heroLine1: "Rank higher.",
    heroLine2: "Convert better.",
    heroDesc: "We engineer your presence in search so the right people find you at the exact moment they're ready to buy.",
    painPoints: [
      { title: "You're invisible on page one", body: "Your competitors are capturing traffic that should be yours. Every day without rankings is revenue lost to someone else." },
      { title: "Traffic doesn't convert", body: "High bounce rates, low dwell time — visitors land and leave. The wrong keywords attract the wrong audience." },
      { title: "You can't measure what's working", body: "Vague reports, vanity metrics, no clear line between SEO spend and business outcome." },
    ],
    process: [
      { step: "01", title: "Discovery & Audit", body: "Full technical crawl, competitor gap analysis, and keyword opportunity mapping." },
      { step: "02", title: "Technical Foundation", body: "Fix crawlability, speed, Core Web Vitals, schema, and internal linking architecture." },
      { step: "03", title: "Content Strategy", body: "Topic clusters, search intent mapping, and an editorial calendar built around real demand." },
      { step: "04", title: "Authority Building", body: "Earn high-quality backlinks from relevant publications through digital PR and outreach." },
      { step: "05", title: "Track & Iterate", body: "Monthly reporting on rankings, traffic, and conversions — with a clear action list each cycle." },
    ],
    capabilities: [
      { title: "Technical SEO", body: "Core Web Vitals, structured data, crawl budget optimisation, and canonical architecture.", icon: "ri-settings-3-line" },
      { title: "Content Strategy", body: "Keyword clustering, intent mapping, and editorial planning that compounds over time.", icon: "ri-article-line" },
      { title: "Link Building", body: "White-hat digital PR, HARO responses, and niche-relevant placements.", icon: "ri-links-line" },
      { title: "Local SEO", body: "Google Business optimisation, citation building, and geo-targeted landing pages.", icon: "ri-map-pin-2-line" },
    ],
    results: [
      { value: "+312%", label: "Organic Traffic", sub: "12-month average across clients" },
      { value: "Top 3", label: "Avg. Ranking Position", sub: "For target keywords at 6 months" },
      { value: "4.2x", label: "ROI on SEO spend", sub: "Measured against organic revenue" },
    ],
    tech: [
      { name: "Ahrefs", category: "Research" },
      { name: "SEMrush", category: "Research" },
      { name: "Screaming Frog", category: "Technical" },
      { name: "Google Search Console", category: "Analytics" },
      { name: "GA4", category: "Analytics" },
      { name: "Surfer SEO", category: "Content" },
      { name: "PageSpeed Insights", category: "Performance" },
      { name: "Schema.org", category: "Structured Data" },
    ],
    why: [
      { title: "No black hat. Ever.", body: "Every tactic we use can survive a Google algorithm update. We build assets, not shortcuts." },
      { title: "Revenue-tied reporting", body: "You see rankings, traffic, and what it translated to in leads and revenue — not just impressions." },
      { title: "Vertical specialists", body: "We've built SEO campaigns in e-commerce, SaaS, and local services. We don't guess." },
      { title: "You own everything", body: "All content, links, and technical work lives in your accounts. No lock-in." },
    ],
    faq: [
      { q: "How long before I see results?", a: "Most clients see meaningful movement in rankings within 3–4 months. Compounding growth builds through month 6–12." },
      { q: "Do you guarantee rankings?", a: "No one can guarantee specific rankings — Google controls that. We guarantee the work, the process, and transparent reporting on everything we do." },
      { q: "What if I already have an SEO agency?", a: "We offer a free audit. If what you're getting is working, we'll tell you. If it isn't, we'll show you exactly why." },
      { q: "Do I need to create the content?", a: "No. We handle research, writing, and publishing. You review and approve before anything goes live." },
      { q: "How do you measure success?", a: "Organic sessions, keyword position tracking, click-through rates, and — most importantly — leads or sales attributed to organic traffic." },
    ],
    ctaLine: "Let's get you to the top of search.",
  },

  {
    slug: "smm-ads",
    color: "#D5E8EA",
    label: "SMM / Ads",
    tagline: "Social Media & Paid Advertising",
    navIcon: "ri-megaphone-line",
    metaTitle: "Social Media & Paid Ads — Control X Tech",
    metaDescription: "Creative-led Meta, Google, TikTok, and LinkedIn campaigns. We build real audiences and turn ad spend into measurable ROI.",
    heroLine1: "Stop the scroll.",
    heroLine2: "Start converting.",
    heroDesc: "Creative-led campaigns that build real audiences and paid strategies that turn ad spend into measurable revenue.",
    painPoints: [
      { title: "Your ads burn money without ROI", body: "Broad targeting, untested creatives, and no attribution model — budget disappears with nothing to show." },
      { title: "Posting doesn't build an audience", body: "Sporadic content with no strategy behind it won't compound. You need a system, not just a calendar." },
      { title: "You can't scale what you don't understand", body: "Without knowing which ad, which audience, and which creative drives results — you're scaling blind." },
    ],
    process: [
      { step: "01", title: "Brand & Audience Audit", body: "Map your current positioning, audience segments, and what the algorithm currently rewards in your niche." },
      { step: "02", title: "Creative Production", body: "Design and write static, video, and carousel ads built for each platform's native format." },
      { step: "03", title: "Campaign Architecture", body: "Build proper campaign structure — awareness, retargeting, and conversion layers with clean attribution." },
      { step: "04", title: "Split Testing", body: "Systematically test creatives, audiences, and offers to find what converts at scale." },
      { step: "05", title: "Scale & Report", body: "Increase budget on winners, kill losers fast, and deliver a weekly dashboard showing exactly where every rupee went." },
    ],
    capabilities: [
      { title: "Paid Social", body: "Meta, Instagram, LinkedIn, and TikTok campaigns — built to match each platform's algorithm.", icon: "ri-megaphone-line" },
      { title: "Google Ads", body: "Search, Performance Max, and Display — full-funnel coverage with proper conversion tracking.", icon: "ri-crosshair-line" },
      { title: "Creative Strategy", body: "Hooks, scripts, and visual design that stop the scroll before the algorithm even gets involved.", icon: "ri-brush-2-line" },
      { title: "Organic SMM", body: "Content calendars, community management, and growth strategies that build owned audiences.", icon: "ri-smartphone-line" },
    ],
    results: [
      { value: "4.7x", label: "Average ROAS", sub: "Across Meta and Google campaigns" },
      { value: "-38%", label: "Cost per Lead", sub: "vs. client's previous agency" },
      { value: "12M+", label: "Impressions Delivered", sub: "In the last 12 months" },
    ],
    tech: [
      { name: "Meta Ads Manager", category: "Paid Social" },
      { name: "Google Ads", category: "Paid Search" },
      { name: "TikTok Ads", category: "Paid Social" },
      { name: "LinkedIn Campaign Mgr", category: "B2B" },
      { name: "Triple Whale", category: "Attribution" },
      { name: "Canva Pro", category: "Creative" },
      { name: "CapCut", category: "Video" },
      { name: "Meta Pixel", category: "Tracking" },
    ],
    why: [
      { title: "Creative-first thinking", body: "The best media buying in the world won't save a bad creative. We start with what stops the scroll." },
      { title: "Platform natives", body: "We live on these platforms. We know what the algorithm rewards this quarter, not last year." },
      { title: "Full attribution", body: "You see which ad, which audience, and which creative drove which sale — no guessing." },
      { title: "Weekly transparency", body: "Every Monday you get a dashboard. Not a slide deck full of screenshots — actual data." },
    ],
    faq: [
      { q: "What's a realistic ROAS to expect?", a: "Depends heavily on your AOV, margins, and funnel quality. We audit this before committing to any number." },
      { q: "How much do I need to spend on ads?", a: "We recommend a minimum monthly ad budget of ₹50,000 to run meaningful tests. More budget = faster learning." },
      { q: "Do you make the creatives?", a: "Yes. Design, copy, and video editing are all included. We need your brand assets and product info to start." },
      { q: "How long does it take to see results?", a: "Expect a learning phase of 2–3 weeks. Profitable campaigns typically stabilise by month 2." },
      { q: "Can you take over from our existing setup?", a: "Yes. We audit existing campaigns before touching anything and preserve what's already working." },
    ],
    ctaLine: "Ready to make your ad spend work harder?",
  },

  {
    slug: "web-development",
    color: "#F2C7D5",
    label: "Web Development",
    tagline: "Design & Engineering",
    navIcon: "ri-code-line",
    metaTitle: "Web Development — Control X Tech",
    metaDescription: "Production-grade Next.js websites and web apps. Built fast and built to last — design and engineering in one studio.",
    heroLine1: "Built fast.",
    heroLine2: "Built to last.",
    heroDesc: "Production-grade websites and web apps that perform under real-world load — designed and engineered in one studio.",
    painPoints: [
      { title: "Your site is slow and losing you sales", body: "Every 100ms of latency reduces conversions. A slow site signals a slow business to both users and Google." },
      { title: "You can't update it without a developer", body: "A site you can't own or control is a liability. You're dependent, and that costs you time and money." },
      { title: "It doesn't represent you anymore", body: "Your business has grown but your website hasn't. First impressions matter — and yours is outdated." },
    ],
    process: [
      { step: "01", title: "Scope & Architecture", body: "Define requirements, choose the right stack, and map out the technical architecture before writing a line of code." },
      { step: "02", title: "Design in Figma", body: "Full UI design with responsive layouts, interaction states, and a component system — reviewed before build." },
      { step: "03", title: "Development", body: "Clean, typed code with server rendering, edge delivery, and performance budgets enforced from day one." },
      { step: "04", title: "QA & Testing", body: "Cross-browser testing, accessibility checks, Lighthouse audits, and load testing before any launch." },
      { step: "05", title: "Launch & Handover", body: "Deploy to production, set up monitoring, and hand over with full documentation and a training session." },
    ],
    capabilities: [
      { title: "Next.js & React", body: "Server components, edge rendering, and App Router — the modern stack for fast, scalable web experiences.", icon: "ri-flashlight-line" },
      { title: "CMS Integration", body: "Sanity, Contentful, or Payload — content-editable without touching code.", icon: "ri-file-code-line" },
      { title: "Motion & Animation", body: "GSAP, Framer Motion, and custom CSS — fluid interactions that don't sacrifice performance.", icon: "ri-sparkling-line" },
      { title: "E-commerce", body: "Shopify custom themes, headless storefronts, and checkout optimisation.", icon: "ri-shopping-bag-line" },
    ],
    results: [
      { value: "100", label: "Lighthouse Score", sub: "Performance, accessibility, best practices" },
      { value: "<1s", label: "Time to Interactive", sub: "On average across projects" },
      { value: "+40%", label: "Conversion Rate", sub: "vs. previous site (avg. across rebuilds)" },
    ],
    tech: [
      { name: "Next.js 15", category: "Framework" },
      { name: "React 19", category: "UI" },
      { name: "TypeScript", category: "Language" },
      { name: "Tailwind CSS", category: "Styling" },
      { name: "GSAP", category: "Animation" },
      { name: "Vercel", category: "Deployment" },
      { name: "Sanity", category: "CMS" },
      { name: "Figma", category: "Design" },
    ],
    why: [
      { title: "Design + dev in one team", body: "No handoff friction. The people who design it are the people who build it." },
      { title: "Performance is non-negotiable", body: "We set performance budgets at kickoff and enforce them throughout. No bloat ships." },
      { title: "You own the code", body: "Full source code delivered to your repo. No proprietary lock-in, no monthly platform fees." },
      { title: "Post-launch support", body: "30-day support window after launch, included. We don't disappear after go-live." },
    ],
    faq: [
      { q: "How long does a website take?", a: "A marketing site typically takes 4–8 weeks. Web apps or e-commerce can be 10–16 weeks depending on scope." },
      { q: "Do you work with existing designs?", a: "Yes. If you have Figma files, we can build from them. We can also redesign if needed." },
      { q: "Can I edit the site myself after launch?", a: "Yes — we integrate a CMS so your team can update content without touching code." },
      { q: "What's included in handover?", a: "Full codebase in your GitHub repo, CMS training, deployment documentation, and 30 days of included support." },
      { q: "Do you host the website?", a: "We deploy to Vercel, Netlify, or your preferred host. Hosting is billed directly to you — no markup." },
    ],
    ctaLine: "Let's build something worth visiting.",
  },

  {
    slug: "branding",
    color: "#C9D7F8",
    label: "Branding",
    tagline: "Brand Identity & Strategy",
    navIcon: "ri-palette-line",
    metaTitle: "Brand Identity & Strategy — Control X Tech",
    metaDescription: "Complete brand identity: logo system, typography, colour architecture, and guidelines designed to scale.",
    heroLine1: "Be remembered.",
    heroLine2: "Be chosen.",
    heroDesc: "A complete brand identity that communicates who you are before you say a word — and makes the choice obvious.",
    painPoints: [
      { title: "People don't remember your brand", body: "Forgettable logos, inconsistent colours, and generic messaging mean you blend in instead of standing out." },
      { title: "You look smaller than you are", body: "Poor visual presentation erodes trust. Prospects judge your quality by how you look before they ever talk to you." },
      { title: "Your brand doesn't scale", body: "A logo made in Canva breaks at billboard size. A brand without guidelines falls apart across touchpoints." },
    ],
    process: [
      { step: "01", title: "Discovery Workshop", body: "Uncover your positioning, target audience, values, and what makes you genuinely different." },
      { step: "02", title: "Strategy & Positioning", body: "Define your brand archetype, voice, and the story you'll tell across every touchpoint." },
      { step: "03", title: "Visual Identity Design", body: "Logo system, typography, colour palette, and iconography — designed to work at every scale." },
      { step: "04", title: "Brand Guidelines", body: "A complete reference document covering usage rules, examples, and what never to do." },
      { step: "05", title: "Application & Rollout", body: "Apply the identity to website, social, packaging, or pitch decks — whatever your business needs first." },
    ],
    capabilities: [
      { title: "Logo & Mark System", body: "Primary logo, secondary marks, favicon, and a monogram — with clear usage rules for each.", icon: "ri-focus-3-line" },
      { title: "Typography System", body: "Primary and secondary typefaces with scale, weight, and spacing defined for digital and print.", icon: "ri-font-size" },
      { title: "Colour Architecture", body: "Primary, secondary, and neutral palettes with exact values for screen, print, and digital-only use.", icon: "ri-palette-line" },
      { title: "Brand Guidelines", body: "A living document your whole team can use to stay consistent, delivered in Figma and PDF.", icon: "ri-ruler-line" },
    ],
    results: [
      { value: "280%", label: "Brand Recall Increase", sub: "User testing before vs. after rebrand" },
      { value: "100%", label: "Client Retention", sub: "Post-rebrand, across all clients" },
      { value: "3 wks", label: "Average Delivery", sub: "From workshop to final assets" },
    ],
    tech: [
      { name: "Figma", category: "Design" },
      { name: "Adobe Illustrator", category: "Vector" },
      { name: "Adobe Photoshop", category: "Image" },
      { name: "Fontlab", category: "Typography" },
      { name: "Coolors", category: "Colour" },
      { name: "Notion", category: "Strategy Docs" },
      { name: "Loom", category: "Presentation" },
      { name: "Framer", category: "Prototype" },
    ],
    why: [
      { title: "Strategy before pixels", body: "We don't open Figma until we know who you are, who you're for, and what you stand for." },
      { title: "Designed to scale", body: "Every asset is vector-based and built to look right at 16px or 16 feet." },
      { title: "One point of contact", body: "Your brand strategist and lead designer are the same person. No broken telephone." },
      { title: "Delivered, not just designed", body: "We apply the identity, not just hand off files. You get a brand that works, not just one that exists." },
    ],
    faq: [
      { q: "What's included in a brand identity project?", a: "Logo system, colour palette, typography, brand guidelines PDF, and Figma source files. Application assets (social templates, decks) can be added." },
      { q: "Do I need branding if I already have a logo?", a: "A logo is one part of a brand. If you don't have consistent typography, colour usage, and voice guidelines, you don't have a complete brand system yet." },
      { q: "How many concepts do we get?", a: "We present two distinct directions based on strategy, then refine the chosen direction through two revision rounds." },
      { q: "What format are the files delivered in?", a: "SVG, PNG, PDF, and Figma source files. Everything you need for web, print, and any future application." },
      { q: "Can you rebrand an existing business?", a: "Yes — and we handle this carefully. We audit what equity exists in your current brand before recommending how much to change." },
    ],
    ctaLine: "Build a brand worth remembering.",
  },

  {
    slug: "automation",
    color: "#E9DCC8",
    label: "Automation",
    tagline: "Workflow Automation & AI Integration",
    navIcon: "ri-loop-right-line",
    metaTitle: "Workflow Automation — Control X Tech",
    metaDescription: "Eliminate repetitive work with custom automations and AI integrations. We map, build, and hand over systems your team owns.",
    heroLine1: "Work less.",
    heroLine2: "Output more.",
    heroDesc: "We map, build, and hand over automations that eliminate repetitive work so your team can focus on what actually needs a human.",
    painPoints: [
      { title: "Your team is doing robots' work", body: "Copy-pasting data, sending manual follow-ups, and updating spreadsheets by hand — this is work machines should own." },
      { title: "Errors creep in at every handoff", body: "Manual processes have gaps. Data falls through, follow-ups get missed, and you find out too late." },
      { title: "You can't scale without hiring", body: "Every new client adds manual workload. Without automation, growth just means more headcount." },
    ],
    process: [
      { step: "01", title: "Process Mapping", body: "Walk through your current workflows, identify friction points, and quantify the time cost of each manual step." },
      { step: "02", title: "Automation Blueprint", body: "Design the automation architecture — what triggers what, where data flows, and what needs a human decision point." },
      { step: "03", title: "Build & Test", body: "Build automations using your existing tools — no forced platform switches. Test every edge case before go-live." },
      { step: "04", title: "Monitor & Harden", body: "Set up error alerts, retry logic, and logging so you know immediately if anything breaks." },
      { step: "05", title: "Handover & Train", body: "Full documentation and a training session so your team can own, edit, and extend every automation." },
    ],
    capabilities: [
      { title: "Workflow Automation", body: "Connect any two tools that have an API — CRM, email, invoicing, project management, and more.", icon: "ri-loop-right-line" },
      { title: "AI Integration", body: "Add GPT-4, Claude, or Gemini to your workflows for drafting, classification, and intelligent routing.", icon: "ri-brain-2-line" },
      { title: "Data Pipelines", body: "Extract, transform, and load data between systems without manual exports or copy-paste.", icon: "ri-database-2-line" },
      { title: "Custom Bots", body: "Slack bots, email bots, and web scrapers built to automate tasks specific to your business.", icon: "ri-code-box-line" },
    ],
    results: [
      { value: "18h", label: "Hours Saved / Week", sub: "Average across client teams" },
      { value: "99.9%", label: "Automation Uptime", sub: "With monitoring and retry logic" },
      { value: "3x", label: "Output Capacity", sub: "Without adding headcount" },
    ],
    tech: [
      { name: "n8n", category: "Workflow" },
      { name: "Make (Integromat)", category: "Workflow" },
      { name: "Zapier", category: "Workflow" },
      { name: "OpenAI API", category: "AI" },
      { name: "Anthropic Claude", category: "AI" },
      { name: "Airtable", category: "Database" },
      { name: "Notion API", category: "Productivity" },
      { name: "Webhook.site", category: "Testing" },
    ],
    why: [
      { title: "Platform-agnostic", body: "We build with whatever tools you already use. No forced migrations, no new SaaS subscriptions." },
      { title: "Error-first design", body: "Every automation has retry logic, error alerts, and a fallback path. We plan for when things break." },
      { title: "You own it after", body: "Full documentation, source files, and a training session. You're never dependent on us to keep it running." },
      { title: "ROI in weeks", body: "Most automations pay for themselves within 4–8 weeks of go-live through recovered time alone." },
    ],
    faq: [
      { q: "What tools can you connect?", a: "Any tool with a REST API or webhook support — which is most modern SaaS products. We'll confirm during scoping." },
      { q: "Do I need to switch to new software?", a: "No. We work with your existing stack. Sometimes we'll suggest a better tool, but we never require it." },
      { q: "What happens if an automation breaks?", a: "You'll be alerted immediately via Slack or email. We set up monitoring and error handling before handover." },
      { q: "Can you automate processes that involve AI?", a: "Yes — we integrate GPT-4, Claude, and other LLMs into workflows for drafting, classification, routing, and summarisation." },
      { q: "How long does a typical automation project take?", a: "Simple automations take 1–2 weeks. Complex multi-step pipelines with AI typically take 3–5 weeks." },
    ],
    ctaLine: "Let's eliminate the work you shouldn't be doing.",
  },

  {
    slug: "ui-ux-design",
    color: "#E7EB7A",
    label: "UI/UX Design",
    tagline: "Interface & Experience Design",
    navIcon: "ri-pen-nib-line",
    metaTitle: "UI/UX Design — Control X Tech",
    metaDescription: "Research-driven interface design. Every screen, every state, every breakpoint — built to guide users and convert.",
    heroLine1: "Designed to guide.",
    heroLine2: "Built to convert.",
    heroDesc: "Interfaces that feel effortless to use — because every element is placed with intent, tested against real behaviour, and built for the business outcome.",
    painPoints: [
      { title: "Users don't know what to do next", body: "Confusing flows, unclear CTAs, and buried information lose sales you should be closing." },
      { title: "Your product looks outdated", body: "UI that looks 2018 signals a product that feels 2018 — even if the tech underneath is excellent." },
      { title: "Design and dev are always out of sync", body: "Vague specs, missing states, and no component system mean developers rebuild decisions you already made." },
    ],
    process: [
      { step: "01", title: "User Research", body: "Interviews, heatmaps, session recordings, and analytics review to understand how users actually behave." },
      { step: "02", title: "Information Architecture", body: "Map navigation, content hierarchy, and user flows before any visual design begins." },
      { step: "03", title: "Wireframes", body: "Low-fidelity screens reviewed and approved before visual polish. Structure first, aesthetics second." },
      { step: "04", title: "High-Fidelity UI", body: "Every screen, every state, every breakpoint — designed with your brand system and component library." },
      { step: "05", title: "Dev Handoff", body: "Clean Figma files with specs, tokens, and annotations. Developers have everything — no ambiguity." },
    ],
    capabilities: [
      { title: "UX Research", body: "User interviews, usability testing, and analytics review to ground every design decision in evidence.", icon: "ri-search-2-line" },
      { title: "UI Design", body: "High-fidelity screens with complete component libraries, interaction states, and responsive layouts.", icon: "ri-computer-line" },
      { title: "Prototyping", body: "Interactive Figma prototypes for stakeholder review and usability testing before development starts.", icon: "ri-play-circle-line" },
      { title: "Design Systems", body: "Scalable component libraries with tokens, variants, and documentation your whole team can use.", icon: "ri-layout-2-line" },
    ],
    results: [
      { value: "+46%", label: "Engagement Increase", sub: "Avg. session duration post-redesign" },
      { value: "+28%", label: "Conversion Rate", sub: "On redesigned conversion flows" },
      { value: "0", label: "Developer Ambiguity", sub: "Every spec, state, and edge case documented" },
    ],
    tech: [
      { name: "Figma", category: "Design & Prototype" },
      { name: "Framer", category: "Interactive Prototype" },
      { name: "Maze", category: "Usability Testing" },
      { name: "Hotjar", category: "Heatmaps" },
      { name: "Loom", category: "Handoff Walkthroughs" },
      { name: "Notion", category: "Research Docs" },
      { name: "FigJam", category: "Workshops" },
      { name: "Tokens Studio", category: "Design Tokens" },
    ],
    why: [
      { title: "Research before pixels", body: "We don't guess what users need. We ask them, watch them, and then design around the evidence." },
      { title: "Complete component systems", body: "You get a design system, not just screens. One source of truth for every design decision." },
      { title: "Developer-ready files", body: "Our Figma files have specs, tokens, and annotations. Developers build from them without asking questions." },
      { title: "Outcome-oriented", body: "Every design decision is tied to a business metric — conversion, retention, or task completion." },
    ],
    faq: [
      { q: "Do you do research or just design?", a: "Both. Research is how we validate that what we design is actually the right solution. It's not optional." },
      { q: "What's delivered at the end?", a: "Figma source files with components, a design system, annotated specs, and a Loom walkthrough for developers." },
      { q: "Can you redesign just part of our product?", a: "Yes — we can scope to specific flows (onboarding, checkout, dashboard) without redesigning everything." },
      { q: "Do you work with existing brand guidelines?", a: "Yes. If you have brand assets, we'll extend them into a full UI system. If not, we can establish one." },
      { q: "How do you handle handoff to development?", a: "We use Figma's dev mode with auto-specs, plus a Loom walkthrough of every screen and interaction." },
    ],
    ctaLine: "Design experiences people actually enjoy.",
  },
];

export const SERVICES_MAP = Object.fromEntries(
  ALL_SERVICES.map(s => [s.slug, s])
) as Record<string, ServiceData>;

export const SERVICE_SLUGS = ALL_SERVICES.map(s => s.slug);
