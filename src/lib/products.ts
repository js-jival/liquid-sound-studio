import hero from "@/assets/hero-headphones.png";
import white from "@/assets/headphones-white.jpg";
import buds from "@/assets/earbuds.jpg";
import speaker from "@/assets/speaker.jpg";

export type Product = {
  id: string; name: string; tagline: string; price: number; category: string;
  image: string; colors: string[]; description: string; specs: [string, string][]; rating: number;
};

export const products: Product[] = [
  { id: "aura-x1", name: "Aura X1", tagline: "Flagship noise-cancelling headphones", price: 349, category: "Headphones", image: hero, colors: ["Graphite", "Copper"], rating: 4.9,
    description: "Adaptive noise cancellation, 40mm beryllium drivers and 60 hours of battery wrapped in brushed metal and memory foam.",
    specs: [["Battery", "60 hours"], ["Drivers", "40mm beryllium"], ["ANC", "Adaptive, 6 mics"], ["Weight", "254 g"], ["Connectivity", "Bluetooth 5.4, USB-C"]] },
  { id: "aura-x1-pearl", name: "Aura X1 Pearl", tagline: "The flagship, in pearl white", price: 369, category: "Headphones", image: white, colors: ["Pearl", "Silver"], rating: 4.8,
    description: "Everything you love about the X1, finished in pearl white with polished silver yokes.",
    specs: [["Battery", "60 hours"], ["Drivers", "40mm beryllium"], ["ANC", "Adaptive, 6 mics"], ["Weight", "254 g"], ["Connectivity", "Bluetooth 5.4, USB-C"]] },
  { id: "aura-buds", name: "Aura Buds", tagline: "True wireless, true detail", price: 199, category: "Earbuds", image: buds, colors: ["White", "Rose Copper"], rating: 4.7,
    description: "Pocket-sized sound with spatial audio, ANC and a ceramic-finish wireless charging case.",
    specs: [["Battery", "8h + 30h case"], ["Drivers", "11mm dynamic"], ["ANC", "Hybrid"], ["Water", "IPX5"], ["Charging", "Wireless, USB-C"]] },
  { id: "aura-pillar", name: "Aura Pillar", tagline: "360° room-filling speaker", price: 249, category: "Speakers", image: speaker, colors: ["Graphite"], rating: 4.6,
    description: "Omnidirectional sound in a woven cylinder with a copper control ring. Takes a party anywhere.",
    specs: [["Battery", "24 hours"], ["Output", "40W"], ["Water", "IP67"], ["Pairing", "Stereo & multi-room"], ["Weight", "980 g"]] },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const formatPrice = (n: number) => `$${n.toFixed(2)}`;
