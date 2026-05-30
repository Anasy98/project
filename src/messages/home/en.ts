const messages = {
  // ── Hero ──
  heroEyebrow: "Elevated essentials · SS26",
  heroTitleTop: "OFFSIDE",
  heroTitleBottom: "FRIENDS",
  heroLede:
    "Quiet, considered staples for off the pitch. Premium cotton, sharp cuts, and nothing you'll want to take off — made with friends, for friends.",
  heroShop: "Shop the collection",
  heroLookbook: "View lookbook",
  heroImageLabel: "No.1 / SS26",
  heroImageCaption: "The Off-Season Edit",
  heroScroll: "Scroll",

  // ── Marquee strip ──
  marquee: "ELEVATED ESSENTIALS — OFF-SEASON — MADE WITH FRIENDS — SS26 —",

  // ── Manifesto ──
  manifestoKicker: "The idea",
  manifestoTitle: "Clothes for off the pitch.",
  manifestoBody:
    "Offside Friends makes premium basics with a quiet nod to football culture. Heavyweight cotton, honest construction, and a fit that earns its place in your rotation — on matchday and every day after.",
  manifestoLink: "Read our story",

  // ── Lookbook ──
  lookbookKicker: "SS26 Lookbook",
  lookbookTitle: "The Off-Season Edit",
  lookbookBody:
    "Eight pieces, one palette. Built to layer, made to last, designed to disappear into your favourite outfits.",
  lookbookCta: "See the full lookbook",
  look1Title: "The Heavyweight Tee",
  look1Meta: "240gsm organic cotton",
  look2Title: "Essential Hoodie",
  look2Meta: "Brushed-back fleece",
  look3Title: "The Touchline Jacket",
  look3Meta: "Water-repellent shell",
  look4Title: "Friends Crewneck",
  look4Meta: "Boxy, mid-weight",
  look5Title: "Matchday Cap",
  look5Meta: "Unstructured six-panel",

  // ── Featured products ──
  shopKicker: "Featured",
  shopTitle: "Pieces to live in.",
  shopBody: "Our most-worn essentials, restocked and ready.",
  shopCta: "Shop all",
  badgeNew: "New",
  product1Name: "The Heavyweight Tee",
  product1Category: "T-Shirt",
  product1Price: "€45",
  product2Name: "Essential Hoodie",
  product2Category: "Hoodie",
  product2Price: "€95",
  product3Name: "Friends Crewneck",
  product3Category: "Crewneck",
  product3Price: "€85",
  product4Name: "Matchday Cap",
  product4Category: "Headwear",
  product4Price: "€35",

  // ── Brand values ──
  valuesKicker: "Why Offside Friends",
  value1Title: "Organic cotton",
  value1Body: "GOTS-certified, heavyweight, and built to outlast the season.",
  value2Title: "Small batches",
  value2Body: "Made in considered runs — no overproduction, no leftovers.",
  value3Title: "Carbon-neutral delivery",
  value3Body: "Every order ships plastic-free and climate-balanced.",
  value4Title: "Wear-tested by friends",
  value4Body: "Every piece is worn-in by the team before it reaches you.",

  // ── Final CTA / newsletter ──
  ctaKicker: "Join the squad",
  ctaTitle: "First dibs on every drop.",
  ctaTitleAccent: "No offside calls.",
  ctaBody:
    "Sign up for early access to releases, members-only fits, and the occasional matchday surprise.",
  ctaButton: "Get early access",
  ctaContact: "Contact us",
  ctaNote: "Offside Friends · Est. 2026",
} as const;

export default messages;
export type HomeMessages = Record<keyof typeof messages, string>;
