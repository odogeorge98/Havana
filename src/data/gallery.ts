import type { GalleryImage } from "../types";
import img1 from "../assets/images/ceo.jpeg"
import img2 from "../assets/images/img2.jpeg"
import img3 from "../assets/images/img3.jpeg"
import img4 from "../assets/images/img4.png"
import img5 from "../assets/images/img5.png"
import img6 from "../assets/images/img6.png"
import img7 from "../assets/images/img7.png"
import img8 from "../assets/images/img8.png"

// Drop your generated images into /src/assets/images/gallery/ with these
// filenames, or update the src paths to match your own files.
export const galleryImages: GalleryImage[] = [
  { id: "g1", src: img1, alt: "Main restaurant dining hall with warm lighting", area: "Restaurant" },
  { id: "g2", src:img2, alt: "Lounge area with low seating and ambient lighting", area: "Lounge" },
  { id: "g3", src: img3, alt: "Bright and playful kiddies corner", area: "Kiddies Corner" },
  { id: "g4", src: img4, alt: "Fast food ordering counter", area: "Fast Food" },
  { id: "g5", src: img5, alt: "Chefs plating food in an open kitchen", area: "Kitchen" },
  { id: "g6", src: img6, alt: "Eatery exterior entrance in the evening", area: "Exterior" },
  { id: "g7", src: img7, alt: "Close up of set restaurant tables", area: "Restaurant" },
  { id: "g8", src: img8, alt: "Lounge bar counter with hanging pendant lights", area: "Lounge" },
];
