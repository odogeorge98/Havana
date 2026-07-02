// ---------------------------------------------------------------------------
// SITE CONFIG — edit these values with the eatery's real details.
// ---------------------------------------------------------------------------

// WhatsApp number in international format, NO "+", NO spaces, NO leading 0.
// Example: Nigerian number 0803 123 4567 -> "2348031234567"
export const WHATSAPP_NUMBER = "2348031234567";

export const SITE = {
  name: "Havana",
  tagline: "Lounge. Restaurant. Fast Food. Kiddies Corner.",
  phoneDisplay: "+234 814 626 4995",
  email: "hello@emberandash.ng",
  address: "Border Road Junction, Ikom, Cross River State",
  hours: [
    { day: "Monday – Thursday", time: "10:00 AM – 10:00 PM" },
    { day: "Friday – Saturday", time: "10:00 AM – 1:00 AM" },
    { day: "Sunday", time: "12:00 PM – 10:00 PM" },
  ],
  socials: {
    instagram: "https://instagram.com/emberandash",
    facebook: "https://facebook.com/emberandash",
    twitter: "https://twitter.com/emberandash",
  },
  owner: {
    name: "Mrs. Anna Sule Assam",
    role: "Founder & Head Chef",
    quote:
      "I did not set out to build a restaurant. I set out to build a table big enough for everyone in this neighbourhood — the couple on a date, the toddler having their first bowl of jollof, the friends who just need a lounge and good music. Every dish that leaves this kitchen still gets tasted by me first, the same way it did when we started with four plastic chairs and one gas cooker.",
  },
};

/**
 * Builds a wa.me link pre-filled with an order message for a given dish.
 */
export function buildWhatsAppOrderLink(dishName: string, price?: string) {
  const lines = [
    `Hello ${SITE.name}, I'd like to place an order.`,
    `Dish: ${dishName}`,
    price ? `Price: ${price}` : "",
    `Delivery address:`,
    `Name:`,
  ].filter(Boolean);

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export function buildWhatsAppGeneralLink(prefill = "Hello Ember & Ash, I'd like to make an enquiry.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(prefill)}`;
}
