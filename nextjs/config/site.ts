export const siteConfig = {
  name: "Sprout",
  tagline: "Educational Toys & Learning Kits",
  description: "Browse hands-on learning toys across STEM, building, arts, puzzles, reading, and sensory play.",
  url: "https://vinhtrade.com",
  business: {
    legalName: "VINH TRADE LLC",
    supportEmail: "support@vinhtrade.com",
    mailingAddress: {
      street: "406 South Jordan Pkwy Suite 338",
      city: "South Jordan",
      state: "UT",
      postalCode: "84095",
      country: "United States",
    },
  },
  shipping: {
    freeThreshold: 50,
    standardRate: 7.95,
    destinationName: "United States",
  },
  policies: {
    returnWindowDays: 7,
    refundProcessingBusinessDays: 10,
    restockingFee: 0,
    revisionDate: "July 23, 2026",
  },
};

export const categories = [
  { id: "stem", slug: "stem", name: "STEM & Science Kits", description: "Hands-on science, coding, and engineering kits for curious minds" },
  { id: "building", slug: "building", name: "Building & Construction", description: "Blocks, tracks, and building sets that spark engineering thinking" },
  { id: "arts", slug: "arts", name: "Arts & Crafts", description: "Creative kits for painting, beading, stamping, and making" },
  { id: "puzzles", slug: "puzzles", name: "Puzzles & Logic", description: "Jigsaw, logic, and problem-solving puzzles for every age" },
  { id: "reading", slug: "reading", name: "Reading & Language", description: "Alphabet, phonics, and storytelling tools for early literacy" },
  { id: "sensory", slug: "sensory", name: "Sensory & Motor Skills", description: "Texture, sound, and movement toys for developing hands and minds" },
];

export const navLinks = [
  { label: "STEM", href: "/shop?cat=stem", mega: false },
  { label: "Building", href: "/shop?cat=building", mega: false },
  { label: "Arts", href: "/shop?cat=arts", mega: false },
  { label: "Puzzles", href: "/shop?cat=puzzles", mega: false },
  { label: "Reading", href: "/shop?cat=reading", mega: false },
  { label: "Sensory", href: "/shop?cat=sensory", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];
