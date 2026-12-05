export type FlavourId = "coconut" | "peanut" | "cardamom" | "butter";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface Flavour {
  id: FlavourId;
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  tastingNotes: string;
  themeColor: string;
  badgeColor: string;
  image: string;
  imageAlt: string;
  ingredients: string[];
  packSizes: string[];
  shelfLife: string;
  casePack: string;
  moq: string;
  allergens: string;
  pairingNote: string;
}

export interface IngredientStoryBlock {
  id: string;
  tag: string;
  title: string;
  description: string;
  accentColor: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export interface ShelfLifeMilestone {
  stage: string;
  title: string;
  description: string;
  metric: string;
}

export interface MarketRegion {
  id: string;
  region: string;
  channels: string;
  leadTime: string;
  description: string;
}

export interface PartnerCategory {
  id: string;
  title: string;
  summary: string;
  formats: string;
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  author: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const siteContent = {
  brand: {
    name: "Golden Crumb",
    location: "[CITY, COUNTRY]",
    tagline: "Cookies worth the shelf space.",
    shortDescription:
      "Small-batch artisanal cookies baked for supermarkets, cafes, hotels, and regional distributors from our ovens in [CITY, COUNTRY].",
    establishedYear: "1979",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://goldencrumb.example",
    ogImage: "/og-image.svg",
  },
  accessibility: {
    skipToContent: "Skip to main content",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    previousFlavour: "Previous flavour",
    nextFlavour: "Next flavour",
    flavourSelectorLabel: "Choose a cookie flavour",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Franchises", href: "/franchises" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  header: {
    ctaLabel: "Get in Touch",
    ctaHref: "/contact",
  },
  contact: {
    email: "hello@goldencrumb.example",
    tradeEmail: "trade@goldencrumb.example",
    phone: "+00 123 456 7890",
    phoneHref: "tel:+001234567890",
    addressLines: [
      "Golden Crumb Bakehouse & Dispatch",
      "14 Hearthstone Industrial Park",
      "[CITY, COUNTRY]",
    ],
    hours: "Monday – Saturday, 08:00 – 18:00",
    whatsappNumber: "001234567890",
    whatsappPrefill:
      "Hello Golden Crumb team, I would like to enquire about wholesale stockist and distribution options.",
    whatsappButtonLabel: "Chat on WhatsApp",
    mapImage: "/map-placeholder.svg",
    mapImageAlt: "Location map placeholder for Golden Crumb Bakehouse in [CITY, COUNTRY]",
    socials: [
      {
        label: "Instagram",
        href: "https://instagram.com/goldencrumb.example",
        handle: "@goldencrumb.bakery",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/company/goldencrumb-example",
        handle: "Golden Crumb Wholesale",
      },
      {
        label: "Facebook",
        href: "https://facebook.com/goldencrumb.example",
        handle: "Golden Crumb Cookies",
      },
    ] satisfies SocialLink[],
  },
  hero: {
    eyebrow: "Artisanal B2B Bakery · [CITY, COUNTRY]",
    headline: "Cookies worth the shelf space.",
    supportingLines: [
      "Crafted in [CITY, COUNTRY] across four signature flavours: Coconut, Peanut, Cardamom, and Butter.",
      "Built for fast retail velocity with a clean six-month sealed shelf life and consistent batch texture.",
      "Trusted by supermarkets, specialty cafes, boutique hotels, and regional franchise distributors.",
    ],
    primaryCta: {
      label: "View Products",
      href: "/products",
    },
    secondaryCta: {
      label: "Become a stockist",
      href: "/franchises#enquiry",
    },
    image: "/hero-placeholder.svg",
    imageAlt: "Warm golden baked cookies arranged in Golden Crumb oven light",
    badge: "45+ Years of Hearth Craft",
  },
  stats: [
    {
      value: "45+",
      label: "Years in the oven",
      detail: "Refining crisp-tender cookie recipes since 1979.",
    },
    {
      value: "4",
      label: "Signature flavours",
      detail: "Focused SKU range engineered for rapid turnover.",
    },
    {
      value: "6 months",
      label: "Sealed shelf life",
      detail: "Moisture-locked barrier packs without harsh preservatives.",
    },
    {
      value: "8+",
      label: "Active markets",
      detail: "Supplying retail and hospitality across 8+ thriving territories.",
    },
  ] satisfies StatItem[],
  flavourShowcase: {
    eyebrow: "The Core Four",
    heading: "Four flavours, zero filler.",
    subheading:
      "Every tin and retail pouch delivers unmistakable aroma, steady crumb snap, and dependable margin for partners.",
    exploreCta: "Explore specifications",
    enquireCta: "Request trade samples",
  },
  flavours: [
    {
      id: "coconut",
      slug: "coconut",
      name: "Toasted Coconut",
      subtitle: "Crisp coastal flake & caramelized cane",
      tagline: "Lightly toasted coconut ribbons folded into a golden shortbread crumb.",
      description:
        "Slow-toasted desiccated coconut meets warm brown sugar for an aromatic crunch that stays bright from first bite to last crumb.",
      tastingNotes: "Warm tropical toast, gentle caramel finish, delicate airy snap.",
      themeColor: "#F3E3C3",
      badgeColor: "#E5CFA2",
      image: "/flavour-coconut.svg",
      imageAlt: "Golden Crumb Toasted Coconut cookie placeholder illustration",
      ingredients: [
        "Unbleached wheat flour",
        "Toasted coconut flakes (22%)",
        "Cultured creamery butter",
        "Raw cane sugar",
        "Sea salt",
      ],
      packSizes: ["150g Retail Box", "300g Family Tin", "1.2kg Cafe Jar"],
      shelfLife: "6 months",
      casePack: "24 retail boxes / carton",
      moq: "10 master cartons",
      allergens: "Contains wheat, dairy, coconut.",
      pairingNote: "Pairs cleanly with iced pour-over coffee or green sencha.",
    },
    {
      id: "peanut",
      slug: "peanut",
      name: "Roasted Peanut",
      subtitle: "Deep-roasted crunch & pinch of sea salt",
      tagline: "Stone-ground roasted peanuts balanced with a savory-sweet finish.",
      description:
        "We roast whole split peanuts in-house before folding crushed nibs and creamy nut paste into a rich dough that resists crumbling in transit.",
      tastingNotes: "Nutty roasted depth, salted caramel edge, hearty satisfying bite.",
      themeColor: "#E8C9A0",
      badgeColor: "#D8B07C",
      image: "/flavour-peanut.svg",
      imageAlt: "Golden Crumb Roasted Peanut cookie placeholder illustration",
      ingredients: [
        "Stone-ground roasted peanuts (26%)",
        "Unbleached wheat flour",
        "Golden demerara sugar",
        "Cultured butter",
        "Flaky sea salt",
      ],
      packSizes: ["150g Retail Box", "300g Family Tin", "1.2kg Cafe Jar"],
      shelfLife: "6 months",
      casePack: "24 retail boxes / carton",
      moq: "10 master cartons",
      allergens: "Contains peanuts, wheat, dairy.",
      pairingNote: "Ideal alongside flat whites, espresso, or dark hot cocoa.",
    },
    {
      id: "cardamom",
      slug: "cardamom",
      name: "Crushed Cardamom",
      subtitle: "Fragrant green pods & warm vanilla",
      tagline: "Freshly cracked green cardamom milled just hours before mixing.",
      description:
        "A signature hospitality favourite. Whole green cardamom pods are deseeded and stone-milled on bake day so essential citrus-spice oils shine.",
      tastingNotes: "Fragrant floral spice, warm honeyed crumb, lingering tea-time finish.",
      themeColor: "#CFE0B8",
      badgeColor: "#B7CF97",
      image: "/flavour-cardamom.svg",
      imageAlt: "Golden Crumb Crushed Cardamom cookie placeholder illustration",
      ingredients: [
        "Unbleached wheat flour",
        "Cultured creamery butter",
        "Freshly milled green cardamom (3.5%)",
        "Fine caster sugar",
        "Madagascar vanilla bean",
      ],
      packSizes: ["150g Retail Box", "300g Family Tin", "900g Hotel Minibar Pack"],
      shelfLife: "6 months",
      casePack: "24 retail boxes / carton",
      moq: "10 master cartons",
      allergens: "Contains wheat, dairy.",
      pairingNote: "Tailor-made for spiced chai, black Assam, or Earl Grey service.",
    },
    {
      id: "butter",
      slug: "butter",
      name: "Cultured Butter",
      subtitle: "Velvet richness & caramelized edges",
      tagline: "Our founding 1979 recipe built around slow-churned cultured butter.",
      description:
        "Simple ingredients leave nowhere to hide. We cream grass-fed cultured butter in cool batches to produce a melt-in-the-mouth shortbread structure.",
      tastingNotes: "Rich sweet cream, browned-butter edge, classic clean finish.",
      themeColor: "#F6E27A",
      badgeColor: "#E9CF4F",
      image: "/flavour-butter.svg",
      imageAlt: "Golden Crumb Cultured Butter cookie placeholder illustration",
      ingredients: [
        "Cultured grass-fed butter (32%)",
        "Unbleached pastry flour",
        "Fine icing sugar",
        "Whole milk solids",
        "Pinch of sea salt",
      ],
      packSizes: ["150g Retail Box", "300g Family Tin", "1.2kg Cafe Jar"],
      shelfLife: "6 months",
      casePack: "24 retail boxes / carton",
      moq: "10 master cartons",
      allergens: "Contains dairy, wheat.",
      pairingNote: "Pairs effortlessly with breakfast tea, cappuccino, or gelato.",
    },
  ] satisfies Flavour[],
  ingredientStory: {
    eyebrow: "Inside Every Batch",
    heading: "Honest ingredients, selected for aroma.",
    subheading:
      "Five essentials define how our cookies taste on day one and month six.",
    blocks: [
      {
        id: "story-coconut",
        tag: "01 · Coconut",
        title: "Sun-Dried & Hearth-Toasted",
        description:
          "We source mature coconut ribbons and toast them gently in dry trays to lock in natural oils without greasiness.",
        accentColor: "#F3E3C3",
        image: "/flavour-coconut.svg",
        imageAlt: "Toasted Coconut cookie ingredient illustration",
      },
      {
        id: "story-peanut",
        tag: "02 · Peanut",
        title: "Batch-Roasted Kernel Crunch",
        description:
          "Single-origin peanuts are roasted dark-gold each week, then split for both creamy body and crisp texture.",
        accentColor: "#E8C9A0",
        image: "/flavour-peanut.svg",
        imageAlt: "Roasted Peanut cookie ingredient illustration",
      },
      {
        id: "story-cardamom",
        tag: "03 · Cardamom",
        title: "Milled Hours Before Mixing",
        description:
          "Pre-ground spice loses brightness fast. Our bakers crack whole green pods right before the dough mixer starts.",
        accentColor: "#CFE0B8",
        image: "/flavour-cardamom.svg",
        imageAlt: "Crushed Cardamom cookie ingredient illustration",
      },
      {
        id: "story-butter",
        tag: "04 · Butter",
        title: "Slow-Churned Cultured Dairy",
        description:
          "High butterfat cultured creamery butter creates the unmistakable lacy crumb and warm caramelized rim.",
        accentColor: "#F6E27A",
        image: "/flavour-butter.svg",
        imageAlt: "Cultured Butter cookie ingredient illustration",
      },
      {
        id: "story-tea",
        tag: "05 · Tea Pairing",
        title: "Balanced for Coffee & Chai",
        description:
          "Restrained sweetness lets roasted espresso, Assam black tea, and herbal infusions shine alongside every cookie.",
        accentColor: "#E9B44C",
        image: "/cookie-placeholder.svg",
        imageAlt: "Golden Crumb tea pairing cookie illustration",
      },
    ] satisfies IngredientStoryBlock[],
  },
  floatingCookies: [
    "/flavour-coconut.svg",
    "/flavour-peanut.svg",
    "/flavour-cardamom.svg",
    "/flavour-butter.svg",
    "/cookie-placeholder.svg",
  ] as const,
  heritageHighlight: {
    eyebrow: "Years in the Oven",
    heading: "45+ years of baking discipline, scaled for modern retail.",
    pinNumber: 45,
    pinLabel: "Years in the oven",
    pinSupport:
      "Refining four unmistakable cookie recipes from our 1979 hearth in [CITY, COUNTRY] to 8+ thriving markets.",
    paragraphs: [
      "What started in 1979 as a neighborhood oven in [CITY, COUNTRY] has grown into a dedicated commercial bakehouse built around one promise: supermarket cookies should taste like they came off a patisserie cooling rack.",
      "Instead of chasing dozens of seasonal novelties, we spent four decades perfecting four enduring flavours that win repeat basket share week after week.",
    ],
    highlights: [
      "Consistent 11g–12g cookie weight for predictable portion costing",
      "Zero artificial flavours or synthetic colourings",
      "BRCGS-aligned food safety & full batch traceability",
    ],
    ctaLabel: "Read our story",
    ctaHref: "/about",
    image: "/bakery-heritage.svg",
    imageAlt: "Golden Crumb hearth oven heritage illustration",
  },
  process: {
    eyebrow: "How We Bake",
    heading: "Five controlled stages from flour bin to pallet.",
    subheading:
      "Every production run follows strict time, temperature, and moisture checkpoints.",
    steps: [
      {
        step: "01",
        title: "Mix",
        summary: "Temperature-controlled dough creaming",
        detail:
          "Cultured butter and raw sugars are creamed to exact density before folding dry-toasted nuts, coconut, or freshly milled cardamom.",
      },
      {
        step: "02",
        title: "Bake",
        summary: "Multi-zone hearth convection",
        detail:
          "Cookies travel through calibrated radiant and convection heat zones to set crisp edges while keeping the center tender.",
      },
      {
        step: "03",
        title: "Cool",
        summary: "Ambient air-tunnel stabilization",
        detail:
          "Gradual cooling prevents internal steam condensation—the secret to preserving snap inside sealed retail packaging.",
      },
      {
        step: "04",
        title: "Check",
        summary: "Weight, snap & metal inspection",
        detail:
          "Every batch undergoes moisture-activity testing, sensory tasting, check-weighing, and inline metal detection.",
      },
      {
        step: "05",
        title: "Pack",
        summary: "High-barrier nitrogen-flushed seal",
        detail:
          "Flow-wrapped inner sleeves and shelf-ready outer cartons lock out humidity and travel safely to store shelves.",
      },
    ] satisfies ProcessStepItem[],
  },
  shelfLife: {
    eyebrow: "Shelf-Life Confidence",
    heading: "Engineered to stay crisp for 6 full months.",
    subheading:
      "Low water-activity baking and high-barrier film keep every biscuit retail-ready without artificial preservatives.",
    milestones: [
      {
        stage: "Day 1",
        title: "Fresh Off the Cooling Line",
        description:
          "Sealed within 20 minutes of ambient cooling to trap peak roasted butter and spice aromatics.",
        metric: "Water activity < 0.28 aw",
      },
      {
        stage: "Month 1",
        title: "Distributor & Shelf Arrival",
        description:
          "Arrives at supermarket depots and cafe pantries with intact crumb edges and zero oil migration.",
        metric: "99.4% whole-biscuit integrity",
      },
      {
        stage: "Month 3",
        title: "Peak Retail Velocity",
        description:
          "Crisp audible snap and fragrant aroma hold steady across varied retail climate conditions.",
        metric: "Zero sensory drift",
      },
      {
        stage: "Month 6",
        title: "Guaranteed Best-Before",
        description:
          "Full six-month shelf window gives grocers and wholesalers generous sell-through flexibility.",
        metric: "180-day freshness pledge",
      },
    ] satisfies ShelfLifeMilestone[],
  },
  markets: {
    eyebrow: "Where You’ll Find Us",
    heading: "Seven regional corridors, one consistent standard.",
    subheading:
      "Reliable weekly dispatches from [CITY, COUNTRY] keep supermarket bays, cafes, and hotel suites stocked.",
    items: [
      {
        id: "metro-core",
        region: "Metro Retail Belt",
        channels: "Supermarkets & Hypermarkets",
        leadTime: "24–48 hr dispatch",
        description:
          "Direct store-door and DC deliveries across flagship urban grocers and gourmet food halls.",
      },
      {
        id: "coastal-corridor",
        region: "Coastal Hospitality Zone",
        channels: "Resort Hotels & Beach Cafes",
        leadTime: "48 hr dispatch",
        description:
          "Humidity-resistant sealed packs built for seaside hotel minibars and espresso counters.",
      },
      {
        id: "northern-hubs",
        region: "Northern Wholesale Hubs",
        channels: "Regional Cash & Carry",
        leadTime: "2–3 day freight",
        description:
          "Palletized master cartons tailored for multi-tier sub-distributors and independent grocers.",
      },
      {
        id: "highland-estates",
        region: "Highland & Tea Estates",
        channels: "Boutique Lodges & Tea Rooms",
        leadTime: "2–3 day freight",
        description:
          "Cardamom and Butter cafe jars paired with specialty tea lounges and heritage properties.",
      },
      {
        id: "central-business",
        region: "Central Business Districts",
        channels: "Specialty Coffee & Catering",
        leadTime: "Next-day courier",
        description:
          "Grab-and-go counter displays and boardroom hospitality tins for high-footfall venues.",
      },
      {
        id: "southern-agri",
        region: "Southern Trade Corridor",
        channels: "Regional Supermarkets & Forecourts",
        leadTime: "3 day freight",
        description:
          "Compact shelf-ready trays driving impulse checkout sales across highway and neighborhood retail.",
      },
      {
        id: "export-gateways",
        region: "Cross-Border & Duty Free",
        channels: "Export Distributors & Travel Retail",
        leadTime: "5–7 day container prep",
        description:
          "Export-labelled 150g cartons and gift tins compliant with international customs documentation.",
      },
    ] satisfies MarketRegion[],
  },
  marquees: {
    top: [
      "Cookies worth the shelf space",
      "Toasted Coconut",
      "Roasted Peanut",
      "Crushed Cardamom",
      "Cultured Butter",
      "Baked in [CITY, COUNTRY]",
    ],
    bottom: [
      "6-Month Sealed Shelf Life",
      "Supermarkets & Hypermarkets",
      "Specialty Cafes & Hotels",
      "Regional Franchise Partners",
      "45+ Years of Baking Craft",
      "Consistent Trade Margins",
    ],
  },
  vision: {
    eyebrow: "Our Vision",
    heading: "Putting honest bakery craft on every corner shelf.",
    description:
      "We believe commercial scale should never dull real butter, whole spices, or crisp texture. Whether you manage a 40-aisle hypermarket or a single specialty coffee bar, we partner directly to build repeat cookie demand.",
    helperText: "Need an immediate price list or sample box dispatch?",
  },
  enquiry: {
    homeEyebrow: "Partner With Us",
    homeHeading: "Ready to put Golden Crumb on your shelves?",
    homeSubheading:
      "Share your store count, region, or distribution channel and our trade desk will respond within one business day.",
    form: {
      nameLabel: "Full name",
      namePlaceholder: "Aarav Mehta",
      companyLabel: "Company / Store name",
      companyOptional: "(optional)",
      companyPlaceholder: "Hearthstone Markets Ltd.",
      emailLabel: "Work email",
      emailPlaceholder: "buyer@company.example",
      messageLabel: "Enquiry details",
      messageOptional: "(optional)",
      messagePlaceholder:
        "Tell us which flavours, pack sizes, or distribution territory you are interested in.",
      submitLabel: "Send Enquiry",
      submittingLabel: "Sending enquiry...",
      successTitle: "Enquiry received",
      successMessage:
        "Thank you! Our trade team in [CITY, COUNTRY] has received your note and will reply within one business day.",
      errorGeneric:
        "We could not submit your enquiry right now. Please check your details or message us via WhatsApp.",
      validation: {
        nameRequired: "Please enter your name (at least 2 characters).",
        emailInvalid: "Please enter a valid email address.",
        messageTooLong: "Message must be under 2,000 characters.",
      },
    },
  },
  aboutPage: {
    metadata: {
      title: "About Us",
      description:
        "Discover the 45-year baking heritage behind Golden Crumb in [CITY, COUNTRY] and the values guiding our B2B cookie craft.",
    },
    eyebrow: "Our Story",
    heading: "Baked with patience since 1979.",
    intro:
      "Golden Crumb began as a family-run biscuit counter in [CITY, COUNTRY], famous for crisp edges and generous real butter. Today we bake for supermarkets, hotels, and franchise partners while keeping the exact same four-flavour discipline.",
    storyImage: "/bakery-heritage.svg",
    storyImageAlt: "Golden Crumb heritage bakehouse ovens",
    storyHeading: "Why four flavours are enough",
    storyParagraphs: [
      "Most industrial biscuit makers chase shelf space with twenty fleeting variants that sit dusty in the back row. From day one, our bakers noticed customers returned for the same four classics: toasted coconut, roasted peanut, freshly crushed cardamom, and pure cultured butter.",
      "By focusing every oven line on those four recipes, we eliminate cross-changeover waste, maintain tighter moisture tolerances, and guarantee every case that leaves [CITY, COUNTRY] tastes identical to our flagship tasting bench.",
    ],
    valuesEyebrow: "What Guides Us",
    valuesHeading: "Three standards we never compromise.",
    values: [
      {
        title: "Real Fat, Real Spice",
        description:
          "Cultured creamery butter, stone-roasted peanuts, and freshly cracked cardamom pods—never imitation essences.",
      },
      {
        title: "Shelf-Ready Reliability",
        description:
          "Six-month moisture-locked packaging and sturdy shelf-ready cartons built for low breakage in wholesale transit.",
      },
      {
        title: "Transparent Partner Economics",
        description:
          "Clear tiered wholesale pricing, predictable lead times, and dedicated regional territory support.",
      },
    ] satisfies ValueItem[],
    timelineEyebrow: "Milestones",
    timelineHeading: "Four decades from single oven to regional staple.",
    milestones: [
      {
        year: "1979",
        title: "First Hearth Oven Opens",
        description:
          "Our founders launch the signature Cultured Butter cookie recipe in [CITY, COUNTRY].",
      },
      {
        year: "1994",
        title: "The Core Four Completed",
        description:
          "Toasted Coconut, Roasted Peanut, and Crushed Cardamom join the permanent bakery line.",
      },
      {
        year: "2011",
        title: "Six-Month Barrier Packaging",
        description:
          "Ambient cooling tunnels and nitrogen-flushed inner sleeves unlock national supermarket distribution.",
      },
      {
        year: "2024+",
        title: "8 Markets & Franchise Network",
        description:
          "Expanding wholesale, hospitality, and regional franchise stockists across eight active markets.",
      },
    ] satisfies Milestone[],
    teamEyebrow: "The People",
    teamHeading: "Master bakers, food scientists, and trade specialists.",
    teamDescription:
      "Our [CITY, COUNTRY] bakehouse brings together second-generation pastry craftspeople, QA technologists, and dedicated account managers who know retail floor realities firsthand.",
    teamImage: "/team-placeholder.svg",
    teamImageAlt: "Golden Crumb bakery and quality assurance team illustration",
  },
  productsPage: {
    metadata: {
      title: "Products",
      description:
        "Explore Golden Crumb’s four signature cookie flavours—Coconut, Peanut, Cardamom, and Butter—with full pack sizes and trade specifications.",
    },
    eyebrow: "Product Catalogue",
    heading: "Four signature cookies built for retail velocity.",
    subheading:
      "Available in shelf-ready 150g boxes, 300g gift tins, and bulk hospitality jars. Request a trade sample kit below.",
    enquireButton: "Enquire",
    ingredientsHeading: "Key Ingredients",
    packSizesHeading: "Available Formats",
    comparison: {
      eyebrow: "Quick Specification Matrix",
      heading: "Compare our four SKUs side by side.",
      columns: [
        "Flavour",
        "Primary Note",
        "Shelf Life",
        "Case Pack",
        "MOQ",
        "Best Channel Fit",
      ],
    },
    bottomCta: {
      heading: "Need a mixed pallet or custom hospitality format?",
      description:
        "Our trade team supplies mixed-flavour starter pallets for first-time supermarkets and cafes.",
      buttonLabel: "Request Wholesale Pricing",
      href: "/contact",
    },
  },
  franchisesPage: {
    metadata: {
      title: "Franchises & Stockists",
      description:
        "Partner with Golden Crumb as a supermarket buyer, regional distributor, wholesaler, cafe, hotel, or franchise stockist.",
    },
    eyebrow: "B2B & Franchise Partnerships",
    heading: "Grow your category with cookies worth the shelf space.",
    subheading:
      "Whether you operate a regional distribution fleet or a boutique hotel chain, our four-SKU system keeps inventory lean and sell-through brisk.",
    partnerTypesEyebrow: "Who We Partner With",
    partnerTypesHeading: "Tailored formats for six trade channels.",
    partnerTypes: [
      {
        id: "supermarkets",
        title: "Supermarkets",
        summary: "Shelf-ready display cartons with high-contrast flavour colour coding for fast aisle discovery.",
        formats: "150g Retail Box · 300g Tin",
      },
      {
        id: "hypermarkets",
        title: "Hypermarkets",
        summary: "End-cap pallet shippers and multi-pack promotional sleeves engineered for weekend basket volume.",
        formats: "Pallet Shippers · Multi-Packs",
      },
      {
        id: "distributors",
        title: "Distributors",
        summary: "Protected regional territories, 6-month shelf life, and predictable weekly dispatch schedules.",
        formats: "Full & Half Pallets",
      },
      {
        id: "wholesalers",
        title: "Wholesalers",
        summary: "Stackable master cartons with barcode-ready inner trays designed for cash-and-carry turnover.",
        formats: "24-Unit Master Cartons",
      },
      {
        id: "cafes",
        title: "Cafes",
        summary: "Countertop glass-ready jars and single-serve twin packs tailored to boost espresso ticket averages.",
        formats: "1.2kg Cafe Jar · Twin Packs",
      },
      {
        id: "hotels",
        title: "Hotels",
        summary: "Turndown amenity boxes, minibar tins, and conference tea-break platters with refined presentation.",
        formats: "900g Minibar Pack · Amenities",
      },
    ] satisfies PartnerCategory[],
    benefitsEyebrow: "Partner Advantages",
    benefitsHeading: "Why buyers keep Golden Crumb on planogram.",
    benefits: [
      {
        title: "32%–40% Retail Margin Potential",
        description:
          "Lean four-SKU manufacturing lets us offer competitive landed cost without diluting butter or nut quality.",
      },
      {
        title: "Zero Slow-Moving Dead Stock",
        description:
          "Every flavour is a proven everyday seller—no seasonal clearance headaches.",
      },
      {
        title: "Merchandising & POS Kit",
        description:
          "Partners receive shelf wobblers, tasting tent cards, and digital lookbooks ready for local print.",
      },
      {
        title: "Dedicated Territory Desk",
        description:
          "Direct WhatsApp and email access to our [CITY, COUNTRY] dispatch coordinators.",
      },
    ] satisfies ValueItem[],
    onboardingEyebrow: "How It Works",
    onboardingHeading: "From first sample to stocked shelf in four steps.",
    onboardingSteps: [
      {
        step: "01",
        title: "Trade Enquiry",
        summary: "Share your channels & territory",
        detail:
          "Tell us your store footprint, preferred flavours, and target delivery city using the form below.",
      },
      {
        step: "02",
        title: "Tasting Kit",
        summary: "Evaluate all 4 flavours",
        detail:
          "We courier a full sample box with spec sheets, margin tiers, and pallet dimensions.",
      },
      {
        step: "03",
        title: "Terms & Allocation",
        summary: "Lock pricing & territory",
        detail:
          "Confirm your opening order volume, shelf-ready packaging format, and dispatch cadence.",
      },
      {
        step: "04",
        title: "Launch & Restock",
        summary: "Ongoing sell-through support",
        detail:
          "Receive scheduled dispatches plus point-of-sale materials to accelerate week-one velocity.",
      },
    ] satisfies ProcessStepItem[],
    faqEyebrow: "Frequently Asked Questions",
    faqHeading: "Answers for buyers and franchise applicants.",
    faqs: [
      {
        question: "What is the minimum order quantity (MOQ) for new stockists?",
        answer:
          "Our opening wholesale MOQ is 10 master cartons (240 retail boxes), which can be mixed evenly across Coconut, Peanut, Cardamom, and Butter.",
      },
      {
        question: "How long is the shelf life from the date of dispatch?",
        answer:
          "Every batch carries a 6-month sealed shelf life. Orders are baked to schedule so partners typically receive stock with at least 165+ days remaining.",
      },
      {
        question: "Do you grant exclusive regional franchise or distribution rights?",
        answer:
          "Yes. Qualified distributors with established supermarket and hospitality coverage can apply for protected territory agreements in our expansion regions.",
      },
      {
        question: "Can cafes and hotels order bulk jars instead of retail cartons?",
        answer:
          "Absolutely. We pack 1.2kg hospitality jars and 900g minibar pouches specifically for coffee counters, lounges, and hotel room service.",
      },
      {
        question: "How can we request samples before placing a wholesale order?",
        answer:
          "Submit the enquiry form below with your company name and shipping address, and our trade team will arrange a complimentary four-flavour tasting kit.",
      },
    ] satisfies FAQEntry[],
    enquiryEyebrow: "Apply Today",
    enquiryHeading: "Start a stockist or franchise conversation.",
    enquirySubheading:
      "Complete the form and our B2B partnerships desk will send current wholesale rate cards and sample availability.",
  },
  blogPage: {
    metadata: {
      title: "Journal & Insights",
      description:
        "Baking notes, retail merchandising guides, and shelf-life insights from the Golden Crumb bakery team.",
    },
    eyebrow: "The Crumb Journal",
    heading: "Notes from the oven & the retail aisle.",
    subheading:
      "Practical insights on biscuit craftsmanship, shelf-life science, and merchandising high-margin snacks.",
    readMoreLabel: "Read article",
    backToBlogLabel: "Back to all articles",
    relatedCtaHeading: "Want to stock Golden Crumb in your stores?",
    relatedCtaLabel: "Explore B2B Partnerships",
  },
  blogPosts: [
    {
      slug: "why-four-flavours-beat-twenty-skus-on-supermarket-shelves",
      title: "Why Four Focused Flavours Beat Twenty SKUs on Supermarket Shelves",
      excerpt:
        "Category managers know that bloated biscuit ranges tie up working capital. Here is how a tight four-flavour lineup drives faster turns.",
      publishedAt: "2026-10-14",
      readTime: "4 min read",
      category: "Retail Strategy",
      author: "Golden Crumb Trade Desk",
      image: "/blog-3.svg",
      imageAlt: "Colourful retail shelf display illustration for Golden Crumb cookies",
      sections: [
        {
          heading: "The hidden cost of flavour sprawl",
          paragraphs: [
            "Walk down a typical supermarket biscuit aisle and you will see dozens of marginal flavours fighting for eye-level space. While novelty drives an occasional first purchase, slow-moving variants tie up warehouse slots and create markdown pressure.",
            "At Golden Crumb, we built our commercial range around four everyday profiles—Toasted Coconut, Roasted Peanut, Crushed Cardamom, and Cultured Butter—each coded with a distinct warm pack colour so shoppers spot their favourite in seconds.",
          ],
        },
        {
          heading: "Higher velocity per linear foot",
          paragraphs: [
            "Fewer SKUs mean deeper facings per flavour, cleaner stock rotation, and simpler reordering for store managers. Our partners routinely see faster sell-through across four confident facings than across twelve fragmented options.",
          ],
        },
      ],
    },
    {
      slug: "engineering-six-month-crispness-without-harsh-preservatives",
      title: "Engineering 6-Month Crispness Without Harsh Preservatives",
      excerpt:
        "How controlled cooling tunnels, low water activity, and high-barrier packaging keep artisanal butter cookies crisp for 180 days.",
      publishedAt: "2026-09-22",
      readTime: "5 min read",
      category: "Bakehouse Craft",
      author: "Lead Food Technologist, Golden Crumb",
      image: "/blog-2.svg",
      imageAlt: "Shelf life engineering and moisture control illustration",
      sections: [
        {
          heading: "Why cookies lose their snap",
          paragraphs: [
            "Staling in crisp cookies is rarely about microbial spoilage—it is almost always moisture migration. When ambient humidity slips through thin film, sugar crystals soften and butter aromatics flatten.",
            "In our [CITY, COUNTRY] facility, cookies leave the hearth and pass through a gradual ambient cooling tunnel until core moisture stabilizes below 0.28 water activity.",
          ],
        },
        {
          heading: "Sealing the moment of peak aroma",
          paragraphs: [
            "Within twenty minutes of stabilization, inner trays are sealed in high-barrier metallized laminate flushed with food-grade nitrogen. That simple physical barrier preserves day-one crunch for six full months without synthetic preservatives.",
          ],
        },
      ],
    },
    {
      slug: "pairing-artisan-cookies-with-specialty-coffee-and-hotel-tea-service",
      title: "Pairing Artisan Cookies With Specialty Coffee & Hotel Tea Service",
      excerpt:
        "How cafes and boutique hotels use Cardamom, Peanut, and Butter cookies to lift beverage attachment rates effortlessly.",
      publishedAt: "2026-08-30",
      readTime: "3 min read",
      category: "Hospitality",
      author: "Hospitality Partnerships Team",
      image: "/blog-1.svg",
      imageAlt: "Cafe coffee and cookie pairing editorial illustration",
      sections: [
        {
          heading: "A small bite that lifts every cup",
          paragraphs: [
            "For busy espresso bars, baking pastries on site requires equipment, labour, and daily waste management. Serving a crisp, butter-rich cookie alongside a flat white or spiced chai adds immediate perceived value with zero kitchen prep.",
          ],
        },
        {
          heading: "Matching flavour to beverage",
          paragraphs: [
            "Crushed Cardamom brightens Assam black tea and masala chai; Roasted Peanut anchors dark espresso blends; Toasted Coconut complements cold brew; and Cultured Butter remains the universal all-day companion.",
          ],
        },
      ],
    },
  ] satisfies BlogPost[],
  contactPage: {
    metadata: {
      title: "Contact",
      description:
        "Contact Golden Crumb in [CITY, COUNTRY] for wholesale cookie orders, sample kits, and franchise distribution enquiries.",
    },
    eyebrow: "Get in Touch",
    heading: "Let’s talk shelf space, samples, and supply.",
    subheading:
      "Reach our [CITY, COUNTRY] trade desk directly by form, phone, email, or WhatsApp.",
    detailsHeading: "Direct Bakehouse Contacts",
    phoneLabel: "Phone",
    emailLabel: "Trade Email",
    addressLabel: "Bakehouse Address",
    hoursLabel: "Dispatch & Office Hours",
    socialsHeading: "Follow Golden Crumb",
    mapHeading: "Bakehouse & Dispatch Hub",
    mapCaption: "Central dispatch serving retail & distribution corridors from [CITY, COUNTRY].",
    formHeading: "Send a message",
    formSubheading:
      "All enquiries go straight to our wholesale and franchise partnerships team.",
  },
  footer: {
    navigationHeading: "Explore",
    contactHeading: "Bakehouse & Trade",
    socialHeading: "Connect",
    copyrightPrefix: "Golden Crumb Bakery. All rights reserved.",
    locationBadge: "Baked in [CITY, COUNTRY]",
  },
  notFound: {
    code: "404",
    heading: "This tin is empty.",
    description:
      "The page you are looking for may have moved or never left the oven. Let’s get you back to the bakery.",
    homeLabel: "Back to Home",
    productsLabel: "Browse Products",
  },
  loading: {
    label: "Warming up the ovens...",
  },
} as const;
