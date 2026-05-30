const messages = {
  // Products listing page
  metaTitle: "Shop — Offside Friends",
  metaDescription:
    "Shop the Offside Friends collection — heavyweight organic-cotton tees, hoodies, crewnecks, caps and accessories. Elevated essentials for off the pitch.",
  pageTitle: "Shop.",
  pageSubtitle: "Elevated essentials, made in small batches. Built to live in.",
  noProductsTitle: "No products yet",
  noProductsDescription: "Check back soon — the next drop lands shortly.",
  backToHome: "Back to Home",

  // Product labels
  featured: "Featured",
  selectOptions: "Select size",
  details: "Details",
  free: "Free",
  from: "From",

  // Product detail page
  productNotFoundTitle: "Product Not Found | Offside Friends",
  backToProducts: "All products",
  detailsHeading: "Details",
  browseMore: "Browse more products",
  needHelp: "Need help with sizing?",

  // Product category labels
  categoryTshirts: "T-Shirts",
  categorySweats: "Sweats",
  categoryOuterwear: "Outerwear",
  categoryHeadwear: "Headwear",
  categoryAccessories: "Accessories",

  // Product detail UI
  selectTier: "Select size",
  soldOut: "Sold out",
  oneTime: "incl. VAT",
  inStock: "In stock",
  outOfStock: "Out of stock",
  quantity: "Quantity",
  decreaseQuantity: "Decrease quantity",
  increaseQuantity: "Increase quantity",
  addedToCart: "Added to bag!",
  addToCart: "Add to bag",
  added: "Added!",
  whatsIncluded: "Good to know",
  lifetimeAccess: "Free shipping over €75",
  moneyBackGuarantee: "Free 30-day returns",
  prioritySupport: "Ships carbon-neutral",

  // Filters & Sorting
  searchPlaceholder: "Search the collection...",
  allCategories: "All",
  sortNewest: "Newest",
  sortPriceAsc: "Price: Low to High",
  sortPriceDesc: "Price: High to Low",
  sortNameAsc: "Name: A to Z",
  noResults: "No products match your filters",
  noResultsDescription: "Try adjusting your search or category filters.",
  clearFilters: "Clear Filters",
} as const;

export default messages;
export type ProductsMessages = Record<keyof typeof messages, string>;
