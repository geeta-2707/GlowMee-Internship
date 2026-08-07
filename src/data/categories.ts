export type Category = { slug: string; name: string; blurb: string };
export type CategoryGroup = {
  slug: string;
  name: string;
  blurb: string;
  items: Category[];
};

export const categoryGroups: CategoryGroup[] = [
  {
    slug: "bouquets",
    name: "Bouquets",
    blurb: "Handmade blooms that never wilt — floral, chocolate or both.",
    items: [
      { slug: "floral-bouquets", name: "Floral Bouquets", blurb: "Hand-twisted blooms wrapped and ribbon-tied." },
      { slug: "floral-chocolate-bouquets", name: "Floral + Chocolate", blurb: "Blooms tucked around favourite chocolates." },
      { slug: "chocolate-bouquets", name: "Only Chocolates", blurb: "A full bouquet of chocolates, wrapped pretty." },
      { slug: "doll-flower-bouquets", name: "Doll + Flower Bouquet", blurb: "A crochet doll nestled in a floral bouquet." },
      { slug: "mirror-bouquets", name: "Mirror Bouquet", blurb: "A little mirror ringed with handmade roses." },
    ],
  },
  {
    slug: "dolls",
    name: "Dolls & Toys",
    blurb: "Crochet characters made stitch by stitch.",
    items: [
      { slug: "snow-white-doll", name: "Snow White", blurb: "Storybook doll in crochet." },
      { slug: "rapunzel-doll", name: "Rapunzel", blurb: "Long-braid crochet doll." },
      { slug: "doraemon-doll", name: "Doraemon", blurb: "Everyone's favourite blue friend." },
      { slug: "spiderman-doll", name: "Spiderman", blurb: "Hanging hero on a swinging thread." },
      { slug: "minion-doll", name: "Minion", blurb: "Tiny yellow mischief." },
      { slug: "custom-dolls", name: "Custom Character", blurb: "Send a photo — we crochet it." },
    ],
  },
  {
    slug: "home-decor",
    name: "Home & Decor",
    blurb: "Warm, handmade pieces for every corner of the house.",
    items: [
      { slug: "dream-catchers", name: "Dream Catchers", blurb: "Feathers, florals and soft threads." },
      { slug: "flower-pots", name: "Flower Pots", blurb: "Potted blooms that need no water." },
      { slug: "floral-lamps", name: "Floral Lamps", blurb: "Warm glow wrapped in handmade petals." },
      { slug: "lanterns", name: "Lanterns", blurb: "Festive lanterns, handmade to order." },
      { slug: "name-boards", name: "Name Boards", blurb: "Personalised boards for your front door." },
      { slug: "wall-hangings", name: "Wall Hangings", blurb: "Floral wall pieces and hoops." },
    ],
  },
  {
    slug: "accessories",
    name: "Accessories",
    blurb: "Clips, tiaras, bracelets and haldi-day pretties.",
    items: [
      { slug: "hair-clips", name: "Hair Clips", blurb: "Floral clips in any palette." },
      { slug: "tiaras", name: "Tiaras", blurb: "Handmade crowns for the day." },
      { slug: "bracelets", name: "Bracelets", blurb: "Soft floral wristlets." },
      { slug: "haldi-accessories", name: "Haldi Sets", blurb: "Haldi-day jewellery and florals." },
      { slug: "rakhi", name: "Rakhi", blurb: "Handmade rakhis that last for years." },
      { slug: "friendship-bands", name: "Friendship Bands", blurb: "Woven bands, made in pairs." },
    ],
  },
  {
    slug: "gifting",
    name: "Small Gifts",
    blurb: "Little handmade things, perfect as return gifts.",
    items: [
      { slug: "key-chains", name: "Key Chains", blurb: "Name and charm key chains." },
      { slug: "bag-charms", name: "Bag Charms", blurb: "Personalised charms for every bag." },
      { slug: "fridge-magnets", name: "Fridge Magnets", blurb: "Kraft-card florals for the fridge." },
      { slug: "sling-bags", name: "Sling Bags (Small)", blurb: "Hand-crocheted mini slings." },
      { slug: "pen-pencil-charms", name: "Pen & Pencil Charms", blurb: "Blossom toppers for pens and pencils." },
    ],
  },
  {
    slug: "pooja",
    name: "Pooja",
    blurb: "Handmade pieces for the pooja room and rituals.",
    items: [
      { slug: "varmala", name: "Varmala", blurb: "Everlasting wedding garlands." },
      { slug: "peetam", name: "Peetam", blurb: "Decorated peetam for the deity." },
      { slug: "pooja-decor", name: "Pooja Decor", blurb: "Florals, backdrops and festive touches." },
    ],
  },
];

export const allCategories: Category[] = categoryGroups.flatMap((g) => g.items);

export const findCategory = (slug: string) =>
  allCategories.find((c) => c.slug === slug);

export const findGroupOfCategory = (slug: string) =>
  categoryGroups.find((g) => g.items.some((c) => c.slug === slug));

export const findGroup = (slug: string) =>
  categoryGroups.find((g) => g.slug === slug);
