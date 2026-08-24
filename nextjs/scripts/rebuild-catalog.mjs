import { writeFile } from "node:fs/promises";
import { products } from "../lib/data/products.ts";

const categoryOverrides = new Map([
  ["dinosaur-jigsaw-puzzles-in-a-box", ["puzzles", "Puzzles & Logic"]],
  ["design-your-own-railroad-floor-puzzle", ["puzzles", "Puzzles & Logic"]],
  ["giant-fire-truck-floor-puzzle-24-pieces", ["puzzles", "Puzzles & Logic"]],
  ["construction-jigsaw-puzzles-in-a-box", ["puzzles", "Puzzles & Logic"]],
  ["sea-life-chunky-puzzle", ["puzzles", "Puzzles & Logic"]],
  ["first-shapes-jumbo-knob-5-pieces", ["puzzles", "Puzzles & Logic"]],
  ["unicorn-chunky-puzzle", ["puzzles", "Puzzles & Logic"]],
  ["early-learning-puzzle-bundle", ["puzzles", "Puzzles & Logic"]],
  ["elephant-2-in-1-wooden-puzzle", ["puzzles", "Puzzles & Logic"]],
  ["old-macdonalds-farm-sound-puzzle", ["reading", "Reading & Language"]],
]);

const categoryNames = {
  stem: "STEM & Science Kits",
  building: "Building & Construction",
  arts: "Arts & Crafts",
  puzzles: "Puzzles & Logic",
  reading: "Reading & Language",
  sensory: "Sensory Play",
};

function createProduct({
  id,
  title,
  category,
  price,
  image,
  description,
  longDescription,
  ages,
  brand,
  materials,
  pieces,
  skills,
  tags,
}) {
  return {
    id,
    title,
    slug: id,
    description,
    longDescription,
    price,
    images: [image],
    category: categoryNames[category],
    categorySlug: category,
    tags,
    rating: 0,
    reviewCount: 0,
    variants: [
      {
        id: `${id}-v1`,
        title: "Default Title",
        price,
        available: true,
      },
    ],
    materials: [materials],
    specs: {
      Ages: ages,
      Brand: brand,
      Pieces: pieces,
      Skills: skills.join(", "),
    },
    shippingInfo: "Free shipping on orders over $50.",
    returnsInfo: "7-day returns.",
    reviews: [],
  };
}

