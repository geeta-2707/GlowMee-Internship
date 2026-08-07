import lavenderCard from "@/assets/lavender-card.asset.json";
import lilyLights from "@/assets/lily-lights-bouquet.asset.json";
import sunflower from "@/assets/sunflower-bouquet.asset.json";
import pinkBlossom from "@/assets/pink-blossom-bouquet.asset.json";
import tulipMini from "@/assets/tulip-mini-bouquet.asset.json";
import flowerPens from "@/assets/flower-pens.asset.json";
import orchidCard from "@/assets/orchid-blossom-card.asset.json";
import cardTrio from "@/assets/keepsake-card-trio.asset.json";
import lavenderAlt from "@/assets/lavender-card-alt.asset.json";
import spiderman from "@/assets/spiderman-crochet.asset.json";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  /** slug from src/data/categories.ts */
  category: string;
  festive?: string;
};

export const products: Product[] = [
  {
    id: "lily-lights",
    name: "Lilac Lily Bouquet with Fairy Lights",
    tagline: "Twelve hand-twisted lilies, warm LED string, satin wrap",
    price: 1499,
    image: lilyLights.url,
    category: "floral-bouquets",
  },
  {
    id: "sunflower-vintage",
    name: "Sunflower & Daisy Vintage Bouquet",
    tagline: "Sunlit yellows and rust orange in newsprint wrap",
    price: 1199,
    image: sunflower.url,
    category: "floral-bouquets",
  },
  {
    id: "pink-blossom",
    name: "Pink Blossom Pearl Bouquet",
    tagline: "Blush lily, wild daisies and a pearl trim collar",
    price: 1099,
    image: pinkBlossom.url,
    category: "floral-bouquets",
  },
  {
    id: "tulip-mini",
    name: "Tulip & Fern Mini Bouquet",
    tagline: "A soft pink posy wrapped in blush and gold",
    price: 849,
    image: tulipMini.url,
    category: "floral-bouquets",
  },
  {
    id: "lavender-bundle",
    name: "Lavender Field Bundle",
    tagline: "A generous sprig bundle tied with satin ribbon",
    price: 549,
    image: lavenderAlt.url,
    category: "floral-bouquets",
    festive: "Rakhi",
  },
  {
    id: "lavender-card",
    name: "Lavender Kraft Magnet",
    tagline: "Purple lavender sprigs on kraft, ribbon-tied",
    price: 399,
    image: lavenderCard.url,
    category: "fridge-magnets",
  },
  {
    id: "orchid-card",
    name: "Orchid & Cherry Blossom Magnet",
    tagline: "Pink orchid with cherry blossom sprays on kraft",
    price: 449,
    image: orchidCard.url,
    category: "fridge-magnets",
  },
  {
    id: "card-trio",
    name: "Kraft Magnet Trio",
    tagline: "Lavender, lily and sunflower magnets — a set of three",
    price: 1099,
    image: cardTrio.url,
    category: "fridge-magnets",
    festive: "Diwali",
  },
  {
    id: "flower-pens",
    name: "Blossom Pen Set (Set of 4)",
    tagline: "Butterfly, daisy, rose and bloom toppers",
    price: 299,
    image: flowerPens.url,
    category: "pen-pencil-charms",
  },
  {
    id: "spiderman-crochet",
    name: "Hanging Spider Hero Crochet",
    tagline: "Hand-crocheted hero on a swinging thread — kids' favourite",
    price: 699,
    image: spiderman.url,
    category: "spiderman-doll",
  },
];

export const productsByCategory = (slug: string) =>
  products.filter((p) => p.category === slug);

export const formatPrice = (paise: number) =>
  `₹${paise.toLocaleString("en-IN")}`;
