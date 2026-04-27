const messages = {
  // Hero
  heroTagline: "Exclusive Kinza soda · Made for Denmark",
  heroTitle: "KINZA",
  heroDescription:
    "Eight bright, unmistakable flavors in 250 ml cans. Delivered fresh to businesses across Denmark.",
  heroGetStarted: "Order now",
  heroSeeFeatures: "Taste the lineup",
  heroScroll: "Scroll to taste",

  // Intro banner strip
  introBanner:
    "FRESH FLAVORS  ·  ALL OF DENMARK  ·  250 ML CANS  ·  CASES OF 30  ·  KINZA SODA",

  // Flavor rail
  flavorRailLabel: "Our flavors",
  flavorTag30Pack: "30 per case",

  // Stats
  statsKicker: "What you get",
  statsTitle: "A case of Kinza — from first sip to the last.",
  statsSubtitle:
    "Eight distinct flavors, beautifully clean, delivered as one easy order to your office, canteen, or warehouse.",
  statFlavors: "Flavors to pick from",
  statVolume: "Per can",
  statPerCase: "Cans per case",
  statPrice: "Per case, flat",

  // Final CTA
  ctaKicker: "Ready to taste the difference",
  ctaTitle: "Fresh flavors,",
  ctaTitleFaded: "delivered to you.",
  ctaDescription:
    "Order full cases straight to your business — or write to us and we’ll mix the right lineup for your team.",
  ctaButton: "See the flavors",
  ctaContact: "Contact us",
  ctaFooterNote: "Kinza Danmark · CVR 45609170",
} as const;

export default messages;
export type HomeMessages = Record<keyof typeof messages, string>;
