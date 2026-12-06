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
  unit?: string;
  label: string;
  detail: string;
}

export interface CutoutSpec {
  image: string;
  xPercent: number;
  yPercent: number;
  speed: number;
  rotation: number;
}

export interface SpritePropSpec {
  layer: "back" | "front";
  hideOnMobile?: boolean;
  px: string;
  py: string;
  pw: string;
  pxMd: string;
  pyMd: string;
  pwMd: string;
  opacity: number;
  blurPx?: number;
  floatY: string;
  floatRot: string;
  floatScale: number;
  floatDur: string;
  floatDelay: string;
  aspectRatio: string;
  bgSize: string;
  bgPos: string;
  rotateDeg: number;
  maskImage?: string;
}

export interface Flavour {
  id: FlavourId;
  slug: string;
  name: string;
  subtitle: string;
  tagline: string;
  shortDesc: string;
  description: string;
  tastingNotes: string;
  themeColor: string;
  darkTint: string;
  accentHex: string;
  radialGlow: string;
  badgeColor: string;
  image: string;
  imageAlt: string;
  boxSachetImage: string;
  boxSachetAlt: string;
  ingredients: string[];
  cutouts: CutoutSpec[];
  spriteProps: SpritePropSpec[];
  packSizes: string[];
  shelfLife: string;
  casePack: string;
  moq: string;
  allergens: string;
  pairingNote: string;
}

