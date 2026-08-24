export interface ProductVariant { id: string; title: string; price: number; available: boolean; }
export interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }
export interface Product { id: string; title: string; slug: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; }

export const products: Product[] = [
  {
    "id": "sticker-wow-activity-pad-set-dinosaur",
    "title": "Sticker WOW!™ Activity Pad & Sticker Stamper  - Dinosaur",
    "slug": "sticker-wow-activity-pad-set-dinosaur",
    "description": "Melissa &amp; Doug Sticker WOW!™ is a whole new way to play with stickers! Let the adorable, collectible Olive the Dinosaur stamp, stamp, stamp its way through 24 pages of fun-filled, prehistoric-them",
    "longDescription": "Melissa &amp; Doug Sticker WOW!™ is a whole new way to play with stickers! Let the adorable, collectible Olive the Dinosaur stamp, stamp, stamp its way through 24 pages of fun-filled, prehistoric-themed counting, matching, and search-and-find activities. The refillable sticker stamper comes pre-loaded with a sticker stack of 300 assorted stickers – with 100 unique designs in every stack, each sticker is a surprise! Themed refill packs are sold separately and are compatible with any Sticker WOW!™",
    "price": 12.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/73cf5a9d81b9dd1ad5df0fc24912c19630cf3c11.jpg?v=1740414601",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/42572169192ec1d7ad3f33f90a257e49e98e05bd_97bb1a3c-3004-48b7-8ae2-a46857ef1f18.jpg?v=1740414601",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4f688527cd4f7d134b53ad89ddc10127c88eee28.jpg?v=1740414601",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d5bc26fb76e2aabcfe36a0b6854df5e6a7dcfd8e.jpg?v=1740414601",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/00d20bb365bbd640b9585e2a334c3bd594a4e320_09559dd2-a59c-4502-b167-a859ed614e43.jpg?v=1740414601"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "back to school 2025",
      "Collection: Arts & Crafts",
      "customType: Stickers & Sticker Books",
      "Easter Gift Guide",
      "employee_discount"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-activity-pad-set-dinosaur-v1",
        "title": "Default Title",
        "price": 12.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-mini-activity-pad-and-refill-stickers-4-pack",
    "title": "Sticker WOW!™ Mini Activity Pad and Refill Stickers 4-Pack (Dinosaur, Pets, Favorite Things, Surprise Pack 1) - Stamper Not Included",
    "slug": "sticker-wow-mini-activity-pad-and-refill-stickers-4-pack",
    "description": "The Melissa &amp; Doug Sticker WOW! Refill 4-Pack keeps the creativity going with four themed mini activity pads and 800 total surprise stickers (stamper not included). With so many stickers in one co",
    "longDescription": "The Melissa &amp; Doug Sticker WOW! Refill 4-Pack keeps the creativity going with four themed mini activity pads and 800 total surprise stickers (stamper not included). With so many stickers in one convenient stack, this refill provides a huge amount of play potential at a great value. Simply drop a sticker stack into any Sticker WOW!™ stamper to stamp and decorate with dinosaurs, pets, and more, offering endless hours of mess-free, screen-free fun.",
    "price": 21.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-17_ce953286-3705-49cb-8198-4b1918a0341c.jpg?v=1718652014",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/72140ce0aacc54dacf8e0a1e891242614aa519ed.jpg?v=1718652017",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d720b2656dc3da474a7156932d566b39a5c1f117.jpg?v=1718652021",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/dacdca5802cbd76677ff09b8c0dead7941266717.jpg?v=1718652024",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4be113cb8ebcee88a6edf807deb2d55b41dfe022.jpg?v=1718652027"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Arts & Crafts",
      "Collection: Arts & Crafts",
      "customType: Craft & Stamp Kits",
      "customType: Stickers & Sticker Books"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-mini-activity-pad-and-refill-stickers-4-pack-v1",
        "title": "Default Title",
        "price": 21.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "princess-role-play-costume-set",
    "title": "Princess Costume Role Play Set",
    "slug": "princess-role-play-costume-set",
    "description": "Little ones can imagine all kinds of adventures in an enchanted world with this Princess Role Play costume set. Your little princess can enjoy hours of pretend play when she's dressed up in this pink",
    "longDescription": "Little ones can imagine all kinds of adventures in an enchanted world with this Princess Role Play costume set. Your little princess can enjoy hours of pretend play when she's dressed up in this pink satiny gown with ruffles and regal details. The three-piece dress-up set also includes a silvery crown and wand -- both with pretend jewels -- that complete the royal ensemble. The detail-oriented Princess costume is made of top-quality materials and is built to last. It was created by the input fro",
    "price": 41.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_f2ce73e6-1b69-4b5b-9914-d13e721cd318.jpg?v=1718820829",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/bfb631b5cde7f24e09f7a82d5fb00546731dc1ad.jpg?v=1718820831",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/eeffd49e7d77bca0f02cdd8c6300c4c1b319cf63.jpg?v=1718820835",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/66214777ff54963afbfe0d9254eac7608d057f5a.jpg?v=1718820838",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/260f04f7957a43781367d0623dbf0073686533ed.jpg?v=1718820841"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Pretend Play",
      "Collection: Amazon Exclusive",
      "Collection: Pretend Play",
      "customType: Dress Up"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "princess-role-play-costume-set-v1",
        "title": "Default Title",
        "price": 41.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "dinosaur-jigsaw-puzzles-in-a-box",
    "title": "Wooden Jigsaw Puzzles in a Box - Dinosaurs",
    "slug": "dinosaur-jigsaw-puzzles-in-a-box",
    "description": "Dino fans--this prehistoric bundle is for you! Take a trip back in time with the 4-in-1 Puzzles in a Box set, dig deeper with a 24-piece wooden jigsaw, or take on the king of the dinosaurs in a giant",
    "longDescription": "Dino fans--this prehistoric bundle is for you! Take a trip back in time with the 4-in-1 Puzzles in a Box set, dig deeper with a 24-piece wooden jigsaw, or take on the king of the dinosaurs in a giant T-rex floor puzzle. You can record your findings or have a pretend fossil hunt with a cool set of dinosaur stencils, too! This product is certified by the Forest Stewardship Council. FSC certification ensures that products come from responsibly managed forests that provide environmental, social, and",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/0677912d2d4cdde09fd55232024802d2649b1257.jpg?v=1700169949",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/a99b42626a5480738923c1fb057ce336f6389b84.jpg?v=1700169951",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e3a0cdae9873e2ab16aa44c83e7d43c4f3a30d30.jpg?v=1707856874",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/cf6c9c2d93e9f4b6da4e97024196acb4ca50539e.jpg?v=1707856874",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/bc5c8601458cdd7307888316b41c0c366a7066ac.jpg?v=1707856874"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Puzzles",
      "Collection: Puzzles",
      "Collection: Top Item",
      "customType: Animal & Nature Puzzles"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "dinosaur-jigsaw-puzzles-in-a-box-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "lets-explore-campfire-smores-play-set",
    "title": "Let's Explore Campfire S'Mores Play Set",
    "slug": "lets-explore-campfire-smores-play-set",
    "description": "The Melissa &amp; Doug Let's Explore™ Campfire S'Mores Play Set is a complete 23-piece adventure that lets kids build a \"crackling\" fire and toast their own pretend marshmallows. This award-winning se",
    "longDescription": "The Melissa &amp; Doug Let's Explore™ Campfire S'Mores Play Set is a complete 23-piece adventure that lets kids build a \"crackling\" fire and toast their own pretend marshmallows. This award-winning set includes everything for an imaginative campsite experience, encouraging hands-on, screen-free play that sparks curiosity and confidence.",
    "price": 37.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_63643cf5-2883-4329-857d-1c6767934606.jpg?v=1718822565",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/277d1c69ed36aaa66d402180d422d4cc088cc775.jpg?v=1718822569",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9b9eae18f63761ed9f64feb7435e9dc3c5e61e21.jpg?v=1718822572",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d42976ece8795d5d61f761ac57700388ba35e7f0.jpg?v=1718822575",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/c583ad5e02a822ca539a82a6163fd55d5725de3d.jpg?v=1718822578"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Pretend Play",
      "Collection: Pretend Play",
      "Collection: Top Item",
      "customType: Play Food & Play Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lets-explore-campfire-smores-play-set-v1",
        "title": "Default Title",
        "price": 37.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "game-meets-puzzle-crazy-copter",
    "title": "Game Meets Puzzle – Crazy Copter",
    "slug": "game-meets-puzzle-crazy-copter",
    "description": "Join Mr. Wacky and his team of clever mice as they attempt to build the zany Crazy Copter in their topsy-turvy workshop! In this inventive Game Meets Puzzle – Crazy Copter game of memory and foresight",
    "longDescription": "Join Mr. Wacky and his team of clever mice as they attempt to build the zany Crazy Copter in their topsy-turvy workshop! In this inventive Game Meets Puzzle – Crazy Copter game of memory and foresight, players piece together puzzles and strategically move their mice around the board. The double-sided board and two included puzzles offer varied levels of play, making it perfect for both younger and more experienced game fans. A clever twist on classic puzzle play that sharpens observation and spa",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Crazy-Copter_2012215002-1.jpg?v=1777053048",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Crazy-Copter_2012215002-2_e750ea19-8382-438d-b6cd-5cee83913c61.jpg?v=1777053048",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Crazy-Copter_2012215002-3_928b70b8-f45e-4584-b500-2656f67d8ede.jpg?v=1777053048",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Crazy-Copter_2012215002-4_1a8e7db7-7e43-4edc-85bf-b1542d73fcb1.jpg?v=1777053048",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Crazy-Copter_2012215002-5_9f6f8734-811a-4374-b585-7e84bdd22317.jpg?v=1777053048"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +",
      "8+ years LH",
      "Cognitive Skills"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "game-meets-puzzle-crazy-copter-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "kullerbu-colorful-curves-build-grow-ball-track-set",
    "title": "Kullerbu Colorful Curves - Build & Grow Ball Track Set",
    "slug": "kullerbu-colorful-curves-build-grow-ball-track-set",
    "description": "Designed to grow as your child grows, this 39-piece Kullerbü ball track set features looping curves, speedy ramps, and rolling balls all ready to spark endless exploration and fun.\nPerfect for ages 2",
    "longDescription": "Designed to grow as your child grows, this 39-piece Kullerbü ball track set features looping curves, speedy ramps, and rolling balls all ready to spark endless exploration and fun.\nPerfect for ages 2 and up, this STEM-focused toy helps children develop fine motor skills, spatial awareness, and problem-solving abilities with every build. Thanks to the secure click-together system, kids can enjoy frustration-free assembly. Whether it’s racing marbles or triggering a domino chain reaction, this set",
    "price": 79.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/kullerbu-colorful-curves-22012252001-1_9166ead6-a2aa-4653-a2f0-8154e8fd8fff.jpg?v=1761772576",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/kullerbu-colorful-curves-22012252001-ls.jpg?v=1771444411",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/kullerbu-colorful-curves-22012252001-4.jpg?v=1765485594",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/kullerbu-colorful-curves-22012252001-2.jpg?v=1765485594",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/kullerbu-colorful-curves-22012252001-5.jpg?v=1765485594"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "kullerbu-colorful-curves-build-grow-ball-track-set-v1",
        "title": "Default Title",
        "price": 79.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "lost-world-dinosaur-railway-set",
    "title": "Lost World Dinosaur Railway Set",
    "slug": "lost-world-dinosaur-railway-set",
    "description": "Embark on a prehistoric journey with the Lost World Dinosaur Railway Set by Mentari Toys, a hands-on, open-ended play experience that inspires curiosity and storytelling. As kids build tracks and navi",
    "longDescription": "Embark on a prehistoric journey with the Lost World Dinosaur Railway Set by Mentari Toys, a hands-on, open-ended play experience that inspires curiosity and storytelling. As kids build tracks and navigate through Jurassic landscapes, they’ll develop critical thinking, sequencing, and motor skills, all while having fun. Compatible with most major train brands, this wooden set offers seamless integration into any playroom setting.\nWhy You'll Love This Dinosaur Train Track Toy:\n\n\nDinosaur Discovery",
    "price": 94.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/MT7704-lost-world-dinosaur-railway-set-1.jpg?v=1753208075",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/MT7704-lost-world-dinosaur-railway-set-ls1.jpg?v=1753208180",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/MT7704-lost-world-dinosaur-railway-set-ls2.jpg?v=1753208180",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/MT7704-lost-world-dinosaur-railway-set-ls3.jpg?v=1753208180",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/MT7704-lost-world-dinosaur-railway-set-ls4.jpg?v=1753208180"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lost-world-dinosaur-railway-set-v1",
        "title": "Default Title",
        "price": 94.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "teetering-towers-wooden-blocks",
    "title": "Teetering Towers Wooden Blocks",
    "slug": "teetering-towers-wooden-blocks",
    "description": "Don’t let the teetering towers roll away! With this tricky 3D arranging game set, building enthusiasts will have their work cut out for them as they create wobbly structures using colorful balls and w",
    "longDescription": "Don’t let the teetering towers roll away! With this tricky 3D arranging game set, building enthusiasts will have their work cut out for them as they create wobbly structures using colorful balls and wedges or match the included template cards for even more challenges.\nLuckily, the wooden wedges have some grip to hold and give the round shapes stability allowing innovative creations that test balance. A great complement to our other 3D arranging game set, Crooked Towers Wooden Blocks, this set of",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/teetering-towers-306793-1.jpg?v=1698433440",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/teetering-towers-306793-ls1.jpg?v=1698433444",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/teetering-towers-306793-4.jpg?v=1698433448",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/teetering-towers-306793-2.jpg?v=1698433453",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/teetering-towers-306793-3.jpg?v=1698433457"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "50offNov25"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "teetering-towers-wooden-blocks-v1",
        "title": "Default Title",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-deluxe-set-dinosaur",
    "title": "Sticker WOW!™ Activity Pad & Sticker Stamper Value Pack - Dinosaur",
    "slug": "sticker-wow-deluxe-set-dinosaur",
    "description": "Melissa &amp; Doug Sticker WOW!™ is a whole new way to play with stickers! With this two-pack, the adorable, collectible Figgy the T-Rex and Marigold the Triceratops can stamp, stamp, stamp their way",
    "longDescription": "Melissa &amp; Doug Sticker WOW!™ is a whole new way to play with stickers! With this two-pack, the adorable, collectible Figgy the T-Rex and Marigold the Triceratops can stamp, stamp, stamp their way through 48 pages of prehistoric-themed counting, matching, and search-and-find activities. The refillable sticker stampers come pre-loaded with sticker stacks of 300 assorted stickers &amp; an additional 300 bonus stickers (900 total stickers!) Stickers are not reusable, but are easy to remove if ne",
    "price": 26.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/a9aa9e2bc51c4e8c42fb6d8e3b94734b896711e8.jpg?v=1772470875",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9c7b8ee0431c739c512c2309192e7561f5182110.jpg?v=1772470875",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/7a39553e4afe0b66edc9f69d5da898ae317bb150.jpg?v=1772470875",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/6e19b97dbfd73935e8721309b96d0c0456862f78.jpg?v=1772470875",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2980871d65cfa25bbb933f6c28f5fb96fa9a8000.jpg?v=1772470875"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-deluxe-set-dinosaur-v1",
        "title": "Default Title",
        "price": 26.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "lets-explore-binoculars-compass-play-set",
    "title": "Let’s Explore Binoculars & Compass Play Set",
    "slug": "lets-explore-binoculars-compass-play-set",
    "description": "Discover the thrill of exploring the natural world up close with the Melissa &amp; Doug Let’s Explore™ Binoculars &amp; Compass Play Set! Be on the lookout for birds, bugs, and everything in between w",
    "longDescription": "Discover the thrill of exploring the natural world up close with the Melissa &amp; Doug Let’s Explore™ Binoculars &amp; Compass Play Set! Be on the lookout for birds, bugs, and everything in between with the play binoculars that feature soft, comfortable eye pieces and a handy strap with adjustable self-stick closure. Follow the reusable field guide activity card and learn to navigate with the built-in compass. Binoculars and collectible medallion--everything kids three and older need to focus o",
    "price": 13.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_307cb85f-fd3c-4d94-a88f-725e87042c0a.jpg?v=1718812734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/270fe08f35dc5e54eb93b2d407e57eb3be5bc34a.jpg?v=1718812737",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/675a0e7d50bdbc235150e69cd24f6c44139bfa62.jpg?v=1718812740",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/85726758a29ca4a8ac67895b4a7f764d8df68c58.jpg?v=1718812743",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/aa9bbb53b7c9014bee6e632e84c8e5cba2b4256f.jpg?v=1718812747"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Pretend Play",
      "Collection: Core Item",
      "Collection: Pretend Play",
      "customType: Play Food & Play Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lets-explore-binoculars-compass-play-set-v1",
        "title": "Default Title",
        "price": 13.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sushi-slicing-play-set-wooden-play-food",
    "title": "Wooden Sushi Slicing Play Set",
    "slug": "sushi-slicing-play-set-wooden-play-food",
    "description": "Who's ready for some sushi? This elegant 24-piece wooden sushi set is ready for playtime. The pretend sushi-making set is displayed beautifully in an organized, bright red storage box, and looks like",
    "longDescription": "Who's ready for some sushi? This elegant 24-piece wooden sushi set is ready for playtime. The pretend sushi-making set is displayed beautifully in an organized, bright red storage box, and looks like the real thing! It includes sliceable wooden sushi rolls, shrimp, tuna, egg, roe toppings, and rice, and even little squares of pretend ginger and wasabi. Kids can imagine being a sushi chef as they slice the rolls using the pretend wooden cleaver. Self-stick tabs on the sushi rolls make realistic c",
    "price": 30.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_ce3ccf3e-ef64-4aee-9dfa-fb5835152396.jpg?v=1718820642",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5c25041671a92cf87d4dbe99b83bd33a625804fb.jpg?v=1718820645",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5b902cf9195b352352af4532bc0f86198bc2795a.jpg?v=1718820648",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f79e4f7a26e2e98d057be24aeb34f749da2d4d2e.jpg?v=1718820651",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/eeec52b75c71a8e4dc42f9fd03a637e0fdc130d0.jpg?v=1718820654"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Pretend Play",
      "Collection: Amazon Exclusive",
      "Collection: Pretend Play",
      "customType: Play Food & Play Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sushi-slicing-play-set-wooden-play-food-v1",
        "title": "Default Title",
        "price": 30.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "abby-emma-magnetic-dress-up-set",
    "title": "Abby & Emma Magnetic Pretend Play",
    "slug": "abby-emma-magnetic-dress-up-set",
    "description": "This magnetic dress-up dolls play set makes kids the stylists! This wooden play set includes two doll figures and 56 pieces of magnetic clothing that fit onto either one. Mix and match hundreds of pos",
    "longDescription": "This magnetic dress-up dolls play set makes kids the stylists! This wooden play set includes two doll figures and 56 pieces of magnetic clothing that fit onto either one. Mix and match hundreds of possible doll outfits, then rearrange the pieces to change them again and again. Each magnetic fashion doll comes with a wooden stand for display and pretend play. The complete fashion play set fits in a sturdy wooden storage tray that keeps everything in its place! This magnetic dress-up set provides",
    "price": 22.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_e2c19a88-a6dc-424a-991a-bcd2db938331.jpg?v=1718817138",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/c46b6192c901ab1bc9b7abbbbaaebf749d09e827.jpg?v=1718817141",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/31eed8e5e8266bb331d12775595b72fd3e8590ba.jpg?v=1718817145",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d5e812e6c1d65802b70df89efb3c4ae0586bd17b.jpg?v=1718817148",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f8b06f1c09b28934b7d0a8d97f6358ef3bcdefa2.jpg?v=1718817151"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Pretend Play",
      "Collection: Core Item",
      "Collection: Pretend Play",
      "customType: Magnets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "abby-emma-magnetic-dress-up-set-v1",
        "title": "Default Title",
        "price": 22.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "frozen-treats-set",
    "title": "Wooden Frozen Treats Play Set",
    "slug": "frozen-treats-set",
    "description": "Chill out with this 24-piece mix-and-match set! Make wooden ice cream sandwiches, ice pops, and Italian ice cups. Self-stick tabs hold together three different cookie flavors and vanilla, chocolate, a",
    "longDescription": "Chill out with this 24-piece mix-and-match set! Make wooden ice cream sandwiches, ice pops, and Italian ice cups. Self-stick tabs hold together three different cookie flavors and vanilla, chocolate, and strawberry ice cream fillings. There are six multi-colored ice pops on sticks to stick together and pull apart. Or, fill the lidded cups with four flavors of ice and serve with a classic wooden spoon! Display the array of chilled goodies in the storage tray and use the menu card to identify all t",
    "price": 30.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_ae06f7ed-220e-4198-8db8-4ce3ff8d9eee.jpg?v=1718820883",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/331262e43d8e14d89d4b8d179c916ba3b86af85d.jpg?v=1718820886",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5082ee3ebc39b3c462cd53944da739c2c05e856e.jpg?v=1718820890",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8efd6b581270fefe088ac7cee9cb9086f6ed6c6e.jpg?v=1718820893",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/62537fb2dc2d72d1364b28132728f8c04b0321de.jpg?v=1718820896"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Pretend Play",
      "Collection: Core Item",
      "Collection: Pretend Play",
      "customType: Play Food & Play Sets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "frozen-treats-set-v1",
        "title": "Default Title",
        "price": 30.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "chef-role-play-costume-set",
    "title": "Chef Costume Role Play Set",
    "slug": "chef-role-play-costume-set",
    "description": "The Melissa &amp; Doug Chef Role Play Costume Set instantly transforms the playroom into a bustling kitchen, equipping your little foodie with a machine-washable jacket, hat, and realistic cooking acc",
    "longDescription": "The Melissa &amp; Doug Chef Role Play Costume Set instantly transforms the playroom into a bustling kitchen, equipping your little foodie with a machine-washable jacket, hat, and realistic cooking accessories. Designed for ages 3 to 6, this set encourages imaginative storytelling and screen-free fun, building confidence as kids proudly create their own culinary masterpieces.",
    "price": 41.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2023-11-02_dc8c76c3-77ae-4019-9129-8343b63745de.jpg?v=1698958971",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/3e2314a79f76689bf6252a569022bdc47d4d6aa6.jpg?v=1698958974",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/63179b6e6cf469980633f4b99553b0124b17ad25.jpg?v=1698958977",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/614c3b8b7f5319d4a2cb7ee62095b6595beea13c.jpg?v=1698958980",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9e4614afc44718f8a0085ff9b7bdb602244630fe.jpg?v=1698958983"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "age: 3-5 years",
      "Badge: Best Seller",
      "categoryFilter: Pretend Play",
      "Collection: Core Item",
      "Collection: Pretend Play"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "chef-role-play-costume-set-v1",
        "title": "Default Title",
        "price": 41.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "game-meets-puzzle-ocean-twist",
    "title": "Game Meets Puzzle – Ocean Twist",
    "slug": "game-meets-puzzle-ocean-twist",
    "description": "Ahoy, adventurers! A legendary treasure lies at the heart of the ocean, but it won’t be easy to claim. Surrounded by a spinning whirlpool, the path to Treasure Island must be puzzled together as playe",
    "longDescription": "Ahoy, adventurers! A legendary treasure lies at the heart of the ocean, but it won’t be easy to claim. Surrounded by a spinning whirlpool, the path to Treasure Island must be puzzled together as players navigate shifting currents and race to reach the prize. With a rotating board, clever route-building, and just the right touch of luck, this Game Meets Puzzle – Ocean Twist adventure offers high-seas excitement for the whole family. Ideal for young strategists and puzzle lovers alike.\nWhy You'll",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Ocean-Twist_2012216002-1.jpg?v=1777053058",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Ocean-Twist_2012216002-2.jpg?v=1777053058",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Ocean-Twist_2012216002-3.jpg?v=1777053057",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Ocean-Twist_2012216002-4.jpg?v=1777053058",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games_Game-Meets-Puzzle_Ocean-Twist_2012216002-5.jpg?v=1777053058"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +",
      "8+ years LH",
      "Cognitive Skills"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "game-meets-puzzle-ocean-twist-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-sand-toys-set-for-kids-construction",
    "title": "ECO Construction Sand Toys Set",
    "slug": "miniland-sand-toys-set-for-kids-construction",
    "description": "Everything little explorers need for outdoor fun in one eco-friendly sand play construction set. Made from recycled plastic, this complete sand play set from Miniland invites kids to dig, sift, scoop,",
    "longDescription": "Everything little explorers need for outdoor fun in one eco-friendly sand play construction set. Made from recycled plastic, this complete sand play set from Miniland invites kids to dig, sift, scoop, and build while developing creativity and motor skills. Each piece is designed for durability and easy handling. Whether at the beach, in the backyard, or in the snow, this versatile set encourages shared play and hands-on discovery while supporting sustainable, meaningful play.\nWhy You’ll Love Thi",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ECO-Construction-Sand-Toys-Set-ML32268-1_f4a45ce9-34be-49c4-bed2-74c1b390ca2f.jpg?v=1776203714",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ECO-Construction-Sand-Toys-Set-ML32268-2.jpg?v=1776203714",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ECO-Construction-Sand-Toys-Set-ML32268-3.jpg?v=1776203714",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ECO-Construction-Sand-Toys-Set-ML32268-5.jpg?v=1776205753",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ECO-Construction-Sand-Toys-Set-ML32268-6.jpg?v=1776205753"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-sand-toys-set-for-kids-construction-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "little-bird-big-hunger",
    "title": "Little Bird, Big Hunger Collecting Game",
    "slug": "little-bird-big-hunger",
    "description": "Number of Players: 2-4 PlayersPlaying Time: 10 - 15 Minutes\nAh, ah, ah, what's hatching over there? Four small cheeky chicks are beginning to poke through their egg shells. As soon as they emerge they",
    "longDescription": "Number of Players: 2-4 PlayersPlaying Time: 10 - 15 Minutes\nAh, ah, ah, what's hatching over there? Four small cheeky chicks are beginning to poke through their egg shells. As soon as they emerge they have a huge appetite. Only one thing will help and that's food, and a lot of it. Seeds, berries, worms, and flies; the little ones will be happy to eat it all. But watch out, the chicks are very picky! The roll of the die decides what the chicks can be fed. Little by little they will become bigger",
    "price": 14.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-Little-Bird-Big-Hunger-302703-1.jpg?v=1772068218",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-bring-along-games-small-little-bird-big-hunger-collecting-game-28750704246882.jpg?v=1772068218",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-bring-along-games-small-little-bird-big-hunger-collecting-game-28750704050274.jpg?v=1772068218",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-bring-along-games-small-little-bird-big-hunger-collecting-game-28750703984738.jpg?v=1772068218",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-bring-along-games-small-little-bird-big-hunger-collecting-game-28750704181346.jpg?v=1772068218"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "3 to 5 years",
      "Animal Lover",
      "DNRO",
      "Family Games",
      "Games"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "little-bird-big-hunger-v1",
        "title": "Default Title",
        "price": 14.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "haba-galaxolotl-strategy-card-game",
    "title": "Galaxolotl Strategy Card Game",
    "slug": "haba-galaxolotl-strategy-card-game",
    "description": "The Galaxolotls are returning to their home planet and the space drama is just getting started! In this complex strategy math game for kids ages 8+, two rival families of axolotls compete to claim the",
    "longDescription": "The Galaxolotls are returning to their home planet and the space drama is just getting started! In this complex strategy math game for kids ages 8+, two rival families of axolotls compete to claim the best spots on their home planet. With calculated strategy, risky choices, and plenty of math problems, Galaxolotl keeps players on their toes as they collect star points and outwit their opponents to win!\nWhy You Will Love this Space-Themed Card Game:\n\n\nExciting Gameplay: Intricate rules make for a",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-galaxolotl-2012227002-1.jpg?v=1761772578",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-galaxolotl-2012227002-ls.jpg?v=1762293367",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-galaxolotl-2012227002-4.jpg?v=1762300377",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-galaxolotl-2012227002-6.jpg?v=1762300377",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-galaxolotl-2012227002-5.jpg?v=1762300377"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "8 years +",
      "8 years + LH",
      "Cognitive Skills",
      "Counting & Math Skills",
      "Family Games"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "haba-galaxolotl-strategy-card-game-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "haba-cars-ultimate-bundle",
    "title": "HABA Cars - Ultimate Bundle",
    "slug": "haba-cars-ultimate-bundle",
    "description": "Get ready to zoom, jump, and expand the fun with the HABA Cars Ultimate Bundle! Perfect for toddlers and preschoolers, this all-in-one set includes My First Racetrack, the Stunt Jump Set, and the Expa",
    "longDescription": "Get ready to zoom, jump, and expand the fun with the HABA Cars Ultimate Bundle! Perfect for toddlers and preschoolers, this all-in-one set includes My First Racetrack, the Stunt Jump Set, and the Expansion Track Set; a complete high-speed adventure built for little hands and big imaginations.\nDesigned with sustainable materials and easy plug-in connections, this bundle helps children build motor skills, creativity, and confidence as they assemble their own dynamic race tracks. The flywheel-power",
    "price": 99.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/HABA-cars-ultimate-bundle-2011834001-1.jpg?v=1761601189",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/HABA-cars-my-first-racetrack-2011834001-5_545e260b-40f0-409f-a489-f2879eb3138c.jpg?v=1761601189",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/HABA-cars-my-first-racetrack-2011834001-3.jpg?v=1761601189",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/HABA-cars-ultimate-bundle-2011834001-2.jpg?v=1761602977",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/HABA-cars-my-first-racetrack-2011834001-4.jpg?v=1761602977"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "haba-cars-ultimate-bundle-v1",
        "title": "Default Title",
        "price": 99.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "farm-blockables-bundle-mini-farm-farm",
    "title": "Blockables™ Play Sets Farm and Farm Friends 2-Pack Bundle",
    "slug": "farm-blockables-bundle-mini-farm-farm",
    "description": "Melissa &amp; Doug Blockables™ are linkable, stackable, and playable! The solid wood connect-and-play building blocks are perfect manipulatives to help preschoolers two and older boost developmental s",
    "longDescription": "Melissa &amp; Doug Blockables™ are linkable, stackable, and playable! The solid wood connect-and-play building blocks are perfect manipulatives to help preschoolers two and older boost developmental skills (fine motor, problem-solving, matching, storytelling, and self-esteem), while using their imaginations and having fun. Easy-to-grasp smooth, colorful wooden blocks fit together in a snap with large connectors that even little hands can push in and pull out! Each set in this 2-pack bundle inclu",
    "price": 43.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/82c58a828d2645f8242e6748a3f10da7a229275f.jpg?v=1741635590",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/06a2940308e8fc76a49686d0e447d8a50ae4f4ea.jpg?v=1741635590",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/992714fa9024e6a2adebbc0523a7e8fe0e6d7ae8.jpg?v=1741635590",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/675409e713e90559785c922d7aa9447f6dd8822f.jpg?v=1748542736",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5e2a421e21cf9feae364ec3da8c49b6c10502ce8.jpg?v=1748542736"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "2 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "farm-blockables-bundle-mini-farm-farm-v1",
        "title": "Default Title",
        "price": 43.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "pop-blocs-farm-animals-learning-toy",
    "title": "Pop Blocks Farm Animals",
    "slug": "pop-blocs-farm-animals-learning-toy",
    "description": "Five adorable animals pop together, pull apart, and add up to a farmyard of fine motor fun! Ten linkable pieces include five heads and five tails to make a horse, cow, sheep, pig, and hen . . . or any",
    "longDescription": "Five adorable animals pop together, pull apart, and add up to a farmyard of fine motor fun! Ten linkable pieces include five heads and five tails to make a horse, cow, sheep, pig, and hen . . . or any mixed-up combination. The colorful pieces, compatible with all Pop Blocs play sets, connect with knob-and-socket closures that are easy enough for little hands but provide nice resistance work for growing motor skills and finger strength. The blocks are great for cognitive skills, too: Textured pat",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-07-09_daa0517a-3dda-4089-a6da-d36bf35cde1c.jpg?v=1720548315",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/0a18846fc0f56b3d7e08706781b3dd90e20dc87a.jpg?v=1720548318",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/1507ec6db9c2cc3bbb14cd3ac2849df4727f5f1f.jpg?v=1720548321",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8cb6e002d5797e2bacda2de275fbc4fbb53abddc.jpg?v=1720548324",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5aa2449d57c2d410dfb559fb5cb39301105bf9a2.jpg?v=1720548328"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "age: 0-12 months",
      "Baby & Toddler Best Sellers",
      "categoryFilter: Learning Toys",
      "Collection: Amazon Exclusive",
      "Collection: Learning Toys"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pop-blocs-farm-animals-learning-toy-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "blockables-gift-bundle",
    "title": "Blockables™ All Around Town Gift Bundle",
    "slug": "blockables-gift-bundle",
    "description": "The Melissa &amp; Doug Blockables Gift Bundle is an exclusive 2-pack that doubles the fun with both the 73-piece Town Play Set and the 54-piece Vehicles Play Set. Perfect for kids ages 2 and up, this",
    "longDescription": "The Melissa &amp; Doug Blockables Gift Bundle is an exclusive 2-pack that doubles the fun with both the 73-piece Town Play Set and the 54-piece Vehicles Play Set. Perfect for kids ages 2 and up, this bundle lets little builders snap together solid wood blocks to create everything from a playground carousel to a race car and airplane. Please note items may ship separately.",
    "price": 59.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/50277_50279_Bundle_7_Blockables-2567.jpg?v=1758821845",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/50277_50279_Bundle_7_Blockables-2588.jpg?v=1758821845",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/50277_50279_Bundle_7_Blockables-0005.jpg?v=1758821845",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/00dd202efcf924507a18d6c1ae1406ee5c5be13a_5778b63f-4388-4b6a-865c-5b46462a1fab.jpg?v=1758821934",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/21f7401b91a06b229e7c6b41856f4e4846bbcbb9_4bdf7fd6-e00b-4aeb-8fa3-a05c43720ae7.jpg?v=1758821934"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "age: 2-3 years",
      "Badge: new",
      "Collection: Exclusive Item",
      "Collection: New Item",
      "customType: Blocks & Stacking"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blockables-gift-bundle-v1",
        "title": "Default Title",
        "price": 59.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "blockables-space-play-set",
    "title": "Blockables Space Play Set",
    "slug": "blockables-space-play-set",
    "description": "Build out-of-this-world adventures with this connectable wooden block set. Using 38 mixed-material pieces and special patent-pending connectors, kids can easily snap together blocks to create a lunar",
    "longDescription": "Build out-of-this-world adventures with this connectable wooden block set. Using 38 mixed-material pieces and special patent-pending connectors, kids can easily snap together blocks to create a lunar rover with working wheels, a rocket ship, and a space station. Two included astronaut figures are ready to pilot the vehicles and explore the cosmos. This set helps develop fine motor skills and problem-solving, boosting confidence as kids create their own space-themed toys through hands-on, screen-",
    "price": 21.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/13393_165720698.jpg?v=1778600840",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/13393_165684974.jpg?v=1778600786",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/13393_165720697.jpg?v=1778600841",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/13393_165720700.jpg?v=1778600794",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/13393_165684972.jpg?v=1778600768"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "2 Year Old Easter Basket",
      "age: 2-3 years",
      "Badge: new",
      "categoryFilter: Learning Toys",
      "Collection: New Item"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blockables-space-play-set-v1",
        "title": "Default Title",
        "price": 21.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "design-your-own-railroad-floor-puzzle",
    "title": "Design Your Own Railroad Floor Puzzle",
    "slug": "design-your-own-railroad-floor-puzzle",
    "description": "Choo-choo! All aboard for a fun-filled adventure with the Melissa &amp; Doug Design Your Own Railroad Floor Puzzle. This engaging set invites kids to piece together 48 sturdy cardboard jigsaw puzzle p",
    "longDescription": "Choo-choo! All aboard for a fun-filled adventure with the Melissa &amp; Doug Design Your Own Railroad Floor Puzzle. This engaging set invites kids to piece together 48 sturdy cardboard jigsaw puzzle pieces, each featuring built-in tracks to design their own railroads. The grooves in the pieces form twisting and turning train tracks, creating a fun path for the two included wind-up toy trains – a traditional locomotive and a speed train. Children can wind them up and watch as they zoom along thei",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/37dc7fc092a7fc3dff0f4b9515c391872c164516.jpg?v=1772466729",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/c29b0ba1325c30700f9528f1da768d1c1a8ec680.jpg?v=1772466729",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/0fc001a7e08ebd49805a8b4d128ee5d72c3c00f5.png?v=1772466729",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/7976124ac23ec80e0c96c936d47d98ea73f9136b.png?v=1772466729",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2515d22adf9626db3d247250bb5249aa7573557c.png?v=1772466729"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "Badge: new",
      "categoryFilter: Puzzles",
      "Collection: New Item"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "design-your-own-railroad-floor-puzzle-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "emergency-vehicle-carrier",
    "title": "Emergency Vehicle Carrier",
    "slug": "emergency-vehicle-carrier",
    "description": "This giant two-level tractor-trailer comes stocked with four wooden emergency vehicles and delivers unlimited play possibilities! Lower the upper deck to extend the truck to nearly two feet long and t",
    "longDescription": "This giant two-level tractor-trailer comes stocked with four wooden emergency vehicles and delivers unlimited play possibilities! Lower the upper deck to extend the truck to nearly two feet long and to allow the vehicles to roll off and race to the rescue. There’s a helicopter with rotating blade, a fire engine, police car, and ambulance, so kids can respond to any imaginative emergency. Classic design and sturdy construction is sure to last through years of hands-on play, and smoothly moving pa",
    "price": 26.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/181683ba3d29b0040e288c0bfd0e1c771fbe5463.jpg?v=1740414603",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/405aeb3c4ae00d4bebfcbab4c5166f8b0330784b_3e636cd0-48f9-4522-ad45-31f2a4ab3750.jpg?v=1740414603",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/cc977d26e288af458557a80b82c42c127753a3eb.jpg?v=1740414603",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f318e14ca6dec54d437b40f4e737cffc1ce0ba26.jpg?v=1740414603",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/ea53f8236621d7ab7e925ad200522d4bc40a2d2b.jpg?v=1740414603"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Outdoor Toys & More",
      "Collection: Core Item",
      "Collection: Outdoor Toys & More",
      "customType: Vehicles & Trains"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "emergency-vehicle-carrier-v1",
        "title": "Default Title",
        "price": 26.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "take-along-town",
    "title": "Take-Along Town",
    "slug": "take-along-town",
    "description": "Built-in tracks, colorful scenery, and fun play pieces let kids take their imaginations for a spin . . . and take playtime anywhere they want to go! Unfold the sturdy wooden case to create an illustra",
    "longDescription": "Built-in tracks, colorful scenery, and fun play pieces let kids take their imaginations for a spin . . . and take playtime anywhere they want to go! Unfold the sturdy wooden case to create an illustrated play surface with built-in road tracks for the three wooden wheeled vehicles (a police car, ambulance, and fire engine) and a wooden helicopter to race to the rescue. Set up a bridge and a city tunnel with a monorail that slides across the top! Wooden play pieces include buildings, traffic signs",
    "price": 48.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/706775fac5c8bec313ba2ee9bfeabdb788185734.jpg?v=1718820726",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d3d9bd83557c512d37adbb6a30621aa37fab1c6e.jpg?v=1718820723",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/599500eb9c3178916a31a7af132eda718cd0dd66.jpg?v=1718820729",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/c155335dbf0ef755b9299ea181e63907c7fb5b8a.jpg?v=1718820736",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/fadad6d72550879205d247f9182e2818e1ecb010.jpg?v=1720546360"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Outdoor Toys & More",
      "Collection: Core Item",
      "Collection: Outdoor Toys & More",
      "customType: Vehicles & Trains"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "take-along-town-v1",
        "title": "Default Title",
        "price": 48.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "blockables-town-play-set",
    "title": "Blockables™ Town Play Set",
    "slug": "blockables-town-play-set",
    "description": "The Melissa &amp; Doug Blockables Town Play Set is a 73-piece, connect-and-play system with solid wood blocks that snap together easily. Perfect for toddlers ages 2 and up, this set lets kids build a",
    "longDescription": "The Melissa &amp; Doug Blockables Town Play Set is a 73-piece, connect-and-play system with solid wood blocks that snap together easily. Perfect for toddlers ages 2 and up, this set lets kids build a fun neighborhood playground with a swing and carousel, inspiring imaginative play while building fine motor and problem-solving skills. This product is certified by the Forest Stewardship Council. FSC certification ensures that products come from responsibly managed forests that provide environmenta",
    "price": 43.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/c285dd6a38b7fe5cec90e90458497fceb1441d3b.jpg?v=1754068678",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/21f7401b91a06b229e7c6b41856f4e4846bbcbb9.jpg?v=1754068678",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d611e3b68383a33b217a9e4d5bc1e5b839379e7a.jpg?v=1754068678",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/49be3cdc81598b52173fff578564c9c69cefe641.jpg?v=1754068678",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/ae563130602ee0d552dfeb9f10749fef662f4a8d.jpg?v=1754068678"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "2 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blockables-town-play-set-v1",
        "title": "Default Title",
        "price": 43.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "blockables-safari-play-set",
    "title": "Blockables™ Safari Play Set",
    "slug": "blockables-safari-play-set",
    "description": "Explore the wild with Blockables Safari wooden building blocks! Connect and stack solid wood pieces to create lions, zebras, and more, sparking endless imaginative adventures for kids 2+.",
    "longDescription": "Explore the wild with Blockables Safari wooden building blocks! Connect and stack solid wood pieces to create lions, zebras, and more, sparking endless imaginative adventures for kids 2+.",
    "price": 21.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f302449e77b6840dd8642464bfafc1ed676e9a03.jpg?v=1754068550",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e131884808c8fb2f3606545be50266489576ca57.jpg?v=1754068550",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/b5556eaa01e3fd507b30bee79bd9f3d471113e31.jpg?v=1754068550",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/39934d868e034c39df9fe80b0113cadb67ee0205.jpg?v=1754068550",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d4f451c74b8c0b96bc32c1c53dd9b1139092dcfb.jpg?v=1754068550"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "2 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blockables-safari-play-set-v1",
        "title": "Default Title",
        "price": 21.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "giant-fire-truck-floor-puzzle-24-pieces",
    "title": "Giant Fire Truck Floor Puzzle - 24 Pieces",
    "slug": "giant-fire-truck-floor-puzzle-24-pieces",
    "description": "Sound the alarm! This red and yellow fire truck is ready to roll. Children will love the whimsical artwork and huge size of this Melissa &amp; Doug floor puzzle. It's an impressive jumbo puzzle that f",
    "longDescription": "Sound the alarm! This red and yellow fire truck is ready to roll. Children will love the whimsical artwork and huge size of this Melissa &amp; Doug floor puzzle. It's an impressive jumbo puzzle that features 24 brightly colored, extra-thick cardboard pieces making it easy for little hands to maneuver and complete. While playing with the Fire Truck Jumbo Floor Puzzle, kids can practice shape recognition, hand-eye coordination, and problem-solving skills. Don't worry about your little ones playing",
    "price": 16.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/0b16aa2b492daf81e389298b93261ac01c97293f.jpg?v=1772467850",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/66d190c53fc3c50a53ecb935e83aa7da0cd96743.jpg?v=1772467850",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5d81b97df0853eed3fd21d47edad0bfac4fd97c8.jpg?v=1772467850",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d4f34fa2d7a89d54dc8b94f20e71a3d19e526155.png?v=1772467850",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e30dd42c0530fe29fd04e65f4c9c203eac8986d9.png?v=1772467850"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new",
      "categoryFilter: Puzzles",
      "Collection: New Item"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "giant-fire-truck-floor-puzzle-24-pieces-v1",
        "title": "Default Title",
        "price": 16.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "play-world-on-the-farm",
    "title": "Play World on the Farm",
    "slug": "play-world-on-the-farm",
    "description": "With a baa and a moo, your kids will take the world of farm life wherever they want to play! Play World on the Farm transports children into a world of horses, cows, and sheep, complete with Farmer Ti",
    "longDescription": "With a baa and a moo, your kids will take the world of farm life wherever they want to play! Play World on the Farm transports children into a world of horses, cows, and sheep, complete with Farmer Tim, his trusty tractor, and a variety of lovingly crafted wooden figures that inspire imaginative play.\nThe flexible playset design allows for endless creativity and storytelling, promoting language development and enhancing cognitive skills.\nThis 23 piece playset includes creative game ideas develop",
    "price": 59.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-world-at-the-farm-306940-1.jpg?v=1719261933",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-world-at-the-farm-306940-ls1.jpg?v=1719261936",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-world-at-the-farm-306940-ls2.jpg?v=1719261940",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-world-at-the-farm-306940-ls3.jpg?v=1719261943",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-world-at-the-farm-306940-pkg.jpg?v=1719261946"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "play-world-on-the-farm-v1",
        "title": "Default Title",
        "price": 59.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "disney-radiator-springs-nest-stack-play-set",
    "title": "Disney & Pixar's Radiator Springs Nest and Stack Play Set",
    "slug": "disney-radiator-springs-nest-stack-play-set",
    "description": "Ka-Chow! Little drivers can race into adventure with the Radiator Springs Nest &amp; Stack Play Set, joining Lightning McQueen, Tow Mater, and other Cars favorites. This versatile set allows kids to s",
    "longDescription": "Ka-Chow! Little drivers can race into adventure with the Radiator Springs Nest &amp; Stack Play Set, joining Lightning McQueen, Tow Mater, and other Cars favorites. This versatile set allows kids to stack the shape-coded cardboard blocks or arrange them on the double-sided fabric playmat to create a bustling town or a thrilling racetrack. Kids can zoom the chunky wooden toy cars through town, park them in the numbered spots, and engage in search-and-find activities that make learning feel like p",
    "price": 43.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8ec7a3f21f1ef29cf6ddc4669e9806c937e799b8.jpg?v=1781106016",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/731668e497bfbad6061c34a61ca5ce33e527838f.jpg?v=1781106016",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/75a8104d9b2e65b93d86f9f51952e0942e2f1dcf.jpg?v=1781106016",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/a79ee93ebc8c9df64d57b47472ca56bd42a8c57e.jpg?v=1781106016",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2eaadbc785e2c1f5b09bebcb2fa3367ab742d36e.jpg?v=1781106016"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "age: 2-3 years",
      "Badge: new",
      "categoryFilter: Pretend Play",
      "Collection: New Item",
      "Collection: Pretend Play"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "disney-radiator-springs-nest-stack-play-set-v1",
        "title": "Default Title",
        "price": 43.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "mini-blockables-bundle-woodland-farm",
    "title": "Blockables™ Play Sets Farm Friends and Woodland Friends 2-Pack Bundle",
    "slug": "mini-blockables-bundle-woodland-farm",
    "description": "Melissa &amp; Doug Blockables™ are connectable, stackable, and playable! The solid wood connect-and-play building blocks are perfect manipulatives to help preschoolers two and older boost developmenta",
    "longDescription": "Melissa &amp; Doug Blockables™ are connectable, stackable, and playable! The solid wood connect-and-play building blocks are perfect manipulatives to help preschoolers two and older boost developmental skills (fine motor, problem-solving, matching, storytelling, and self-esteem), while using their imaginations and having fun. Easy-to-grasp smooth, colorful wooden blocks fit together in a snap with large connectors that even little hands can push in and pull out! Each 16-piece set in this 2-pack",
    "price": 21.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/03be75bf9752e9017d9da4b9d2c8d24a6c5493b4.jpg?v=1741634750",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/3774e5511135e41fbc7a46a0f41470a0add37244.jpg?v=1741634750",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/59e139916c0977dfc38cd5d9467f7e88bde65503.jpg?v=1741634750",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/12c07fe6dbf6de1ce38e70c71d47f8d0c0b6c5ee.jpg?v=1741634750",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/52717ae6c9f48fd2b8756d6a787af24d0a14d7af.jpg?v=1741634750"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "2 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "mini-blockables-bundle-woodland-farm-v1",
        "title": "Default Title",
        "price": 21.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "blockables-city-deluxe-play-set",
    "title": "Blockables™ City Deluxe Play Set",
    "slug": "blockables-city-deluxe-play-set",
    "description": "Melissa &amp; Doug Blockables™ are connectable, stackable, and playable! The solid wood connect-and-play building blocks are perfect manipulatives to help preschoolers two and older boost developmenta",
    "longDescription": "Melissa &amp; Doug Blockables™ are connectable, stackable, and playable! The solid wood connect-and-play building blocks are perfect manipulatives to help preschoolers two and older boost developmental skills (fine motor, problem-solving, matching, storytelling, and self-esteem), while using their imaginations and having fun. Easy-to-grasp smooth, colorful wooden blocks fit together in a snap with large connectors that even little hands can push in and pull out. An illustrated guide shows how to",
    "price": 87.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/69608640882ec58e992efb29740afefa6adceadb.jpg?v=1766075437",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f78ec06fa99a008f6034d74202a87ba58ccb936d.jpg?v=1766075437",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/51aebeecfc4dd168b6fb3e8b93c783b223323569.jpg?v=1766075437",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/99cc1e5db1f59465310fe16fc47dba19c98a6c51.jpg?v=1766075437",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d0adcba63be780f12c726650e30042b850d0b7d6.jpg?v=1766075437"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "2 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blockables-city-deluxe-play-set-v1",
        "title": "Default Title",
        "price": 87.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "blockables-woodland-creatures",
    "title": "Blockables™ Woodland Friends Play Set",
    "slug": "blockables-woodland-creatures",
    "description": "Blockables™ Woodland Creatures is a connect-and-play wooden building set where preschoolers snap chunky blocks and connectors together to create raccoon, fox, bear, and porcupine characters — or inven",
    "longDescription": "Blockables™ Woodland Creatures is a connect-and-play wooden building set where preschoolers snap chunky blocks and connectors together to create raccoon, fox, bear, and porcupine characters — or invent their own unique creations. Designed for ages 2+, the 16-piece set combines guided builds with open-ended creativity while supporting fine motor skills, problem solving, and imaginative storytelling.",
    "price": 10.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5457708dd2ad76f1e767249bd4be0ff3f143fb83.jpg?v=1744309339",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/be5aa5f548898e18aa171fa70242d68b93764535.jpg?v=1744309339",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/876e0bb13e1f0ae64abe247dc81e9d3509b6c90c.jpg?v=1744309339",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d638f61cd2ac71cea979f6f044c0b9bc189d770a.jpg?v=1744309339",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/43232ce8987da54c58216c70cf1dbef901300263.jpg?v=1744309339"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "2 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blockables-woodland-creatures-v1",
        "title": "Default Title",
        "price": 10.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "spray-and-shine-car-wash",
    "title": "Spray & Shine Car Wash Play Set",
    "slug": "spray-and-shine-car-wash",
    "description": "Little drivers will have good, clean fun with the Melissa &amp; Doug Spray &amp; Shine Car Wash! Spray the jumbo-sized red sports car with ice cold water from the car wash basin using the built-in pum",
    "longDescription": "Little drivers will have good, clean fun with the Melissa &amp; Doug Spray &amp; Shine Car Wash! Spray the jumbo-sized red sports car with ice cold water from the car wash basin using the built-in pump sprayer, and watch the “dirt” magically disappear! Make it sparkle with the sponge, squeegee, and play soap bottle, wipe with the towel, and shine with the battery-free buffer (just pull the tab to make it shake!). Drive away through the car wash drying rollers and hit the road for imagination-fue",
    "price": 32.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5cd26c7622b9b9dd16b9d1fb66c94e5e48938551.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/ab877dba99f55e9b2084a2b894999818f0dda0bb.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/509ada6b76bc91c8c76e5bb0e65a09355f4f81a0.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/1b2a4d6a0e88f4bb06fb9ff8c8e1e435e9539d51.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/b60d62d5aef66fada4b5529b8b66c53027bf1905.jpg?v=1758722734"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: Best Seller",
      "Badge: new",
      "badge::bestsellers"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "spray-and-shine-car-wash-v1",
        "title": "Default Title",
        "price": 32.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-construction-bundle",
    "title": "Sticker WOW!™ Bulldozer Bundle: Activity Pad & Sticker Stamper + Mini Activity Pad and 200 Refill Stickers",
    "slug": "sticker-wow-construction-bundle",
    "description": "The Sticker WOW!™ Construction Bundle lets kids play with stickers in a whole new way. Using Squash the Bulldozer — a cute, collectible sticker stamper — kids can stamp construction‑themed stickers on",
    "longDescription": "The Sticker WOW!™ Construction Bundle lets kids play with stickers in a whole new way. Using Squash the Bulldozer — a cute, collectible sticker stamper — kids can stamp construction‑themed stickers onto a 24‑page Bulldozer activity pad, a bonus 24‑page mini activity pad, and other creative projects. With 500 stickers total, kids enjoy satisfying fidget‑fun stamping while practicing counting, matching, and search‑and‑find skills through hands‑on construction play.",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-09-11_2915d11f-c334-4872-a65e-db81b89193b9.jpg?v=1726086403",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/b23f69b46e02fc0fed9afc3e771d53ae313dbe93.jpg?v=1726086407",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e1eebad16e707204bd14c02edaa5d7b591b2162c.jpg?v=1726086410",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8ec48bfc759b34289abb980600ead9c78ab5a933.jpg?v=1726086414",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/c6322e68f500eb0f961d2ba147ccdd697c70c19b.jpg?v=1726086417"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "age: 6-8 years",
      "back to school 2025"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-construction-bundle-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "pull-back-vehicles-baby-and-toddler-toy",
    "title": "K's Kids Pull-Back Vehicles Toy",
    "slug": "pull-back-vehicles-baby-and-toddler-toy",
    "description": "The Melissa &amp; Doug K's Kids Pull-Back Vehicles are a set of four soft cars and trucks that get new skills speeding ahead. Just pull them back, release, and watch them zoom across the floor, provid",
    "longDescription": "The Melissa &amp; Doug K's Kids Pull-Back Vehicles are a set of four soft cars and trucks that get new skills speeding ahead. Just pull them back, release, and watch them zoom across the floor, providing an exciting way for babies and toddlers to develop motor skills and learn about cause-and-effect through active play.",
    "price": 35.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f4eeafa29ccf0af8d89d39caaa5ebbed406d45f4.jpg?v=1740429583",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5e9da4b4a0a72f6f79e0f56de5d839fbe735dc40_5290f718-3a2c-48cb-be09-97d62cd063bf.jpg?v=1740429583",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/69f821dfc866286e4bd23c68049a4483c6d795cc.jpg?v=1740429583",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9329658700825c550fb74a6febbd27a39dc319fd.jpg?v=1740429583",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/236a138365a07d9ed7327fb432a4ba787c96f5d6.jpg?v=1740429583"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "age: 0-12 months",
      "Baby & Toddler",
      "Baby & Toddler Best Sellers",
      "Baby Easter Basket",
      "Baby Shower & Registry Gifts"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pull-back-vehicles-baby-and-toddler-toy-v1",
        "title": "Default Title",
        "price": 35.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "construction-jigsaw-puzzles-in-a-box",
    "title": "Wooden Jigsaw Puzzles in a Box - Construction",
    "slug": "construction-jigsaw-puzzles-in-a-box",
    "description": "Set includes four wooden, 12-piece construction vehicle jigsaw puzzles--a cement mixer, a bulldozer, a dump truck and an excavator--each stored in a separate compartment of a sturdy wooden box! The sl",
    "longDescription": "Set includes four wooden, 12-piece construction vehicle jigsaw puzzles--a cement mixer, a bulldozer, a dump truck and an excavator--each stored in a separate compartment of a sturdy wooden box! The slide-on box lid doubles as a convenient puzzle board! Each puzzle piece is shape-coded on the back for easy sorting. Great for travel! This product is certified by the Forest Stewardship Council. FSC certification ensures that products come from responsibly managed forests that provide environmental,",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_61995080-e1f6-4a08-8d69-8c455357259f.jpg?v=1718906282",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9ccfd866a2d3229534b183a820945167f131b17e.jpg?v=1718906282",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2ba2aba51f5540512701afec17da82c8749a4b4a.jpg?v=1718906282",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8db5a3b26c3e67d9e6f7f5698d586107de5c4800.jpg?v=1718819624",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4218df4e5d54fc555434f5e019b9c4e70efff179.jpg?v=1718819629"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Puzzles",
      "Collection: Puzzles",
      "Collection: Top Item",
      "customType: Color & Shape Puzzles"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "construction-jigsaw-puzzles-in-a-box-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "forest-animals-wooden-stacking-toy",
    "title": "Forest Animals Wooden Stacking Toy",
    "slug": "forest-animals-wooden-stacking-toy",
    "description": "Little forest friends, lots of fun! By stacking and combining the large, easy-to-grasp wooden pieces, these cute forest inhabitants always get a new look. This wooden set of 15 brightly colored friend",
    "longDescription": "Little forest friends, lots of fun! By stacking and combining the large, easy-to-grasp wooden pieces, these cute forest inhabitants always get a new look. This wooden set of 15 brightly colored friends includes an owl, a bunny, a fox, a bear, a tree, and toadstool. Stacking with these forest friends is not only exciting, but fine motor skills are also developed at the same time.\nIncludes 15 wooden pieces\n\nPromotes fine motor skills in a playful way\nTrains the recognition and naming of colors and",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/stacking-toy-forest-306960-1.jpg?v=1698422750",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/stacking-toy-forest-306960-ls1.jpg?v=1698422755",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/stacking-toy-forest-306960-ls2.jpg?v=1705611625",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/stacking-toy-forest-306960-ls3.jpg?v=1705611625",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/stacking-toy-forest-306960-ls4.jpg?v=1705611625"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "forest-animals-wooden-stacking-toy-v1",
        "title": "Default Title",
        "price": 39.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "love-your-look-makeup-kit-play-set",
    "title": "LOVE YOUR LOOK - Makeup Kit Play Set",
    "slug": "love-your-look-makeup-kit-play-set",
    "description": "Perfect for mess-free imaginative play, THIS SET DOES NOT CONTAIN REAL COSMETICS. The 16-piece play set gives kids everything they need to play makeup artist and to practice daily skin care and makeup",
    "longDescription": "Perfect for mess-free imaginative play, THIS SET DOES NOT CONTAIN REAL COSMETICS. The 16-piece play set gives kids everything they need to play makeup artist and to practice daily skin care and makeup routines! Application brushes and play accessories for eyes, lips, and face, including an empty foundation pump bottle, compacts for pretend blush, powder, and glitter, pretend gloss and lipsticks, and a play eye shadow palette, let kids imagine different looks. Accessories look real but are toys--",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/LOVE-YOUR-LOOK-Makeup-Kit-Play-Set-031803-1-Packaging-Photo.jpg?v=1664900026",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/LOVE-YOUR-LOOK-Makeup-Kit-Play-Set-031803-1-Kid-Lifestyle.jpg?v=1664900027",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/LOVE-YOUR-LOOK-Makeup-Kit-Play-Set-031803-1-Packaging-Photo_1c40f8e7-04cf-4269-9c50-e7a9e640fdce.jpg?v=1664900029",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/LOVE-YOUR-LOOK-Makeup-Kit-Play-Set-031803-1-Detail-Photo.jpg?v=1664900031",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/LOVE-YOUR-LOOK-Makeup-Kit-Play-Set-031803-1-Kid-Lifestyle_128d74c1-095d-486d-8479-f74b633d9736.jpg?v=1664900032"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "age: 3-5 years",
      "Back to School Trifold",
      "Badge: Best Seller",
      "categoryFilter: Pretend Play",
      "Collection: Core Item"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "love-your-look-makeup-kit-play-set-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sea-life-chunky-puzzle",
    "title": "Sea Creatures Chunky Puzzle - 7 Pieces",
    "slug": "sea-life-chunky-puzzle",
    "description": "Let imaginations dive in to an underwater oasis filled with adorable sea creatures with this extra-thick wooden puzzle. The chunky puzzle features seven easy-to-grasp chunky sea creature pieces that c",
    "longDescription": "Let imaginations dive in to an underwater oasis filled with adorable sea creatures with this extra-thick wooden puzzle. The chunky puzzle features seven easy-to-grasp chunky sea creature pieces that can stand upright for pretend play. Pictures under pieces on the sturdy wooden puzzle board help with matching. Puzzle play encourages hand-eye, fine motor, and problem-solving skills.",
    "price": 12.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/0d5ca3dc1467d9a60c3ced989f96e43a4927ffad.jpg?v=1741812652",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8e12ccb0e59ecca14b7c052ae58a29a9e2e0d042.jpg?v=1741812652",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f1100122f30b94e873ffae9f2dd7d264c785b706.jpg?v=1741812652",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/7a0017bd6a0b9d90007a3f33d02fdc606577c3ac.jpg?v=1741812652",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/981ae3f4c11084e5c8f47c46b0c1c9f5f67a8d38.jpg?v=1741812652"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "2 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sea-life-chunky-puzzle-v1",
        "title": "Default Title",
        "price": 12.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-activity-pad-sticker-stamper-minnie",
    "title": "Sticker WOW! Activity Pad & Sticker Stamper - Disney's Minnie Mouse",
    "slug": "sticker-wow-activity-pad-sticker-stamper-minnie",
    "description": "Melissa &amp; Doug Sticker WOW!™ is a whole new way to play with stickers! Let the adorable, collectible Disney Minnie Mouse stamp, stamp, stamp its way through 24 pages of fun-filled, Disney-themed c",
    "longDescription": "Melissa &amp; Doug Sticker WOW!™ is a whole new way to play with stickers! Let the adorable, collectible Disney Minnie Mouse stamp, stamp, stamp its way through 24 pages of fun-filled, Disney-themed counting, matching, and search-and-find activities. The refillable sticker stamper comes pre-loaded with a sticker stack of 300 assorted stickers – with 100 unique designs in every stack, each sticker is a surprise! Themed refill packs are sold separately and are compatible with any Sticker WOW!™ sti",
    "price": 12.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/a58f0a6766934f73ac6beba9ca8f8380c62af735.jpg?v=1758722735",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/dd1f10af20008bb20778a7440815d81ddb618fcc.jpg?v=1758722735",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/70fb726bfb0a29ed3f6d315aeb7ea57178ae4534.jpg?v=1758722735",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/11700856d3e8c13a6e0200d21b7a243b0e41b9d2.jpg?v=1758722735",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4710b31e5a2485f01a9b4d4ce32d26f66c431f74.jpg?v=1758722735"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new",
      "categoryFilter: Arts & Crafts",
      "Collection: Arts & Crafts"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-activity-pad-sticker-stamper-minnie-v1",
        "title": "Default Title",
        "price": 12.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-turtle-bundle",
    "title": "Sticker WOW!™ Sea Turtle Bundle: Activity Pad & Sticker Stamper + Mini Activity Pad and 200 Refill Stickers",
    "slug": "sticker-wow-turtle-bundle",
    "description": "The Sticker WOW!™ Sea Turtle Bundle lets kids play with stickers in a whole new way. Using Kelp the Sea Turtle — an adorable, collectible stamper — kids can stamp ocean‑themed and surprise‑theme stick",
    "longDescription": "The Sticker WOW!™ Sea Turtle Bundle lets kids play with stickers in a whole new way. Using Kelp the Sea Turtle — an adorable, collectible stamper — kids can stamp ocean‑themed and surprise‑theme stickers onto a 24‑page activity pad, a bonus 24‑page mini pad, and other creative art projects. With 500 total stickers, this bundle delivers fidget‑friendly stamping fun while helping kids practice counting, matching, and search‑and‑find skills through playful under‑the‑sea adventures.",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/13393_157586311.jpg?v=1719419280",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4dfb7e3816bb43ee06b5c7c96ec03b2dfa9e9e05.jpg?v=1719419296",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/dcdb20d2c5e24b0e6518e08e3b33b8e31bde154c.jpg?v=1719419296",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/690a18b48b0e38a99897fa05d0798519a00e737f.jpg?v=1719419296",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/df386d7517d34600e7d2ccad5de6be1219178386.jpg?v=1719419296"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 Year Old Easter Basket",
      "age: 3-5 years",
      "back to school 2025",
      "categoryFilter: Arts & Crafts",
      "Collection: Arts & Crafts"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-turtle-bundle-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "first-shapes-jumbo-knob-5-pieces",
    "title": "First Shapes Jumbo Peg Puzzle - 5 Pieces",
    "slug": "first-shapes-jumbo-knob-5-pieces",
    "description": "This extra-thick wooden puzzle features a charming cottage with five big puzzle pieces. Jumbo wooden pegs are easy for little hands to grasp and lift, revealing full-color matching pictures underneath",
    "longDescription": "This extra-thick wooden puzzle features a charming cottage with five big puzzle pieces. Jumbo wooden pegs are easy for little hands to grasp and lift, revealing full-color matching pictures underneath each piece! Each piece is a basic shape, to add educational value to this entertaining, hands-on way to play. Puzzles are a great activity to encourage problem-solving, hand-eye coordination, and visual perception skills.",
    "price": 15.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_2fba8c7e-5370-463b-87e2-b8f39ee0268d.jpg?v=1718812614",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/821c72af45c59ae3f032a8a5910dc8a0325e19ae.jpg?v=1718812618",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/6f1d261b86d6d0830c07c8c6cc811b77e0f7c533.jpg?v=1718812620",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/a52edbe6a2ff1814e22572c981aa0e2ae2289132.jpg?v=1718812624",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/981665cf1981ad4f05e66e08d496470fb81d6835.jpg?v=1718812627"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "1 Year Old Easter Basket",
      "age: 1-2 years",
      "Baby & Toddler",
      "Baby & Toddler Best Sellers",
      "Baby Shower & Registry Gifts"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "first-shapes-jumbo-knob-5-pieces-v1",
        "title": "Default Title",
        "price": 15.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-activity-pad-sticker-stamper-ariel",
    "title": "Sticker WOW!™ Activity Pad & Sticker Stamper - Ariel",
    "slug": "sticker-wow-activity-pad-sticker-stamper-ariel",
    "description": "Melissa &amp; Doug Sticker WOW!™ is a whole new way to play with stickers! Let the adorable, collectible Princess Ariel from The Little Mermaid stamp, stamp, stamp its way through 24 pages of fun-fill",
    "longDescription": "Melissa &amp; Doug Sticker WOW!™ is a whole new way to play with stickers! Let the adorable, collectible Princess Ariel from The Little Mermaid stamp, stamp, stamp its way through 24 pages of fun-filled, Little Mermaid-themed counting, matching, and search-and-find activities. The refillable sticker stamper comes pre-loaded with a sticker stack of 300 assorted stickers – with 100 unique designs in every stack, each sticker is a surprise! Themed refill packs are sold separately and are compatible",
    "price": 12.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/dea8b4d36fd7c273d456210db3df76434b3c0260.jpg?v=1772471885",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/97ced8f80f354cd39acf445f883bce166e36f904.jpg?v=1772471885",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/a33999ddd3cfe3cd2f54d6f73c02bb278c8b7b18.jpg?v=1772471885",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/58d6dd2df5c885721178b17b11fa9a0e34e36d5c.jpg?v=1772471885",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/3a840d089c281dbd4015494d7d87c718a9aff4bd.jpg?v=1772471885"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: Best Seller"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-activity-pad-sticker-stamper-ariel-v1",
        "title": "Default Title",
        "price": 12.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "take-along-activity-easel",
    "title": "Take-Along Activity Easel",
    "slug": "take-along-activity-easel",
    "description": "Take creative play on the go anytime with the Melissa &amp; Doug Take-Along Activity Easel! This sturdy wooden tabletop easel is double-sided, with a chalkboard on one side and a dry-erase board on th",
    "longDescription": "Take creative play on the go anytime with the Melissa &amp; Doug Take-Along Activity Easel! This sturdy wooden tabletop easel is double-sided, with a chalkboard on one side and a dry-erase board on the other. Use the six included liquid chalk markers in a rainbow of colors on both surfaces, and the felt eraser so kids can draw again and again! Four double-sided activity borders and five double-sided tracing cards clip on to the easel and are great for matching, counting, practicing letters and n",
    "price": 32.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e871be9663b401812c107de5541426177e66cabb.jpg?v=1758723707",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4b87b56750a2f03fd8c3c08087cd6ab7095e652c.jpg?v=1758723707",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/910082a40c4d23b5f8ae8dfce391773b74522c52.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/81f5488ab0c4a1fc036c5cfc6a3949806ba499b5.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/3123104f9867d4b1674e75c8846be6201ec89219.jpg?v=1758722734"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "age: 6-8 years",
      "back to school 2025"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "take-along-activity-easel-v1",
        "title": "Default Title",
        "price": 32.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-mickey-bundle",
    "title": "Sticker WOW!™ Disney Mickey Mouse Bundle: Activity Pad & Sticker Stamper + Mini Activity Pad and 200 Refill Stickers",
    "slug": "sticker-wow-mickey-bundle",
    "description": "The Sticker WOW!™ Disney Mickey Mouse Bundle lets kids play with stickers in a whole new way. Using the adorable collectible Mickey stamper, kids can stamp Disney‑themed stickers onto a 24‑page activi",
    "longDescription": "The Sticker WOW!™ Disney Mickey Mouse Bundle lets kids play with stickers in a whole new way. Using the adorable collectible Mickey stamper, kids can stamp Disney‑themed stickers onto a 24‑page activity pad, a bonus 24‑page mini activity pad, and other creative art projects. With 500 total stickers, kids enjoy satisfying fidget‑friendly stamping while practicing matching, counting, and search‑and‑find skills with their favorite classic Disney character.",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/defdc3774752722307013ddee01187f68e93dd43.jpg?v=1739460138",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d664efcc046f2e8f036da19f7ee33eb357d59fa9.jpg?v=1739460138",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/3b3a4ab3add9f314a096991f3aeaba1fe92e84b5.jpg?v=1739460138",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4cfaca0620812da16e6b1753ee0afacb80b8d4c2.jpg?v=1739460138",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/7363196922022fb4bacc0dab59691f6ad104fcec.jpg?v=1739460138"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 Year Old Easter Basket",
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new",
      "categoryFilter: Arts & Crafts"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-mickey-bundle-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "unicorn-chunky-puzzle",
    "title": "Unicorn Chunky Puzzle – 6 Pieces",
    "slug": "unicorn-chunky-puzzle",
    "description": "Easy-to-grasp extra-thick pieces in a vibrant rainbow of colors make this a perfect beginning puzzle for toddlers and preschoolers, ages two and older! It features five unicorns in different colors, p",
    "longDescription": "Easy-to-grasp extra-thick pieces in a vibrant rainbow of colors make this a perfect beginning puzzle for toddlers and preschoolers, ages two and older! It features five unicorns in different colors, patterns, and poses, and a rainbow piece, all of which stand for pretend play and fit on a sturdy wooden puzzle board, encouraging problem-solving skills. Matching pictures under the pieces help make this puzzle quick to solve and help reinforce color and pattern recognition.",
    "price": 12.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2d2d82d4cd69d4b29a5b88b34320e4cde1feecfe.jpg?v=1741811665",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4afbe1b231954754cd0f0aadeb662021d85d6716.jpg?v=1741811665",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2624ff70d098dff6582ae1140bdda5b04270c481.jpg?v=1741811665",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/431aa4596d6f1e726f840caabcc1cb111e250eb2.jpg?v=1741811665",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/aca173b8cbdc3feff19adb438a59b8b3f81981ef.jpg?v=1741811665"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "2 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "unicorn-chunky-puzzle-v1",
        "title": "Default Title",
        "price": 12.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "water-wow-pen-pack",
    "title": "Water WOW! Pen Pack (4 Water Pens, Sprayer, Tether Cap)",
    "slug": "water-wow-pen-pack",
    "description": "Discover new ways to color on any Melissa &amp; Doug Water Wow! activity pad or surface (pads sold separately). The set includes 4 refillable, chunky water pens—each with interchangeable tips (standar",
    "longDescription": "Discover new ways to color on any Melissa &amp; Doug Water Wow! activity pad or surface (pads sold separately). The set includes 4 refillable, chunky water pens—each with interchangeable tips (standard, calligraphy, and wide brush)—plus a pump‑style sprayer for bigger color‑fill areas. Kids can create different lines, strokes, and designs while enjoying mess‑free, reusable coloring fun.",
    "price": 10.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9be0aed55727b9ac7e34efda147494db41c9bda2.jpg?v=1758722733",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/00386df338852151068285473bac66545495e0f1.jpg?v=1758722733",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/35043be70c27350fd6d3b5d2d98fa5d3dd11d81b.jpg?v=1758722733",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e84cb6fc99742ca22dda59f5aa6420133201371c.jpg?v=1758722733",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/54a5f783ea1234754945f834b455135ccf3fe19d.jpg?v=1758722733"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "water-wow-pen-pack-v1",
        "title": "Default Title",
        "price": 10.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-ice-cream-bundle",
    "title": "Sticker WOW!™ Ice Cream Bundle: Activity Pad & Sticker Stamper + Mini Activity Pad and 200 Refill Stickers",
    "slug": "sticker-wow-ice-cream-bundle",
    "description": "The Sticker WOW!™ Ice Cream Bundle lets kids play with stickers in a whole new way. Using Frosty the Ice Cream — a cute, collectible sticker stamper — kids can stamp sweets‑themed stickers onto a 24‑p",
    "longDescription": "The Sticker WOW!™ Ice Cream Bundle lets kids play with stickers in a whole new way. Using Frosty the Ice Cream — a cute, collectible sticker stamper — kids can stamp sweets‑themed stickers onto a 24‑page activity pad, a bonus 24‑page mini pad, and creative art projects. With 500 total stickers, children enjoy fidget‑friendly stamping while building early skills in counting, matching, and search‑and‑find play.",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-27_b557c03d-48ad-40c2-8b21-a337feb5c2ab.jpg?v=1719502155",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f0ab9b5e3c247e9ea326a5bf5f5d388a25235236.jpg?v=1719502155",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/109d8fc8ef6ebbec9f6d8d584538b35a80c0b28b.jpg?v=1719502155",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9d89618842fdbe9ddc2cfc0284d1b56fb9b940d4.jpg?v=1719502154",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/b2a914bdd4a29418870717f16c1ae6171a1b0b49.jpg?v=1719502154"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "back to school 2025",
      "Back to School Trifold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-ice-cream-bundle-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "haba-threading-game-jewelry-fun",
    "title": "Threading Game Jewelry Fun",
    "slug": "haba-threading-game-jewelry-fun",
    "description": "Coming Soon!\nWho will wear the next creation; the bear, the llama, or one of the two children? With this Threading Game - Jewelry Fun, little designers ages 3+ can create their own necklaces and headb",
    "longDescription": "Coming Soon!\nWho will wear the next creation; the bear, the llama, or one of the two children? With this Threading Game - Jewelry Fun, little designers ages 3+ can create their own necklaces and headbands using colorful beads and imaginative templates. Simply choose a design card, place it in the stand, and start threading. Once complete, kids can proudly display their creations on the stand, combining hands-on play with creative expression and fine motor skill development.\nWhy You'll Love This",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/threading-game-jewelry-fun-2012247001-1.jpg?v=1777053323",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/threading-game-jewelry-fun-2012247001-2.jpg?v=1783528519",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/threading-game-jewelry-fun-2012247001-3.jpg?v=1783528519",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/threading-game-jewelry-fun-2012247001-4.jpg?v=1783528519",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/threading-game-jewelry-fun-2012247001-5.jpg?v=1783528519"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "Coming Soon"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "haba-threading-game-jewelry-fun-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "paw-patrol-water-wow-bundle",
    "title": "PAW Patrol Water Wow! 3-Pack - Skye, Chase, Marshall Water Reveal Pads",
    "slug": "paw-patrol-water-wow-bundle",
    "description": "Triple the fun with this three-pack of exciting and reusable Melissa &amp; Doug PAW Patrol™ Water Wow! activity pads. Each pad (Skye, Chase, Marshall) includes four reusable Water Wow! boards. Pages i",
    "longDescription": "Triple the fun with this three-pack of exciting and reusable Melissa &amp; Doug PAW Patrol™ Water Wow! activity pads. Each pad (Skye, Chase, Marshall) includes four reusable Water Wow! boards. Pages in the spiral-bound pads are white when dry, and reveal colors, pictures, and shapes when wet. Let the pages dry to erase, then color with water again and again! Search-and-find activities are included with each scene. The chunky-sized water pen (one with each pad) is easy to fill, easy for small han",
    "price": 25.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-10-23.jpg?v=1729696964",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/0c6c83a4bc4e3ad7652063967e1e00306a72c0de_17402da8-7dd2-458f-b92f-eb82f003e4ab.jpg?v=1729696976",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/c3b45fa92c62225970801c8867d40a5cf6915a51_a264317f-3bfd-4e7f-bdd2-c6662d890bb6.jpg?v=1729696979",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/b4f252ed3ae67083ea4bab92803b91b2e6ada592_19845242-21d0-4d77-a067-57c30cfa7e5d.jpg?v=1729696981",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2c854b6dc6bee3dea5cdf899e6b2a52538c6886c_3a934269-31ab-46c4-b706-da488236f004.jpg?v=1729696984"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Arts & Crafts",
      "Collection: Arts & Crafts",
      "customType: Activity Books",
      "employee_discount"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "paw-patrol-water-wow-bundle-v1",
        "title": "Default Title",
        "price": 25.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "early-learning-puzzle-bundle",
    "title": "Early Learning Puzzle Bundle",
    "slug": "early-learning-puzzle-bundle",
    "description": "Create a fun and engaging early learning experience with this hands-on trio of classic Melissa &amp; Doug wooden puzzles. Kids can practice counting with self-correcting number puzzles, explore the al",
    "longDescription": "Create a fun and engaging early learning experience with this hands-on trio of classic Melissa &amp; Doug wooden puzzles. Kids can practice counting with self-correcting number puzzles, explore the alphabet by matching letters to pictures, and build simple words with the See &amp; Spell puzzle boards and colorful wooden letters. Each activity encourages trial-and-error discovery that helps children build confidence while strengthening essential skills like number recognition, vocabulary, spellin",
    "price": 44.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/Bundle_Option_1-4019.jpg?v=1774894490",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/rlprvg86ncl7ibmjkubd_4a02dcc5-c41e-426f-8d48-0baedc55bf25.jpg?v=1776108608",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/708df577dffc4956c2ae06176533113d43c23f08_dd30be2a-62d1-476a-aaa1-7bc7725c312b.jpg?v=1776108608",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8abd038ed5c3264118b5dfcf93e7f59b6b20f237_9a9747d8-86dd-4729-9f7d-7531d1025b45.jpg?v=1776108608",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2c482bf3d61152565f2d5bc51e7ba5f5e16c3f45_a11252a7-62d3-4ce6-abea-18d15b436253.jpg?v=1776175837"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "Badge: new",
      "Bundle",
      "categoryFilter: Learning Toys",
      "categoryFilter: Puzzles"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "early-learning-puzzle-bundle-v1",
        "title": "Default Title",
        "price": 44.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "simmer-stir-stove-top-play-set",
    "title": "Simmer & Stir Stovetop Play Set with Color Changing Water WOW!",
    "slug": "simmer-stir-stove-top-play-set",
    "description": "The Melissa &amp; Doug Water WOW! Stir Fry Set lets little chefs cook with magic, using only water to change play food from \"frozen\" to “cooked”! Kids can drip water from an olive oil bottle or squeez",
    "longDescription": "The Melissa &amp; Doug Water WOW! Stir Fry Set lets little chefs cook with magic, using only water to change play food from \"frozen\" to “cooked”! Kids can drip water from an olive oil bottle or squeeze it from a special spoon to watch vegetables and proteins magically change color, providing hours of mess-free, repeatable, and screen-free fun.",
    "price": 21.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/6bb3417e3cf6e0c99b1ee2a6d4ae6c67876d9997.jpg?v=1780432231",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f19556f1303756a706e7319b673d403e5b7e3b95.jpg?v=1780432231",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/32bb586211b336a172b19feee7f57a7b6fdf7585.jpg?v=1780432231",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/06d2ccae4e83e4313640efa6d1efbabec1e01a0f.jpg?v=1780432231",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f6391b73db2bd0e006b4124a6c3b92a647359cf5.jpg?v=1780432231"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "age: 3-5 years",
      "Badge: new",
      "categoryFilter: Pretend Play",
      "Collection: New Item",
      "Collection: Pretend Play"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "simmer-stir-stove-top-play-set-v1",
        "title": "Default Title",
        "price": 21.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "flip-and-fry-grill-play-set",
    "title": "Flip & Fry Grill Play Set with Color Changing Water WOW!",
    "slug": "flip-and-fry-grill-play-set",
    "description": "Grilling and frying has never been so fun! Satisfy hungry imaginations with Melissa &amp; Doug Water WOW! color-changing play food. Flip play burger, veggie burger, or pancake on the grill and griddle",
    "longDescription": "Grilling and frying has never been so fun! Satisfy hungry imaginations with Melissa &amp; Doug Water WOW! color-changing play food. Flip play burger, veggie burger, or pancake on the grill and griddle, squeeze water from the spatula when flipping, and watch colors change as food magically “cooks”! Add water to the fryer and play chicken tenders, onion rings, and fries to the fry basket to “deep fry” more treats. Serve with felt fixings and burger buns that reveal ketchup and mustard when water d",
    "price": 37.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2945a5dc9fcd59c7ef2d58b99b8cb3c662558b55.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8320c40e02c98294dbdf059690cb8afb19d430c0.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/13393_164429035.jpg?v=1759757311",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/a67d08ff2de4fa3b61b2c3310273986d4b9139a7.jpg?v=1759757311",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9b123f2685cd48d6ed2df1f09464bcaeb6e9447a.jpg?v=1759757311"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: Best Seller",
      "Badge: new",
      "badge::bestsellers"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "flip-and-fry-grill-play-set-v1",
        "title": "Default Title",
        "price": 37.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "water-wow-fruit-scented-pad",
    "title": "Scented Water WOW! Water-Reveal Pad - Fruit",
    "slug": "water-wow-fruit-scented-pad",
    "description": "The Melissa &amp; Doug Water WOW! Fruit‑Scented Pad is a reusable, no‑mess paint‑with‑water activity pad featuring 5 spiral‑bound scented coloring boards (watermelon, peach, cherry, banana, strawberry",
    "longDescription": "The Melissa &amp; Doug Water WOW! Fruit‑Scented Pad is a reusable, no‑mess paint‑with‑water activity pad featuring 5 spiral‑bound scented coloring boards (watermelon, peach, cherry, banana, strawberry) and a refillable chunky water pen. Kids color with water to reveal vibrant colors, patterns, scenes, and delicious fruit scents, then let pages dry to reset and play again. Compact and travel‑friendly, this sensory activity supports creativity, fine‑motor development, and early learning for ages 3",
    "price": 10.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/bdd39a06cefd9bb744a6ad419c1521545bbbe026.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/977f6b983e54aa207df520b14fcb921bed7bb6a3.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/41b3e8cf1ab747a043a780644c14b15337d714a6.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/eddb41806862243ce91e16b4b72b9f0b76a6cfd7.jpg?v=1758722734",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/c719f3a281a3d7fb3fdf2db8363c9ec063ad3972.jpg?v=1758722734"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "water-wow-fruit-scented-pad-v1",
        "title": "Default Title",
        "price": 10.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "old-macdonalds-farm-sound-puzzle",
    "title": "Old MacDonald's Farm Song Puzzle - 8 Pieces",
    "slug": "old-macdonalds-farm-sound-puzzle",
    "description": "Join Old MacDonald and his friendly barnyard friends as they help each other complete this classic childhood song. Pegs help children two and older easily grasp and manipulate the eight adorably illus",
    "longDescription": "Join Old MacDonald and his friendly barnyard friends as they help each other complete this classic childhood song. Pegs help children two and older easily grasp and manipulate the eight adorably illustrated pieces (farmer, cow, pig, horse, chickens, ducks, dog, and sheep). Lift the beautifully illustrated wooden puzzle pieces to hear Old MacDonald start the song (“Old MacDonald had a farm, E-I-E-I-O!”), and each animal complete its part (for example, the pig sings, “And on that farm he had a pig",
    "price": 18.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/6830c852e8e2dac09efeac90575bf540a23fbc08.jpg?v=1740414603",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/3b9f91d4c491578eedcb3bba99669fb11f8a33ef_4cee10fa-b613-4a76-95dd-2293b9ca16fc.jpg?v=1740414603",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/079347bdab2572f23aee5873659497aed1a952a4.jpg?v=1740414603",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/fd2999ab0ea1bfc0757b1a249aa88b51ec8401bd.jpg?v=1740414603",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/6784ff9c3c859745ab5e240b417b078036649ac7.jpg?v=1740414603"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "age: 2-3 years",
      "categoryFilter: Arts & Crafts",
      "Collection: Puzzles",
      "Collection: Top Item",
      "customType: Animal & Nature Puzzles"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "old-macdonalds-farm-sound-puzzle-v1",
        "title": "Default Title",
        "price": 18.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "elephant-2-in-1-wooden-puzzle",
    "title": "Elephant 2-in-1 Wooden Puzzle",
    "slug": "elephant-2-in-1-wooden-puzzle",
    "description": "This unique 12 piece puzzle set offers double the fun with different pictures on each side of the puzzle pieces. The Elephant 2-in-1 Wooden Puzzle encourages creativity and problem-solving, making it",
    "longDescription": "This unique 12 piece puzzle set offers double the fun with different pictures on each side of the puzzle pieces. The Elephant 2-in-1 Wooden Puzzle encourages creativity and problem-solving, making it a delightful challenge for young minds. Crafted from sturdy wooden pieces, it's built to withstand endless play and exploration. The Elephant 2-in-1 Wooden Puzzle is a must-have for any toy or puzzle collection, blending engaging, educational play with exceptional craftsmanship.\nWhy You Will Love Th",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle-elephant-2011068001-1_d5373121-76d3-4535-b784-3c272b037c92.jpg?v=1750687590",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle-elephant-2011068001-4_23f7b2a8-fd98-4306-9ff1-587f1f073ead.jpg?v=1750687590",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle-elephant-2011068001-5_a5ee210c-e527-4864-be33-ac5491b3f0b4.jpg?v=1750687590",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle-elephant-2011068001-7_cec14888-71d0-426c-8e27-8a3300752fa4.jpg?v=1750687590",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle-elephant-2011068001-9_e1a4b1f8-8fad-4685-9789-545b2ed5305d.jpg?v=1750687590"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "elephant-2-in-1-wooden-puzzle-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "sticker-wow-marshall-bundle",
    "title": "Sticker WOW!™ PAW Patrol Marshall Bundle: Activity Pad & Sticker Stamper + Mini Activity Pad and 200 Refill Stickers",
    "slug": "sticker-wow-marshall-bundle",
    "description": "The Sticker WOW!™ PAW Patrol Marshall Bundle lets kids play with stickers in a whole new way. Using Marshall — the adorable, collectible PAW Patrol fire pup stamper — kids can stamp PAW‑Patrol‑themed",
    "longDescription": "The Sticker WOW!™ PAW Patrol Marshall Bundle lets kids play with stickers in a whole new way. Using Marshall — the adorable, collectible PAW Patrol fire pup stamper — kids can stamp PAW‑Patrol‑themed stickers onto a 24‑page activity pad, a bonus 24‑page mini pad, and other creative art projects. With 500 total stickers, children enjoy fidget‑friendly stamping while practicing matching, counting, and search‑and‑find skills inspired by their favorite rescue pup.",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/1ffe4bbdf8262fd3135d0f0c9cf1174947f0fd06.jpg?v=1753818025",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/1f31c21ab89648859a25f2aa9cb3eccdfdc19c3b.jpg?v=1753818025",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/b89256b584de9f409e5855215dcc9dd4736b4931.jpg?v=1753818025",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/ada567260620edaaeb282286ae766e5cc51c89f6.jpg?v=1753818025",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/90c15100ad3f9df3134495cab5a54b65066bf877.jpg?v=1753818025"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "age: 6-8 years",
      "back to school 2025"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "sticker-wow-marshall-bundle-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "pets-jigsaw-puzzles-in-a-box",
    "title": "Wooden Jigsaw Puzzles in a Box - Pets",
    "slug": "pets-jigsaw-puzzles-in-a-box",
    "description": "Set includes four wooden, 12-piece pet jigsaw puzzles-- a fish, a dog, a cat and a bird-- each stored in a separate compartment of a sturdy wooden box! The slide-on box lid doubles as a convenient puz",
    "longDescription": "Set includes four wooden, 12-piece pet jigsaw puzzles-- a fish, a dog, a cat and a bird-- each stored in a separate compartment of a sturdy wooden box! The slide-on box lid doubles as a convenient puzzle board! Each puzzle piece is shape-coded on the back for easy sorting. Great for travel! This product is certified by the Forest Stewardship Council. FSC certification ensures that products come from responsibly managed forests that provide environmental, social, and economic benefits, and that f",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/ac1bd60587fa4df85640c10c3acf1c3ce9bb2eae.jpg?v=1702648151",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f08a7c97722df3a60243429085dca9286e6d73f8.jpg?v=1702648146",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e71cfc4da7ced74c8384cc9bf5ab4c0b66f9bd89.jpg?v=1702648152",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/98ea6decbddea72475cc905de4dcf9b3605b4f77.jpg?v=1702648154",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e30e1971b9d282b6b6754b675038ebf46e00b02f.jpg?v=1702648156"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Puzzles",
      "Collection: Core Item",
      "Collection: Puzzles",
      "customType: Animal & Nature Puzzles"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pets-jigsaw-puzzles-in-a-box-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "large-farm-jumbo-knob-puzzle-8-pieces",
    "title": "Farm Friends Jumbo Peg Puzzle - 8 Pieces",
    "slug": "large-farm-jumbo-knob-puzzle-8-pieces",
    "description": "The Melissa &amp; Doug Deluxe Jumbo Knob Puzzle features farm friends that are brightly colored and feature bold outlines. Each puzzle piece is constructed of extra thick, durable wood, and features a",
    "longDescription": "The Melissa &amp; Doug Deluxe Jumbo Knob Puzzle features farm friends that are brightly colored and feature bold outlines. Each puzzle piece is constructed of extra thick, durable wood, and features a jumbo wooden knob so little ones can easily grasp each shape. The eight-piece puzzle includes a chicken, pig, sheep, duck, goat, cow, horse, and a happy farmer. Each piece has a full-color matching picture underneath it to help kids recognize the item. Playing with the puzzle is fun and engaging fo",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_07d0da72-7672-4d7a-8d50-79343de268e3.jpg?v=1718816253",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/cd3204f17831fd40c9c9e16e7c1e021695ae260b.jpg?v=1718816257",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/831e614d85b74654bdf560a5f1839fa268f61ae9.jpg?v=1718816260",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/53ce63f946a00bdcc0af2ae2af67a2d32f9ad1d1.jpg?v=1718816263",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e3d1b48fc36b6befa6c6cd2f9a7dbd47d91cf3f2.jpg?v=1718816267"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "1 Year Old Easter Basket",
      "age: 1-2 years",
      "Baby & Toddler",
      "Baby & Toddler Best Sellers",
      "Baby Easter Basket"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "large-farm-jumbo-knob-puzzle-8-pieces-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "beneath-the-waves-search-find-floor-puzzle-48-pieces",
    "title": "Search & Find Beneath the Waves Floor Puzzle - 48 Pieces",
    "slug": "beneath-the-waves-search-find-floor-puzzle-48-pieces",
    "description": "Dive into an underwater adventure with the Melissa &amp; Doug Beneath the Waves Search and Find Floor Puzzle! This jumbo 48-piece puzzle measures over 4 feet long when assembled and features a vibrant",
    "longDescription": "Dive into an underwater adventure with the Melissa &amp; Doug Beneath the Waves Search and Find Floor Puzzle! This jumbo 48-piece puzzle measures over 4 feet long when assembled and features a vibrant ocean scene filled with colorful marine life and hidden objects to spot and count. A visual guide is printed right on the puzzle to make search-and-find play easy and fun—no reading required! This interactive puzzle is a wonderful addition to any collection of preschool toys for kids and is just ri",
    "price": 16.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8f72cbbd6c749cd6a99de07d20333dfca97c0c29.jpg?v=1772468416",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e8bae0b7b409cc672951dcd4f1e7255de4173fcb.jpg?v=1772468416",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/862e1679a00c8d5d8c65991e522369294196e2f3.jpg?v=1772468416",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/25217bb6d55bde8372e21b2db0ae082bc6c22ace.png?v=1772468416",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/1eb07d7353ddbe51d6c7d17fcf9db6e649fbe73b.png?v=1772468416"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new",
      "categoryFilter: Puzzles",
      "Collection: New Item"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "beneath-the-waves-search-find-floor-puzzle-48-pieces-v1",
        "title": "Default Title",
        "price": 16.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "glow-in-the-dark-unicorn-floor-puzzle",
    "title": "Glow-in-the-Dark Unicorn Floor Puzzle - 48 Pieces",
    "slug": "glow-in-the-dark-unicorn-floor-puzzle",
    "description": "Unleash the magic with the Melissa &amp; Doug Glow-in-the-Dark Unicorn Floor Puzzle! This exciting addition to Melissa &amp; Dougs selection of kids puzzles features 48 jumbo cardboard pieces that, wh",
    "longDescription": "Unleash the magic with the Melissa &amp; Doug Glow-in-the-Dark Unicorn Floor Puzzle! This exciting addition to Melissa &amp; Dougs selection of kids puzzles features 48 jumbo cardboard pieces that, when assembled, reveals a captivating unicorn scene featuring both a grown unicorn and a baby unicorn. Set amidst a whimsical background of a castle, rainbow, and playful animals, kids will love piecing together this enchanting floor puzzle. Once completed in a well-lit room, turn off the lights and w",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/30f6cf5312a898914683875c18ce6251be134080.jpg?v=1772466968",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/280cf0d608953c2cad68cf511ea6753e42a1a157.jpg?v=1772466968",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2a355c4eddc466c63b270cc9b993d14b76a30d1d.jpg?v=1772466968",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/41b0a72422efeb1b516d90c7219236d5e940adba.png?v=1772466968",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/217bc5ce59794d218d8caea6a089f0f1972a1308.png?v=1772466968"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 3-5 years",
      "Badge: Best Seller",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "glow-in-the-dark-unicorn-floor-puzzle-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "busy-barn-yard-shaped-floor-puzzle-32-pieces",
    "title": "Busy Barn Shaped Floor Puzzle - 32 Pieces",
    "slug": "busy-barn-yard-shaped-floor-puzzle-32-pieces",
    "description": "Explore the exciting life on a farm with this 32-piece barn-shaped floor puzzle for kids. The completed scene will measure 3 x 2 feet and features common farm animals and their lovable babies inside t",
    "longDescription": "Explore the exciting life on a farm with this 32-piece barn-shaped floor puzzle for kids. The completed scene will measure 3 x 2 feet and features common farm animals and their lovable babies inside the barn and around the yard, giving kids many details to discover, point out and talk about. An illustrated guide is included to help children recognize picture elements and match pieces as they assemble the puzzle independently. The large, wipe-clean pieces are sized for young hands and designed fo",
    "price": 16.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d40c77f8bd823f4eb16e4d6fdc8157782517946a.jpg?v=1772468056",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/ea8625e2c62a3e5b47817eae0aaac23d16d567f2.jpg?v=1772468056",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d2c47ffefb54aea6692fa022d73dece077feeb13.jpg?v=1772468056",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/1403921d834462309080fa8fc7f44feedcfdcfb3.png?v=1772468056",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/59aa8a7e4eaf38ba00015f644f1f2d88b9e442cf.png?v=1772468056"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new",
      "categoryFilter: Puzzles",
      "Collection: New Item"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "busy-barn-yard-shaped-floor-puzzle-32-pieces-v1",
        "title": "Default Title",
        "price": 16.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "safari-floor-puzzle-100-pieces",
    "title": "Safari Floor Puzzle - 100 Pieces",
    "slug": "safari-floor-puzzle-100-pieces",
    "description": "The jumbo Safari Floor Puzzle features beautiful original artwork that depicts a scene from the African plains. Kids can learn about different kinds of animals that make the savannah their home, as we",
    "longDescription": "The jumbo Safari Floor Puzzle features beautiful original artwork that depicts a scene from the African plains. Kids can learn about different kinds of animals that make the savannah their home, as well as recognize some of their favorites including giraffes, an elephant, and a zebra. The large floor puzzle measures over four feet long when it's assembled, and the 100 extra-thick cardboard pieces feature an easy-to-clean surface to keep it looking like new. Playing with this Safari puzzle is a g",
    "price": 16.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2023-11-02_4a2318b5-50a6-4030-9c6e-0ba47d97e3f8.jpg?v=1698935078",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f606d5385ec460de3074fcf356e7f64ff3816740.jpg?v=1698935081",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4ef965faa93d00fcafe01cabadb5e674de6ac090.jpg?v=1698935084",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/fd982b80718a0b740bb22229d540c3a0f3d9af9f.jpg?v=1698935087",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e5451c1dd84124fd368f74b654288b96909c78fd.jpg?v=1698935090"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 6-8 years",
      "categoryFilter: Puzzles",
      "Collection: Amazon Exclusive",
      "Collection: Puzzles",
      "customType: Animal & Nature Puzzles"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "safari-floor-puzzle-100-pieces-v1",
        "title": "Default Title",
        "price": 16.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "under-the-sea-wooden-jigsaw-puzzle-24-pieces",
    "title": "Wooden Jigsaw Puzzle - Under the Sea - 24 Pieces",
    "slug": "under-the-sea-wooden-jigsaw-puzzle-24-pieces",
    "description": "From sea star to jellyfish, this 24-piece wooden jigsaw puzzle is filled with colorful ocean life! Discover the wonders of the deep blue sea by assembling this fascinating underwater scene. This color",
    "longDescription": "From sea star to jellyfish, this 24-piece wooden jigsaw puzzle is filled with colorful ocean life! Discover the wonders of the deep blue sea by assembling this fascinating underwater scene. This colorful kids' puzzle comes packaged in a sturdy wooden tray, providing a stable play surface and easy storage.",
    "price": 13.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5b800519ce45b20f4a286e0b3a4213f18b390a66.jpg?v=1702647671",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9243a14b237544f0b5407cb8face951bfa6b1835.jpg?v=1702647668",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2e9c85ff3bbbf3f41c26f6c77b2100b0f8779021.jpg?v=1702647674",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9243a14b237544f0b5407cb8face951bfa6b1835_ae795cd8-e1aa-4e2d-bebb-a31ac82f19e6.jpg?v=1702647691",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_14528b03-5c6b-4fda-b7f1-d10476247c4b.jpg?v=1718817339"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "categoryFilter: Puzzles",
      "Collection: Core Item",
      "Collection: Puzzles",
      "customType: Animal & Nature Puzzles"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "under-the-sea-wooden-jigsaw-puzzle-24-pieces-v1",
        "title": "Default Title",
        "price": 13.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "forest-friends-touch-feel-puzzle",
    "title": "Forest Friends Touch & Feel Puzzle",
    "slug": "forest-friends-touch-feel-puzzle",
    "description": "The Melissa &amp; Doug Forest Friends Touch &amp; Feel Puzzle is a 5-piece wooden puzzle that offers a unique sensory experience. Little ones match chunky wooden animal pieces to the colorful, squishy",
    "longDescription": "The Melissa &amp; Doug Forest Friends Touch &amp; Feel Puzzle is a 5-piece wooden puzzle that offers a unique sensory experience. Little ones match chunky wooden animal pieces to the colorful, squishy silicone textures in the puzzle board wells, building fine motor skills, color recognition, and problem-solving abilities through fun, hands-on play.",
    "price": 15.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/86462570bf02a226ec823118d7498d50aafd9785.jpg?v=1772466246",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/51f1e72ada16821a466caac6b60c073be7c0acec.jpg?v=1772466246",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/614578b4a436efff7261de6cda28348f02b05bc3.jpg?v=1772466246",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/8d31f89719acd8d17b019299fb2f3a42310bc90b.png?v=1772466246",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4953a292d30ce9fb5eeda10c192fcf48a5f55085.png?v=1772466246"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "2 Year Old Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years",
      "baby & toddler",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "forest-friends-touch-feel-puzzle-v1",
        "title": "Default Title",
        "price": 15.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "happy-hens-push-to-pop-puzzle",
    "title": "Happy Hens Push to Pop Puzzle",
    "slug": "happy-hens-push-to-pop-puzzle",
    "description": "The Melissa &amp; Doug Happy Hens Wooden Push to Pop Puzzle is a delightful press-the-button learning puzzle that teaches counting through hands-on play. Toddlers can press numbered buttons to make th",
    "longDescription": "The Melissa &amp; Doug Happy Hens Wooden Push to Pop Puzzle is a delightful press-the-button learning puzzle that teaches counting through hands-on play. Toddlers can press numbered buttons to make the hens pop out of their roosts, then count the matching number of eggs hiding underneath, building motor and number skills and an understanding of cause-and-effect. This product is certified by the Forest Stewardship Council. FSC certification ensures that products come from responsibly managed fore",
    "price": 15.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5180bb66499d651c6a6cd15a713195fa24e62706.jpg?v=1772467186",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/0cab90177c95e618118e853c2614f067fdfe037b.jpg?v=1772467186",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/276a2a0e8e1184147ad82873a0f682c759ef5e89.jpg?v=1772467186",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f228bea2150d213f49d64a389ff8fcd18e94aca1.png?v=1772467186",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/cd908dd54e216c7b086350cb84bb839830be1fda.png?v=1772467186"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "2 Year Old Easter Basket",
      "age: 2-3 years",
      "age: 3-5 years",
      "baby & toddler",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "happy-hens-push-to-pop-puzzle-v1",
        "title": "Default Title",
        "price": 15.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "world-map-floor-puzzle-33-pieces",
    "title": "Map Floor Puzzle - 51 Pieces",
    "slug": "world-map-floor-puzzle-33-pieces",
    "description": "Learn all the 50 states with this 51-piece USA Map Floor Puzzle. The completed 3 x 2 ft map shows each state with its name, capital, borders, and a themed illustration that highlights a regional featu",
    "longDescription": "Learn all the 50 states with this 51-piece USA Map Floor Puzzle. The completed 3 x 2 ft map shows each state with its name, capital, borders, and a themed illustration that highlights a regional feature or landmark. An illustrated guide is included to help kids match shapes, colors, and details as they assemble the map. As children sort and connect the pieces, they build spatial reasoning, fine motor control, and early geography knowledge. The large cardboard pieces wipe clean and are sized for",
    "price": 16.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/639f3ef311139361bf2980e730d60651aacfe9bd.jpg?v=1772467936",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/f965b4f48396f7212558f73d5db3775c72c1dc2a.jpg?v=1772467936",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/dec8647c41935632677f0ebbd6f94943a38f2977.jpg?v=1772467936",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2811bc212cdce67d418f946e7ecda621ceb41267.png?v=1772467936",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/0c6b4c82a54c99113b23b502518cec9fda3dcfa2.png?v=1772467936"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "age: 3-5 years",
      "age: 6-8 years",
      "Badge: new",
      "categoryFilter: Puzzles",
      "Collection: New Item"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "world-map-floor-puzzle-33-pieces-v1",
        "title": "Default Title",
        "price": 16.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-realistic-montessori-doll-girl",
    "title": "Realistic Doll - Girl",
    "slug": "miniland-realistic-montessori-doll-girl",
    "description": "Perfectly sized for small hands and resilient enough for daily use, each Realistic Doll from Miniland features lifelike details and comes in a variety of skin tones and facial features. Their soft vin",
    "longDescription": "Perfectly sized for small hands and resilient enough for daily use, each Realistic Doll from Miniland features lifelike details and comes in a variety of skin tones and facial features. Their soft vinyl bodies are lightly vanilla-scented and safe for ages 10 months and up. \nWhy You'll Love Miniland Realistic Dolls:\n\n\nSupports Social Development: Encourages empathy, cooperation, and inclusive  dynamics through pretend play.\n\nRepresentation Matters: Available in a variety of ethnicities to help ch",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Girl.jpg?v=1753304515",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Girl-Asian.jpg?v=1754612420",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Girl-Black.jpg?v=1754612420",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Girl-Blonde-Hair.jpg?v=1754612420",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Girl-Hispanic.jpg?v=1753304521"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-realistic-montessori-doll-girl-v1",
        "title": "Realistic Montessori Doll - Black Girl",
        "price": 39.99,
        "available": false
      },
      {
        "id": "miniland-realistic-montessori-doll-girl-v2",
        "title": "Realistic Montessori Doll - Asian Girl",
        "price": 39.99,
        "available": true
      },
      {
        "id": "miniland-realistic-montessori-doll-girl-v3",
        "title": "Realistic Montessori Doll - Hispanic Girl",
        "price": 39.99,
        "available": false
      },
      {
        "id": "miniland-realistic-montessori-doll-girl-v4",
        "title": "Realistic Montessori Doll - White Girl with Red Hair",
        "price": 39.99,
        "available": true
      },
      {
        "id": "miniland-realistic-montessori-doll-girl-v5",
        "title": "Realistic Montessori Doll - White Girl with Blonde Hair",
        "price": 39.99,
        "available": false
      },
      {
        "id": "miniland-realistic-montessori-doll-girl-v6",
        "title": "Realistic Montessori Doll - Native Girl",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-realistic-montessori-doll-boy",
    "title": "Realistic Doll - Boy",
    "slug": "miniland-realistic-montessori-doll-boy",
    "description": "These 15\" Realistic Boy Dolls from Miniland offer children a meaningful way to explore emotions, diversity, and self-expression through pretend play. Designed with anatomically correct features and a",
    "longDescription": "These 15\" Realistic Boy Dolls from Miniland offer children a meaningful way to explore emotions, diversity, and self-expression through pretend play. Designed with anatomically correct features and a variety of skin tones and cultural backgrounds, these dolls help children learn to value similarities and differences while building essential social-emotional skills.\nWhy You'll Love Miniland Realistic Boy Dolls:\n\n\nPromotes Inclusive Play: Offers realistic representation of diverse ethnicities and",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Boy.jpg?v=1754610086",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Boy-White.jpg?v=1754612420",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Boy-Asian.jpg?v=1753304498",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Boy-Black.jpg?v=1754612420",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Doll-Boy-Hispanic.jpg?v=1754612420"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-realistic-montessori-doll-boy-v1",
        "title": "Realistic Montessori Doll - Hispanic Boy",
        "price": 39.99,
        "available": true
      },
      {
        "id": "miniland-realistic-montessori-doll-boy-v2",
        "title": "Realistic Montessori Doll - Black Boy",
        "price": 39.99,
        "available": true
      },
      {
        "id": "miniland-realistic-montessori-doll-boy-v3",
        "title": "Realistic Montessori Doll - Asian Boy",
        "price": 39.99,
        "available": true
      },
      {
        "id": "miniland-realistic-montessori-doll-boy-v4",
        "title": "Realistic Montessori Doll - White Boy",
        "price": 39.99,
        "available": true
      },
      {
        "id": "miniland-realistic-montessori-doll-boy-v5",
        "title": "Realistic Montessori Doll - Native Boy",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-newborn-baby-doll-boy-multiple-styles",
    "title": "Realistic Baby Doll - Boy",
    "slug": "miniland-newborn-baby-doll-boy-multiple-styles",
    "description": "Introduce children to the values of empathy and cultural understanding with Miniland’s 12 5/8\" Realistic Baby Boy Dolls. Designed with realistic anatomical features and a range of skin tones and ethni",
    "longDescription": "Introduce children to the values of empathy and cultural understanding with Miniland’s 12 5/8\" Realistic Baby Boy Dolls. Designed with realistic anatomical features and a range of skin tones and ethnic backgrounds, these smaller-scale dolls are a powerful tool for meaningful learning and play. These lifelike dolls offer children the opportunity to care, explore, and better understand themselves and the world around them. \nWhy You'll Love These Baby Boy Dolls:\n\n\nRepresents Real-World Diversity: D",
    "price": 26.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Boy.jpg?v=1754611286",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Boy-Asian.jpg?v=1753304486",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Boy-Black.jpg?v=1754611286",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Boy-Hispanic.jpg?v=1753304489",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Boy-White.jpg?v=1754611286"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years",
      "3 to 5 years LH"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-newborn-baby-doll-boy-multiple-styles-v1",
        "title": "Realistic Montessori Baby Doll - White Boy",
        "price": 26.99,
        "available": false
      },
      {
        "id": "miniland-newborn-baby-doll-boy-multiple-styles-v2",
        "title": "Realistic Montessori Baby Doll - Hispanic Boy",
        "price": 26.99,
        "available": true
      },
      {
        "id": "miniland-newborn-baby-doll-boy-multiple-styles-v3",
        "title": "Realistic Montessori Baby Doll - Black Boy",
        "price": 26.99,
        "available": true
      },
      {
        "id": "miniland-newborn-baby-doll-boy-multiple-styles-v4",
        "title": "Realistic Montessori Baby Doll - Asian Boy",
        "price": 26.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-realistic-montessori-baby-doll-girl",
    "title": "Realistic Baby Doll - Girl",
    "slug": "miniland-realistic-montessori-baby-doll-girl",
    "description": "These Realistic 12 5/8\" Baby Girl Dolls from Miniland make ideal educational and play tools for nurturing empathy, self-awareness, and an appreciation for diversity in young children. Available in a r",
    "longDescription": "These Realistic 12 5/8\" Baby Girl Dolls from Miniland make ideal educational and play tools for nurturing empathy, self-awareness, and an appreciation for diversity in young children. Available in a range of ethnicities and skin tones, each anatomically correct doll invites children to care, connect, and discover the beauty of differences through hands-on, inclusive play.\nWhy You'll Love These Realistic Baby Dolls:\n\n\nMeaningful Representation: Available in multiple ethnicities so every child can",
    "price": 26.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Baby-Doll-Girl.jpg?v=1754611286",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Girl-Asian.jpg?v=1753304507",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Girl-Black.jpg?v=1753304508",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Girl-Hispanic.jpg?v=1753304510",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Realistic-Montessori-Baby-Doll-Girl-White.jpg?v=1753304511"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-realistic-montessori-baby-doll-girl-v1",
        "title": "Realistic Montessori Baby Doll - Black Girl",
        "price": 26.99,
        "available": true
      },
      {
        "id": "miniland-realistic-montessori-baby-doll-girl-v2",
        "title": "Realistic Montessori Baby Doll - White Girl",
        "price": 26.99,
        "available": true
      },
      {
        "id": "miniland-realistic-montessori-baby-doll-girl-v3",
        "title": "Realistic Montessori Baby Doll - Asian Girl",
        "price": 26.99,
        "available": false
      },
      {
        "id": "miniland-realistic-montessori-baby-doll-girl-v4",
        "title": "Realistic Montessori Baby Doll - Hispanic Girl",
        "price": 26.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "bella-luna-waldorf-weighted-doll-dark-skin-tone",
    "title": "Bella Luna Waldorf Doll - Dark Skin Tone",
    "slug": "bella-luna-waldorf-weighted-doll-dark-skin-tone",
    "description": "Welcome a lovingly handcrafted Waldorf Doll from Bella Luna Toys. This sweet and extra soft heavy baby doll is designed to comfort and inspire and made in an ethical fair-trade workshop. Thoughtfully",
    "longDescription": "Welcome a lovingly handcrafted Waldorf Doll from Bella Luna Toys. This sweet and extra soft heavy baby doll is designed to comfort and inspire and made in an ethical fair-trade workshop. Thoughtfully weighted with natural cotton and mustard seeds, its soft, organic body offers gentle sensory feedback to provide grounding and the familiar feeling of holding a real baby. With its simple features and open-ended design, this beautifully handcrafted Waldorf-style doll allows children to project their",
    "price": 95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Bella-Luna-Toys-Waldorf-Baby-Doll-Dark-Skin_8cf0cc8e-31fd-4508-8494-4d4fa776e54f.jpg?v=1753798868",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/bella-luna-toys-waldorf-baby-doll-ls.jpg?v=1753798868",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/bella-luna-toys-waldorf-baby-doll-dark-skin-tidewater_cheeks.jpg?v=1753798869",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/bella-luna-toys-waldorf-baby-doll-dark-skin-rosehip_c703ad3e-89b7-45f0-9bc2-9252fe801aa2.jpg?v=1753798868",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/bella-luna-toys-waldorf-baby-doll-dark-skin-mossagate-2.jpg?v=1753798869"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bella-luna-waldorf-weighted-doll-dark-skin-tone-v1",
        "title": "Blue",
        "price": 95,
        "available": true
      },
      {
        "id": "bella-luna-waldorf-weighted-doll-dark-skin-tone-v2",
        "title": "Green",
        "price": 95,
        "available": true
      },
      {
        "id": "bella-luna-waldorf-weighted-doll-dark-skin-tone-v3",
        "title": "Rose",
        "price": 95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "bella-luna-waldorf-weighted-doll-light-skin-tone",
    "title": "Bella Luna Waldorf Doll - Light Skin Tone",
    "slug": "bella-luna-waldorf-weighted-doll-light-skin-tone",
    "description": "This beautifully handcrafted, weighted Bella Luna Waldorf Doll welcomes empathy, emotional regulation, and imaginative role-play. With a soft, organic body filled with natural cotton and mustard seeds",
    "longDescription": "This beautifully handcrafted, weighted Bella Luna Waldorf Doll welcomes empathy, emotional regulation, and imaginative role-play. With a soft, organic body filled with natural cotton and mustard seeds, this doll provides gentle sensory feedback to offer comfort, grounding, and the feeling of holding a real baby. \nThe doll’s simple facial features and distinct head shape encourage open-ended play and allow children to project their own emotions and stories and is lovingly made by skilled artisans",
    "price": 95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Bella-Luna-Toys-Waldorf-Baby-Doll-Light-Skin_cheeks.jpg?v=1753798316",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/bella-luna-toys-waldorf-baby-doll-ls_ef16a42b-6197-4607-8864-15afbbcef096.jpg?v=1753798316",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/bella-luna-toys-waldorf-baby-doll-light-skin-mossagate_cheeks.jpg?v=1753798316",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/bella-luna-toys-waldorf-baby-doll-light-skin-rosehip_cheeks.jpg?v=1753798316",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/bella-luna-toys-waldorf-baby-doll-light-skin-tidewater_cheeks.jpg?v=1753798316"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bella-luna-waldorf-weighted-doll-light-skin-tone-v1",
        "title": "Blue",
        "price": 95,
        "available": true
      },
      {
        "id": "bella-luna-waldorf-weighted-doll-light-skin-tone-v2",
        "title": "Green",
        "price": 95,
        "available": true
      },
      {
        "id": "bella-luna-waldorf-weighted-doll-light-skin-tone-v3",
        "title": "Rose",
        "price": 95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-wheelchair-for-15-dolls",
    "title": "Wooden Doll Wheelchair",
    "slug": "miniland-wheelchair-for-15-dolls",
    "description": "Invite important conversations and inclusive learning into play with the Miniland Wooden Doll Wheelchair. Sized to fit Miniland dolls up to 15\", this beautifully crafted wooden accessory helps childre",
    "longDescription": "Invite important conversations and inclusive learning into play with the Miniland Wooden Doll Wheelchair. Sized to fit Miniland dolls up to 15\", this beautifully crafted wooden accessory helps children understand different abilities, practice empathy, and engage in thoughtful, care-based role-play.\nBuilt from sturdy wood with smooth-rolling wheels and a bright, comfortable fabric seat, it’s the perfect addition to doll play to reflect real-world diversity and foster acceptance from an early age.",
    "price": 65.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-wooden-doll-wheelchair.jpg?v=1753303304",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-wooden-doll-wheelchair-2.jpg?v=1753303304",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-wooden-doll-wheelchair-ls.jpg?v=1753303304",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-wooden-doll-wheelchair-ls-2.jpg?v=1753303304",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-wooden-doll-wheelchair-ls-3.jpg?v=1753303304"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-wheelchair-for-15-dolls-v1",
        "title": "Default Title",
        "price": 65.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "hanging-doorway-play-store",
    "title": "Hanging Doorway Play Store",
    "slug": "hanging-doorway-play-store",
    "description": "To market, to market to buy all kinds of treasures! With this compact and adorably illustrated Doorframe Play Store children can set up shop by simply extending and setting the included telescopic bar",
    "longDescription": "To market, to market to buy all kinds of treasures! With this compact and adorably illustrated Doorframe Play Store children can set up shop by simply extending and setting the included telescopic bar into a doorframe. In seconds they will be ready for business and can create their own market sign to place into the clear practical pocket on their storefront. Market goods can be attached with the included clips to the firmly sewn outer cord to create displays for eager shoppers. With two pockets",
    "price": 59.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-store-306967-1.jpg?v=1706809895",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-store-306967-ls1.jpg?v=1706809900",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-store-306967-2.jpg?v=1706809900",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-store-306967-3.jpg?v=1706809900",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/play-store-306967-ls2.jpg?v=1706809893"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "50offMay25"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "hanging-doorway-play-store-v1",
        "title": "Default Title",
        "price": 59.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "snug-up-doll-philine",
    "title": "Snug Up Doll Philine",
    "slug": "snug-up-doll-philine",
    "description": "Hello, Philine! This cuddly friend is ready to charm everyone with her dashing red hair and sweet freckles. Wearing a sweet polka dot dress and with a pink flower in her hair, Philine is dressed for a",
    "longDescription": "Hello, Philine! This cuddly friend is ready to charm everyone with her dashing red hair and sweet freckles. Wearing a sweet polka dot dress and with a pink flower in her hair, Philine is dressed for any adventure. This cozy doll is perfectly sized for little hands and is easy to tuck into any bag for travel. Designed to be extra soft and soothing, this fabric doll will be a steady companion throughout the early years.\n\nCuddly soft body to cuddle and love\nPerfect gift for all doll moms and dads\nA",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-philine-306947-1.jpg?v=1698432616",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-philine-306947-ls1.jpg?v=1698432620",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-philine-306947-ls3.jpg?v=1705340642",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-philine-306947-ls4.jpg?v=1705340642",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-philine-306947-ls5.jpg?v=1705340642"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "Baby Toys"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "snug-up-doll-philine-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "ms-rachel-1st-words-flash-cards",
    "title": "Ms. Rachel™ First Words Sensory Cards",
    "slug": "ms-rachel-1st-words-flash-cards",
    "description": "The Ms. Rachel™ First Words Sensory Cards help little learners connect words to what they hear, see, and feel through rich, multi‑sensory play. This set includes 30 double‑sided cards featuring early",
    "longDescription": "The Ms. Rachel™ First Words Sensory Cards help little learners connect words to what they hear, see, and feel through rich, multi‑sensory play. This set includes 30 double‑sided cards featuring early first words paired with vibrant illustrations, touchable textures, peek‑a‑boo flaps, and even a mirror. Developed with Ms. Rachel and early learning experts, these cards support vocabulary building, memory skills, and sensory development from infancy through toddlerhood.",
    "price": 15.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/250babc577649afa098536bc8a96a2caa524cad2.jpg?v=1752858055",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/e1f9350dbf4fedb4e18d00db9571d4d07d8a486d.jpg?v=1752858055",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/34c9249e905559f84904bb8164c2f610da6e461a.jpg?v=1752858055",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/608287d76e66e111b143a338a4bf03269c6e74b1.jpg?v=1752858055",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/ce0aa060a4e5117d9a92af4e477c7fd03f21fc12.jpg?v=1752858055"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "1 Year Old Easter Basket",
      "3 Year Old Easter Basket",
      "4 Year Old + Easter Basket",
      "age: 1-2 years",
      "age: 2-3 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ms-rachel-1st-words-flash-cards-v1",
        "title": "Default Title",
        "price": 15.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-real-madrid-asian-girl-doll",
    "title": "Real Madrid Official Soccer Girl Doll (8.25\") - Asian",
    "slug": "miniland-real-madrid-asian-girl-doll",
    "description": "Celebrate the joy of soccer through inclusive imaginative play with the officially licensed Real Madrid Baby Doll from Miniland. Dressed in the club's iconic home kit, this 8.25-inch doll with Asian f",
    "longDescription": "Celebrate the joy of soccer through inclusive imaginative play with the officially licensed Real Madrid Baby Doll from Miniland. Dressed in the club's iconic home kit, this 8.25-inch doll with Asian features invites children to recreate exciting matches, invent their own soccer stories, and experience the excitement of the world's game from an early age. By reflecting the diversity found on soccer fields around the world, this doll encourages empathy, inclusion, and respect while helping childre",
    "price": 25.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Asian_Girl_Doll-15006-1.jpg?v=1784316645",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Asian_Girl_Doll-15006-2.jpg?v=1784316646",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Asian_Girl_Doll-15006-5.jpg?v=1784316645",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Asian_Girl_Doll-15006-4.jpg?v=1784316645",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Asian_Girl_Doll-15006-3.jpg?v=1784316645"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-real-madrid-asian-girl-doll-v1",
        "title": "Default Title",
        "price": 25.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "creative-play-wooden-eggs-play-food-set",
    "title": "Creative Play – Wooden Eggs Play Food Set",
    "slug": "creative-play-wooden-eggs-play-food-set",
    "description": "Crack, cook, and create with this playful egg carton companion! Bring farm-fresh fun to the play kitchen with this realistic wooden egg set. Designed for imaginative cooking and role play, the set inc",
    "longDescription": "Crack, cook, and create with this playful egg carton companion! Bring farm-fresh fun to the play kitchen with this realistic wooden egg set. Designed for imaginative cooking and role play, the set includes four wooden eggs, three multi-colored whole ones and one that can be “cracked” open to reveal removable yolk.\nPerfect for pretend breakfasts, baking adventures, or grocery store play, the eggs are neatly packaged in a sturdy cardboard carton for realistic storage and display.\nWhy You Will Love",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/creative-play-eggs-2012299001-1.jpg?v=1760993713",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/creative-play-eggs-2012299001-ls.jpg?v=1760993979",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/creative-play-eggs-2012299001-2.jpg?v=1760993979",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/creative-play-eggs-2012299001-5.jpg?v=1760993979",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/creative-play-eggs-2012299001-6.jpg?v=1760993979"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "creative-play-wooden-eggs-play-food-set-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-realistic-montessori-doll-black-girl",
    "title": "My Friends & Me - 15\" Black Doll - Girl",
    "slug": "miniland-realistic-montessori-doll-black-girl",
    "description": "This 15\" Miniland Balc Girl Doll invites children to celebrate identity through compassionate play. With natural curly hair, realistic detailing, and an anatomically correct body, this doll serves as",
    "longDescription": "This 15\" Miniland Balc Girl Doll invites children to celebrate identity through compassionate play. With natural curly hair, realistic detailing, and an anatomically correct body, this doll serves as a powerful tool for social-emotional learning through play.\nThoughtfully crafted in Spain from soft, phthalate-free vinyl with a gentle vanilla scent, it’s safe, durable and ready for everyday play. A part of Miniland’s award-winning My Friends &amp; Me collection, this doll arrives wearing a sweet",
    "price": 59.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-realistic-montessori-doll-black-girl.jpg?v=1753303238",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-realistic-montessori-doll-black-girl-2.jpg?v=1753303238",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-realistic-montessori-doll-ls-5.jpg?v=1753303238",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-realistic-montessori-doll-ls-6.jpg?v=1753303238",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/miniland-realistic-montessori-doll-ls-10.jpg?v=1754612420"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "Dolls"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-realistic-montessori-doll-black-girl-v1",
        "title": "Default Title",
        "price": 59.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-real-madrid-african-girl-doll",
    "title": "Real Madrid Official Soccer Girl Doll (8.25\") - Black",
    "slug": "miniland-real-madrid-african-girl-doll",
    "description": "Bring the excitement of soccer to everyday play with the officially licensed Real Madrid Baby Doll from Miniland. Dressed in the club's iconic home kit, this 8.25-inch doll with African features invit",
    "longDescription": "Bring the excitement of soccer to everyday play with the officially licensed Real Madrid Baby Doll from Miniland. Dressed in the club's iconic home kit, this 8.25-inch doll with African features invites children to create exciting soccer stories, build diverse teams, and experience the excitement of the game from an early age.\nBy representing the diversity found on soccer fields around the world, this doll encourages empathy, respect, and inclusion while helping children express emotions, develo",
    "price": 25.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_African_Girl_Doll-15004-1.jpg?v=1784322431",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_African_Girl_Doll-15004-2.jpg?v=1784322431",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_African_Boy_Doll-15003-5.jpg?v=1784322403",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_African_Boy_Doll-15003-7.jpg?v=1784322383",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_African_Boy_Doll-15003-4.jpg?v=1784320340"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-real-madrid-african-girl-doll-v1",
        "title": "Default Title",
        "price": 25.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "haba-little-friends-safari-animals-bundle",
    "title": "Little Friends Safari Animals Bundle",
    "slug": "haba-little-friends-safari-animals-bundle",
    "description": "Take a walk on the wild side with this adventurous Little Friends Safari Animal Bundle! Featuring four favorite jungle and safari companions, this Little Friends bundle invites kids to create imaginat",
    "longDescription": "Take a walk on the wild side with this adventurous Little Friends Safari Animal Bundle! Featuring four favorite jungle and safari companions, this Little Friends bundle invites kids to create imaginative stories and exciting animal adventures. Each figure is designed with charming details, soft bendy plastic, and sturdy construction made to stand up to everyday play. Whether they’re exploring the rainforest, roaming the savanna, or building their own animal kingdom, these lovable creatures inspi",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/BUNLF27-WS.jpg?v=1779983036",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-little-friend-animals-little-friends-tiger-28746369761378.jpg?v=1698428385",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-little-friend-animals-little-friends-tiger-28746369695842.jpg?v=1698428373",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-little-friend-animals-little-friends-baby-elephant-28746367008866.jpg?v=1698426233",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-little-friend-animals-little-friends-elephant-28746396991586.jpg?v=1698426944"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "Animal Lover"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "haba-little-friends-safari-animals-bundle-v1",
        "title": "Default Title",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-baby-sensory-book-ocean",
    "title": "Ocean-Themed Soft Sensory Baby Book",
    "slug": "miniland-baby-sensory-book-ocean",
    "description": "A sea of textures and discoveries awaits with this soft Ocean-Themed Soft Sensory Baby Book from Miniland. Featuring gentle fabrics, engaging textures, and sweet ocean-themed illustrations, each page",
    "longDescription": "A sea of textures and discoveries awaits with this soft Ocean-Themed Soft Sensory Baby Book from Miniland. Featuring gentle fabrics, engaging textures, and sweet ocean-themed illustrations, each page invites little ones to touch, explore, and learn. Lightweight, washable, and easy to handle, it is perfect for tiny hands to grasp and discover at home or on the go. Thoughtfully designed to support early development, this soft book encourages sensory exploration and playful learning from the very b",
    "price": 14.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ocean-soft-sensory-baby-book-ML97387-1.jpg?v=1776347282",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ocean-soft-sensory-baby-book-ML97387-2.jpg?v=1776347282",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ocean-soft-sensory-baby-book-ML97387-5.jpg?v=1776347294",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ocean-soft-sensory-baby-book-ML97387-3.jpg?v=1776347294",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/ocean-soft-sensory-baby-book-ML97387-4.jpg?v=1776347294"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "0 to 12 months",
      "12 to 24 months",
      "Animal Lover",
      "Baby Toys",
      "Easter Basket"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-baby-sensory-book-ocean-v1",
        "title": "Default Title",
        "price": 14.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "ks-kids-my-first-activity-book",
    "title": "K’s Kids My First Activity Book Cloth Book",
    "slug": "ks-kids-my-first-activity-book",
    "description": "Turn the soft pages to discover fun first activities like buttoning, buckling, peek-a-boo, counting, matching, and telling time! This cloth book with built-in handles includes a removable hand puppet,",
    "longDescription": "Turn the soft pages to discover fun first activities like buttoning, buckling, peek-a-boo, counting, matching, and telling time! This cloth book with built-in handles includes a removable hand puppet, two finger puppets, and a crinkling surprise! There’s a clock with movable hands and a shoe with self-stick tab buckles. This fun, interactive, multi-textured book helps promote sensory development, fine motor skills, color recognition, and other early learning skills. It’s durably constructed to l",
    "price": 18.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-07-09_7c999513-1646-4753-a40e-1c9af66bef52.jpg?v=1720548589",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/bdfc28e710c15d478b12b596d2e2b30c04bf0afb.jpg?v=1720548592",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/9ee740b6d7588d49ce4927d97c4429b9a5cdbd5a.jpg?v=1720548596",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/1a9db819e78f4035a5a93fe7577205147bc8ee0a.jpg?v=1720548598",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/5516007845c47f9952df14e46b6fcbc82f92be83.jpg?v=1720548601"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "age: 0-12 months",
      "categoryFilter: Learning Toys",
      "Collection: Amazon Exclusive",
      "Collection: Learning Toys",
      "customType: Books"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ks-kids-my-first-activity-book-v1",
        "title": "Default Title",
        "price": 18.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "haba-creative-play-fried-egg-and-pan-play-food-set",
    "title": "Creative Play – Fried Egg and Pan Play Food Set",
    "slug": "haba-creative-play-fried-egg-and-pan-play-food-set",
    "description": "Add a dash of surprise to your little chef’s kitchen with this one-of-a-kind play egg. Housed in a realistic metal eggshell that cracks open to reveal a soft cloth egg inside, this unique toy invites",
    "longDescription": "Add a dash of surprise to your little chef’s kitchen with this one-of-a-kind play egg. Housed in a realistic metal eggshell that cracks open to reveal a soft cloth egg inside, this unique toy invites hands-on fun and sensory exploration. Place the fabric egg into the included metal frying pan and let the pretend breakfast magic begin! Perfect for imaginative role play and a standout addition to any play kitchen.\nWhy You Will Love this Play Food Set:\n\n\nUnique Play Food Concept: A metal eggshell o",
    "price": 14.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/2012311001-creative-play-fried-egg-1.jpg?v=1764972763",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/2012311001-creative-play-fried-egg-ls.jpg?v=1764972942",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/2012311001-creative-play-fried-egg-4.jpg?v=1764972942",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/2012311001-creative-play-fried-egg-5.jpg?v=1764972942",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/2012311001-creative-play-fried-egg-3.jpg?v=1764972942"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "haba-creative-play-fried-egg-and-pan-play-food-set-v1",
        "title": "Default Title",
        "price": 14.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "little-friends-doll-favorites-bundle-copy",
    "title": "Little Friends Doll Bundle - Best Friends Set",
    "slug": "little-friends-doll-favorites-bundle-copy",
    "description": "Your child's new favorite crew is here! This charming Little Friends Dolls Bundle brings storytelling to life with characters that feel like instant best friends. Just the right size for dollhouse pla",
    "longDescription": "Your child's new favorite crew is here! This charming Little Friends Dolls Bundle brings storytelling to life with characters that feel like instant best friends. Just the right size for dollhouse play, these soft plastic figures are durable, easy to clean, and full of personality. Whether your child is building a miniature world or creating big adventures, this bundle inspires hours of imaginative, open-ended play.\nWhy Kids Will Love these Little Friends Dolls:\n\n\nStory-Ready Characters: Include",
    "price": 44.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/little-friends-doll-bundle-990001-1.jpg?v=1758586318",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/little-friends-doll-bundle-990001-2_62516c5e-cada-4ac7-9577-ae5c0ab5e0b3.jpg?v=1774031745",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/little-friends-doll-bundle-990001-3_dd4c44a5-4bce-4b4b-b524-749badbb7a86.jpg?v=1774031745",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/little-friends-doll-bundle-990001-4_84c4db76-eb8a-4643-b0da-f05c06af610c.jpg?v=1774031745",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/little-friends-doll-bundle-990001-5.jpg?v=1774031745"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "3 to 5 years",
      "5 to 8 years",
      "8 years +",
      "Best Sellers",
      "bestsellers-resort"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "little-friends-doll-favorites-bundle-copy-v1",
        "title": "Default Title",
        "price": 44.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "little-friends-family-time",
    "title": "Little Friends Family Time",
    "slug": "little-friends-family-time",
    "description": "Mama Sophia and Papa Benjamin from the HABA Little Friends series are happy: Baby Lucas makes family happiness perfect. The small family is suitable for imaginative role-playing games. With the Little",
    "longDescription": "Mama Sophia and Papa Benjamin from the HABA Little Friends series are happy: Baby Lucas makes family happiness perfect. The small family is suitable for imaginative role-playing games. With the Little Friends family time play set from HABA, children play out their own everyday lives and think up new stories. Playing with the realistically designed mini dolls promotes emotional development and social skills. The flexible figures made of durable plastic ensure great fun for a long time.\nAdult figu",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/little-friends-family-time-306696-1.jpg?v=1698427089",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/little-friends-family-time-306696-ls1.jpg?v=1719945249",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/HABA_Product_Page__0008_documentourdays--h-a-b-a-summer-outdoor-toys2024--2024-03-25-11-19-01--instagram_1_298325ed-7953-4ca2-b6e1-6208e7ebca5f.jpg?v=1719945249",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/HABA_Product_Page__0006_documentourdays--h-a-b-a-summer-outdoor-toys2024--2024-03-25-11-19-01--instagram_3.jpg?v=1719945249",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/little-friends-family-time-306696-2.jpg?v=1719945249"
    ],
    "category": "Reading & Language",
    "categorySlug": "reading",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "little-friends-family-time-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "classic-rainbow-learning-toys",
    "title": "Classic Rainbow Learning Toys",
    "slug": "classic-rainbow-learning-toys",
    "description": "Sort, spin, pound, and stack with these four timeless wooden skill-building toys! The Rainbow Stacker includes all the colors of the rainbow, represented by eight smooth, easy-grasp wooden rings that",
    "longDescription": "Sort, spin, pound, and stack with these four timeless wooden skill-building toys! The Rainbow Stacker includes all the colors of the rainbow, represented by eight smooth, easy-grasp wooden rings that stack on a solid-wood rocking base. Arrange, re-arrange, and turn six interlocking gears on the Caterpillar Gear Toy. Use the wooden mallet to pound eight colorful pegs into a double-sided pounding bench – the four peg pairs are great for color matching! And, drop 12 multi-colored wooden shapes into",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/d5445249dff5cb9a82e3d1bfcc7842474d52d846.jpg?v=1710352327",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4831e0555f9e6ac84961133d5826ae055030b8fe.jpg?v=1710352321",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_bc95efca-b290-491b-8e04-6fc75d0723e7.jpg?v=1718820801",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/454557ca3b2cb7cf836989e0be4d95414334ca2e.jpg?v=1710352330",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/07b138bd453bb4920b5f92e2a68413c9df1a1c45.jpg?v=1718820805"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "age: 2-3 years",
      "age: 3-5 years",
      "categoryFilter: Learning Toys",
      "Collection: Learning Toys",
      "customType: Motor Skills"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "classic-rainbow-learning-toys-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-baby-gift-set-baby-deer-with-rattle",
    "title": "Baby Gift Set - Baby Deer",
    "slug": "miniland-baby-gift-set-baby-deer-with-rattle",
    "description": "Welcome baby with a gift full of warmth, comfort, and early discovery. This charming deer-themed Baby Gift Set from Miniland includes a soft plush companion and a matching rattle, thoughtfully designe",
    "longDescription": "Welcome baby with a gift full of warmth, comfort, and early discovery. This charming deer-themed Baby Gift Set from Miniland includes a soft plush companion and a matching rattle, thoughtfully designed to engage baby’s senses from the very beginning. Gentle textures, soothing shapes, and easy-to-hold forms encourage exploration while providing a sense of security and calm. Beautifully packaged and ready to gift, it is a meaningful way to celebrate new arrivals while supporting development throug",
    "price": 34.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/baby-deer-gift-set-ML97370-1.jpg?v=1781304804",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/baby-deer-gift-set-ML97370-2.jpg?v=1781304805",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/baby-deer-gift-set-ML97370-3.jpg?v=1781304805",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/baby-deer-gift-set-ML97370-4.jpg?v=1781304804",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/baby-deer-gift-set-ML97370-5.jpg?v=1781304804"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "0 to 12 months",
      "12 to 24 months",
      "Animal Lover",
      "Baby Toys",
      "Bundle & Save"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-baby-gift-set-baby-deer-with-rattle-v1",
        "title": "Default Title",
        "price": 34.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "animals-of-the-world-bingo",
    "title": "Animals Around the World Bingo",
    "slug": "animals-of-the-world-bingo",
    "description": "Number of Players: 2-4 PlayersPlaying Time: 15 Minutes\nA wild twist on a classic game! Bingo meets brainpower in this fast-paced, knowledge-packed game of animal facts! In Animals Around the World Bin",
    "longDescription": "Number of Players: 2-4 PlayersPlaying Time: 15 Minutes\nA wild twist on a classic game! Bingo meets brainpower in this fast-paced, knowledge-packed game of animal facts! In Animals Around the World Bingo, players draw animal cards and race to identify key characteristics, like habitat, movement, diet, and more.\nWith every correct guess, players flip their tiles and move closer to shouting \"Bingo!\" to win. It’s a game of observation, deduction, and fun-filled learning with a global twist.\nWhy You",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-animals-of-the-world-bingo-2012719002-1_e6d7d806-b7da-461c-bae7-45e9947999e2.jpg?v=1769640884",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-animals-of-the-world-bingo-2012719002-ls.jpg?v=1769640884",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-animals-of-the-world-bingo-2012719002-ls4.jpg?v=1775597507",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-animals-of-the-world-bingo-2012719002-ls2.jpg?v=1775597507",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-animals-of-the-world-bingo-2012719002-2.jpg?v=1775597507"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "8 years +",
      "8 years + LH",
      "Animal Lover",
      "Cognitive Skills",
      "Dexterity Games"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "animals-of-the-world-bingo-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "point-of-view-spooky-festival",
    "title": "Point of View: Spooky Festival",
    "slug": "point-of-view-spooky-festival",
    "description": "Number of Players: 2-8 PlayersPlaying Time: 60 Minutes\nIn Point of View: Spooky Festival, players are each given a fold-out scene from a different vantage point. Working together, you must describe wh",
    "longDescription": "Number of Players: 2-8 PlayersPlaying Time: 60 Minutes\nIn Point of View: Spooky Festival, players are each given a fold-out scene from a different vantage point. Working together, you must describe what you see, connect the dots, and solve a series of interconnected puzzles. But no one holds the whole picture, so communication, collaboration, and keen observation are key. This cooperative puzzle experience is rich with storytelling and built on an innovative “I see something you don’t” mechanic",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-pov-spooky-festival-2011787004-1.jpg?v=1753898965",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-pov-spooky-festival-2011787004-10.jpg?v=1753898965",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-pov-spooky-festival-2011787004-4.jpg?v=1753898965",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-pov-spooky-festival-2011787004-5.jpg?v=1753898965",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-pov-spooky-festival-2011787004-6.jpg?v=1753898965"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "8 years +",
      "Cognitive Skills",
      "Cooperative Games",
      "DNRO",
      "Family Games"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "point-of-view-spooky-festival-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "dancing-eggs",
    "title": "Dancing Eggs Movement Game",
    "slug": "dancing-eggs",
    "description": "Number of Players: 2-4 PlayersPlaying Time: Varies\nJoin the lively hens in a hilarious party competition with Dancing Eggs! Test your balancing skills by holding as many eggs as possible without dropp",
    "longDescription": "Number of Players: 2-4 PlayersPlaying Time: Varies\nJoin the lively hens in a hilarious party competition with Dancing Eggs! Test your balancing skills by holding as many eggs as possible without dropping them. These energetic eggs keep bouncing around, making it a fun and frantic challenge. When the first egg hits the floor, the game ends, and the player holding the most eggs is declared the Dancing Eggs champion!\nWhy You Will Love this Movement and Balancing Game:\n\n\nFamily-Friendly Fun: Perfect",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-dancing-eggs-2012206003-1_1ba11890-c189-46c7-97c5-296f10d55d8d.jpg?v=1750889282",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-dancing-eggs-2012206003-ls1_354f5d4f-0a6a-4652-9444-62352e959e31.jpg?v=1750889314",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-dancing-eggs-2012206003-3_en_us.jpg?v=1750889314",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-dancing-eggs-2012206003-4_en_us.jpg?v=1750889314",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-dancing-eggs-2012206003-5_en_us.jpg?v=1750889314"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +",
      "Animal Lover",
      "Cognitive Skills"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "dancing-eggs-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "bamboo-ralley-cup-hype-in-the-jungle-game",
    "title": "Bamboo Rally Cup - Hype in the Jungle Game",
    "slug": "bamboo-ralley-cup-hype-in-the-jungle-game",
    "description": "Playing Time: 20 mins Number of Players: Up to 4 people \nGet ready to race toward fun with this fast-paced animal soapbox rally game! Bamboo Rally Cup: Hype in the Jungle is perfect for children aged",
    "longDescription": "Playing Time: 20 mins Number of Players: Up to 4 people \nGet ready to race toward fun with this fast-paced animal soapbox rally game! Bamboo Rally Cup: Hype in the Jungle is perfect for children aged 4 and up and combines strategy, dice skills, and quick reflexes, ensuring endless fun and high tension until the very end.\nWith non-stop action-packed game play,  players race their animal teams through the jungle, aiming to be the first to circle the bumpy track three times. Quick reflexes are cruc",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-bamboo-ralley-cup-2010883001-1.jpg?v=1719262024",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-bamboo-ralley-cup-2010883001-ls1.jpg?v=1719262028",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-bamboo-ralley-cup-2010883001-ls2.jpg?v=1719262032",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-bamboo-ralley-cup-2010883001-ls4.jpg?v=1737583578",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-bamboo-ralley-cup-2010883001-ls3.jpg?v=1737583578"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "5 to 8 years",
      "8 years +",
      "Cognitive Skills",
      "DNRO",
      "Fine Motor Skills"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bamboo-ralley-cup-hype-in-the-jungle-game-v1",
        "title": "Default Title",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "miniland-real-madrid-baby-tooth-care",
    "title": "Real Madrid Baby Electric Toothbrush",
    "slug": "miniland-real-madrid-baby-tooth-care",
    "description": "Make brushing a winning part of your child's daily routine with the officially licensed Real Madrid Baby Electric Toothbrush from Miniland. Designed for little fans ages 6 months and up, this electric",
    "longDescription": "Make brushing a winning part of your child's daily routine with the officially licensed Real Madrid Baby Electric Toothbrush from Miniland. Designed for little fans ages 6 months and up, this electric toothbrush pairs gentle cleaning with playful team spirit, helping children build healthy brushing habits from the very beginning. Featuring the club's iconic colors and crest, two interchangeable brush heads for different stages, a built-in LED light, and gentle sonic vibrations, it's an easy way",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Baby_Tooth_Care-15018-1.jpg?v=1784557749",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Baby_Tooth_Care-15018-5.jpg?v=1784557749",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Baby_Tooth_Care-15018-2.jpg?v=1784557749",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Baby_Tooth_Care-15018-3.jpg?v=1784557749",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/Real_Madrid_Baby_Tooth_Care-15018-4.jpg?v=1784557749"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "0 to 12 months",
      "12 to 24 months",
      "2 to 3 years",
      "FW2026",
      "Miniland"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "miniland-real-madrid-baby-tooth-care-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "lucy-guardian-angel-mini-doll",
    "title": "Lucy Guardian Angel Mini Doll",
    "slug": "lucy-guardian-angel-mini-doll",
    "description": "Lucy is here to provide comfort, love, and a touch of magic for children, right from the very start. With her warm smile, bright blue eyes, and charming pink dress featuring an embroidered red heart,",
    "longDescription": "Lucy is here to provide comfort, love, and a touch of magic for children, right from the very start. With her warm smile, bright blue eyes, and charming pink dress featuring an embroidered red heart, Lucy is a delightful companion for every adventure. Whether tucked into a backpack, perched on a shelf, or held close during bedtime, Lucy is the perfect friend for children to have by their sides.\nWhy You Will Love Lucy:\n\n\nA Loving Guardian Angel: Lucy brings warmth and reassurance to children's da",
    "price": 14.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/guardian-angel-lucy-2011870001-1.jpg?v=1739901945",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/guardian-angel-lucy-2011870001-ls1.jpg?v=1739901948",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/guardian-angel-lucy-2011870001-2.jpg?v=1739901951",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/guardian-angel-lucy-2011870001-3.jpg?v=1739901954",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/guardian-angel-lucy-2011870001-4.jpg?v=1739901958"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "0 to 12 months",
      "0 to 12 months LH",
      "12 to 24 months",
      "12 to 24 months LH",
      "Baby Toys"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lucy-guardian-angel-mini-doll-v1",
        "title": "Default Title",
        "price": 14.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "camila-snug-up-doll",
    "title": "Camilla Snug Up Doll",
    "slug": "camila-snug-up-doll",
    "description": "Camilla is a sweet and snuggly companion ready to brighten little one’s playtime! With her soft brown pigtails, pink dress adorned with a front pocket and cheerful red ruffle, and striped tights, she’",
    "longDescription": "Camilla is a sweet and snuggly companion ready to brighten little one’s playtime! With her soft brown pigtails, pink dress adorned with a front pocket and cheerful red ruffle, and striped tights, she’s dressed for cozy cuddles and imaginative adventures. This soft and huggable doll is thoughtfully designed with little hands in mind, making her the perfect friend for babies and toddlers alike. Camilla's plush body offers comfort and reassurance, while her charming style inspires creative play and",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-camilla-2011846001-1.jpg?v=1739901888",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-camilla-2011846001-ls1.jpg?v=1739901892",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-camilla-2011846001-4.jpg?v=1740154199",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-camilla-2011846001-5_3fc25a8c-31ae-4308-9faf-119f9997c22f.jpg?v=1740154199",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-snug-up-camilla-2011846001-3.jpg?v=1740154199"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "0 to 12 months",
      "0 to 12 months LH",
      "12 to 24 months",
      "12 to 24 months LH",
      "2 to 3 years"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "camila-snug-up-doll-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "yuki-12-soft-doll",
    "title": "Yuki 12\" Soft Doll",
    "slug": "yuki-12-soft-doll",
    "description": "Yuki isn’t just a doll—she’s a delightful friend, ready to join children on every adventure! With her cheerful personality, trendy outfit, and cuddly body, Yuki makes the perfect companion for snuggle",
    "longDescription": "Yuki isn’t just a doll—she’s a delightful friend, ready to join children on every adventure! With her cheerful personality, trendy outfit, and cuddly body, Yuki makes the perfect companion for snuggles, tea parties, and imaginative play. Yuki celebrates diversity with her lifelike facial features, sparkling brown eyes, and charming embroidered smile, offering genuine representation and fostering confidence in all children. Whether she’s bringing a smile to quiet moments or joining in on imaginat",
    "price": 34.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-yuki-2011829001-1.jpg?v=1739901969",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-yuki-2011829001-ls3.jpg?v=1769654669",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-yuki-2011829001-5_d031bb57-6127-468c-b904-31af12867180.jpg?v=1769654669",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-yuki-2011829001-4.jpg?v=1769654669",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/doll-yuki-2011829001-ls2.jpg?v=1769654669"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "12 to 24 months",
      "12 to 24 months LH",
      "12\" Soft Doll",
      "2 to 3 years",
      "2 to 3 years LH"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "yuki-12-soft-doll-v1",
        "title": "Default Title",
        "price": 34.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "my-first-baby-doll-bundle",
    "title": "My First Baby Doll Bundle",
    "slug": "my-first-baby-doll-bundle",
    "description": "Welcome the newest addition to the world and the world of dolls with our My First Baby Doll Bundle! This sweet doll bundle makes a perfect newborn gift or shower present and includes two Snug Up Dolls",
    "longDescription": "Welcome the newest addition to the world and the world of dolls with our My First Baby Doll Bundle! This sweet doll bundle makes a perfect newborn gift or shower present and includes two Snug Up Dolls, Luis and Luisa. These adorable soft dolls are the perfect size for endless snuggles and little ones will not want to let them go. Soft, safe, and with a bean bag bottom, these dolls can sit up for mealtimes, story time, bike rides, and more. \nMade with HABA’s signature attention to detail, the Lui",
    "price": 34.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/luis-luisa-bundle-BUNDOLL3-1_687b666d-f6d5-420c-b0f2-f7150d193eff.jpg?v=1704491658",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/luis-luisa-bundle-BUNDOLL3-ls1.jpg?v=1704491677",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/luis-luisa-bundle-BUNDOLL3-2.jpg?v=1704491677",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/luis-luisa-bundle-BUNDOLL3-ls2.jpg?v=1704491675",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/luis-luisa-bundle-BUNDOLL3-ls3.jpg?v=1704491675"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "0 to 12 months",
      "0 to 12 months LH",
      "12 to 24 months",
      "12 to 24 months LH",
      "Baby Toys"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "my-first-baby-doll-bundle-v1",
        "title": "Default Title",
        "price": 34.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "my-very-first-games-the-duck-game",
    "title": "My Very First Games -  The Duck Game",
    "slug": "my-very-first-games-the-duck-game",
    "description": "Where have the animal’s hats gone? Lu Duck is ready to help her friends by rolling around and collecting their lost hats in this adorable cooperative My Very First Game - The Duck Game.\nChildren can c",
    "longDescription": "Where have the animal’s hats gone? Lu Duck is ready to help her friends by rolling around and collecting their lost hats in this adorable cooperative My Very First Game - The Duck Game.\nChildren can choose to play two brightly colored observation games and help the little ducky while they play. In the first cooperative game, children win together if they can match the six hats before all of the star tiles are turned over. In the second game, children play against each other to determine who will",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-the-duck-game-307051-1_e428ebee-6c3e-40b1-a0bf-1e44185f0721.jpg?v=1717515280",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-the-duck-game-307051-ls2.jpg?v=1717515280",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-the-duck-game-307051-2.jpg?v=1717515280",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-the-duck-game-307051-ls1.jpg?v=1717515280",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-the-duck-game-307051-ls3.jpg?v=1717515280"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years",
      "3 to 5 years LH",
      "Cencora"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "my-very-first-games-the-duck-game-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "baby-sensory-gift-bundle",
    "title": "Baby Sensory Play Gift Bundle",
    "slug": "baby-sensory-gift-bundle",
    "description": "Give the gift of sensory developmental play with three  infant toys. Tummy Time Triangle features three double-sided, multi-textured panels (high-contrast sea creatures on one side and a colorful scen",
    "longDescription": "Give the gift of sensory developmental play with three  infant toys. Tummy Time Triangle features three double-sided, multi-textured panels (high-contrast sea creatures on one side and a colorful scene and peek-a-boo mirror on the other ) that lie flat or fold into an upright triangle for tummy time! Peek under bright, multi-textured, crinkle scales on the Flip Fish Sensory Toy to discover hidden pictures, a mirror, squeaker, and teether. And, attach the 3-piece Peek-a-Boo Berry Take-Along Toy t",
    "price": 42.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/50178_50176_9195_Bundle_8_Baby_Toys_Ocean_Triangle_Peek-a-Boo_Berry_Flip_Fish_091125-2325.jpg?v=1758639243",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/50178_50176_9195_Bundle_8_Baby_Toys_Ocean_Triangle_Peek-a-Boo_Berry_Flip_Fish_091125-2317.jpg?v=1758639243",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/50178_50176_9195_Bundle_8_Baby_Toys_Ocean_Triangle_Peek-a-Boo_Berry_Flip_Fish_091125-2322.jpg?v=1758639243",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/50178_50176_9195_Bundle_8_Baby_Toys_Ocean_Triangle_Peek-a-Boo_Berry_Flip_Fish_091125-2305.jpg?v=1758639243",
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/4fce881481c90ac34b73d0258ba366cedfd8289f_ae56baef-1df3-4098-8938-b374187fdb2d.jpg?v=1758639457"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "age: 0-12 months",
      "Baby & Toddler",
      "Baby & Toddler Best Sellers",
      "Baby Easter Basket",
      "Badge: new"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "baby-sensory-gift-bundle-v1",
        "title": "Default Title",
        "price": 42.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "haba-stuglandet-cabin-game",
    "title": "Stuglandet Cabin Game",
    "slug": "haba-stuglandet-cabin-game",
    "description": "In Stuglandet (Cabin Toss), players roll their cabin pieces like dice and compete to claim the most idyllic lakefronts, islands, and city plots. With clever placement, unexpected twists, and charming",
    "longDescription": "In Stuglandet (Cabin Toss), players roll their cabin pieces like dice and compete to claim the most idyllic lakefronts, islands, and city plots. With clever placement, unexpected twists, and charming visuals, this one-of-a-kind family game brings Scandinavian summer vibes straight to the table. Simple enough for kids, strategic enough for grown-ups, and endlessly re-playable.\nWhy You'll Love This Adorable Cabin Game:\n\n\nWhimsically Interactive Gameplay: Toss wooden cabins like dice, adding playfu",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-Stuglandet-2013369003-1.jpg?v=1777053089",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-Stuglandet-2013369003-2.jpg?v=1781188916",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-Stuglandet-2013369003-3.jpg?v=1781188916",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-Stuglandet-2013369003-4.jpg?v=1781188916",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-Stuglandet-2013369003-7.jpg?v=1781188916"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "8 years +",
      "8+ years LH",
      "Cognitive Skills",
      "Easter Basket",
      "Family Games"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "haba-stuglandet-cabin-game-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "rainbow-rattle-grasping-and-teething-toy",
    "title": "Rainbow Rattle Grasping and Teething Toy",
    "slug": "rainbow-rattle-grasping-and-teething-toy",
    "description": "The Rainbow Rattle Grasping &amp; Teething Toy offers a joyful mix of color, movement, and sound for the littlest learners. Thoughtfully redesigned to include both natural wood elements and vibrantly",
    "longDescription": "The Rainbow Rattle Grasping &amp; Teething Toy offers a joyful mix of color, movement, and sound for the littlest learners. Thoughtfully redesigned to include both natural wood elements and vibrantly colored pieces, this sturdy toy is threaded on a strong elastic cord, making it easy for tiny hands to grasp, twist, and explore.\nWhy You Will Love this Baby Rattle:\n\n\nNatural Meets Vibrant Design: Combines smooth wooden elements with rainbow-colored pieces for visual and tactile appeal.\n\nGentle Rat",
    "price": 12.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/rainbow-rattle-2012261001-1.jpg?v=1763479973",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/rainbow-rattle-2012261001-ls.jpg?v=1763487600",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/rainbow-rattle-2012261001-3.jpg?v=1763487600",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/rainbow-rattle-2012261001-5.jpg?v=1763487600",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/rainbow-rattle-2012261001-4.jpg?v=1763487600"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "0 to 12 months",
      "12 to 24 months",
      "Baby Toys",
      "Easter Basket",
      "Fine Motor Skills"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "rainbow-rattle-grasping-and-teething-toy-v1",
        "title": "Default Title",
        "price": 12.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "mixalotl",
    "title": "Mixalotl Matching Game",
    "slug": "mixalotl",
    "description": "Number of Players: 2-4 PlayersPlaying Time: 10 - 20 Minutes\nOops, what’s happening here? Is that a dog-cow mooing and woofing at the same time? And over there, is that a mouse-sheep squeaking and blea",
    "longDescription": "Number of Players: 2-4 PlayersPlaying Time: 10 - 20 Minutes\nOops, what’s happening here? Is that a dog-cow mooing and woofing at the same time? And over there, is that a mouse-sheep squeaking and bleating? The world of Mixalotl is filled with quirky, mixed-up animals making unexpected sounds. And right in the middle of all this chaos is the mischievous Mixalotl, giggling away with his magic sand. It’s up to the players to catch him and restore order!\nWhy You Will Love this Animal Matching Game:",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-mixalotl-2012234003-1_286d3d63-ed8a-4773-a279-8fb7d261018f.jpg?v=1769641633",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-mixalotl-2012234003-ls2.jpg?v=1769641633",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-mixalotl-2012234003-2_15dbdf8c-52d2-4f3b-9b72-7fbcddf3dfca.jpg?v=1769641633",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-mixalotl-2012234003-3_6a4c13e8-6428-4901-89f4-621537b6aa5d.jpg?v=1769641633",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-mixalotl-2012234003-4_2c504537-23b8-4e45-a7ba-417c44b77419.jpg?v=1769641633"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "Animal Lover",
      "Cognitive Skills",
      "DNRO"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "mixalotl-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "woolbert-the-ram-pacifier-holder",
    "title": "Woolbert the Ram Cuddly Baby Sensory Toy",
    "slug": "woolbert-the-ram-pacifier-holder",
    "description": "Woolbert the Ram is here to keep baby’s favorite pacifiers, small toys, or security blankets close at hand, so they’re never misplaced. This cuddly and clever friend features flexible horns with a hoo",
    "longDescription": "Woolbert the Ram is here to keep baby’s favorite pacifiers, small toys, or security blankets close at hand, so they’re never misplaced. This cuddly and clever friend features flexible horns with a hook and loop fastener to make it easy to attach and secure essential baby items. Even after the pacifier stage, Woolbert remains a loyal lovey for little ones, offering comfort and companionship. A soft flower-shaped teething element attached to his removable scarf adds extra sensory fun for growing b",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/woolbert-ram-2011912001-1.jpg?v=1739902019",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/woolbert-ram-2011912001-ls1.jpg?v=1740769137",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/woolbert-ram-2011912001-6.jpg?v=1740769137",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/woolbert-ram-2011912001-7_81b8e234-842d-48b3-bb74-aa8c4f21aab9.jpg?v=1740769137",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/woolbert-ram-2011912001-4_01b4b31e-906f-45c6-8471-7888827325fd.jpg?v=1740769137"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "0 to 12 months",
      "0 to 12 months LH",
      "12 to 24 months",
      "12 to 24 months LH",
      "Animal Lover"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "woolbert-the-ram-pacifier-holder-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "knuckling-knights-game",
    "title": "Knuckling Knights",
    "slug": "knuckling-knights-game",
    "description": "Number of Players: 2-4Playing Time: 10 minutes\nWelcome to the grand dragon spectacle! Dragon Knuckling Knight has opened his castle for a thrilling event. Excited knights crowd into the towers, waitin",
    "longDescription": "Number of Players: 2-4Playing Time: 10 minutes\nWelcome to the grand dragon spectacle! Dragon Knuckling Knight has opened his castle for a thrilling event. Excited knights crowd into the towers, waiting for the secret doors to open. When they do, chaos ensues as everyone tumbles out at once but watch out for the water! Navigate the excitement, collect coins, and emerge victorious in this lively game featuring two different games with varying gameplay for older kids. The captivating 3D castle setu",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-knuckling-knights-2011721001-1.jpg?v=1736440192",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-knuckling-knights-2011721001-2.jpg?v=1736440192",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-knuckling-knights-2011721001-3.jpg?v=1736440192",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-knuckling-knights-2011721001-4.jpg?v=1736440192",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-knuckling-knights-2011721001-5.jpg?v=1736440192"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "3 to 5 years",
      "3 to 5 years LH",
      "5 to 8 years",
      "5 to 8 years LH",
      "8 years +"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "knuckling-knights-game-v1",
        "title": "Default Title",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "my-very-first-games-go-go-little-penguin",
    "title": "My Very First Games – Go, Go, Little Penguin!",
    "slug": "my-very-first-games-go-go-little-penguin",
    "description": "Number of Players: 2-3 PlayersPlaying Time: 10 Minutes\nGet ready for a penguin party! Go, Go, Little Penguin is a delightful dice race game where children guide their penguins in a lively race to the",
    "longDescription": "Number of Players: 2-3 PlayersPlaying Time: 10 Minutes\nGet ready for a penguin party! Go, Go, Little Penguin is a delightful dice race game where children guide their penguins in a lively race to the fishy picnic on the mainland.\nThis engaging game is part of HABA's My Very First Game series, developed by educators for early childhood development.\n\n\nExciting Dice Race: Players guide their penguins in a lively race to the fish picnic, encouraging interactive play and friendly competition.\n\nEducat",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-go-go-little-penguin-307056-1.jpg?v=1719262372",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-go-go-little-penguin-1307056002-ls5.jpg?v=1764974448",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-go-go-little-penguin-307056-ls1.jpg?v=1764974448",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-go-go-little-penguin-307056-ls2.jpg?v=1764974448",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-go-go-little-penguin-307056-ls3.jpg?v=1764974448"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years",
      "3 to 5 years LH",
      "Animal Lover"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "my-very-first-games-go-go-little-penguin-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "my-very-first-games-first-orchard-spanish",
    "title": "My Very First Games - First Orchard - Spanish",
    "slug": "my-very-first-games-first-orchard-spanish",
    "description": "Number of Players: 1-4 PlayersPlaying Time: 10 Minutes\nHead out to the Orchard with this Cooperative Game for Toddlers!\nOur Bestselling Game now has a Spanish Language Version with multi-lingual instr",
    "longDescription": "Number of Players: 1-4 PlayersPlaying Time: 10 Minutes\nHead out to the Orchard with this Cooperative Game for Toddlers!\nOur Bestselling Game now has a Spanish Language Version with multi-lingual instructions and English instructions. The box is in Spanish but for game play, no Spanish is needed.\nThis cooperative board game allows players to work together as a team to roll the dice and pick the matching fruit from the orchard before the raven makes it down the path to steal it all. My Very First",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-first-orchard-4997.jpg?v=1700073379",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-first-orchard-3177-ls4_71568317-bb5f-4b82-a1b8-74e7030bb196.jpg?v=1700073379",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-first-orchard-3177-ls3_977df249-ba16-42df-ae18-61160a4b17c2.jpg?v=1700073379",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-first-orchard-3177-ls5_a2377968-70a5-4428-9575-4c8fb2e66f7b.jpg?v=1700073379",
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-first-orchard-3177-ls1_50a89cf7-b46d-4c64-a6b7-f5e1e96a7cbe.jpg?v=1700073379"
    ],
    "category": "Sensory & Motor Skills",
    "categorySlug": "sensory",
    "tags": [
      "2 to 3 years",
      "2 to 3 years LH",
      "3 to 5 years",
      "3 to 5 years LH",
      "Best Sellers"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "my-very-first-games-first-orchard-spanish-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "3d-puzzle-play-world-underwater",
    "title": "3D Puzzle Play World - Underwater",
    "slug": "3d-puzzle-play-world-underwater",
    "description": "Build a colorful underwater puzzle scene, then bring it to life with two wooden play figures.",
    "longDescription": "A 36-piece puzzle that becomes a dimensional underwater play world. Two wooden figures extend the activity from puzzling into imaginative play.",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle_3D-Puzzle-Play-World-Underwater-1307179001-1_1800x1800.jpg?v=1777053150"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "3D puzzle",
      "underwater",
      "wooden figures"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "3d-puzzle-play-world-underwater-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [
      "Cardboard and wood"
    ],
    "specs": {
      "Ages": "4+ years",
      "Brand": "HABA",
      "Pieces": "36 puzzle pieces and 2 wooden figures",
      "Skills": "Problem solving, Spatial reasoning, Imaginative play"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "3d-puzzle-play-world-orchard",
    "title": "3D Puzzle Play World - Orchard",
    "slug": "3d-puzzle-play-world-orchard",
    "description": "Piece together a bright orchard scene and continue the story with two wooden figures.",
    "longDescription": "This 40-piece orchard puzzle transforms into a dimensional play setting. The included wooden figures encourage storytelling after the puzzle is complete.",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle_3D-Puzzle-Play-World-Orchard-1307178001-1_1800x1800.jpg?v=1777053141"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "3D puzzle",
      "orchard",
      "wooden figures"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "3d-puzzle-play-world-orchard-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [
      "Cardboard and wood"
    ],
    "specs": {
      "Ages": "3+ years",
      "Brand": "HABA",
      "Pieces": "40 puzzle pieces and 2 wooden figures",
      "Skills": "Problem solving, Visual matching, Imaginative play"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "town-maze-magnetic-game",
    "title": "Town Maze Magnetic Puzzle Game",
    "slug": "town-maze-magnetic-game",
    "description": "Guide colorful balls through a busy town maze and match them to the right garages.",
    "longDescription": "Children use the tethered magnetic wand to navigate balls through the town, practicing color matching, concentration, and fine-motor control.",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/magnetic-game-town-maze-301056-1_1800x1800.jpg?v=1698434451"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "magnetic maze",
      "town",
      "travel play"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "town-maze-magnetic-game-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [
      "Wood, plastic, and magnetic components"
    ],
    "specs": {
      "Ages": "2–5 years",
      "Brand": "HABA",
      "Pieces": "1 enclosed magnetic maze with tethered wand",
      "Skills": "Fine motor control, Color matching, Concentration"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "number-maze-magnetic-game",
    "title": "Number Maze Magnetic Puzzle Game",
    "slug": "number-maze-magnetic-game",
    "description": "Move colored balls through the magnetic maze while exploring early numbers and colors.",
    "longDescription": "A tethered magnetic wand guides the enclosed balls to their destinations, combining hands-on maze play with early counting and color recognition.",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/number-maze-magnetic-game-301473-1_1800x1800.jpg?v=1741538405"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "magnetic maze",
      "numbers",
      "colors"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "number-maze-magnetic-game-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [
      "Wood, plastic, and magnetic components"
    ],
    "specs": {
      "Ages": "2+ years",
      "Brand": "HABA",
      "Pieces": "1 enclosed magnetic maze with tethered wand",
      "Skills": "Counting, Color recognition, Fine motor control"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "karuba-tile-laying-puzzle-game",
    "title": "Karuba - Tile Laying Puzzle Game",
    "slug": "karuba-tile-laying-puzzle-game",
    "description": "Build connected jungle paths and race your explorers toward hidden temples and treasure.",
    "longDescription": "Players arrange route tiles to guide adventurers across their island boards. Each placement rewards planning, spatial reasoning, and adaptable strategy.",
    "price": 39.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/games-karuba-300932_1800x1800.jpg?v=1710969796"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "strategy game",
      "tile laying",
      "family game"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "karuba-tile-laying-puzzle-game-v1",
        "title": "Default Title",
        "price": 39.99,
        "available": true
      }
    ],
    "materials": [
      "Cardboard and wood"
    ],
    "specs": {
      "Ages": "8+ years",
      "Brand": "HABA",
      "Pieces": "Tile-laying game for 2–4 players",
      "Skills": "Strategic thinking, Route planning, Spatial reasoning"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "orchard-maze-magnetic-game",
    "title": "Orchard Maze Magnetic Sorting Game",
    "slug": "orchard-maze-magnetic-game",
    "description": "Sort and count colorful fruit through an orchard maze with a tethered magnetic wand.",
    "longDescription": "Children guide enclosed fruit balls to the matching areas of the orchard, building fine-motor confidence alongside early sorting and counting skills.",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/orchard-maze-magnetic-sorting-game-306083-1_1800x1800.jpg?v=1729822348"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "magnetic maze",
      "orchard",
      "sorting"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orchard-maze-magnetic-game-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [
      "Wood, plastic, and magnetic components"
    ],
    "specs": {
      "Ages": "2–5 years",
      "Brand": "HABA",
      "Pieces": "1 enclosed magnetic sorting maze with wand",
      "Skills": "Sorting, Counting, Fine motor control"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "animal-squares-arranging-game",
    "title": "Animal Squares Arranging Game",
    "slug": "animal-squares-arranging-game",
    "description": "Match wooden animal tiles to illustrated challenges or invent colorful arrangements of your own.",
    "longDescription": "Eighteen wooden tiles and double-sided challenge cards invite children to copy patterns, compare shapes, and experiment with open-ended arrangements.",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/haba-stacking-sorting-animal-squares-arranging-game-28746397024354_1800x1800.jpg?v=1698418919"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "arranging game",
      "animals",
      "pattern play"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "animal-squares-arranging-game-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [
      "Beech wood and cardboard"
    ],
    "specs": {
      "Ages": "2–4 years",
      "Brand": "HABA",
      "Pieces": "18 wooden tiles, 12 double-sided cards, and 1 board",
      "Skills": "Pattern matching, Spatial reasoning, Fine motor control"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "on-the-farm-arranging",
    "title": "On the Farm Arranging Game",
    "slug": "on-the-farm-arranging",
    "description": "Place chunky wooden farm pieces on illustrated boards to complete familiar rural scenes.",
    "longDescription": "Three scene boards and easy-to-handle wooden pieces encourage toddlers to match, arrange, and tell simple farm stories through hands-on play.",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/on-the-farm-arranging-game-306488-1_1800x1800.jpg?v=1772085062"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "arranging game",
      "farm",
      "toddler puzzle"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "on-the-farm-arranging-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [
      "Beech wood and cardboard"
    ],
    "specs": {
      "Ages": "18+ months",
      "Brand": "HABA",
      "Pieces": "3 boards and 14 wooden pieces",
      "Skills": "Matching, Fine motor control, Storytelling"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "parrot-2-in-1-wooden-puzzle",
    "title": "Parrot 2-in-1 Wooden Puzzle",
    "slug": "parrot-2-in-1-wooden-puzzle",
    "description": "Arrange double-sided wooden pieces to reveal two vibrant parrot puzzle designs.",
    "longDescription": "Twenty-one double-sided wooden pieces offer two pictures to solve. An included poster supports visual matching and independent puzzle play.",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzle-parrot-2011453001-1_33fd0aba-f08d-47da-8d6a-608da74c76bc_1800x1800.jpg?v=1750687601"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "wooden puzzle",
      "parrot",
      "two-sided"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "parrot-2-in-1-wooden-puzzle-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [
      "Wood and paper"
    ],
    "specs": {
      "Ages": "4+ years",
      "Brand": "HABA",
      "Pieces": "21 double-sided wooden pieces and poster",
      "Skills": "Visual matching, Spatial reasoning, Problem solving"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "butterfly-2-in-1-wooden-puzzle",
    "title": "Butterfly 2-in-1 Wooden Puzzle",
    "slug": "butterfly-2-in-1-wooden-puzzle",
    "description": "Build two colorful butterfly images with one set of double-sided wooden puzzle pieces.",
    "longDescription": "Twenty double-sided wooden pieces create a different butterfly design on each side. The poster offers a helpful reference while children solve.",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/puzzles-butterfly-2010075001-1_1800x1800.jpg?v=1750687579"
    ],
    "category": "Puzzles & Logic",
    "categorySlug": "puzzles",
    "tags": [
      "wooden puzzle",
      "butterfly",
      "two-sided"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "butterfly-2-in-1-wooden-puzzle-v1",
        "title": "Default Title",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [
      "Wood and paper"
    ],
    "specs": {
      "Ages": "4+ years",
      "Brand": "HABA",
      "Pieces": "20 double-sided wooden pieces and poster",
      "Skills": "Visual matching, Spatial reasoning, Problem solving"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "logical-master-builder-blocks",
    "title": "Logical Master Builder Blocks",
    "slug": "logical-master-builder-blocks",
    "description": "Recreate clever structures from two-angle challenge cards using colorful wooden blocks.",
    "longDescription": "Children study two views of a structure and determine how the blocks fit together. The escalating challenges develop visualization and logical reasoning.",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/products/logical-master-builder-blocks-306313-1_1800x1800.jpg?v=1698428893"
    ],
    "category": "STEM & Science Kits",
    "categorySlug": "stem",
    "tags": [
      "logic challenge",
      "wooden blocks",
      "STEM"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "logical-master-builder-blocks-v1",
        "title": "Default Title",
        "price": 29.99,
        "available": true
      }
    ],
    "materials": [
      "Beech wood and cardboard"
    ],
    "specs": {
      "Ages": "5+ years",
      "Brand": "HABA",
      "Pieces": "26 wooden blocks, 16 double-sided cards, and template board",
      "Skills": "Logic, 3D visualization, Problem solving"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "large-starter-blocks-set",
    "title": "Basic Building Blocks 60 Piece Large Starter Set",
    "slug": "large-starter-blocks-set",
    "description": "Build towers, towns, and open-ended structures with 60 solid beech wood blocks.",
    "longDescription": "A generous set of untreated beech blocks in foundational shapes, sized for years of constructive play and packed with a fabric storage tote.",
    "price": 109.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/large-basic-building-blocks-60pc-1070-1_1800x1800.jpg?v=1709767172"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "building blocks",
      "beech wood",
      "open-ended"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "large-starter-blocks-set-v1",
        "title": "Default Title",
        "price": 109.99,
        "available": true
      }
    ],
    "materials": [
      "Untreated beech wood and fabric"
    ],
    "specs": {
      "Ages": "1+ years",
      "Brand": "HABA",
      "Pieces": "60 wooden blocks and storage tote",
      "Skills": "Construction, Balance, Creative thinking"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "basic-starter-set-blocks",
    "title": "Basic Building Blocks 26 Piece Starter Set",
    "slug": "basic-starter-set-blocks",
    "description": "Start a first block collection with 26 untreated beech shapes made for stacking and building.",
    "longDescription": "Classic cubes, columns, bridges, and other foundational shapes give young builders a durable introduction to balance, structure, and imaginative construction.",
    "price": 69.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/basic-building-blocks-26pc-1071-1_1800x1800.jpg?v=1709857102"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "building blocks",
      "starter set",
      "beech wood"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "basic-starter-set-blocks-v1",
        "title": "Default Title",
        "price": 69.99,
        "available": true
      }
    ],
    "materials": [
      "Untreated beech wood"
    ],
    "specs": {
      "Ages": "1+ years",
      "Brand": "HABA",
      "Pieces": "26 wooden blocks",
      "Skills": "Construction, Balance, Fine motor control"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "extra-large-starter-blocks-set",
    "title": "Basic Building Blocks 102 Piece Extra Large Wooden Starter Set",
    "slug": "extra-large-starter-blocks-set",
    "description": "Create expansive wooden worlds with 102 untreated beech blocks in versatile shapes.",
    "longDescription": "This extra-large collection supports ambitious builds and collaborative play with a broad mix of durable, untreated beech wood forms.",
    "price": 149.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0559/3445/1810/files/extra-large-basic-building-blocks-102pc-1077-1_1800x1800.jpg?v=1709767105"
    ],
    "category": "Building & Construction",
    "categorySlug": "building",
    "tags": [
      "building blocks",
      "large set",
      "beech wood"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "extra-large-starter-blocks-set-v1",
        "title": "Default Title",
        "price": 149.99,
        "available": true
      }
    ],
    "materials": [
      "Untreated beech wood"
    ],
    "specs": {
      "Ages": "1+ years",
      "Brand": "HABA",
      "Pieces": "102 wooden blocks with storage",
      "Skills": "Construction, Spatial reasoning, Collaboration"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "created-by-me-butterfly-magnets-wooden-craft-kit",
    "title": "Created by Me! Wooden Butterfly Magnets Craft Kit",
    "slug": "created-by-me-butterfly-magnets-wooden-craft-kit",
    "description": "Paint and decorate four wooden butterfly magnets with gems and glitter glue.",
    "longDescription": "A ready-to-create craft kit with wooden butterfly magnets, paint, a brush, gem stickers, and glitter glue for personalized keepsakes.",
    "price": 10.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_6d313116-52ac-4198-b078-35f194fbb32f.jpg?v=1718817849"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "craft kit",
      "butterflies",
      "magnets"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "created-by-me-butterfly-magnets-wooden-craft-kit-v1",
        "title": "Default Title",
        "price": 10.99,
        "available": true
      }
    ],
    "materials": [
      "Wood, paint, plastic gems, and glue"
    ],
    "specs": {
      "Ages": "4+ years",
      "Brand": "Melissa & Doug",
      "Pieces": "4 magnets, 4 paint pots, brush, 12 gem stickers, and glitter glue",
      "Skills": "Creative expression, Fine motor control, Color exploration"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "rainbow-stamp-pad",
    "title": "Rainbow Stamp Pad",
    "slug": "rainbow-stamp-pad",
    "description": "Add six bright, washable ink colors to stamping, card-making, and paper crafts.",
    "longDescription": "A compact six-color stamp pad that gives children an easy way to layer color into art projects and imaginative stamping activities.",
    "price": 9.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/Rainbow-Stamp-Pad-001637-1-Packaging-Photo.jpg?v=1664906255"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "stamp pad",
      "washable ink",
      "rainbow"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "rainbow-stamp-pad-v1",
        "title": "Default Title",
        "price": 9.99,
        "available": true
      }
    ],
    "materials": [
      "Washable ink and plastic"
    ],
    "specs": {
      "Ages": "4+ years",
      "Brand": "Melissa & Doug",
      "Pieces": "1 six-color stamp pad",
      "Skills": "Color exploration, Creative expression, Fine motor control"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "wooden-stamp-set-dinosaurs",
    "title": "Wooden Stamp Set - Dinosaurs",
    "slug": "wooden-stamp-set-dinosaurs",
    "description": "Create prehistoric scenes with wooden dinosaur stamps, colored pencils, and a two-color ink pad.",
    "longDescription": "Eight dinosaur stamps, pencils, and an ink pad store together in a wooden box, ready for storytelling through pictures and repeatable art play.",
    "price": 17.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2023-11-16_60a904a2-639e-4032-b7f8-4179a445bfb6.jpg?v=1700170448"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "stamp set",
      "dinosaurs",
      "wooden storage"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "wooden-stamp-set-dinosaurs-v1",
        "title": "Default Title",
        "price": 17.99,
        "available": true
      }
    ],
    "materials": [
      "Wood, rubber, ink, and colored pencil"
    ],
    "specs": {
      "Ages": "4+ years",
      "Brand": "Melissa & Doug",
      "Pieces": "8 stamps, 2-color ink pad, 5 pencils, and storage box",
      "Skills": "Storytelling, Creative expression, Fine motor control"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "wooden-favorite-things-stamp-set",
    "title": "Wooden Favorite Things Stamp Set",
    "slug": "wooden-favorite-things-stamp-set",
    "description": "Mix and match 26 wooden stamps to illustrate stories, cards, and colorful scenes.",
    "longDescription": "A broad stamp collection with a washable four-color pad and colored pencils, organized in a wooden box for creative projects and storytelling.",
    "price": 24.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/Wooden-Favorite-Things-Stamp-Set-009362-1-Pieces-Out.jpg?v=1664911926"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "stamp set",
      "washable ink",
      "wooden storage"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "wooden-favorite-things-stamp-set-v1",
        "title": "Default Title",
        "price": 24.99,
        "available": true
      }
    ],
    "materials": [
      "Wood, rubber, washable ink, and colored pencil"
    ],
    "specs": {
      "Ages": "4+ years",
      "Brand": "Melissa & Doug",
      "Pieces": "26 stamps, 5 pencils, 4-color stamp pad, and storage box",
      "Skills": "Storytelling, Creative expression, Vocabulary"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "created-by-me-shape-model-mold-modeling-dough-kit",
    "title": "Created by Me! Shape, Model & Mold Modeling Dough Kit",
    "slug": "created-by-me-shape-model-mold-modeling-dough-kit",
    "description": "Roll, stamp, and shape colorful modeling dough with patterned wooden tools.",
    "longDescription": "Four tubs of modeling dough pair with stamping cubes, rolling pins, and a patterned wheel for tactile art-making and open-ended shape exploration.",
    "price": 26.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/files/2024-06-19_1be0b52e-52de-4858-98c7-7273fdae4083.jpg?v=1718813613"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "modeling dough",
      "shape tools",
      "tactile art"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "created-by-me-shape-model-mold-modeling-dough-kit-v1",
        "title": "Default Title",
        "price": 26.99,
        "available": true
      }
    ],
    "materials": [
      "Modeling dough, wood, and plastic"
    ],
    "specs": {
      "Ages": "3+ years",
      "Brand": "Melissa & Doug",
      "Pieces": "4 dough tubs, 5 stamping cubes, 3 rolling pins, and patterned wheel",
      "Skills": "Fine motor control, Shape recognition, Creative expression"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  },
  {
    "id": "decorate-your-own-wooden-plane",
    "title": "Decorate-Your-Own Wooden Plane",
    "slug": "decorate-your-own-wooden-plane",
    "description": "Paint and personalize a rolling wooden airplane with colorful stickers.",
    "longDescription": "This compact wooden plane craft includes paint, a brush, glue, wheels, and stickers so children can decorate a vehicle made for display and gentle play.",
    "price": 10.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0550/8487/5830/products/DYO-Airplane-009518-1-Packaging-Photo.jpg?v=1664894208"
    ],
    "category": "Arts & Crafts",
    "categorySlug": "arts",
    "tags": [
      "wooden craft",
      "airplane",
      "decorate your own"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "decorate-your-own-wooden-plane-v1",
        "title": "Default Title",
        "price": 10.99,
        "available": true
      }
    ],
    "materials": [
      "Wood, paint, plastic, paper, and glue"
    ],
    "specs": {
      "Ages": "4+ years",
      "Brand": "Melissa & Doug",
      "Pieces": "4-inch plane, wheels, axle, paint, brush, glue, and 47 stickers",
      "Skills": "Creative expression, Fine motor control, Planning"
    },
    "shippingInfo": "Free shipping on orders over $50.",
    "returnsInfo": "7-day returns.",
    "reviews": []
  }
];

export const allProducts = products;
