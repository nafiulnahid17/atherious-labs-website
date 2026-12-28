export const services = [
  [
    "AI-Powered Website Development",
    "Turn visitors into inquiries with a fast, search-friendly website. Add a product finder or an AI assistant that answers questions from your own content.",
    "Responsive websites · AI chat · Technical SEO",
  ],
  [
    "Mobile & Web Application Development",
    "Give customers and staff a connected experience across phones and browsers. We design the screens, build the APIs and test key journeys before release.",
    "Android & iOS · Web apps · Dashboards",
  ],
  [
    "Custom AI Solutions & Integration",
    "Connect AI to your documents and tools so your team can search records, draft replies and review answers before acting.",
    "Knowledge assistants · Document analysis · APIs",
  ],
  [
    "Intelligent Business Automation",
    "Route incoming requests, update records and hand exceptions to the right person. Start with one repetitive workflow and measure the time saved.",
    "Email routing · CRM workflows · Reporting",
  ],
  [
    "E-commerce Development",
    "Bring your catalogue, checkout and order tracking together. We can connect payments and inventory to the systems your team already uses.",
    "Storefronts · Payments · Inventory",
  ],
  [
    "Branding & Creative Design",
    "Build a recognizable identity across your website, packaging and campaigns. Get reusable assets your team can apply consistently.",
    "Visual identity · UI/UX · Brand guidelines",
  ],
  [
    "Cinematic Promotional Videos",
    "Introduce a product, launch an event or tell your brand story. We shape the script, edit the footage and deliver cuts for each platform.",
    "Storyboards · Motion graphics · Sound design",
  ],
  [
    "Digital Marketing & Business Growth",
    "Define your audience, launch campaigns and follow the path from first visit to qualified lead. Use the results to plan your next campaign.",
    "Content strategy · Paid campaigns · Analytics",
  ],
] as const;

export const packages = [
  [
    "Starter",
    "$100",
    "A focused first step, such as a landing page, a design concept or a single automation.",
  ],
  [
    "Pro",
    "$400–$500",
    "A broader project with several connected features, screens or campaign assets.",
  ],
  [
    "Extreme Luxury",
    "$700–$999",
    "A tailored build or production with custom design, advanced integrations or cinematic visuals.",
  ],
] as const;

export const specialties: Record<(typeof services)[number][0], string[]> = {
  "AI-Powered Website Development": [
    "Business & corporate websites",
    "Landing pages",
    "Portfolios & personal branding",
    "AI chat & product finders",
    "Content management systems",
    "Technical SEO & speed optimization",
    "Hosting & deployment",
  ],
  "Mobile & Web Application Development": [
    "Native Android apps",
    "Native iOS apps",
    "Cross-platform apps",
    "Progressive web apps",
    "SaaS platforms",
    "Admin dashboards & staff portals",
    "API development & integration",
  ],
  "Custom AI Solutions & Integration": [
    "AI assistants & chatbots",
    "Voice assistants",
    "AI agents",
    "Knowledge base search",
    "Document extraction & analysis",
    "Computer vision",
    "AI model & API integration",
  ],
  "Intelligent Business Automation": [
    "Workflow automation",
    "Email routing & reply drafting",
    "Customer support automation",
    "HR & employee onboarding",
    "CRM & lead management",
    "Inventory alerts",
    "Automated reporting",
  ],
  "E-commerce Development": [
    "Online store design",
    "Product catalogue & search",
    "Cart & checkout",
    "Payment gateway integration",
    "Stock synchronization",
    "Order tracking & delivery",
    "Store migration",
  ],
  "Branding & Creative Design": [
    "Logo design",
    "Brand identity & guidelines",
    "Website & app UI/UX",
    "Packaging & print design",
    "Social media graphics",
    "3D product visuals",
    "Vector & apparel artwork",
  ],
  "Cinematic Promotional Videos": [
    "Concept & scriptwriting",
    "Storyboarding",
    "Product launch videos",
    "Event trailers",
    "Short-form ads & reels",
    "Editing, VFX & colour grading",
    "Motion graphics & sound design",
  ],
  "Digital Marketing & Business Growth": [
    "Digital strategy",
    "Audience research",
    "Meta Ads management",
    "Google Ads management",
    "SEO & content planning",
    "Campaign analytics",
    "Conversion optimization",
  ],
};