export interface IngredientStoryBlock {
  id: string;
  stepLabel: string;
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
  marketLabel: string;
  placeName: string;
  region: string;
  channels: string;
  leadTime: string;
  description: string;
  image: string;
  imageAlt: string;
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
  publishedDisplay?: string;
  readTime: string;
  category: string;
  author: string;
  image: string;
  imageAlt: string;
  calloutQuote?: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const siteContent = {
  brand: {
    name: "Pandur",
    companyName: "Royal Quality Bakes LLC",
    location: "Khorfakkan, Sharjah · United Arab Emirates",
    tagline: "Cookies worth the shelf space.",
    shortDescription:
      "Pandur is the signature cookie brand of Royal Quality Bakes LLC in Khorfakkan, UAE — four enduring flavours built for retail shelves across the Emirates and GCC.",
    establishedYear: "1979",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.pandurworld.com",
    ogImage: "/hero/hero-desktop-poster.webp",
    logoPath: "/brand/pandur-logo.svg",
    logoAlt: "Pandur",
    wordmarkPath: "/brand/pandur-wordmark.svg",
    wordmarkAlt: "Pandur",
  },
  accessibility: {
    skipToContent: "Skip to content",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    previousFlavour: "Previous flavour",
    nextFlavour: "Next flavour",
    flavourSelectorLabel: "Choose a Pandur flavour",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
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
    email: "pandurcookies@gmail.com",
    tradeEmail: "pandurcookies@gmail.com",
    phone: "+971 565048823",
    secondaryPhone: "+971 567103008",
    phoneHref: "tel:+971565048823",
    addressLines: [
      "Royal Quality Bakes LLC",
      "Khorfakkan, Sharjah",
      "United Arab Emirates",
    ],
    hours: "Monday – Saturday, 08:00 – 18:00 GST",
    whatsappNumber: "971565048823",
    whatsappPrefill:
      "Hi Pandur, I would like to enquire about your products and business opportunities.",
    whatsappButtonLabel: "ENQUIRE ON WHATSAPP",
    mapImage: "/map-placeholder.svg",
    mapImageAlt: "Royal Quality Bakes LLC location map in Khorfakkan, Sharjah, UAE",
    socials: [
      {
        label: "Instagram",
        href: "https://instagram.com/pandurworld",
        handle: "@pandurworld",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/company/pandurworld",
        handle: "Pandur · Royal Quality Bakes",
      },
      {
        label: "Facebook",
        href: "https://facebook.com/pandurworld",
        handle: "Pandur Cookies",
      },
    ] satisfies SocialLink[],
  },
  hero: {
    eyebrow: "Signature cookies crafted with care.",
    headline: "Cookies worth the shelf space.",
    supportingLines: [
      "It starts with\none cookie.",
      "Butter, coconut, peanut, green cardamom.",
      "It always ends up\nbeside the tea.",
    ],
    primaryCta: {
      label: "View Products",
      href: "/products",
    },
    secondaryCta: {
      label: "Become a stockist",
      href: "/franchises#enquiry",
    },
    image: "/hero/hero-desktop-poster.webp",
    mobileImage: "/hero/hero-mobile-poster.webp",
    imageAlt: "Pandur signature cookies crafted in Khorfakkan, UAE",
    video: "/media/hero-desktop.mp4",
    mobileVideo: "/hero/hero-mobile.mp4",
    poster: "/hero/hero-desktop-poster.webp",
    mobilePoster: "/hero/hero-mobile-poster.webp",
    scrollCueLabel: "Scroll to unbox the experience",
    badge: "45+ Years of Bakery Craft",
    unboxing: {
      boxBodyImage: "/box-body.svg",
      boxBodyAlt: "Pandur signature cookie carton",
      boxLidImage: "/box-lid.svg",
      boxLidAlt: "Pandur carton lid",
      cookieImage: "/products/gcc-cookie.webp",
      cookieAlt: "Pandur signature baked cookie",
    },
  },
  stats: [
    {
      value: "45+",
      label: "Years of Experience",
      detail: "Refining crisp-tender cookie recipes across four decades.",
    },
    {
      value: "4",
      label: "Signature Flavours",
      detail: "Focused SKU range engineered for fast retail turns.",
    },
    {
      value: "6",
      unit: "Months",
      label: "Shelf Life",
      detail: "Six months, without trading away taste.",
    },
    {
      value: "8+",
      label: "UAE Markets",
      detail: "Supplying retail and hospitality across the Emirates.",
    },
  ] satisfies StatItem[],
  cookieTraveller: {
    image: "/products/gcc-cookie.webp",
    alt: "Pandur Cookie",
    sizePx: 128,
  },
  flavourShowcase: {
    pinPerFlavour: 420,
    topLabel: "Our signature range",
    topCtaLabel: "Explore our products ↗",
    topCtaHref: "/products",
    eyebrow: "The four Pandur flavours",
    heading: "The four Pandur flavours",
    subheading:
      "Four enduring profiles built for supermarkets, hypermarkets, cafés, and tea trays across the UAE.",
    exploreCta: "Explore specifications",
    enquireCta: "Request trade samples",
    sachetImage: "/sachet-placeholder.svg",
    sachetAlt: "Single-serve Pandur cookie sachet",
  },
  flavours: [
    {
      id: "coconut",
      slug: "coconut",
      name: "Coconut",
      subtitle: "Toasted coconut",
      tagline: "Toasted coconut, right through the crumb.",
      shortDesc: "Toasted coconut, right through the crumb.",
      description:
        "Real toasted coconut flakes folded into a crisp outer shell with a fragrant, golden shortbread heart.",
      tastingNotes: "Warm toasted coconut, delicate caramel sweetness, crisp finish.",
      themeColor: "#F4E7D3",
      darkTint: "#6B4A32",
      accentHex: "#7A4A22",
      radialGlow:
        "radial-gradient(58% 52% at 50% 56%, #E3C29655 0%, transparent 72%), radial-gradient(46% 44% at 16% 12%, #FAF3E855 0%, transparent 78%)",
      badgeColor: "#E3C296",
      image: "/products/flavour-coconut.webp",
      imageAlt: "Pandur Coconut cookie",
      boxSachetImage: "/products/hero-coconut-box-sachet.webp",
      boxSachetAlt: "Pandur Coconut Cookies — the 16-piece box beside a single sachet",
      cutouts: [
        { image: "/ingredient/coconut.webp", xPercent: 12, yPercent: 18, speed: 0.35, rotation: -18 },
        { image: "/ingredient/coconut.webp", xPercent: 85, yPercent: 15, speed: 0.55, rotation: 24 },
        { image: "/ingredient/butter.webp", xPercent: 16, yPercent: 72, speed: 0.4, rotation: 15 },
        { image: "/ingredient/coconut.webp", xPercent: 82, yPercent: 76, speed: 0.3, rotation: -28 },
        { image: "/ingredient/coconut.webp", xPercent: 25, yPercent: 20, speed: 0.6, rotation: 32 },
        { image: "/ingredient/butter.webp", xPercent: 74, yPercent: 26, speed: 0.45, rotation: -12 },
        { image: "/ingredient/coconut.webp", xPercent: 48, yPercent: 10, speed: 0.5, rotation: 10 },
      ],
      spriteProps: [
        {
          layer: "back",
          hideOnMobile: true,
          px: "26%",
          py: "15%",
          pw: "7%",
          pxMd: "26%",
          pyMd: "15%",
          pwMd: "7%",
          opacity: 0.62,
          floatY: "7px",
          floatRot: "3.8deg",
          floatScale: 0.99,
          floatDur: "5s",
          floatDelay: "-0.7s",
          aspectRatio: "91 / 67",
          bgSize: "1687.91% 1528.36%",
          bgPos: "3.74% 42.95%",
          rotateDeg: 12,
        },
        {
          layer: "back",
          px: "2%",
          py: "63%",
          pw: "15%",
          pxMd: "6%",
          pyMd: "46%",
          pwMd: "6%",
          opacity: 0.85,
          floatY: "13px",
          floatRot: "-3.2deg",
          floatScale: 1.04,
          floatDur: "7.9s",
          floatDelay: "-3.4s",
          aspectRatio: "81 / 67",
          bgSize: "1896.3% 1528.36%",
          bgPos: "28.25% 44.41%",
          rotateDeg: -22,
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "34%",
          py: "39%",
          pw: "4.2%",
          pxMd: "34%",
          pyMd: "39%",
          pwMd: "4.2%",
          opacity: 0.6,
          blurPx: 1.2,
          floatY: "12px",
          floatRot: "-1.4deg",
          floatScale: 1.035,
          floatDur: "7.1s",
          floatDelay: "-0.4s",
          aspectRatio: "57 / 74",
          bgSize: "2694.74% 1383.78%",
          bgPos: "46.65% 3.89%",
          rotateDeg: 18,
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "72%",
          py: "91%",
          pw: "3%",
          pxMd: "72%",
          pyMd: "91%",
          pwMd: "3%",
          opacity: 0.58,
          blurPx: 0.8,
          floatY: "5px",
          floatRot: "2.2deg",
          floatScale: 0.985,
          floatDur: "4.1s",
          floatDelay: "-2.6s",
          aspectRatio: "42 / 39",
          bgSize: "3657.14% 2625.64%",
          bgPos: "1.27% 14.21%",
          rotateDeg: -8,
        },
        {
          layer: "front",
          px: "-4%",
          py: "31%",
          pw: "26%",
          pxMd: "12%",
          pyMd: "29%",
          pwMd: "12%",
          opacity: 0.98,
          floatY: "9px",
          floatRot: "-2.4deg",
          floatScale: 1.03,
          floatDur: "5.6s",
          floatDelay: "0s",
          aspectRatio: "175 / 155",
          bgSize: "877.71% 660.65%",
          bgPos: "35.42% 11.51%",
          rotateDeg: -10,
          maskImage: "linear-gradient(to bottom left, transparent 0 14%, #000 31%)",
        },
        {
          layer: "front",
          px: "89%",
          py: "95%",
          pw: "21%",
          pxMd: "78%",
          pyMd: "70%",
          pwMd: "10%",
          opacity: 0.92,
          floatY: "8px",
          floatRot: "4deg",
          floatScale: 0.995,
          floatDur: "5.3s",
          floatDelay: "-4.2s",
          aspectRatio: "136 / 92",
          bgSize: "1129.41% 1113.04%",
          bgPos: "10.21% 42.49%",
          rotateDeg: 6,
        },
        {
          layer: "front",
          px: "99%",
          py: "53%",
          pw: "17%",
          pxMd: "92%",
          pyMd: "44%",
          pwMd: "7.5%",
          opacity: 0.95,
          floatY: "5px",
          floatRot: "2.2deg",
          floatScale: 0.985,
          floatDur: "4.1s",
          floatDelay: "-2.6s",
          aspectRatio: "100 / 140",
          bgSize: "1536% 731.43%",
          bgPos: "2.3% 29.75%",
          rotateDeg: -16,
          maskImage: "linear-gradient(to bottom right, transparent 0 14%, #000 31%)",
        },
        {
          layer: "front",
          hideOnMobile: true,
          px: "69%",
          py: "25%",
          pw: "4.6%",
          pxMd: "69%",
          pyMd: "25%",
          pwMd: "4.6%",
          opacity: 0.88,
          floatY: "6px",
          floatRot: "3.1deg",
          floatScale: 0.98,
          floatDur: "4.4s",
          floatDelay: "-1.3s",
          aspectRatio: "64 / 58",
          bgSize: "2400% 1765.52%",
          bgPos: "46.54% 20.19%",
          rotateDeg: 24,
        },
        {
          layer: "front",
          px: "16%",
          py: "92%",
          pw: "11%",
          pxMd: "47%",
          pyMd: "92%",
          pwMd: "3.8%",
          opacity: 0.9,
          floatY: "10px",
          floatRot: "-2.8deg",
          floatScale: 1.025,
          floatDur: "6.3s",
          floatDelay: "-1.9s",
          aspectRatio: "53 / 63",
          bgSize: "2898.11% 1625.4%",
          bgPos: "36.95% 27.99%",
          rotateDeg: -12,
          maskImage: "linear-gradient(to top left, transparent 0 14%, #000 31%)",
        },
      ],
      ingredients: [
        "Wheat flour",
        "Real toasted coconut flakes",
        "Pure dairy butter",
        "Cane sugar",
        "Sea salt",
      ],
      packSizes: ["16 Pieces Retail Box", "Single-Serve Sachet", "HORECA Carton"],
      shelfLife: "6 months",
      casePack: "24 retail boxes / carton",
      moq: "10 master cartons",
      allergens: "Contains wheat, dairy, coconut.",
      pairingNote: "Pairs cleanly with karak chai, black tea, or iced coffee.",
    },
    {
      id: "peanut",
      slug: "peanut",
      name: "Peanut",
      subtitle: "Roasted peanut",
      tagline: "Roasted peanut, deep and savoury-sweet.",
      shortDesc: "Roasted peanut, deep and savoury-sweet.",
      description:
        "Crunchy roasted peanut kernels blended with rich butter into a golden biscuit dough built to travel intact.",
      tastingNotes: "Roasted kernel crunch, balanced savoury-sweet edge.",
      themeColor: "#EAD5BB",
      darkTint: "#8A5A2B",
      accentHex: "#8A4A16",
      radialGlow:
        "radial-gradient(58% 52% at 50% 56%, #DDB16655 0%, transparent 72%), radial-gradient(46% 44% at 16% 12%, #FCF6E455 0%, transparent 78%)",
      badgeColor: "#D8B07C",
      image: "/products/flavour-peanut.webp",
      imageAlt: "Pandur Peanut cookie",
      boxSachetImage: "/products/hero-peanut-box-sachet.webp",
      boxSachetAlt: "Pandur Peanut Cookies — the 16-piece box beside a single sachet",
      cutouts: [
        { image: "/ingredient/peanut.webp", xPercent: 12, yPercent: 16, speed: 0.4, rotation: -20 },
        { image: "/ingredient/peanut.webp", xPercent: 85, yPercent: 18, speed: 0.55, rotation: 28 },
        { image: "/ingredient/butter.webp", xPercent: 16, yPercent: 75, speed: 0.35, rotation: 14 },
        { image: "/ingredient/peanut.webp", xPercent: 80, yPercent: 72, speed: 0.45, rotation: -24 },
        { image: "/ingredient/peanut.webp", xPercent: 26, yPercent: 24, speed: 0.6, rotation: 36 },
        { image: "/ingredient/peanut.webp", xPercent: 72, yPercent: 22, speed: 0.35, rotation: -16 },
        { image: "/ingredient/butter.webp", xPercent: 52, yPercent: 12, speed: 0.5, rotation: 12 },
      ],
      spriteProps: [
        {
          layer: "back",
          px: "-3%",
          py: "25%",
          pw: "26%",
          pxMd: "15%",
          pyMd: "21%",
          pwMd: "12%",
          opacity: 0.92,
          floatY: "9px",
          floatRot: "-2.4deg",
          floatScale: 1.03,
          floatDur: "5.6s",
          floatDelay: "0s",
          aspectRatio: "172 / 144",
          bgSize: "893.02% 711.11%",
          bgPos: "63.93% 7.39%",
          rotateDeg: -14,
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "28%",
          py: "42%",
          pw: "9%",
          pxMd: "28%",
          pyMd: "42%",
          pwMd: "9%",
          opacity: 0.55,
          floatY: "10px",
          floatRot: "-2.8deg",
          floatScale: 1.025,
          floatDur: "6.3s",
          floatDelay: "-1.9s",
          aspectRatio: "121 / 82",
          bgSize: "1269.42% 1248.78%",
          bgPos: "91.31% 1.06%",
          rotateDeg: 20,
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "35%",
          py: "15%",
          pw: "6.5%",
          pxMd: "35%",
          pyMd: "15%",
          pwMd: "6.5%",
          opacity: 0.82,
          floatY: "7px",
          floatRot: "3.8deg",
          floatScale: 0.99,
          floatDur: "5s",
          floatDelay: "-0.7s",
          aspectRatio: "92 / 92",
          bgSize: "1669.57% 1113.04%",
          bgPos: "97.58% 6.87%",
          rotateDeg: 10,
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "66%",
          py: "13%",
          pw: "5.5%",
          pxMd: "66%",
          pyMd: "13%",
          pwMd: "5.5%",
          opacity: 0.85,
          floatY: "5px",
          floatRot: "2.2deg",
          floatScale: 0.985,
          floatDur: "4.1s",
          floatDelay: "-2.6s",
          aspectRatio: "80 / 70",
          bgSize: "1920% 1462.86%",
          bgPos: "74.24% 14.68%",
          rotateDeg: -12,
        },
        {
          layer: "front",
          px: "101%",
          py: "34%",
          pw: "24%",
          pxMd: "87%",
          pyMd: "31%",
          pwMd: "11.5%",
          opacity: 0.95,
          floatY: "11px",
          floatRot: "-1.8deg",
          floatScale: 1.02,
          floatDur: "6.8s",
          floatDelay: "-2.1s",
          aspectRatio: "168 / 222",
          bgSize: "914.29% 461.26%",
          bgPos: "85.23% 8.23%",
          rotateDeg: 12,
        },
        {
          layer: "front",
          px: "86%",
          py: "95%",
          pw: "22%",
          pxMd: "73%",
          pyMd: "77%",
          pwMd: "11%",
          opacity: 0.9,
          floatY: "13px",
          floatRot: "-3.2deg",
          floatScale: 1.04,
          floatDur: "7.9s",
          floatDelay: "-3.4s",
          aspectRatio: "176 / 117",
          bgSize: "872.73% 875.21%",
          bgPos: "75.22% 34.29%",
          rotateDeg: -8,
          maskImage: "linear-gradient(to top left, transparent 0 14%, #000 31%)",
        },
        {
          layer: "front",
          px: "1%",
          py: "57%",
          pw: "16%",
          pxMd: "7%",
          pyMd: "39%",
          pwMd: "6.2%",
          opacity: 0.95,
          floatY: "6px",
          floatRot: "3.1deg",
          floatScale: 0.98,
          floatDur: "4.4s",
          floatDelay: "-1.3s",
          aspectRatio: "85 / 94",
          bgSize: "1807.06% 1089.36%",
          bgPos: "75.95% 2.47%",
          rotateDeg: 16,
        },
        {
          layer: "front",
          px: "98%",
          py: "68%",
          pw: "16%",
          pxMd: "95%",
          pyMd: "55%",
          pwMd: "6.5%",
          opacity: 0.88,
          floatY: "8px",
          floatRot: "4deg",
          floatScale: 0.995,
          floatDur: "5.3s",
          floatDelay: "-4.2s",
          aspectRatio: "93 / 103",
          bgSize: "1651.61% 994.17%",
          bgPos: "69.85% 22.04%",
          rotateDeg: -20,
        },
      ],
      ingredients: [
        "Roasted peanut kernels",
        "Wheat flour",
        "Golden sugar",
        "Rich dairy butter",
        "Sea salt",
      ],
      packSizes: ["16 Pieces Retail Box", "Single-Serve Sachet", "HORECA Carton"],
      shelfLife: "6 months",
      casePack: "24 retail boxes / carton",
      moq: "10 master cartons",
      allergens: "Contains peanuts, wheat, dairy.",
      pairingNote: "Ideal alongside espresso, Arabic coffee, or hot milk.",
    },
    {
      id: "cardamom",
      slug: "cardamom",
      name: "Cardamom",
      subtitle: "Green cardamom",
      tagline: "Green cardamom. Built for the tea tray.",
      shortDesc: "Green cardamom. Built for the tea tray.",
      description:
        "Crushed green cardamom pods milled fresh for aromatic whole-spice warmth inspired by Arabian hospitality.",
      tastingNotes: "Fragrant crushed cardamom, warm sweet spice, tea-time finish.",
      themeColor: "#D9E5C9",
      darkTint: "#4A6B2E",
      accentHex: "#0E5C3F",
      radialGlow:
        "radial-gradient(58% 52% at 50% 56%, #AEC89455 0%, transparent 72%), radial-gradient(46% 44% at 16% 12%, #F4F9EF55 0%, transparent 78%)",
      badgeColor: "#B7CF97",
      image: "/products/flavour-cardamom.webp",
      imageAlt: "Pandur Cardamom cookie",
      boxSachetImage: "/products/hero-cardamom-box-sachet.webp",
      boxSachetAlt: "Pandur Cardamom Cookies — the 16-piece box beside a single sachet",
      cutouts: [
        { image: "/ingredient/cardamom.webp", xPercent: 11, yPercent: 20, speed: 0.4, rotation: -15 },
        { image: "/ingredient/cardamom.webp", xPercent: 84, yPercent: 16, speed: 0.55, rotation: 22 },
        { image: "/ingredient/butter.webp", xPercent: 15, yPercent: 70, speed: 0.35, rotation: 18 },
        { image: "/ingredient/cardamom.webp", xPercent: 82, yPercent: 74, speed: 0.45, rotation: -26 },
        { image: "/ingredient/cardamom.webp", xPercent: 24, yPercent: 14, speed: 0.6, rotation: 30 },
        { image: "/ingredient/cardamom.webp", xPercent: 70, yPercent: 24, speed: 0.35, rotation: -12 },
        { image: "/ingredient/butter.webp", xPercent: 50, yPercent: 11, speed: 0.5, rotation: 10 },
      ],
      spriteProps: [
        {
          layer: "back",
          px: "101%",
          py: "21%",
          pw: "23%",
          pxMd: "86%",
          pyMd: "23%",
          pwMd: "10.5%",
          opacity: 0.9,
          floatY: "13px",
          floatRot: "-3.2deg",
          floatScale: 1.04,
          floatDur: "7.9s",
          floatDelay: "-3.4s",
          aspectRatio: "166 / 157",
          bgSize: "925.3% 652.23%",
          bgPos: "14.82% 65.05%",
          rotateDeg: 16,
          maskImage: "linear-gradient(to bottom left, transparent 0 14%, #000 31%)",
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "28%",
          py: "14%",
          pw: "7.5%",
          pxMd: "28%",
          pyMd: "14%",
          pwMd: "7.5%",
          opacity: 0.85,
          floatY: "11px",
          floatRot: "-1.8deg",
          floatScale: 1.02,
          floatDur: "6.8s",
          floatDelay: "-2.1s",
          aspectRatio: "113 / 182",
          bgSize: "1359.29% 562.64%",
          bgPos: "42.94% 63.54%",
          rotateDeg: 18,
        },
        {
          layer: "back",
          px: "3%",
          py: "65%",
          pw: "17%",
          pxMd: "5%",
          pyMd: "49%",
          pwMd: "8%",
          opacity: 0.62,
          floatY: "9px",
          floatRot: "-2.4deg",
          floatScale: 1.03,
          floatDur: "5.6s",
          floatDelay: "0s",
          aspectRatio: "66 / 62",
          bgSize: "2327.27% 1651.61%",
          bgPos: "2.04% 70.37%",
          rotateDeg: 22,
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "63%",
          py: "14%",
          pw: "6%",
          pxMd: "63%",
          pyMd: "14%",
          pwMd: "6%",
          opacity: 0.82,
          floatY: "5px",
          floatRot: "2.2deg",
          floatScale: 0.985,
          floatDur: "4.1s",
          floatDelay: "-2.6s",
          aspectRatio: "98 / 69",
          bgSize: "1567.35% 1484.06%",
          bgPos: "44.37% 93.72%",
          rotateDeg: -16,
        },
        {
          layer: "front",
          px: "-3%",
          py: "34%",
          pw: "24%",
          pxMd: "12%",
          pyMd: "32%",
          pwMd: "11%",
          opacity: 0.95,
          floatY: "6px",
          floatRot: "3.1deg",
          floatScale: 0.98,
          floatDur: "4.4s",
          floatDelay: "-1.3s",
          aspectRatio: "185 / 201",
          bgSize: "830.27% 509.45%",
          bgPos: "0.74% 93.8%",
          rotateDeg: -12,
          maskImage: "linear-gradient(to bottom left, transparent 0 14%, #000 31%)",
        },
        {
          layer: "front",
          px: "98%",
          py: "56%",
          pw: "17%",
          pxMd: "92%",
          pyMd: "53%",
          pwMd: "8%",
          opacity: 0.92,
          floatY: "10px",
          floatRot: "-2.8deg",
          floatScale: 1.025,
          floatDur: "6.3s",
          floatDelay: "-1.9s",
          aspectRatio: "119 / 165",
          bgSize: "1290.76% 620.61%",
          bgPos: "26.04% 80.91%",
          rotateDeg: -14,
        },
        {
          layer: "front",
          px: "86%",
          py: "95%",
          pw: "19%",
          pxMd: "74%",
          pyMd: "74%",
          pwMd: "9%",
          opacity: 0.88,
          floatY: "8px",
          floatRot: "4deg",
          floatScale: 0.995,
          floatDur: "5.3s",
          floatDelay: "-4.2s",
          aspectRatio: "139 / 109",
          bgSize: "1105.04% 939.45%",
          bgPos: "3.79% 56.5%",
          rotateDeg: -8,
          maskImage: "linear-gradient(to bottom right, transparent 0 14%, #000 31%)",
        },
        {
          layer: "front",
          px: "18%",
          py: "92%",
          pw: "13%",
          pxMd: "47%",
          pyMd: "92%",
          pwMd: "5.5%",
          opacity: 0.88,
          floatY: "7px",
          floatRot: "3.8deg",
          floatScale: 0.99,
          floatDur: "5s",
          floatDelay: "-0.7s",
          aspectRatio: "75 / 66",
          bgSize: "2048% 1551.52%",
          bgPos: "22.45% 57.31%",
          rotateDeg: -6,
        },
      ],
      ingredients: [
        "Wheat flour",
        "Pure dairy butter",
        "Crushed green cardamom pods",
        "Fine sugar",
        "Natural spice oil",
      ],
      packSizes: ["16 Pieces Retail Box", "Single-Serve Sachet", "HORECA Carton"],
      shelfLife: "6 months",
      casePack: "24 retail boxes / carton",
      moq: "10 master cartons",
      allergens: "Contains wheat, dairy.",
      pairingNote: "Baked for karak chai, gahwa, and fresh mint tea.",
    },
    {
      id: "butter",
      slug: "butter",
      name: "Butter",
      subtitle: "Sweet cream butter",
      tagline: "Rich, short and properly buttery.",
      shortDesc: "Rich, short and properly buttery.",
      description:
        "Pure dairy butter and a golden bake delivering melt-in-the-mouth richness backed by 45 years of bakery craft.",
      tastingNotes: "Rich cultured cream, golden baked edge, clean finish.",
      themeColor: "#F5E4A4",
      darkTint: "#8A6A3A",
      accentHex: "#4F5A2B",
      radialGlow:
        "radial-gradient(58% 52% at 50% 56%, #DFCE7C55 0%, transparent 72%), radial-gradient(46% 44% at 16% 12%, #FCFAEC55 0%, transparent 78%)",
      badgeColor: "#E9CF4F",
      image: "/products/flavour-butter.webp",
      imageAlt: "Pandur Butter cookie",
      boxSachetImage: "/products/hero-butter-box-sachet.webp",
      boxSachetAlt: "Pandur Butter Cookies — the 16-piece box beside a single sachet",
      cutouts: [
        { image: "/ingredient/butter.webp", xPercent: 10, yPercent: 18, speed: 0.38, rotation: -20 },
        { image: "/ingredient/butter.webp", xPercent: 86, yPercent: 16, speed: 0.52, rotation: 24 },
        { image: "/ingredient/butter.webp", xPercent: 14, yPercent: 74, speed: 0.42, rotation: 16 },
        { image: "/ingredient/butter.webp", xPercent: 83, yPercent: 76, speed: 0.34, rotation: -22 },
        { image: "/ingredient/butter.webp", xPercent: 26, yPercent: 16, speed: 0.58, rotation: 28 },
        { image: "/ingredient/butter.webp", xPercent: 72, yPercent: 22, speed: 0.4, rotation: -14 },
        { image: "/ingredient/butter.webp", xPercent: 49, yPercent: 10, speed: 0.48, rotation: 8 },
      ],
      spriteProps: [
        {
          layer: "back",
          px: "101%",
          py: "25%",
          pw: "23%",
          pxMd: "85%",
          pyMd: "21%",
          pwMd: "10.5%",
          opacity: 0.92,
          floatY: "9px",
          floatRot: "-2.4deg",
          floatScale: 1.03,
          floatDur: "5.6s",
          floatDelay: "0s",
          aspectRatio: "136 / 109",
          bgSize: "1129.41% 939.45%",
          bgPos: "69.36% 56.39%",
          rotateDeg: -10,
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "30%",
          py: "43%",
          pw: "9.5%",
          pxMd: "30%",
          pyMd: "43%",
          pwMd: "9.5%",
          opacity: 0.55,
          floatY: "5px",
          floatRot: "2.2deg",
          floatScale: 0.985,
          floatDur: "4.1s",
          floatDelay: "-2.6s",
          aspectRatio: "122 / 130",
          bgSize: "1259.02% 787.69%",
          bgPos: "100% 80.43%",
          rotateDeg: 18,
        },
        {
          layer: "back",
          px: "2%",
          py: "61%",
          pw: "15%",
          pxMd: "6%",
          pyMd: "44%",
          pwMd: "6.5%",
          opacity: 0.85,
          floatY: "10px",
          floatRot: "-2.8deg",
          floatScale: 1.025,
          floatDur: "6.3s",
          floatDelay: "-1.9s",
          aspectRatio: "91 / 74",
          bgSize: "1687.91% 1383.78%",
          bgPos: "71.56% 97.26%",
          rotateDeg: -22,
        },
        {
          layer: "back",
          hideOnMobile: true,
          px: "40%",
          py: "14%",
          pw: "5.5%",
          pxMd: "40%",
          pyMd: "14%",
          pwMd: "5.5%",
          opacity: 0.82,
          floatY: "6px",
          floatRot: "3.1deg",
          floatScale: 0.98,
          floatDur: "4.4s",
          floatDelay: "-1.3s",
          aspectRatio: "75 / 63",
          bgSize: "2048% 1625.4%",
          bgPos: "97.81% 95.53%",
          rotateDeg: 20,
        },
        {
          layer: "front",
          px: "-3%",
          py: "29%",
          pw: "24%",
          pxMd: "14%",
          pyMd: "26%",
          pwMd: "11%",
          opacity: 0.95,
          floatY: "7px",
          floatRot: "3.8deg",
          floatScale: 0.99,
          floatDur: "5s",
          floatDelay: "-0.7s",
          aspectRatio: "146 / 151",
          bgSize: "1052.05% 678.15%",
          bgPos: "92.23% 95.88%",
          rotateDeg: 14,
        },
        {
          layer: "front",
          px: "98%",
          py: "55%",
          pw: "18%",
          pxMd: "90%",
          pyMd: "51%",
          pwMd: "8.5%",
          opacity: 0.9,
          floatY: "8px",
          floatRot: "4deg",
          floatScale: 0.995,
          floatDur: "5.3s",
          floatDelay: "-4.2s",
          aspectRatio: "148 / 156",
          bgSize: "1037.84% 656.41%",
          bgPos: "79.68% 66.47%",
          rotateDeg: -18,
        },
        {
          layer: "front",
          px: "87%",
          py: "95%",
          pw: "18%",
          pxMd: "74%",
          pyMd: "75%",
          pwMd: "7.5%",
          opacity: 0.9,
          floatY: "11px",
          floatRot: "-1.8deg",
          floatScale: 1.02,
          floatDur: "6.8s",
          floatDelay: "-2.1s",
          aspectRatio: "100 / 97",
          bgSize: "1536% 1055.67%",
          bgPos: "98.54% 55.66%",
          rotateDeg: 8,
        },
        {
          layer: "front",
          hideOnMobile: true,
          px: "78%",
          py: "39%",
          pw: "3.2%",
          pxMd: "78%",
          pyMd: "39%",
          pwMd: "3.2%",
          opacity: 0.9,
          floatY: "12px",
          floatRot: "-1.4deg",
          floatScale: 1.035,
          floatDur: "7.1s",
          floatDelay: "-0.4s",
          aspectRatio: "44 / 56",
          bgSize: "3490.91% 1828.57%",
          bgPos: "84.32% 63.84%",
          rotateDeg: 16,
        },
      ],
      ingredients: [
        "Pure dairy butter",
        "Pastry wheat flour",
        "Fine sugar",
        "Milk solids",
        "Pinch of sea salt",
      ],
      packSizes: ["16 Pieces Retail Box", "Single-Serve Sachet", "HORECA Carton"],
      shelfLife: "6 months",
      casePack: "24 retail boxes / carton",
      moq: "10 master cartons",
      allergens: "Contains dairy, wheat.",
      pairingNote: "All-day companion for breakfast tea, cappuccino, and hospitality trays.",
    },
  ] satisfies Flavour[],
  ingredientStory: {
    pinLength: 2400,
    eyebrow: "The Signature Experience",
    heading: "Made for the UAE.",
    subheading:
      "Four flavours crafted in Khorfakkan with 45 years of bakery tradition, delivering fresh-from-the-oven aroma with every single pour.",
    backgroundImage: "/ingredient/journey-bg.webp",
    backgroundImageAlt: "Warm bakery ingredient backdrop",
    finaleTopRightHeading: "Made for the UAE.",
    finaleImage: "/ingredient/tea-plate-empty.webp",
    finaleImageAlt: "Karak tea plate ready for Pandur cookies",
    cornerCutouts: [
      { image: "/ingredient/coconut.webp", xPercent: 4, yPercent: 14, speed: 0.4, rotation: -18 },
      { image: "/ingredient/peanut.webp", xPercent: 88, yPercent: 16, speed: 0.55, rotation: 22 },
      { image: "/ingredient/cardamom.webp", xPercent: 5, yPercent: 78, speed: 0.35, rotation: 16 },
      { image: "/ingredient/butter.webp", xPercent: 88, yPercent: 76, speed: 0.45, rotation: -20 },
    ] satisfies CutoutSpec[],
    blocks: [
      {
        id: "story-coconut",
        stepLabel: "Flavour 01",
        tag: "Flavour 01",
        title: "Real Coconut Flakes & Cream",
        description: "Crisp outer shell with a fragrant toasted coconut heart.",
        accentColor: "#F4E7D3",
        image: "/ingredient/coconut.webp",
        imageAlt: "Real coconut flakes and cream",
      },
      {
        id: "story-peanut",
        stepLabel: "Flavour 02",
        tag: "Flavour 02",
        title: "Roasted Kernels & Rich Butter",
        description: "Crunchy roasted peanuts blended into golden biscuit dough.",
        accentColor: "#EAD5BB",
        image: "/ingredient/peanut.webp",
        imageAlt: "Roasted peanut kernels",
      },
      {
        id: "story-cardamom",
        stepLabel: "Flavour 03",
        tag: "Flavour 03",
        title: "Crushed Green Cardamom Pods",
        description: "Aromatic whole spice warmth inspired by Arabian heritage.",
        accentColor: "#D9E5C9",
        image: "/ingredient/cardamom.webp",
        imageAlt: "Crushed green cardamom pods",
      },
      {
        id: "story-butter",
        stepLabel: "Flavour 04",
        tag: "Flavour 04",
        title: "Pure Dairy Butter & Golden Bake",
        description: "Melt-in-the-mouth richness with 45 years of bakery craft.",
        accentColor: "#F5E4A4",
        image: "/ingredient/butter.webp",
        imageAlt: "Pure dairy butter",
      },
      {
        id: "story-finale",
        stepLabel: "The Finale",
        tag: "The Finale",
        title: "Karak & Fresh Chai Companion",
        description: "Baked to be dipped, savoured, and shared across the Emirates.",
        accentColor: "#F4E7D3",
        image: "/ingredient/tea-plate-empty.webp",
        imageAlt: "Karak and fresh chai tea plate",
      },
    ] satisfies IngredientStoryBlock[],
  },
  floatingCookies: [
    "/products/flavour-coconut.webp",
    "/products/flavour-peanut.webp",
    "/products/flavour-cardamom.webp",
    "/products/flavour-butter.webp",
    "/products/gcc-cookie.webp",
  ] as const,
  heritageHighlight: {
    pinLength: 1100,
    eyebrow: "Years in the oven",
    heading: "45 Years in the Oven.",
    rejectPrefix: "Not",
    rejectNumbers: ["10", "20", "30"] as const,
    pinNumber: 45,
    pinLabel: "Years in the oven",
    pinSupport: "Four decades of bakery craft behind every batch.",
    paragraphs: [
      "Pandur is the signature cookie brand of Royal Quality Bakes LLC, born in Khorfakkan on the eastern coast of the United Arab Emirates.",
      "Backed by 45 years of baking heritage, we pair traditional recipes with modern food manufacturing standards for predictable retail turnover.",
    ],
    highlights: [
      "Consistent batch weight, colour, and crisp snap",
      "Six-month shelf life without trading away taste",
      "Built for supermarkets, hypermarkets, and hospitality across the UAE",
    ],
    ctaLabel: "Read our story",
    ctaHref: "/about",
    image: "/bakery-heritage.svg",
    imageAlt: "Pandur Khorfakkan bakery craft",
  },
  process: {
    pinLength: 1500,
    eyebrow: "Controlled Production",
    heading: "Every Batch Runs The Same Way.",
    subheading:
      "The cookie a shop orders in Ras Al Khaimah is the cookie they got in Sharjah.",
    ringHeading: "Every Batch Runs The Same Way.",
    ringSupport:
      "The cookie a shop orders in Ras Al Khaimah is the cookie they got in Sharjah.",
    clusterMarkets: [
      "ABU DHABI",
      "DUBAI",
      "SHARJAH",
      "AJMAN",
      "UMM AL QUWAIN",
      "RAS AL KHAIMAH",
      "FUJAIRAH",
    ] as const,
    bottomCardText: "Consistent, Every Batch. Controlled production, repeatable results.",
    cloneCount: 10,
    steps: [
      {
        step: "01",
        title: "MIX",
        summary: "Controlled creaming",
        detail:
          "Butter, sugars, and whole inclusions are creamed to exact dough density.",
      },
      {
        step: "02",
        title: "BAKE",
        summary: "Multi-zone hearth heat",
        detail:
          "Calibrated bake curves deliver an even golden rim and crisp centre.",
      },
      {
        step: "03",
        title: "COOL",
        summary: "Ambient stabilization",
        detail:
          "Gradual cooling locks in texture before barrier sealing.",
      },
      {
        step: "04",
        title: "CHECK",
        summary: "Weight & moisture QA",
        detail:
          "Every run clears moisture, sensory, check-weigh, and safety checks.",
      },
      {
        step: "05",
        title: "PACK",
        summary: "Six-month seal",
        detail:
          "High-barrier inner sachets and retail cartons ready for UAE shelves.",
      },
    ] satisfies ProcessStepItem[],
  },
  shelfLife: {
    eyebrow: "Built for the Shelf.",
    heading: "Built for the Shelf.",
    subheading: "Six months, without trading away taste.",
    milestones: [
      {
        stage: "DAY 01",
        title: "Fresh Off the Khorfakkan Line",
        description:
          "Sealed immediately after ambient cooling to capture roasted butter and spice aromas.",
        metric: "Day 01 Peak Aroma",
      },
      {
        stage: "MONTH 01",
        title: "UAE Depot & Shelf Arrival",
        description:
          "Arrives across supermarket aisles and cafés with intact edges and full snap.",
        metric: "Month 01 Retail Ready",
      },
      {
        stage: "MONTH 03",
        title: "Steady Everyday Velocity",
        description:
          "Barrier packaging prevents humidity softening across coastal and desert climates.",
        metric: "Month 03 Crisp Snap",
      },
      {
        stage: "MONTH 06",
        title: "Six Months, Uncompromised",
        description:
          "Generous 6-month shelf window built for supermarket buyers and regional distributors.",
        metric: "6-Month Shelf Pledge",
      },
    ] satisfies ShelfLifeMilestone[],
  },
  markets: {
    pinLength: 2100,
    eyebrow: "UAE Retail Presence",
    heading: "Already on the shelf.",
    subheading:
      "Four flavours, facing out, in stores across the northern Emirates.",
    inStoreLabel: "IN STORE",
    mapImage: "/map-placeholder.svg",
    mapImageAlt: "Seven Emirates UAE market distribution map",
    finaleHeading: "Eight markets · One taste",
    finaleSummaryEyebrow: "The UAE Standard",
    finaleSummaryTitle: "Eight markets. One taste.",
    finaleSummaryBody:
      "From Khorfakkan ovens with 45 years of craft, facing out across every major retail shelf in the Emirates.",
    finaleChips: [
      "Abu Dhabi",
      "Dubai",
      "Sharjah",
      "Ajman",
      "Umm Al Quwain",
      "Ras Al Khaimah",
      "Fujairah",
      "GCC Next",
    ] as const,
    items: [
      {
        id: "abu-dhabi",
        marketLabel: "Market 01",
        placeName: "Abu Dhabi",
        region: "The Capital",
        channels: "Supermarkets & Hypermarkets",
        leadTime: "24–48 hr dispatch",
        description:
          "Premium retail shelves and premier bakery distribution across the capital.",
        image: "/markets/emirates/abu_dhabi.webp",
        imageAlt: "Abu Dhabi retail market illustration",
      },
      {
        id: "dubai",
        marketLabel: "Market 02",
        placeName: "Dubai",
        region: "Global Hub",
        channels: "Supermarkets & Neighbourhood Groceries",
        leadTime: "24 hr dispatch",
        description:
          "Key supermarket partners and neighbourhood grocery shelves in Dubai.",
        image: "/markets/emirates/dubai.webp",
        imageAlt: "Dubai retail market illustration",
      },
      {
        id: "sharjah",
        marketLabel: "Market 03",
        placeName: "Sharjah",
        region: "Cultural Capital",
        channels: "Retailers & Bakery Shelves",
        leadTime: "24 hr dispatch",
        description:
          "Retailers & bakery shelves across central Sharjah.",
        image: "/markets/emirates/sharjah.webp",
        imageAlt: "Sharjah retail market illustration",
      },
      {
        id: "ajman",
        marketLabel: "Market 04",
        placeName: "Ajman",
        region: "Arabian Gulf Coast",
        channels: "Supermarkets & Grocery",
        leadTime: "24–48 hr dispatch",
        description:
          "Key supermarket & grocery distribution.",
        image: "/markets/emirates/ajman.webp",
        imageAlt: "Ajman retail market illustration",
      },
      {
        id: "umm-al-quwain",
        marketLabel: "Market 05",
        placeName: "Umm Al Quwain",
        region: "Northern Coast",
        channels: "Coastal Food Stores & Cafés",
        leadTime: "48 hr dispatch",
        description:
          "Coastal food stores and cafés.",
        image: "/markets/emirates/umm_al_quwain.webp",
        imageAlt: "Umm Al Quwain retail market illustration",
      },
      {
        id: "ras-al-khaimah",
        marketLabel: "Market 06",
        placeName: "Ras Al Khaimah",
        region: "Northern Emirates Gateway",
        channels: "Hypermarkets & Hospitality",
        leadTime: "48 hr dispatch",
        description:
          "Hypermarkets and hospitality partners.",
        image: "/markets/emirates/ras_al_khaimah.webp",
        imageAlt: "Ras Al Khaimah retail market illustration",
      },
      {
        id: "fujairah",
        marketLabel: "Market 07",
        placeName: "Fujairah",
        region: "East Coast Hub",
        channels: "Supermarket Chains & Food Service",
        leadTime: "Same-day East Coast",
        description:
          "Supermarket chains & food service partners.",
        image: "/markets/emirates/fujairah.webp",
        imageAlt: "Fujairah retail market illustration",
      },
    ] satisfies MarketRegion[],
  },
  marquees: {
    top: [
      "OUR SIGNATURE TASTE · MADE TO GROW ·",
      "OUR SIGNATURE TASTE · MADE TO GROW ·",
      "OUR SIGNATURE TASTE · MADE TO GROW ·",
      "OUR SIGNATURE TASTE · MADE TO GROW ·",
    ],
    bottom: [
      "CREATE GREAT PRODUCTS · BUILD TRUST · GROW TOGETHER ·",
      "CREATE GREAT PRODUCTS · BUILD TRUST · GROW TOGETHER ·",
      "CREATE GREAT PRODUCTS · BUILD TRUST · GROW TOGETHER ·",
      "CREATE GREAT PRODUCTS · BUILD TRUST · GROW TOGETHER ·",
    ],
  },
  vision: {
    eyebrow: "Our Vision",
    heading: "Next: Across the GCC.",
    description:
      "To build Pandur into a leading UAE-origin bakery brand across the GCC and international markets.",
    helperText: "",
    cookieImage: "/products/gcc-cookie.webp",
    cookieImageAlt: "Pandur GCC signature cookie",
  },
  enquiry: {
    homeEyebrow: "Partner With Pandur",
    homeHeading: "Let's grow together.",
    homeSubheading:
      "Supermarkets · Hypermarkets · Distributors · Wholesalers · Cafés · Hotels · Food Service",
    categories: [
      "Supermarkets",
      "Hypermarkets",
      "Distributors",
      "Wholesalers",
      "Cafés",
      "Hotels",
      "Food Service",
    ] as const,
    talkToUsLabel: "TALK TO PANDUR",
    outlinePatternImage: "/cookie-outline.svg",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      companyLabel: "Company",
      companyOptional: "(optional)",
      companyPlaceholder: "Company or store name",
      emailLabel: "Email",
      emailPlaceholder: "you@company.ae",
      messageLabel: "Message",
      messageOptional: "(optional)",
      messagePlaceholder:
        "Tell us which flavours, channels, or Emirates/GCC territory you are interested in.",
      submitLabel: "Send Enquiry",
      submittingLabel: "Sending enquiry...",
      successTitle: "Enquiry received",
      successMessage:
        "Thank you! Our team at Royal Quality Bakes LLC in Khorfakkan has received your enquiry and will respond shortly.",
      errorGeneric:
        "We could not submit your enquiry right now. Please check your details or message us on WhatsApp.",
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
        "The story behind Pandur and Royal Quality Bakes LLC in Khorfakkan, Sharjah, UAE — 45 years of bakery craft.",
    },
    eyebrow: "Our Origin",
    heading: "The Story Behind Pandur.",
    intro:
      "Pandur is the signature cookie brand of Royal Quality Bakes LLC. Born on the Eastern coast of the UAE in Khorfakkan, our roots are deeply embedded in local culture while our manufacturing standards are world-class.",
    storyImage: "/ingredient/journey-bg.webp",
    storyImageAlt: "Pandur Khorfakkan baking heritage",
    storyHeading: "Our Signature Taste. Made to Grow.",
    storyParagraphs: [
      "For 45 years, our bakers have focused on making everyday tea-time biscuits worth reaching for again and again. Rather than crowding shelves with fleeting variants, Pandur focuses on four distinct recipes: Coconut, Peanut, Cardamom, and Butter.",
      "Every carton that leaves Royal Quality Bakes LLC in Khorfakkan delivers controlled batch consistency, crisp texture, and a six-month sealed shelf life built for UAE supermarkets and cafés.",
    ],
    valuesEyebrow: "Our Standards",
    valuesHeading: "Three pillars behind every batch.",
    values: [
      {
        title: "Real Ingredients",
        description:
          "Pure dairy butter, toasted coconut flakes, roasted peanut kernels, and freshly crushed green cardamom pods.",
      },
      {
        title: "Six-Month Shelf Confidence",
        description:
          "Moisture-locked packaging built to preserve crisp snap and aroma across retail shelves.",
      },
      {
        title: "UAE & GCC Scale",
        description:
          "Serving supermarkets, hypermarkets, cafés, hotels, and distributors across all seven Emirates and expanding into the GCC.",
      },
    ] satisfies ValueItem[],
    timelineEyebrow: "Milestones",
    timelineHeading: "45 Years in the Oven.",
    milestones: [
      {
        year: "1979",
        title: "Bakery Foundations",
        description:
          "Decades of food manufacturing and artisanal baking craft take root.",
      },
      {
        year: "Core 4",
        title: "Signature Range Defined",
        description:
          "Butter, Coconut, Peanut, and Green Cardamom perfected for the tea tray.",
      },
      {
        year: "7 Emirates",
        title: "UAE Retail Footprint",
        description:
          "Supermarkets, hypermarkets, and HORECA stocked from Abu Dhabi to Fujairah.",
      },
      {
        year: "Next",
        title: "Across the GCC",
        description:
          "Scaling Pandur as a leading UAE-origin cookie brand across GCC and export markets.",
      },
    ] satisfies Milestone[],
    teamEyebrow: "Royal Quality Bakes LLC",
    teamHeading: "Crafted in Khorfakkan, built for regional shelves.",
    teamDescription:
      "Our Khorfakkan bakery team combines multi-decade baking expertise with modern quality assurance and direct B2B partner support.",
    teamImage: "/brand/factory.webp",
    teamImageAlt: "Pandur bakery and quality assurance team",
    hero: {
      headlineLine1: "The Story",
      headlineLine2: "Behind Pandur.",
      subtitle: "Our Signature Taste. Made to Grow.",
      desktopImage: "/brand/about-hero-desktop.webp",
      mobileImage: "/brand/about-hero-mobile.webp",
      imageAlt: "Pandur bakery complex in Khorfakkan, UAE",
    },
    origin: {
      eyebrow: "Our Origin",
      headingLine1: "Khorfakkan,",
      headingLine2: "UAE.",
      body: "Pandur is the signature cookie brand of Royal Quality Bakes LLC. Born on the Eastern coast of the UAE, our roots are deeply embedded in local culture, while our manufacturing standards are world-class.",
      image: "/brand/factory.webp",
      imageAlt: "Royal Quality Bakes LLC Factory",
      watermark: "Origin",
      companyTitle: "Royal Quality Bakes LLC",
      companySub: "Established in the UAE",
    },
    heritage: {
      eyebrow: "Heritage",
      headingLine1: "Years of Food Manufacturing",
      headingLine2: "& Bakery Experience.",
      cards: [
        {
          number: "01",
          title: "Craft",
          subtitle: "The Foundation",
          description:
            "Every recipe begins with an uncompromising commitment to traditional baking methods, scaled carefully for modern demands.",
        },
        {
          number: "02",
          title: "Experience",
          subtitle: "45 Years",
          description:
            "Decades of understanding ingredient behavior, temperature profiling, and the subtle mechanics of the perfect bake.",
        },
        {
          number: "03",
          title: "Knowledge",
          subtitle: "Refined Process",
          description:
            "Continuous iteration and technological investment ensure our quality remains absolutely consistent across every single batch.",
        },
        {
          number: "04",
          title: "Precision",
          subtitle: "Strict Standards",
          description:
            "From ingredient sourcing to final sealing, every stage is monitored to meet the highest international safety and taste metrics.",
        },
      ],
    },
    operations: {
      eyebrow: "Operations",
      headingLine1: "The Company",
      headingLine2: "Behind the",
      headingLine3: "Product.",
      paragraphs: [
        "Pandur brings together traditional bakery expertise with modern food manufacturing and advanced packaging capabilities.",
        "We understand consumer preferences, and we've structured our operations around production efficiency and strict market requirements.",
      ],
      stats: [
        { title: "Modern", subtitle: "Manufacturing" },
        { title: "Traditional", subtitle: "Bakery Expertise" },
      ],
      whatsappLabel: "TALK TO PANDUR",
      whatsappText:
        "Hi Pandur, I would like to learn more about the company and discuss a potential business opportunity.",
      image: "/products/retail-shelf.webp",
      imageAlt: "Bakery Products on Retail Shelf",
      watermark: "Market",
      badgeTitle: "Retail Presence",
      badgeSub: "Available across leading stores",
    },
    process: {
      eyebrow: "The Process",
      heading: "Technical Manufacturing",
      subtitle: "From carefully controlled production to reliable packaging.",
      stations: [
        {
          id: "mixing",
          code: "01 / MIXING",
          navLabel: "Mix",
          description:
            "Ingredients come together under strictly controlled mixing conditions to ensure perfect dough consistency.",
        },
        {
          id: "baking",
          code: "02 / BAKING",
          navLabel: "Bake",
          description:
            "Passing through temperature-profiled industrial ovens to achieve the exact golden bake and texture.",
        },
        {
          id: "cooling",
          code: "03 / COOLING",
          navLabel: "Cool",
          description:
            "Controlled ambient airflow brings the product down to the precise temperature required for packaging.",
        },
        {
          id: "quality",
          code: "04 / QUALITY",
          navLabel: "Quality",
          description:
            "Continuous automated inspection ensures every piece meets our strict visual and structural standards.",
        },
        {
          id: "packaging",
          code: "05 / PACKAGING",
          navLabel: "Pack",
          description:
            "Swift automated sealing preserves freshness immediately, preparing the product for market distribution.",
        },
        {
          id: "magnetic",
          code: "06 / MAGNETIC TESTING",
          navLabel: "Magnetic Testing",
          description:
            "Advanced magnetic inspection guarantees safety and purity before final shipment.",
        },
      ],
    },
    standFor: {
      eyebrow: "What We Stand For",
      items: [
        {
          title: "Experience",
          description: "45 years of continuous improvement and bakery heritage.",
        },
        {
          title: "Consistency",
          description: "Every batch matches our strict quality standards.",
        },
        {
          title: "Taste",
          description: "A distinctive flavor profile that consumers love.",
        },
        {
          title: "Shelf Life",
          description: "Six months of guaranteed freshness.",
        },
        {
          title: "Distribution",
          description: "Optimized packaging for efficient logistics.",
        },
        {
          title: "Growth",
          description: "A brand built to scale across the GCC.",
        },
      ],
    },
    framework: {
      badge: "Pandur Core Values",
      eyebrow: "Company Framework",
      cards: [
        {
          number: "01",
          pill: "Our Mission",
          text: "Create bakery products that consumers love while continuously improving our quality, production capabilities, and innovation.",
        },
        {
          number: "02",
          pill: "Our Vision",
          text: "Build Pandur into a leading UAE-origin bakery brand, recognized for exceptional taste, consistent quality, and reliability.",
        },
      ],
    },
    footprint: {
      eyebrow: "Future Ambition",
      heading: "A Growing Footprint.",
      nodes: [
        {
          tag: "UAE",
          title: "Our Origin & Hub",
          description:
            "Established on the eastern coast, our state-of-the-art facility in Khorfakkan serves as the central hub.",
          leftClass: "left-[10%] md:left-[26%]",
          topClass: "top-[61%]",
        },
        {
          tag: "GCC",
          title: "Regional Expansion",
          description:
            "Actively scaling distribution networks across the Gulf, bringing premium baked goods to neighboring markets.",
          leftClass: "left-[40%] md:left-[50%]",
          topClass: "top-[50%]",
        },
        {
          tag: "International",
          title: "Global Ambition",
          description:
            "Preparing for international logistics and compliance to share the Pandur experience globally.",
          leftClass: "left-[62%] md:left-[74%]",
          topClass: "top-[6%]",
        },
      ],
    },
    cta: {
      headingLine1: "Build Something",
      headingLine2: "That Grows.",
      body: "Pandur is looking to build long-term relationships with supermarkets, hypermarkets, distributors, wholesalers, retailers, cafés, hotels and food-service businesses across the UAE and GCC.",
      whatsappLabel: "PARTNER WITH PANDUR",
      whatsappText:
        "Hi Pandur, I would like to discuss a partnership opportunity with Pandur.",
      contactLabel: "Contact Us",
      contactHref: "/contact",
    },
  },
  productsPage: {
    metadata: {
      title: "Products",
      description:
        "Four Flavours. One Pandur. Discover Coconut, Peanut, Cardamom, and Butter cookies made in the UAE.",
    },
    eyebrow: "Product Range",
    heading: "Four Flavours. One Pandur.",
    subheading: "Discover the signature Pandur cookie range.",
    editorialCards: [
      {
        id: "butter" as const,
        eyebrow: "Sweet cream butter",
        eyebrowColor: "#4F5A2B",
        name: "Butter",
        description: "Rich, short and properly buttery.",
        meta: "16 pieces · Made in UAE",
        sceneImage: "/products/hero-butter-scene.webp",
        sceneBg: "#F4F1E2",
        ingredientImage: "/ingredient/butter.webp",
        tiltClass: "animate-tilt-4",
        floatY: "8px",
        floatRot: "-2deg",
        floatScale: 1.02,
        floatDur: "5.6s",
        floatDelay: "0s",
      },
      {
        id: "coconut" as const,
        eyebrow: "Toasted coconut",
        eyebrowColor: "#7A4A22",
        name: "Coconut",
        description: "Toasted coconut, right through the crumb.",
        meta: "16 pieces · Made in UAE",
        sceneImage: "/products/hero-coconut-scene.webp",
        sceneBg: "#F3EADD",
        ingredientImage: "/ingredient/coconut.webp",
        tiltClass: "animate-tilt-6",
        floatY: "6px",
        floatRot: "3deg",
        floatScale: 0.985,
        floatDur: "4.4s",
        floatDelay: "-1.3s",
      },
      {
        id: "peanut" as const,
        eyebrow: "Roasted peanut",
        eyebrowColor: "#8A4A16",
        name: "Peanut",
        description: "Roasted peanut, deep and savoury-sweet.",
        meta: "16 pieces · Made in UAE",
        sceneImage: "/products/hero-peanut-scene.webp",
        sceneBg: "#F8EFDB",
        ingredientImage: "/ingredient/peanut.webp",
        tiltClass: "animate-tilt-8",
        floatY: "10px",
        floatRot: "-2deg",
        floatScale: 1.015,
        floatDur: "6.8s",
        floatDelay: "-2.1s",
      },
      {
        id: "cardamom" as const,
        eyebrow: "Green cardamom",
        eyebrowColor: "#0E5C3F",
        name: "Cardamom",
        description: "Green cardamom. Built for the tea tray.",
        meta: "16 pieces · Made in UAE",
        sceneImage: "/products/hero-cardamom-scene.webp",
        sceneBg: "#EBF1E8",
        ingredientImage: "/ingredient/cardamom.webp",
        tiltClass: "animate-tilt-4",
        floatY: "7px",
        floatRot: "4deg",
        floatScale: 0.99,
        floatDur: "5s",
        floatDelay: "-0.7s",
      },
    ],
    fullRange: {
      heading: "The Full Range",
      subtitle:
        "Four distinct characters, each developed to deliver a memorable bite.",
      items: [
        {
          id: "butter" as const,
          name: "Butter",
          pieces: "16 Pcs",
          shelfLife: "6 Months",
          hoverBg: "#dfe8b2",
          image: "/products/hero-butter-box-scene2.webp",
          scaleClass: "scale-[0.85]",
        },
        {
          id: "cardamom" as const,
          name: "Cardamom",
          pieces: "16 Pcs",
          shelfLife: "6 Months",
          hoverBg: "#31581e",
          image: "/products/hero-cardamom-box.webp",
          scaleClass: "",
        },
        {
          id: "coconut" as const,
          name: "Coconut",
          pieces: "16 Pcs",
          shelfLife: "6 Months",
          hoverBg: "#dcc29a",
          image: "/products/hero-coconut-box-scene.webp",
          scaleClass: "",
        },
        {
          id: "peanut" as const,
          name: "Peanut",
          pieces: "16 Pcs",
          shelfLife: "6 Months",
          hoverBg: "#a95324",
          image: "/products/hero-peanut-box-scene.webp",
          scaleClass: "",
        },
      ],
    },
    selector: {
      prompt: "Which one is yours?",
      enquireLabel: "ENQUIRE ABOUT THIS FLAVOUR",
      items: [
        {
          id: "butter" as const,
          name: "Butter",
          bgHex: "#dfe8b2",
          packImage: "/products/pack-butter.webp",
          whatsappText:
            "Hi Pandur, I am interested in Butter Cookies and would like more information.",
        },
        {
          id: "cardamom" as const,
          name: "Cardamom",
          bgHex: "#31581e",
          packImage: "/products/pack-cardamom.webp",
          whatsappText:
            "Hi Pandur, I am interested in Cardamom Cookies and would like more information.",
        },
        {
          id: "coconut" as const,
          name: "Coconut",
          bgHex: "#dcc29a",
          packImage: "/products/pack-coconut.webp",
          whatsappText:
            "Hi Pandur, I am interested in Coconut Cookies and would like more information.",
        },
        {
          id: "peanut" as const,
          name: "Peanut",
          bgHex: "#a95324",
          packImage: "/products/pack-peanut.webp",
          whatsappText:
            "Hi Pandur, I am interested in Peanut Cookies and would like more information.",
        },
      ],
    },
    shelfBanner: {
      line1: "Six months on shelf.",
      line2: "Tastes like it left the oven this morning.",
      ctaHeading: "Ready to stock Pandur?",
      partnerLabel: "Partner with Pandur",
      partnerHref: "/contact",
      whatsappLabel: "ENQUIRE ABOUT PRODUCTS",
      whatsappText:
        "Hi Pandur, I would like to enquire about the Pandur cookie range.",
    },
    enquireButton: "Enquire",
    ingredientsHeading: "Key Ingredients",
    packSizesHeading: "Available Formats",
    comparison: {
      eyebrow: "Trade Specifications",
      heading: "Compare all four Pandur flavours.",
      columns: [
        "Flavour",
        "Profile",
        "Shelf Life",
        "Case Pack",
        "MOQ",
        "Pairing Note",
      ],
    },
    bottomCta: {
      heading: "Ready to stock Pandur across your stores?",
      description:
        "Contact Royal Quality Bakes LLC for wholesale pricing, sample boxes, and UAE/GCC distribution.",
      buttonLabel: "Get in Touch",
      href: "/contact",
    },
  },
  franchisesPage: {
    metadata: {
      title: "Franchises & Partnerships",
      description:
        "Let's grow together. Partner with Pandur for UAE & GCC distribution, retail stockists, food service, and territory partnerships.",
    },
    eyebrow: "LET'S GROW TOGETHER.",
    heading: "LET'S GROW TOGETHER.",
    subheading: "Four ways to build with Pandur.",
    channels: [
      {
        id: "distribution",
        title: "Distribution",
        summary: "Carry Pandur across your existing retail network in the UAE or GCC.",
        tiltClass: "animate-tilt-4",
        whatsappText:
          "Hi Pandur, I am interested in becoming a Distribution Partner and would like to discuss carrying Pandur across my retail network.",
      },
      {
        id: "retail-stockist",
        title: "Retail Stockist",
        summary: "Supermarkets, hypermarkets and grocery — shelf-ready with six-month life.",
        tiltClass: "animate-tilt-6",
        whatsappText:
          "Hi Pandur, I am interested in becoming a Retail Stockist and would like more information about stocking Pandur.",
      },
      {
        id: "food-service",
        title: "Food Service",
        summary: "Cafés, hotels and HORECA looking for a consistent branded cookie.",
        tiltClass: "animate-tilt-8",
        whatsappText:
          "Hi Pandur, I am interested in Pandur for Food Service / HORECA and would like to discuss the opportunity.",
      },
      {
        id: "territory-partner",
        title: "Territory Partner",
        summary: "Represent Pandur in a GCC market as we expand beyond the UAE.",
        tiltClass: "animate-tilt-4",
        whatsappText:
          "Hi Pandur, I am interested in becoming a Territory Partner and would like to discuss representing Pandur in my market.",
      },
    ],
    whyHeading: "WHY PARTNER WITH PANDUR?",
    whyPillars: [
      "45 YEARS OF EXPERIENCE",
      "QUALITY & CONSISTENCY",
      "SIX-MONTH SHELF LIFE",
      "DISTINCTIVE TASTE",
      "GROWING UAE PRESENCE",
      "GCC GROWTH POTENTIAL",
    ],
    fitHeading: "HOW THE PARTNERSHIP FITS",
    fitSteps: [
      { title: "PANDUR", detail: "Production & Supply", side: "right" as const },
      { title: "PARTNER", detail: "Distribution & Logistics", side: "left" as const },
      { title: "YOUR BUSINESS", detail: "Retail or HORECA", side: "right" as const },
      { title: "CUSTOMER", detail: "The end consumer", side: "left" as const },
      { title: "GROWTH", detail: "Shared success", side: "right" as const },
    ],
    constellationLabels: [
      { label: "DISTRIBUTION", pos: "tl" as const },
      { label: "RETAIL", pos: "tr" as const },
      { label: "FOOD SERVICE", pos: "bl" as const },
      { label: "TERRITORY", pos: "br" as const },
    ],
    ringsHeading: "START IN THE UAE. GROW ACROSS THE GCC.",
    processLabels: ["DISCOVER", "CONNECT", "STOCK", "GROW"],
    finaleHeading: "YOUR NEXT GROWTH MOVE STARTS HERE.",
    finaleSubtitle: "Let's build a long-term partnership around Pandur.",
    finalePrimaryLabel: "PARTNER WITH PANDUR",
    finaleSecondaryLabel: "CONTACT US",
    partnerTypesEyebrow: "Partnership Channels",
    partnerTypesHeading: "Built for UAE retail and hospitality.",
    partnerTypes: [
      {
        id: "distribution",
        title: "Distribution",
        summary: "Carry Pandur across your existing retail network in the UAE or GCC.",
        formats: "Full & Half Pallets",
      },
      {
        id: "retail-stockist",
        title: "Retail Stockist",
        summary: "Supermarkets, hypermarkets and grocery — shelf-ready with six-month life.",
        formats: "16-Piece Retail Boxes",
      },
      {
        id: "food-service",
        title: "Food Service",
        summary: "Cafés, hotels and HORECA looking for a consistent branded cookie.",
        formats: "Single-Serve Sachets",
      },
      {
        id: "territory-partner",
        title: "Territory Partner",
        summary: "Represent Pandur in a GCC market as we expand beyond the UAE.",
        formats: "GCC Distribution",
      },
    ] satisfies PartnerCategory[],
    benefitsEyebrow: "Why Pandur",
    benefitsHeading: "Cookies worth the shelf space.",
    benefits: [
      {
        title: "6-Month Retail Shelf Life",
        description:
          "Six months of sealed freshness without trading away real butter and spice flavour.",
      },
      {
        title: "Seven Emirates Coverage",
        description:
          "Proven velocity across Abu Dhabi, Dubai, Sharjah, Ajman, UAQ, RAK, and Fujairah.",
      },
      {
        title: "Focused 4-SKU Range",
        description:
          "Coconut, Peanut, Cardamom, and Butter drive fast shelf turns without dead stock.",
      },
      {
        title: "Direct Factory Support",
        description:
          "Direct WhatsApp and trade support from Royal Quality Bakes LLC in Khorfakkan.",
      },
    ] satisfies ValueItem[],
    onboardingEyebrow: "Onboarding",
    onboardingHeading: "From enquiry to shelf in four steps.",
    onboardingSteps: [
      {
        step: "01",
        title: "Enquire",
        summary: "Share your channels",
        detail:
          "Tell us your store footprint or GCC territory via our form or WhatsApp.",
      },
      {
        step: "02",
        title: "Sample",
        summary: "Taste all four flavours",
        detail:
          "Receive our Coconut, Peanut, Cardamom, and Butter sample kit with spec sheets.",
      },
      {
        step: "03",
        title: "Allocate",
        summary: "Confirm volume & terms",
        detail:
          "Lock wholesale pricing, carton counts, and delivery cadence.",
      },
      {
        step: "04",
        title: "Stock",
        summary: "Dispatch across UAE & GCC",
        detail:
          "Freshly baked cartons dispatched directly from Khorfakkan.",
      },
    ] satisfies ProcessStepItem[],
    faqEyebrow: "Frequently Asked Questions",
    faqHeading: "Partner & stockist answers.",
    faqs: [
      {
        question: "Where are Pandur cookies baked?",
        answer:
          "Pandur cookies are baked in Khorfakkan, Sharjah, United Arab Emirates by Royal Quality Bakes LLC.",
      },
      {
        question: "What is the shelf life of Pandur cookies?",
        answer:
          "Every flavour is engineered with a 6-month sealed shelf life for retail and distribution.",
      },
      {
        question: "Which markets do you currently supply?",
        answer:
          "We supply supermarkets, hypermarkets, cafés, and distributors across all seven Emirates and are expanding across the GCC.",
      },
      {
        question: "How can I request wholesale pricing or samples?",
        answer:
          "Submit the enquiry form below or message us directly on WhatsApp at +971 565048823.",
      },
    ] satisfies FAQEntry[],
    enquiryEyebrow: "Partner Enquiry",
    enquiryHeading: "Let's grow together.",
    enquirySubheading:
      "Share your store count, distribution network, or hospitality needs with Royal Quality Bakes LLC.",
    whatsappCtaLabel: "PARTNER WITH PANDUR",
    whatsappCtaText:
      "Hi Pandur, I would like to discuss a partnership opportunity with Pandur.",
    termsFootnote:
      "Commercial terms — investment, territory rights, minimum volumes and margins — are agreed case by case and are not published here.",
  },
  blogPage: {
    metadata: {
      title: "Blog",
      description:
        "Notes from the bakery. On product, distribution, and building a UAE bakery brand.",
    },
    eyebrow: "Journal",
    heading: "Notes from the bakery.",
    subheading: "On product, distribution, and building a UAE bakery brand.",
    sampleFootnote:
      "Sample articles, written from the company brief. Replace with client-approved posts before launch.",
    readMoreLabel: "Read article",
    backToBlogLabel: "All articles",
    relatedCtaHeading: "Want to stock Pandur in your stores?",
    relatedCtaLabel: "Explore Franchises & Partnerships",
  },
  blogPosts: [
    {
      slug: "why-six-months-matters",
      title: "Why six months matters",
      excerpt:
        "Shelf life isn't a technical footnote. It decides which shelves a cookie can reach.",
      publishedAt: "2026-07-28",
      publishedDisplay: "28 July 2026",
      readTime: "6 min read",
      category: "Product",
      author: "Royal Quality Bakes LLC",
      image: "/blog/shelf_life.webp",
      imageAlt: "Packaged Pandur cookies neatly arranged on a modern retail shelf",
      calloutQuote:
        "Six months on shelf. Tastes like it left the oven this morning.",
      sections: [
        {
          heading: "The shelf-life threshold",
          paragraphs: [
            "Every bakery product carries an invisible constraint: how far it can travel before it stops being worth selling. Shelf life sets that radius. When a product has a short shelf life, it can only serve the immediate geography, severely limiting its commercial potential and placing intense pressure on logistics.",
            "A six-month shelf life changes the fundamentals of a bakery business. It is the dividing line between a local artisan baker and a regional commercial brand. To bridge that gap, you need deep understanding of formulation, moisture control, and packaging.",
          ],
        },
        {
          heading: "The distribution maths",
          paragraphs: [
            "A six-month life changes what a distributor can plan. Stock can move through a warehouse, sit in a delivery cycle, and still reach a shelf with enough runway to sell through.",
          ],
          bullets: [
            "Longer ordering cycles and larger, more efficient drops which reduce transport costs",
            "Room for slower-turning outlets without the constant fear of expensive write-offs",
            "Realistic reach into markets beyond the immediate region, enabling a truly GCC-wide footprint",
            "Better relationships with retailers who value reduced wastage and predictable restocking",
          ],
        },
        {
          heading: "Holding freshness to day 180",
          paragraphs: [
            "The harder part is holding taste across that window. It's one thing to make a cookie last six months; it's entirely another to ensure that the texture remains satisfyingly crunchy and the flavours stay vibrant. That is a formulation and process question, and it is where decades of manufacturing experience earn their keep.",
            "Our research and development team spent months adjusting baking temperatures, resting times, and packaging materials to ensure that the Pandur cookie you eat on day 180 is indistinguishable from the one you eat on day 1. That is our true competitive advantage.",
          ],
        },
      ],
    },
    {
      slug: "seven-emirates-one-taste",
      title: "Seven emirates, one taste",
      excerpt:
        "Consistency across a growing footprint is a manufacturing problem before it is a brand one.",
      publishedAt: "2026-06-15",
      publishedDisplay: "15 June 2026",
      readTime: "5 min read",
      category: "Distribution",
      author: "Pandur Operations Team",
      image: "/blog/manufacturing.webp",
      imageAlt: "A pristine, modern bakery production line producing uniform cookies",
      sections: [
        {
          heading: "Growth exposes inconsistency",
          paragraphs: [
            "Pandur is already moving across Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah. While expanding reach is the primary goal of any FMCG brand, it brings a hidden challenge that tests the limits of operational capacity: consistency.",
            "A single bakery serving a single town can absorb variation between batches. A brand on seven sets of shelves cannot — the customer who buys in Fujairah expects exactly what they bought in Abu Dhabi. If the bite is different, the brand promise is broken.",
          ],
        },
        {
          heading: "Engineering every batch",
          paragraphs: [
            "That is why controlled, repeatable production matters more as distribution widens. Consistency is what lets a footprint keep growing without the brand thinning out. When we designed our production lines, we eliminated manual variables that could alter the final product.",
            "It is an engineering mindset applied to a culinary product. By treating the cookie as a precise, replicable unit, we guarantee that the Pandur experience is identical whether you pick it up in a bustling Dubai supermarket or a quiet neighborhood grocer in Ras Al Khaimah.",
          ],
          bullets: [
            "Automated ingredient scaling to ensure exact proportions every time",
            "Continuous temperature monitoring in multi-zone baking ovens",
            "Laser-guided thickness checks before the packaging stage",
          ],
        },
      ],
    },
    {
      slug: "45-years-in-the-oven",
      title: "45 years in the oven",
      excerpt:
        "Pandur is a new brand built on a manufacturing base that is anything but new.",
      publishedAt: "2026-05-02",
      publishedDisplay: "2 May 2026",
      readTime: "5 min read",
      category: "Brand",
      author: "Royal Quality Bakes LLC",
      image: "/blog/heritage.webp",
      imageAlt: "A beautifully lit, high-end commercial bakery oven with a golden glow",
      sections: [
        {
          heading: "Built on four decades of baking",
          paragraphs: [
            "Royal Quality Bakes has spent 45 years in food manufacturing and bakery production. Pandur is what that experience looks like when it is pointed at a single signature product. We aren't a startup learning how to bake; we are master bakers learning how to introduce ourselves to a new generation.",
          ],
        },
        {
          heading: "Why launch a brand now?",
          paragraphs: [
            "Decades of production teach you what consumers return to, what survives a supply chain, and what a retailer will re-order. We have seen trends come and go, but the fundamentals of a great cookie—rich ingredients, perfect snap, and satisfying mouthfeel—never change. We spent 45 years perfecting the process so we could spend today perfecting the brand.",
            "The ambition is straightforward: build a trusted UAE bakery brand, then grow it across the GCC. Pandur was developed against these core principles at once, ensuring that we weren't just creating a tasty treat, but a robust commercial product. Behind every pack of Pandur lies nearly half a century of trial, error, optimization, and passion. The ovens have been running for 45 years, but in many ways, we feel like we are just getting started.",
          ],
        },
      ],
    },
  ] satisfies BlogPost[],
  contactPage: {
    metadata: {
      title: "Contact",
      description:
        "Contact Pandur (Royal Quality Bakes LLC) in Khorfakkan, Sharjah, UAE for retail, distribution, and food service enquiries.",
    },
    eyebrow: "Contact",
    heading: "Let's grow together.",
    subheading:
      "Retail, distribution, food service or something else — tell us what you need.",
    detailsHeading: "Headquarters",
    secondaryPhone: "+971 567103008",
    secondaryPhoneHref: "tel:+971567103008",
    instagramHref: "https://www.instagram.com/pandurcookies/",
    facebookHref: "https://www.facebook.com/pandurcookies/",
    directMessageHeading: "Direct Message",
    directMessageBody:
      "Need a faster response? Our team is available on WhatsApp for business enquiries, franchising, and support.",
    directMessageButton: "CHAT ON WHATSAPP",
    directMessageText:
      "Hi Pandur, I would like to get in touch regarding a business enquiry.",
    workWithHeading: "We work with",
    workWithList: [
      "Supermarkets",
      "Hypermarkets",
      "Distributors",
      "Wholesalers",
      "Cafés",
      "Hotels",
      "Food Service",
    ],
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Royal Quality Bakes LLC",
    hoursLabel: "Office Hours",
    socialsHeading: "Connect",
    mapHeading: "Khorfakkan, Sharjah · UAE",
    mapCaption: "Baked and dispatched across all seven Emirates from Khorfakkan.",
    formHeading: "Send us a message.",
    formSubheading: "Fill out the form below and we’ll get back to you shortly.",
    formSubmitLabel: "Send Message",
  },
  footer: {
    navigationHeading: "Navigation",
    contactHeading: "Headquarters",
    socialHeading: "Connect",
    copyrightPrefix: "Pandur. All rights reserved.",
    locationBadge: "Khorfakkan, Sharjah · UAE",
  },
  notFound: {
    code: "404",
    heading: "This tin is empty.",
    description:
      "The page you are looking for may have moved. Head back to explore Pandur's four signature flavours.",
    homeLabel: "Back to Home",
    productsLabel: "View Products",
  },
  loading: {
    label: "Warming up the ovens...",
  },
} as const;
