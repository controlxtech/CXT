export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  body: Section[];
}

export interface Section {
  type: "p" | "h2" | "h3" | "ul" | "blockquote";
  content: string | string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-your-brand-isnt-converting",
    category: "Branding",
    title: "Why Your Brand Isn't Converting (And What to Fix First)",
    excerpt:
      "Most brands look fine. Fine doesn't move people. Here's the difference between a brand that gets remembered and one that gets scrolled past — and the exact things we fix first.",
    date: "May 14, 2026",
    readTime: "6 min read",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/why-your-brand-isnt-converting.webp",
    body: [
      {
        type: "p",
        content:
          "You've got a logo. You've got brand colors. Your website is live, your Instagram looks decent, and you're running ads. So why isn't it working? The painful truth most agencies won't tell you is this: your brand might look fine — and fine is the problem.",
      },
      {
        type: "h2",
        content: "Fine Is the Conversion Killer",
      },
      {
        type: "p",
        content:
          "There's a massive difference between a brand that exists and a brand that moves people. Most businesses fall into the former category. Their visual identity is cohesive enough, their messaging is technically accurate, and their website checks all the standard boxes. But visitors still leave. Leads don't close. Revenue stays flat.",
      },
      {
        type: "p",
        content:
          "The issue isn't design quality. It's brand clarity. When a potential client lands on your page, they're making a subconscious decision within 3 seconds: do I trust this? Is this for me? Does this feel like the category I'm looking for? If your brand doesn't answer all three of those instantly, you've lost them — and no amount of ad spend will fix it.",
      },
      {
        type: "h2",
        content: "What We Look at First",
      },
      {
        type: "p",
        content:
          "When a client comes to us saying their brand isn't converting, we don't start with the logo or the colour palette. We start with positioning. Before a single visual decision is made, we need to know: who is this for, what specific problem does it solve, and why should someone believe you over everyone else making the same promise?",
      },
      {
        type: "h3",
        content: "1. Positioning Clarity",
      },
      {
        type: "p",
        content:
          "A vague positioning statement is the most common reason brands underperform. \"We help businesses grow\" is not positioning. \"We build conversion-optimised digital brands for founders in the wellness space\" is. Specificity creates trust. The more precisely you describe your ideal client's situation, the more that client feels like you're speaking directly to them.",
      },
      {
        type: "h3",
        content: "2. Visual Language Coherence",
      },
      {
        type: "p",
        content:
          "Every visual decision — typeface, colour weight, spacing, imagery style — communicates something. The question isn't whether your choices look good in isolation. It's whether they tell a coherent story. We've seen brands with beautiful logos and chaotic visual systems. The resulting cognitive dissonance makes people uneasy without knowing why. That unease kills conversions.",
      },
      {
        type: "h3",
        content: "3. The Above-the-Fold Audit",
      },
      {
        type: "p",
        content:
          "What does someone see in the first scroll of your homepage? This single section carries more weight than everything below it combined. We look for: a headline that speaks directly to the pain or desire, a sub-headline that clarifies what you do and who for, social proof or a credibility signal, and a clear, frictionless call to action. Most brands are missing two or three of these.",
      },
      {
        type: "blockquote",
        content:
          "Your homepage is not a brochure. It's a salesperson working 24/7. Every unclear sentence is a lead walking out the door.",
      },
      {
        type: "h2",
        content: "The Fix That Changes Everything",
      },
      {
        type: "p",
        content:
          "After a decade of brand work, we've found that the single highest-leverage fix is almost always the same: rewrite the headline. Not redesign the website. Not refresh the logo. Rewrite the headline. The visual can be world-class, but if the words don't immediately communicate value, none of it matters.",
      },
      {
        type: "p",
        content:
          "A strong headline tells the reader what's in it for them, implies who it's for, and uses language that mirrors how they actually describe their own problem. Test it by reading it to someone outside your industry. If they understand it immediately, you're on the right track.",
      },
      {
        type: "h2",
        content: "Where to Go from Here",
      },
      {
        type: "ul",
        content: [
          "Audit your homepage headline against your ideal client's actual language",
          "Check whether your visual system has a clear hierarchy or just \"looks designed\"",
          "List the three things you want visitors to believe after 10 seconds — then check if your content actually delivers those",
          "Run a 5-second test with someone unfamiliar with your business and ask what they think you do",
        ],
      },
      {
        type: "p",
        content:
          "Brand conversion isn't a mystery. It's a system. When every element — positioning, visual language, copy, proof — points at the same target, the result is a brand that doesn't just look good, it closes. If you're not there yet, the good news is it's fixable. The bad news is fine-tuning aesthetics won't get you there.",
      },
    ],
  },

  {
    slug: "seo-shift-2026",
    category: "SEO",
    title: "The SEO Shift Nobody Talks About in 2026",
    excerpt:
      "Search intent has evolved. The old playbook of keyword stuffing is dead. Here's how we approach search in a world where Google reads context, not just copy.",
    date: "May 10, 2026",
    readTime: "5 min read",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/seo-shift-2026.webp",
    body: [
      {
        type: "p",
        content:
          "If you've been doing SEO the same way for the last two years, your traffic has probably plateaued — or worse, declined. The reason isn't that SEO is dead. The reason is that what Google is rewarding in 2026 looks almost nothing like what worked in 2023.",
      },
      {
        type: "h2",
        content: "From Keywords to Context",
      },
      {
        type: "p",
        content:
          "For most of SEO's history, the game was about keywords. Use the right phrases enough times in the right places, and the algorithm rewards you with rankings. That playbook is effectively dead. Google's language models now read content the same way a knowledgeable human reader would — understanding intent, evaluating depth, and assessing whether the content actually resolves the query.",
      },
      {
        type: "p",
        content:
          "This means keyword density is irrelevant. What matters is whether your page is genuinely the best answer available for the question someone is trying to resolve. That's a harder standard — and a more honest one.",
      },
      {
        type: "h2",
        content: "The Intent Layers Most Marketers Miss",
      },
      {
        type: "p",
        content:
          "Every search query has a surface intent and a deeper intent. Surface intent is the literal topic. Deeper intent is what the person actually needs. Someone searching \"best project management tools\" is obviously looking for software recommendations — but their deeper intent is usually: I'm struggling with team coordination and I need to fix it fast without a steep learning curve.",
      },
      {
        type: "p",
        content:
          "Content that only addresses the surface intent gets skipped. Content that understands and speaks to the deeper intent gets bookmarked, shared, and linked to. That's the gap most content strategies miss entirely.",
      },
      {
        type: "h3",
        content: "How to Identify Deeper Intent",
      },
      {
        type: "ul",
        content: [
          "Read the Reddit and Quora threads around your target keyword — what concerns come up repeatedly?",
          "Look at the \"People also ask\" section and the related searches at the bottom of Google SERPs",
          "Talk to actual customers about how they describe the problem before they find you",
          "Analyse the top-ranking pages and identify what they cover that you haven't thought of",
        ],
      },
      {
        type: "h2",
        content: "E-E-A-T Has Real Teeth Now",
      },
      {
        type: "p",
        content:
          "Google's E-E-A-T framework — Experience, Expertise, Authoritativeness, Trustworthiness — used to feel like a soft guideline. In 2026, it's operationalised into the algorithm in ways that are measurable. Content that demonstrates real, first-hand experience consistently outranks content that could have been written by anyone without direct involvement in the subject.",
      },
      {
        type: "p",
        content:
          "This is why case studies, original data, practitioner opinions, and specific examples outperform generic explainer articles. The algorithm can distinguish between a mechanic explaining how to diagnose an engine fault and a content writer who researched the same topic for two hours. Write like the former.",
      },
      {
        type: "blockquote",
        content:
          "The question isn't how to rank for a keyword. It's how to become the single most useful resource on the internet for the person asking that question.",
      },
      {
        type: "h2",
        content: "What We Do Differently",
      },
      {
        type: "p",
        content:
          "At Control X Tech, our SEO process starts with a customer language audit — reading reviews, forums, and support tickets to understand exactly how people describe their problems before they know a solution exists. We then build a content architecture around those conversations, not around keyword volume.",
      },
      {
        type: "p",
        content:
          "The result is content that ranks because it deserves to rank. It attracts links because it's actually useful. It converts because it speaks to the reader like it was written by someone who's been in their situation. That's the only kind of SEO worth doing in 2026.",
      },
    ],
  },

  {
    slug: "why-we-build-in-nextjs",
    category: "Web Dev",
    title: "Why We Build in Next.js (And When We Don't)",
    excerpt:
      "A framework isn't a religion. We use Next.js for most web projects — but not all of them. Here's our decision tree for picking the right stack.",
    date: "May 6, 2026",
    readTime: "7 min read",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/why-we-build-in-nextjs.webp",
    body: [
      {
        type: "p",
        content:
          "Every development team has an opinionated stack. Ours is Next.js for the majority of web projects. But that opinion comes with nuance — and we think the nuance is worth explaining, because the wrong framework choice can cost a project months and significant budget.",
      },
      {
        type: "h2",
        content: "Why Next.js Is Our Default",
      },
      {
        type: "p",
        content:
          "Next.js gives us the flexibility to build server-rendered pages, static pages, and client-rendered experiences within a single codebase. For the kinds of sites we build — marketing sites, brand experiences, SaaS products, and e-commerce — that flexibility is invaluable. We're not picking between a static site generator and a full SPA. We're using the right rendering strategy for each page.",
      },
      {
        type: "h3",
        content: "Performance as a Default",
      },
      {
        type: "p",
        content:
          "The App Router in Next.js 15+ encourages patterns that make performance the default, not an afterthought. Server components mean less JavaScript shipped to the client. Image optimisation is built in. Streaming allows pages to progressively render. These aren't things we have to think about separately — they're baked into how the framework works.",
      },
      {
        type: "h3",
        content: "The Ecosystem Matters",
      },
      {
        type: "p",
        content:
          "Vercel's deployment infrastructure, the active community, the speed of iteration, the TypeScript support, the integration with modern CMS systems, and the massive library of compatible packages make the development experience extremely productive. Time spent on plumbing is time not spent on the client's problem.",
      },
      {
        type: "h2",
        content: "When We Don't Use Next.js",
      },
      {
        type: "p",
        content:
          "Not every project is a Next.js project. Here's the honest decision tree:",
      },
      {
        type: "h3",
        content: "Small Brochure Sites",
      },
      {
        type: "p",
        content:
          "A 5-page informational site for a local business doesn't need the overhead of a Node server and a modern deployment pipeline. For these, a well-structured HTML/CSS site hosted on a simple CDN is faster to build, easier to maintain, and more than adequate for the requirements. Framework choice should match project complexity — not impress the developer.",
      },
      {
        type: "h3",
        content: "Heavy Real-Time Applications",
      },
      {
        type: "p",
        content:
          "If a client is building something with extensive real-time requirements — collaborative editing, live dashboards with thousands of concurrent updates, or complex socket-driven interactions — we evaluate whether a different architecture (potentially even a monorepo with a dedicated WebSocket service) better fits the shape of the problem.",
      },
      {
        type: "h3",
        content: "Specific CMS Lock-In Requirements",
      },
      {
        type: "p",
        content:
          "Some clients have existing infrastructure tied to specific CMS platforms. Forcing Next.js on top of a legacy system that doesn't integrate cleanly is an exercise in pain. In those cases, we work with what exists rather than rewriting for the sake of using our preferred stack.",
      },
      {
        type: "blockquote",
        content:
          "The best framework is the one that solves the problem with the least unnecessary complexity. Next.js is often that framework. It isn't always.",
      },
      {
        type: "h2",
        content: "The Question We Always Ask",
      },
      {
        type: "p",
        content:
          "Before we choose a stack, we ask: in two years, when someone who didn't build this needs to update it, how hard will that be? The best technical decisions are the ones that keep options open. Frameworks that are heavily adopted, well-documented, and backed by strong commercial incentives (like Next.js with Vercel) tend to age better than clever custom solutions built with niche tools.",
      },
      {
        type: "p",
        content:
          "Pick the tool that solves the problem. Document your decisions. Leave the codebase better than you found it. That's the actual engineering philosophy behind every technical choice we make.",
      },
    ],
  },

  {
    slug: "invisible-rules-premium-ui",
    category: "Design",
    title: "The Invisible Rules of Premium UI",
    excerpt:
      "Premium interfaces don't look expensive because of fancy components. They follow a set of rules most people can't name but everyone can feel.",
    date: "Apr 28, 2026",
    readTime: "8 min read",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/invisible-rules-premium-ui.webp",
    body: [
      {
        type: "p",
        content:
          "There's a category of digital product that makes you feel something before you've read a word. You open the page and immediately sense: this is serious work. It's not the animation, the typeface, or the colour palette — though all of those play a role. It's the accumulation of micro-decisions that together create the feeling of quality. We call these the invisible rules of premium UI.",
      },
      {
        type: "h2",
        content: "Spacing Is the First Signal",
      },
      {
        type: "p",
        content:
          "The fastest way to make any interface feel more expensive is to increase the whitespace. Premium products are not afraid of empty space — they use it intentionally to create visual breathing room, establish hierarchy, and signal confidence. Cramped layouts, regardless of how much content they contain, read as cheap.",
      },
      {
        type: "p",
        content:
          "More specifically, it's the consistency of spacing that matters. A design that uses a strict spacing scale (4px, 8px, 16px, 24px, 32px, 48px, 64px) feels disciplined. A design where spacing varies arbitrarily — even if individual choices seem reasonable — creates invisible cognitive noise. Users can't name it, but they feel it.",
      },
      {
        type: "h2",
        content: "Typography Is Doing 60% of the Work",
      },
      {
        type: "p",
        content:
          "Most designers choose typefaces and call it typography. Premium UI treats type as a system. That means a defined type scale with clear hierarchy, consistent line heights tuned for readability at each size, controlled letter spacing that varies based on size and weight, and a deliberate distinction between display type and body type.",
      },
      {
        type: "h3",
        content: "The Display / Body Split",
      },
      {
        type: "p",
        content:
          "Premium interfaces almost always pair two typefaces — a distinctive display face for headings and brand moments, and a neutral, highly readable face for body text. The display face creates personality. The body face creates comfort. Using the same face for both flattens the hierarchy and removes the contrast that makes premium design feel considered.",
      },
      {
        type: "h2",
        content: "Colour Restraint, Not Colour Absence",
      },
      {
        type: "p",
        content:
          "There's a misconception that premium design means minimal colour — usually black, white, and one accent. That's a pattern, not a rule. What actually characterises premium colour usage is restraint and intentionality. Every colour in the system has a specific purpose. Accent colours are used sparingly enough that they retain their weight. Backgrounds and surfaces have subtle tonal variation rather than being flat.",
      },
      {
        type: "blockquote",
        content:
          "Colour that surprises in the right moment is premium. Colour that appears everywhere is branding applied like wallpaper.",
      },
      {
        type: "h2",
        content: "Motion as a System, Not a Feature",
      },
      {
        type: "p",
        content:
          "Animation in cheap interfaces is decorative. Animation in premium interfaces is functional — it communicates state, guides attention, and smooths the cognitive transition between views. The difference between the two comes down to easing and duration. Premium motion is almost always slower than designers' first instinct, and uses easing curves that feel physical — acceleration into a move, deceleration at the end.",
      },
      {
        type: "h3",
        content: "Consistent Easing Curves",
      },
      {
        type: "p",
        content:
          "Defining a motion system means agreeing on a small set of easing curves and applying them consistently. We use roughly three: a standard ease for most transitions, an expressive ease for entrances that need personality, and a sharp ease for exits that should feel instant. Mixing random easing curves throughout a product is the motion equivalent of inconsistent spacing — invisible to most, felt by all.",
      },
      {
        type: "h2",
        content: "The Details Nobody Sees (But Everybody Feels)",
      },
      {
        type: "ul",
        content: [
          "Border radii that are consistent across the entire system, not mixed between sharp and soft",
          "Shadows that have a consistent light source and realistic falloff",
          "Interactive states (hover, focus, active, disabled) that are thoughtfully designed, not just opacity adjustments",
          "Error states that are clear and empathetic, not just red boxes",
          "Empty states that are on-brand and helpful, not blank voids",
        ],
      },
      {
        type: "p",
        content:
          "The accumulation of these details is what separates a product that looks designed from a product that feels crafted. Most users will never consciously notice any single one of these decisions. They'll just know, the moment they open the product, that someone cared.",
      },
    ],
  },

  {
    slug: "paid-ads-strategy-from-scratch",
    category: "Marketing",
    title: "How We Structure a Paid Ads Strategy from Scratch",
    excerpt:
      "Most ad campaigns fail before the first rupee is spent. The problem isn't budget — it's structure. Here's the framework we start with every time.",
    date: "Apr 20, 2026",
    readTime: "6 min read",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/paid-ads-strategy-from-scratch.webp",
    body: [
      {
        type: "p",
        content:
          "Most paid ad campaigns are built backwards. The client has a product, sets a budget, picks a platform, and starts running. Thirty days later, the spend is gone and the results are ambiguous. This isn't a platform problem or a budget problem. It's a structure problem — and it's entirely preventable.",
      },
      {
        type: "h2",
        content: "Start with the Destination, Not the Channel",
      },
      {
        type: "p",
        content:
          "Before we open a single ad platform, we get alignment on two things: what does a successful conversion look like, and what's the minimum viable economics? This means knowing your customer acquisition cost target, your average order value or customer lifetime value, and the margin you're working with. Without these numbers, you have no basis for evaluating whether your campaign is working.",
      },
      {
        type: "p",
        content:
          "The channel decision comes second. Meta, Google, LinkedIn, TikTok — each has a different audience composition, intent level, and cost structure. The right channel is the one where your ideal customer spends time and where your economics can work at the platform's average CPM and conversion rates.",
      },
      {
        type: "h2",
        content: "The Three-Phase Campaign Structure",
      },
      {
        type: "h3",
        content: "Phase 1 — Testing (Budget: 20%)",
      },
      {
        type: "p",
        content:
          "The first phase is not about results. It's about data. We run a variety of ad creatives, audiences, and offers in controlled conditions to identify which variables perform. This phase typically runs for two to three weeks and should be treated as paid research, not revenue generation.",
      },
      {
        type: "h3",
        content: "Phase 2 — Optimising (Budget: 30%)",
      },
      {
        type: "p",
        content:
          "Once we have signal from the testing phase, we cut what isn't working and put budget behind what is. We refine targeting based on actual conversion data, not demographic assumptions. We improve the winning creatives based on viewer behaviour — where people drop off, what they engage with, what triggers action.",
      },
      {
        type: "h3",
        content: "Phase 3 — Scaling (Budget: 50%)",
      },
      {
        type: "p",
        content:
          "Scaling is not just increasing budget on what worked. It's a structured expansion: broadening audiences while protecting performance, introducing new creative variations to combat fatigue, and building retention campaigns for the leads already in the funnel. Scaling without structure is how campaigns collapse — a winning ad becomes a losing one the moment it saturates its audience.",
      },
      {
        type: "blockquote",
        content:
          "Paid media is not a tap you turn on. It's a system you build, test, and optimise continuously. The businesses that win are the ones that treat it that way.",
      },
      {
        type: "h2",
        content: "The Creative Is the Targeting",
      },
      {
        type: "p",
        content:
          "This is the most underappreciated insight in paid advertising right now. As platforms have become better at algorithmic audience discovery, the ad creative itself has become the primary targeting signal. A video that speaks directly and specifically to the pain of a particular type of person will find that person — the algorithm learns from who engages, who converts, who stays.",
      },
      {
        type: "p",
        content:
          "This means broad audiences with highly specific creative often outperform narrow audiences with generic creative. It means the best brief you can give a creative team is a deeply characterised description of the person they're speaking to, not a demographic targeting sheet.",
      },
      {
        type: "h2",
        content: "Measurement That Actually Tells You Something",
      },
      {
        type: "ul",
        content: [
          "Measure cost per acquisition, not cost per click — CTR is a vanity metric for most businesses",
          "Compare against your break-even CAC, not against industry benchmarks that may not reflect your unit economics",
          "Track 7-day and 30-day post-click conversions, not just same-session — especially for higher-consideration products",
          "Build attribution models that account for multi-touch journeys, not just last-click",
        ],
      },
      {
        type: "p",
        content:
          "Paid ads can be one of the highest-leverage channels in a marketing mix — but only when the structure is right. Get the economics clear, build the testing framework, and let data make the decisions. The budget follows performance, not the other way around.",
      },
    ],
  },

  {
    slug: "three-workflows-cut-client-admin",
    category: "Automation",
    title: "Three Workflows That Cut Client Admin by 70%",
    excerpt:
      "Billing, follow-ups, reporting — they eat hours. These three automation setups run in the background and give your team their time back.",
    date: "Apr 12, 2026",
    readTime: "4 min read",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/three-workflows-cut-client-admin.webp",
    body: [
      {
        type: "p",
        content:
          "Client admin is the silent killer of agency profitability. The time spent chasing invoices, sending project updates, compiling monthly reports, and managing follow-up sequences doesn't show up on any deliverable — but it absolutely shows up on your margin. When we audited our own processes last year, admin tasks were consuming around 30% of billable hours. Here's how we got that number to below 9%.",
      },
      {
        type: "h2",
        content: "Workflow 1 — Automated Invoice and Payment Follow-Up",
      },
      {
        type: "p",
        content:
          "The average invoice payment for service businesses takes 22 days. Most of that delay is passive — the client isn't refusing to pay, they just haven't acted. A structured follow-up sequence changes this without anyone having to manually chase.",
      },
      {
        type: "p",
        content:
          "Our setup: invoice is sent automatically on project milestone completion (triggered via project management tool). Day 3 after due date, an automatic reminder goes out — warm in tone, framed as a helpful nudge. Day 7, a second reminder from the account manager's email address (not a system email). Day 14, a call is automatically scheduled in the account manager's calendar. Average collection time dropped from 22 days to 9.",
      },
      {
        type: "h3",
        content: "Tools used",
      },
      {
        type: "ul",
        content: [
          "Stripe or PayFast for invoicing and payment processing",
          "Make (formerly Integromat) for the automation logic",
          "Gmail + Calendly for the scheduled call trigger",
        ],
      },
      {
        type: "h2",
        content: "Workflow 2 — Client Progress Reports",
      },
      {
        type: "p",
        content:
          "Monthly reports are necessary but painfully time-consuming to compile manually. We automated the data aggregation layer so that a near-complete report generates itself on the first business day of each month.",
      },
      {
        type: "p",
        content:
          "The workflow pulls data from Google Analytics, Meta Ads, and the project management tool. It populates a report template in Google Slides. A human reviews and adds context — this part takes 15 minutes, not 3 hours. The report is then emailed directly to the client from the account manager's address on a fixed schedule.",
      },
      {
        type: "h3",
        content: "Tools used",
      },
      {
        type: "ul",
        content: [
          "Google Looker Studio for live data aggregation",
          "Make for the slide population logic",
          "Google Slides for the template",
          "Gmail for scheduled delivery",
        ],
      },
      {
        type: "h2",
        content: "Workflow 3 — Onboarding and Intake Automation",
      },
      {
        type: "p",
        content:
          "Client onboarding is high-touch by nature — but most of the administrative components of onboarding don't require human involvement. Welcome emails, onboarding questionnaires, contract sending, initial access provisioning, and kick-off meeting scheduling can all be automated from the moment a deal is marked closed.",
      },
      {
        type: "blockquote",
        content:
          "Automation doesn't remove the human element from client relationships. It removes the administrative overhead so the human element can be fully present where it matters.",
      },
      {
        type: "p",
        content:
          "Our onboarding flow: deal marked won in CRM → automated welcome email with onboarding portal link → questionnaire auto-populates the project management tool → contract sent via DocuSign → signature triggers access provisioning → Calendly link auto-sent for kick-off scheduling. The account manager gets a notification at each step and handles exceptions. Total human time per onboarding: 25 minutes instead of 3.5 hours.",
      },
      {
        type: "h2",
        content: "The Real ROI",
      },
      {
        type: "p",
        content:
          "The three workflows above save our team approximately 18 hours per week across the business. At a blended hourly rate, that's significant recovered capacity. More importantly, it's capacity that gets reinvested into client work rather than administration — which improves output quality, increases client satisfaction, and directly supports retention.",
      },
    ],
  },

  {
    slug: "when-logo-isnt-the-problem",
    category: "Branding",
    title: "When a Logo Isn't the Problem",
    excerpt:
      "Clients often come to us wanting a new logo when what they actually need is clarity on positioning. Here's how to tell which problem you have.",
    date: "Apr 5, 2026",
    readTime: "5 min read",
    image: "https://pub-84052cf4219a416594275a7673b2d234.r2.dev/images/blog/when-logo-isnt-the-problem.webp",
    body: [
      {
        type: "p",
        content:
          "We turn away logo projects. Not often — but when a founder comes to us wanting a new logo and we can see that a logo isn't the problem, we say so. It's not always comfortable. Clients sometimes push back. But getting a new logo when your positioning is broken is like repainting a house with a cracked foundation. It looks better for a moment. The cracks come back.",
      },
      {
        type: "h2",
        content: "The Signals That Tell Us a Logo Won't Help",
      },
      {
        type: "p",
        content:
          "After enough brand projects, you develop an instinct for the real problem. These are the signals that tell us a logo redesign will be a waste of budget:",
      },
      {
        type: "h3",
        content: "1. The client can't describe their customer precisely",
      },
      {
        type: "p",
        content:
          "If we ask \"who is your ideal customer?\" and the answer is \"anyone who needs X\" or \"businesses of all sizes\", the brand problem is positioning, not visual identity. A logo is a mark. Marks communicate nothing on their own — they only carry the meaning of the brand that wears them. Without a clear positioning, there's nothing to mark.",
      },
      {
        type: "h3",
        content: "2. They can't articulate why they're different",
      },
      {
        type: "p",
        content:
          "\"We're better quality\" and \"we really care about our clients\" are not differentiators. They're table stakes. If a brand cannot state, specifically and credibly, why a particular type of client should choose them over a competitor, no logo will close that gap. The visual is a delivery mechanism for a message. There has to be a message first.",
      },
      {
        type: "h3",
        content: "3. Their existing customers don't know how to refer them",
      },
      {
        type: "p",
        content:
          "This is the most diagnostic signal. Ask a founder: when one of your best clients refers you to someone, what do they say? If the answer is uncertain or generic, the positioning isn't crisp enough to create an instinctive referral script. A new logo will not fix that.",
      },
      {
        type: "h2",
        content: "When a Logo Actually Is the Problem",
      },
      {
        type: "p",
        content:
          "To be fair, sometimes the logo really is the problem. Specifically:",
      },
      {
        type: "ul",
        content: [
          "The logo was designed early and the business has moved into a clearly different market or positioning",
          "The visual identity creates significant credibility friction — it signals the wrong tier, the wrong audience, or the wrong category",
          "The business is entering a new market where the existing mark has no recognition and the visual language doesn't fit the new context",
          "The logo is technically unusable — it doesn't work at small sizes, doesn't render on dark backgrounds, or was built without proper file formats",
        ],
      },
      {
        type: "blockquote",
        content:
          "A brand is not a logo. A logo is the face of a brand. If the brand itself has no clear identity, all you're doing is giving a confused entity a cleaner face.",
      },
      {
        type: "h2",
        content: "What We Do Instead",
      },
      {
        type: "p",
        content:
          "When we identify a positioning problem, we start with a brand strategy session before any design work. We work through target customer definition, market positioning, key differentiators, proof points, and brand voice. Only when those are locked do we pick up design tools.",
      },
      {
        type: "p",
        content:
          "The logo that comes out of that process is fundamentally different from a logo created before the strategy work is done. It carries intent. It carries specificity. It communicates something. That's the kind of mark worth wearing.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return BLOG_POSTS.map((p) => p.slug);
}
