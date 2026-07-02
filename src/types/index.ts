export type DishCategory = "restaurant" | "fastfood" | "lounge" | "kiddies";

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  category: DishCategory;
  image: string;
  spicy?: boolean;
  popular?: boolean;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  area: "Restaurant" | "Lounge" | "Kiddies Corner" | "Fast Food" | "Kitchen" | "Exterior";
}