const newProducts = [
  createProduct({
    id: "3d-puzzle-play-world-underwater",
    title: "3D Puzzle Play World - Underwater",
    category: "puzzles",
    price: 24.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle_3D-Puzzle-Play-World-Underwater-1307179001-1_1800x1800.jpg?v=1777053150",
    description: "Build a colorful underwater puzzle scene, then bring it to life with two wooden play figures.",
    longDescription:
      "A 36-piece puzzle that becomes a dimensional underwater play world. Two wooden figures extend the activity from puzzling into imaginative play.",
    ages: "4+ years",
    brand: "HABA",
    materials: "Cardboard and wood",
    pieces: "36 puzzle pieces and 2 wooden figures",
    skills: ["Problem solving", "Spatial reasoning", "Imaginative play"],
    tags: ["3D puzzle", "underwater", "wooden figures"],
  }),
  createProduct({
    id: "3d-puzzle-play-world-orchard",
    title: "3D Puzzle Play World - Orchard",
    category: "puzzles",
    price: 24.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle_3D-Puzzle-Play-World-Orchard-1307178001-1_1800x1800.jpg?v=1777053141",
    description: "Piece together a bright orchard scene and continue the story with two wooden figures.",
    longDescription:
      "This 40-piece orchard puzzle transforms into a dimensional play setting. The included wooden figures encourage storytelling after the puzzle is complete.",
    ages: "3+ years",
    brand: "HABA",
    materials: "Cardboard and wood",
    pieces: "40 puzzle pieces and 2 wooden figures",
    skills: ["Problem solving", "Visual matching", "Imaginative play"],
    tags: ["3D puzzle", "orchard", "wooden figures"],
  }),
  createProduct({
    id: "town-maze-magnetic-game",
    title: "Town Maze Magnetic Puzzle Game",
    category: "puzzles",
    price: 19.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/magnetic-game-town-maze-301056-1_1800x1800.jpg?v=1698434451",
    description: "Guide colorful balls through a busy town maze and match them to the right garages.",
    longDescription:
      "Children use the tethered magnetic wand to navigate balls through the town, practicing color matching, concentration, and fine-motor control.",
    ages: "2–5 years",
    brand: "HABA",
    materials: "Wood, plastic, and magnetic components",
    pieces: "1 enclosed magnetic maze with tethered wand",
    skills: ["Fine motor control", "Color matching", "Concentration"],
    tags: ["magnetic maze", "town", "travel play"],
  }),
  createProduct({
    id: "number-maze-magnetic-game",
    title: "Number Maze Magnetic Puzzle Game",
    category: "puzzles",
    price: 19.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/number-maze-magnetic-game-301473-1_1800x1800.jpg?v=1741538405",
    description: "Move colored balls through the magnetic maze while exploring early numbers and colors.",
    longDescription:
      "A tethered magnetic wand guides the enclosed balls to their destinations, combining hands-on maze play with early counting and color recognition.",
    ages: "2+ years",
    brand: "HABA",
    materials: "Wood, plastic, and magnetic components",
    pieces: "1 enclosed magnetic maze with tethered wand",
    skills: ["Counting", "Color recognition", "Fine motor control"],
    tags: ["magnetic maze", "numbers", "colors"],
  }),
  createProduct({
    id: "karuba-tile-laying-puzzle-game",
    title: "Karuba - Tile Laying Puzzle Game",
    category: "puzzles",
    price: 39.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-karuba-300932_1800x1800.jpg?v=1710969796",
    description: "Build connected jungle paths and race your explorers toward hidden temples and treasure.",
    longDescription:
      "Players arrange route tiles to guide adventurers across their island boards. Each placement rewards planning, spatial reasoning, and adaptable strategy.",
    ages: "8+ years",
    brand: "HABA",
    materials: "Cardboard and wood",
    pieces: "Tile-laying game for 2–4 players",
    skills: ["Strategic thinking", "Route planning", "Spatial reasoning"],
    tags: ["strategy game", "tile laying", "family game"],
  }),
  createProduct({
    id: "orchard-maze-magnetic-game",
    title: "Orchard Maze Magnetic Sorting Game",
    category: "puzzles",
    price: 19.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/orchard-maze-magnetic-sorting-game-306083-1_1800x1800.jpg?v=1729822348",
    description: "Sort and count colorful fruit through an orchard maze with a tethered magnetic wand.",
    longDescription:
      "Children guide enclosed fruit balls to the matching areas of the orchard, building fine-motor confidence alongside early sorting and counting skills.",
    ages: "2–5 years",
    brand: "HABA",
    materials: "Wood, plastic, and magnetic components",
    pieces: "1 enclosed magnetic sorting maze with wand",
    skills: ["Sorting", "Counting", "Fine motor control"],
    tags: ["magnetic maze", "orchard", "sorting"],
  }),
  createProduct({
    id: "animal-squares-arranging-game",
    title: "Animal Squares Arranging Game",
    category: "puzzles",
    price: 29.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-stacking-sorting-animal-squares-arranging-game-28746397024354_1800x1800.jpg?v=1698418919",
    description: "Match wooden animal tiles to illustrated challenges or invent colorful arrangements of your own.",
    longDescription:
      "Eighteen wooden tiles and double-sided challenge cards invite children to copy patterns, compare shapes, and experiment with open-ended arrangements.",
    ages: "2–4 years",
    brand: "HABA",
    materials: "Beech wood and cardboard",
    pieces: "18 wooden tiles, 12 double-sided cards, and 1 board",
    skills: ["Pattern matching", "Spatial reasoning", "Fine motor control"],
    tags: ["arranging game", "animals", "pattern play"],
  }),
  createProduct({
    id: "on-the-farm-arranging",
    title: "On the Farm Arranging Game",
    category: "puzzles",
    price: 24.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/on-the-farm-arranging-game-306488-1_1800x1800.jpg?v=1772085062",
    description: "Place chunky wooden farm pieces on illustrated boards to complete familiar rural scenes.",
    longDescription:
      "Three scene boards and easy-to-handle wooden pieces encourage toddlers to match, arrange, and tell simple farm stories through hands-on play.",
    ages: "18+ months",
    brand: "HABA",
    materials: "Beech wood and cardboard",
    pieces: "3 boards and 14 wooden pieces",
    skills: ["Matching", "Fine motor control", "Storytelling"],
    tags: ["arranging game", "farm", "toddler puzzle"],
  }),
  createProduct({
    id: "parrot-2-in-1-wooden-puzzle",
    title: "Parrot 2-in-1 Wooden Puzzle",
    category: "puzzles",
    price: 19.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle-parrot-2011453001-1_33fd0aba-f08d-47da-8d6a-608da74c76bc_1800x1800.jpg?v=1750687601",
    description: "Arrange double-sided wooden pieces to reveal two vibrant parrot puzzle designs.",
    longDescription:
      "Twenty-one double-sided wooden pieces offer two pictures to solve. An included poster supports visual matching and independent puzzle play.",
    ages: "4+ years",
    brand: "HABA",
    materials: "Wood and paper",
    pieces: "21 double-sided wooden pieces and poster",
    skills: ["Visual matching", "Spatial reasoning", "Problem solving"],
    tags: ["wooden puzzle", "parrot", "two-sided"],
  }),
  createProduct({
    id: "butterfly-2-in-1-wooden-puzzle",
    title: "Butterfly 2-in-1 Wooden Puzzle",
    category: "puzzles",
    price: 19.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzles-butterfly-2010075001-1_1800x1800.jpg?v=1750687579",
    description: "Build two colorful butterfly images with one set of double-sided wooden puzzle pieces.",
    longDescription:
      "Twenty double-sided wooden pieces create a different butterfly design on each side. The poster offers a helpful reference while children solve.",
    ages: "4+ years",
    brand: "HABA",
    materials: "Wood and paper",
    pieces: "20 double-sided wooden pieces and poster",
    skills: ["Visual matching", "Spatial reasoning", "Problem solving"],
    tags: ["wooden puzzle", "butterfly", "two-sided"],
  }),
  createProduct({
    id: "logical-master-builder-blocks",
    title: "Logical Master Builder Blocks",
    category: "stem",
    price: 29.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/logical-master-builder-blocks-306313-1_1800x1800.jpg?v=1698428893",
    description: "Recreate clever structures from two-angle challenge cards using colorful wooden blocks.",
    longDescription:
      "Children study two views of a structure and determine how the blocks fit together. The escalating challenges develop visualization and logical reasoning.",
    ages: "5+ years",
    brand: "HABA",
    materials: "Beech wood and cardboard",
    pieces: "26 wooden blocks, 16 double-sided cards, and template board",
    skills: ["Logic", "3D visualization", "Problem solving"],
    tags: ["logic challenge", "wooden blocks", "STEM"],
  }),
  createProduct({
    id: "large-starter-blocks-set",
    title: "Basic Building Blocks 60 Piece Large Starter Set",
    category: "building",
    price: 109.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/large-basic-building-blocks-60pc-1070-1_1800x1800.jpg?v=1709767172",
    description: "Build towers, towns, and open-ended structures with 60 solid beech wood blocks.",
    longDescription:
      "A generous set of untreated beech blocks in foundational shapes, sized for years of constructive play and packed with a fabric storage tote.",
    ages: "1+ years",
    brand: "HABA",
    materials: "Untreated beech wood and fabric",
    pieces: "60 wooden blocks and storage tote",
    skills: ["Construction", "Balance", "Creative thinking"],
    tags: ["building blocks", "beech wood", "open-ended"],
  }),
  createProduct({
    id: "basic-starter-set-blocks",
    title: "Basic Building Blocks 26 Piece Starter Set",
    category: "building",
    price: 69.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/basic-building-blocks-26pc-1071-1_1800x1800.jpg?v=1709857102",
    description: "Start a first block collection with 26 untreated beech shapes made for stacking and building.",
    longDescription:
      "Classic cubes, columns, bridges, and other foundational shapes give young builders a durable introduction to balance, structure, and imaginative construction.",
    ages: "1+ years",
    brand: "HABA",
    materials: "Untreated beech wood",
    pieces: "26 wooden blocks",
    skills: ["Construction", "Balance", "Fine motor control"],
    tags: ["building blocks", "starter set", "beech wood"],
  }),
  createProduct({
    id: "extra-large-starter-blocks-set",
    title: "Basic Building Blocks 102 Piece Extra Large Wooden Starter Set",
    category: "building",
    price: 149.99,
    image:
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/extra-large-basic-building-blocks-102pc-1077-1_1800x1800.jpg?v=1709767105",
    description: "Create expansive wooden worlds with 102 untreated beech blocks in versatile shapes.",
    longDescription:
      "This extra-large collection supports ambitious builds and collaborative play with a broad mix of durable, untreated beech wood forms.",
    ages: "1+ years",
    brand: "HABA",
    materials: "Untreated beech wood",
    pieces: "102 wooden blocks with storage",
    skills: ["Construction", "Spatial reasoning", "Collaboration"],
    tags: ["building blocks", "large set", "beech wood"],
  }),
  createProduct({
    id: "created-by-me-butterfly-magnets-wooden-craft-kit",
    title: "Created by Me! Wooden Butterfly Magnets Craft Kit",
    category: "arts",
    price: 10.99,
    image:
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_6d313116-52ac-4198-b078-35f194fbb32f.jpg?v=1718817849",
    description: "Paint and decorate four wooden butterfly magnets with gems and glitter glue.",
    longDescription:
      "A ready-to-create craft kit with wooden butterfly magnets, paint, a brush, gem stickers, and glitter glue for personalized keepsakes.",
    ages: "4+ years",
    brand: "Melissa & Doug",
    materials: "Wood, paint, plastic gems, and glue",
    pieces: "4 magnets, 4 paint pots, brush, 12 gem stickers, and glitter glue",
    skills: ["Creative expression", "Fine motor control", "Color exploration"],
    tags: ["craft kit", "butterflies", "magnets"],
  }),
  createProduct({
    id: "rainbow-stamp-pad",
    title: "Rainbow Stamp Pad",
    category: "arts",
    price: 9.99,
    image:
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/Rainbow-Stamp-Pad-001637-1-Packaging-Photo.jpg?v=1664906255",
    description: "Add six bright, washable ink colors to stamping, card-making, and paper crafts.",
    longDescription:
      "A compact six-color stamp pad that gives children an easy way to layer color into art projects and imaginative stamping activities.",
    ages: "4+ years",
    brand: "Melissa & Doug",
    materials: "Washable ink and plastic",
    pieces: "1 six-color stamp pad",
    skills: ["Color exploration", "Creative expression", "Fine motor control"],
    tags: ["stamp pad", "washable ink", "rainbow"],
  }),
  createProduct({
    id: "wooden-stamp-set-dinosaurs",
    title: "Wooden Stamp Set - Dinosaurs",
    category: "arts",
    price: 17.99,
    image:
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2023-11-16_60a904a2-639e-4032-b7f8-4179a445bfb6.jpg?v=1700170448",
    description: "Create prehistoric scenes with wooden dinosaur stamps, colored pencils, and a two-color ink pad.",
    longDescription:
      "Eight dinosaur stamps, pencils, and an ink pad store together in a wooden box, ready for storytelling through pictures and repeatable art play.",
    ages: "4+ years",
    brand: "Melissa & Doug",
    materials: "Wood, rubber, ink, and colored pencil",
    pieces: "8 stamps, 2-color ink pad, 5 pencils, and storage box",
    skills: ["Storytelling", "Creative expression", "Fine motor control"],
    tags: ["stamp set", "dinosaurs", "wooden storage"],
  }),
  createProduct({
    id: "wooden-favorite-things-stamp-set",
    title: "Wooden Favorite Things Stamp Set",
    category: "arts",
    price: 24.99,
    image:
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/Wooden-Favorite-Things-Stamp-Set-009362-1-Pieces-Out.jpg?v=1664911926",
    description: "Mix and match 26 wooden stamps to illustrate stories, cards, and colorful scenes.",
    longDescription:
      "A broad stamp collection with a washable four-color pad and colored pencils, organized in a wooden box for creative projects and storytelling.",
    ages: "4+ years",
    brand: "Melissa & Doug",
    materials: "Wood, rubber, washable ink, and colored pencil",
    pieces: "26 stamps, 5 pencils, 4-color stamp pad, and storage box",
    skills: ["Storytelling", "Creative expression", "Vocabulary"],
    tags: ["stamp set", "washable ink", "wooden storage"],
  }),
  createProduct({
    id: "created-by-me-shape-model-mold-modeling-dough-kit",
    title: "Created by Me! Shape, Model & Mold Modeling Dough Kit",
    category: "arts",
    price: 26.99,
    image:
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_1be0b52e-52de-4858-98c7-7273fdae4083.jpg?v=1718813613",
    description: "Roll, stamp, and shape colorful modeling dough with patterned wooden tools.",
    longDescription:
      "Four tubs of modeling dough pair with stamping cubes, rolling pins, and a patterned wheel for tactile art-making and open-ended shape exploration.",
    ages: "3+ years",
    brand: "Melissa & Doug",
    materials: "Modeling dough, wood, and plastic",
    pieces: "4 dough tubs, 5 stamping cubes, 3 rolling pins, and patterned wheel",
    skills: ["Fine motor control", "Shape recognition", "Creative expression"],
    tags: ["modeling dough", "shape tools", "tactile art"],
  }),
  createProduct({
    id: "decorate-your-own-wooden-plane",
    title: "Decorate-Your-Own Wooden Plane",
    category: "arts",
    price: 10.99,
    image:
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/DYO-Airplane-009518-1-Packaging-Photo.jpg?v=1664894208",
    description: "Paint and personalize a rolling wooden airplane with colorful stickers.",
    longDescription:
      "This compact wooden plane craft includes paint, a brush, glue, wheels, and stickers so children can decorate a vehicle made for display and gentle play.",
    ages: "4+ years",
    brand: "Melissa & Doug",
    materials: "Wood, paint, plastic, paper, and glue",
    pieces: "4-inch plane, wheels, axle, paint, brush, glue, and 47 stickers",
    skills: ["Creative expression", "Fine motor control", "Planning"],
    tags: ["wooden craft", "airplane", "decorate your own"],
  }),
];

