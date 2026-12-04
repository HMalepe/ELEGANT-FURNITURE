// Single source of truth for contact details + enquiry links.
// Set these in .env.local (and in Vercel project env vars). Digits only for WhatsApp, with country code, no "+".
//   NEXT_PUBLIC_WHATSAPP_NUMBER=27XXXXXXXXX
//   NEXT_PUBLIC_EMAIL=hello@yourdomain.com

export const site = {
  name: "Elegant Furniture",
  tagline: "Elegant furniture. Locally made.",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "27691019832").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_EMAIL ?? "",
  instagramHandle: "elegant_furniture_locally_made",
  instagramUrl: "https://www.instagram.com/elegant_furniture_locally_made",
};

/** wa.me deep link with a prefilled message. Falls back to #contact if no number is configured. */
export function whatsappLink(message: string): string {
  if (!site.whatsapp) return "#contact";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function whatsappDisplay(): string {
  if (!site.whatsapp) return "[YOUR WHATSAPP NUMBER]";
  return `+${site.whatsapp}`;
}
