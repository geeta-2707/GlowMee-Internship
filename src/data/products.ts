import lavenderCard from "@/assets/lavender-card.asset.json";
import lilyLights from "@/assets/lily-lights-bouquet.asset.json";
import sunflower from "@/assets/sunflower-bouquet.asset.json";
import pinkBlossom from "@/assets/pink-blossom-bouquet.asset.json";
import tulipMini from "@/assets/tulip-mini-bouquet.asset.json";
import flowerPens from "@/assets/flower-pens.asset.json";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  category: "Bouquets" | "Keepsakes" | "Gifts";
};

export const products: Product[] = [
  {
    id: "lily-lights",
    name: "Lilac Lily Bouquet with Fairy Lights",
    tagline: "Twelve hand-twisted lilies, warm LED string, satin wrap",
    price: 1499,
    image: lilyLights.url,
    category: "Bouquets",
  },
  {
    id: "sunflower-vintage",
    name: "Sunflower & Daisy Vintage Bouquet",
    tagline: "Sunlit yellows and rust orange in newsprint wrap",
    price: 1199,
    image: sunflower.url,
    category: "Bouquets",
  },
  {
    id: "pink-blossom",
    name: "Pink Blossom Pearl Bouquet",
    tagline: "Blush lily, wild daisies and a pearl trim collar",
    price: 1099,
    image: pinkBlossom.url,
    category: "Bouquets",
  },
  {
    id: "tulip-mini",
    name: "Tulip & Fern Mini Bouquet",
    tagline: "A soft pink posy wrapped in blush and gold",
    price: 849,
    image: tulipMini.url,
    category: "Bouquets",
  },
  {
    id: "lavender-card",
    name: "Lavender Keepsake Card",
    tagline: "Purple lavender sprigs on kraft, ribbon-tied",
    price: 399,
    image: lavenderCard.url,
    category: "Keepsakes",
  },
  {
    id: "flower-pens",
    name: "Blossom Pen Set (Set of 4)",
    tagline: "Butterfly, daisy, rose and bloom toppers",
    price: 299,
    image: flowerPens.url,
    category: "Gifts",
  },
];

export const formatPrice = (paise: number) =>
  `₹${paise.toLocaleString("en-IN")}`;