const normalizedExisting = products.map((product) => {
  const categoryOverride = categoryOverrides.get(product.id);
  return {
    ...product,
    ...(categoryOverride
      ? {
          category: categoryOverride[1],
          categorySlug: categoryOverride[0],
        }
      : {}),
    rating: 0,
    reviewCount: 0,
    shippingInfo: "Free shipping on orders over $50.",
    returnsInfo: "7-day returns.",
    reviews: [],
  };
});

const existingIds = new Set(normalizedExisting.map((product) => product.id));
const rebuiltProducts = [
  ...normalizedExisting,
  ...newProducts.filter((product) => !existingIds.has(product.id)),
];

const duplicateValues = (values) => {
  const seen = new Set();
  return [...new Set(values.filter((value) => seen.size === seen.add(value).size))];
};

const duplicateIds = duplicateValues(rebuiltProducts.map((product) => product.id));
const duplicateSlugs = duplicateValues(rebuiltProducts.map((product) => product.slug));
const allImages = rebuiltProducts.flatMap((product) => product.images);
const duplicateImages = duplicateValues(allImages);
const invalidImages = rebuiltProducts
  .filter((product) =>
    product.images.some((image) => !image.startsWith("https://cdn.shopify.com/")),
  )
  .map((product) => product.id);

if (duplicateIds.length || duplicateSlugs.length || duplicateImages.length || invalidImages.length) {
  throw new Error(
    JSON.stringify(
      { duplicateIds, duplicateSlugs, duplicateImages, invalidImages },
      null,
      2,
    ),
  );
}

const source = `export interface ProductVariant { id: string; title: string; price: number; available: boolean; }
export interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }
export interface Product { id: string; title: string; slug: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; }

export const products: Product[] = ${JSON.stringify(rebuiltProducts, null, 2)};

export const allProducts = products;
`;

const outputPath = new URL("../lib/data/products.ts", import.meta.url);
await writeFile(outputPath, source, "utf8");

const categoryCounts = rebuiltProducts.reduce((counts, product) => {
  counts[product.category] = (counts[product.category] ?? 0) + 1;
  return counts;
}, {});

console.log(
  JSON.stringify(
    {
      total: rebuiltProducts.length,
      added: rebuiltProducts.length - normalizedExisting.length,
      categoryCounts,
    },
    null,
    2,
  ),
);
