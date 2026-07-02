import type { Dish } from "../types";
import rice from "../assets/images/rice.png"
import okra from "../assets/images/okra.png"
import pepper from "../assets/images/pepper.png"
import burger from "../assets/images/burger.png"
import smallchops from "../assets/images/smallchops.png"
import jelof from "../assets/images/jelof.png"
import yogurt from "../assets/images/yogurt.png"
import fish from "../assets/images/fish.png"
import chicken from "../assets/images/chicken.png"
import fries from "../assets/images/fries.png"
import pasta from "../assets/images/pasta.png"



// Image paths point to /src/assets/images/dishes/ — drop your generated
// images in there using these exact filenames, or update the paths.
export const dishes: Dish[] = [
  // ---------------- RESTAURANT ----------------
  {
    id: "jollof-royale",
    name: "Jollof Royale with Grilled Chicken",
    description: "Smoky party-style jollof rice, slow-grilled chicken thigh, fried plantain.",
    price: "₦8,500",
    category: "restaurant",
    image: rice,
    popular: true,
  },
  {
    id: "peppered-goat",
    name: "Peppered Goat Meat Special",
    description: "Tender goat meat simmered in ata-din-din pepper sauce, served with basmati rice.",
    price: "₦9,200",
    category: "restaurant",
    image: pepper,
    spicy: true,
  },
  {
    id: "seafood-okra",
    name: "Seafood Okra & Semovita",
    description: "Prawns, catfish and periwinkle in fresh okra sauce, with smooth semovita.",
    price: "₦10,000",
    category: "restaurant",
    image: okra,
  },

  // ---------------- FAST FOOD ----------------
  {
    id: "ember-burger",
    name: "Ember Smash Burger",
    description: "Double smash beef patty, smoked cheddar, ember-pepper sauce, brioche bun.",
    price: "₦5,200",
    category: "fastfood",
    image: burger,
    popular: true,
  },
  {
    id: "crispy-wrap",
    name: "Crispy Chicken Suya Wrap",
    description: "Suya-spiced crispy chicken, pickled onions, chili mayo, warm flatbread.",
    price: "₦4,500",
    category: "fastfood",
    image: rice,
    spicy: true,
  },
  {
    id: "loaded-fries",
    name: "Loaded Ash Fries",
    description: "Hand-cut fries, suya spice dust, melted cheese sauce, spring onion.",
    price: "₦3,800",
    category: "fastfood",
    image: fries,
  },

  // ---------------- LOUNGE ----------------
  {
    id: "sunset-platter",
    name: "Sunset Small Chops Platter",
    description: "Spring rolls, puff-puff, samosa, chicken skewers — built for sharing.",
    price: "₦7,000",
    category: "lounge",
    image: smallchops,
    popular: true,
  },
  {
    id: "grilled-fish-lounge",
    name: "Grilled Tilapia with Ata-Rodo Dip",
    description: "Whole grilled tilapia, charred peppers, lime, served with chilled drinks in mind.",
    price: "₦8,000",
    category: "lounge",
    image: fish,
    spicy: true,
  },
  {
    id: "shisha-snack-board",
    name: "Late Night Snack Board",
    description: "Asun, chicken wings, plantain chips — a board built for slow evenings.",
    price: "₦9,500",
    category: "lounge",
    image: chicken,
  },

  // ---------------- KIDDIES ----------------
  {
    id: "mini-jollof",
    name: "Mini Jollof & Chicken Nuggets",
    description: "Kid-sized jollof portion, crumbed chicken nuggets, a smile-shaped plate.",
    price: "₦3,200",
    category: "kiddies",
    image: jelof,
    popular: true,
  },
  {
    id: "cheesy-pasta-cup",
    name: "Cheesy Pasta Cup",
    description: "Soft pasta swirls in mild cheese sauce, served in a fun take-away cup.",
    price: "₦2,800",
    category: "kiddies",
    image: pasta,
  },
  {
    id: "fruit-yoghurt-pot",
    name: "Fruit & Yoghurt Pot",
    description: "Fresh seasonal fruit cubes layered with vanilla yoghurt.",
    price: "₦2,200",
    category: "kiddies",
    image: yogurt,
  },
];

export const categoryLabels: Record<Dish["category"], string> = {
  restaurant: "Restaurant",
  fastfood: "Fast Food",
  lounge: "Lounge",
  kiddies: "Kiddies Corner",
};

export const categoryDescriptions: Record<Dish["category"], string> = {
  restaurant: "Full sit-down meals, plated properly, for when time is not the point.",
  fastfood: "Quick, hot, and ready when you are — built for the walk-in and the pickup.",
  lounge: "Small plates and shared boards for slow evenings and good conversation.",
  kiddies: "Smaller portions, milder spice, built for smaller hands and bigger smiles.",
};
