/**
 * Centralized business & integration configuration for HIKON.
 */

export const siteConfig = {
  brandName: "HIKON",
  legalName: "HIKON Electronics",
  tagline: "Experience Entertainment. Redefined.",
  country: "Bangladesh",
  currency: {
    code: "BDT",
    symbol: "৳",
  },
  logo: {
    src: "/images/hikon-logo.png",
    alt: "HIKON Official Logo",
    width: 2356,
    height: 2152,
  },
  contact: {
    whatsappNumber:
      process.env.NEXT_PUBLIC_HIKON_WHATSAPP_NUMBER?.trim() || "8801724402822",
    whatsappDisplay: "01724402822",
    whatsappPlaceholder: "01724402822",
    phone: process.env.NEXT_PUBLIC_HIKON_PHONE?.trim() || "01724402822",
    phoneHref: "tel:+8801724402822",
    phonePlaceholder: "01724402822",
    email:
      process.env.NEXT_PUBLIC_HIKON_EMAIL?.trim() || "mdanwarh629@gmail.com",
    emailPlaceholder: "mdanwarh629@gmail.com",
    address:
      process.env.NEXT_PUBLIC_HIKON_ADDRESS?.trim() ||
      "35 Bangabandhu Avenue, Shop # 78, Udayan Market (Opposite of GPO), Dhaka-1000",
    addressPlaceholder:
      "35 Bangabandhu Avenue, Shop # 78, Udayan Market (Opposite of GPO), Dhaka-1000",
    googleMapsLink:
      process.env.NEXT_PUBLIC_HIKON_MAPS_LINK?.trim() ||
      "https://share.google/A5JDTuGkkKQQwN1QU",
    googleMapsEmbedUrl:
      process.env.NEXT_PUBLIC_HIKON_MAPS_EMBED_URL?.trim() ||
      "https://maps.google.com/maps?q=35%20Bangabandhu%20Avenue,%20Udayan%20Market,%20Dhaka-1000&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  social: {
    facebookUrl: process.env.NEXT_PUBLIC_HIKON_FACEBOOK_URL?.trim() || "",
    instagramUrl: process.env.NEXT_PUBLIC_HIKON_INSTAGRAM_URL?.trim() || "",
    youtubeUrl: process.env.NEXT_PUBLIC_HIKON_YOUTUBE_URL?.trim() || "",
  },
} as const;

/**
 * Formats an integer amount in Bangladeshi Taka (BDT), e.g. ৳38,500.
 */
export function formatBDT(amount: number): string {
  return `${siteConfig.currency.symbol}${amount.toLocaleString("en-US")}`;
}

/**
 * Builds a WhatsApp link with a pre-filled inquiry/order message targeting HIKON's business WhatsApp number.
 */
export function buildWhatsAppUrl(message: string): {
  url: string;
  hasConfiguredNumber: boolean;
} {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  if (digits.length > 0) {
    return {
      url: `https://wa.me/${digits}?text=${encoded}`,
      hasConfiguredNumber: true,
    };
  }
  return {
    url: `https://wa.me/?text=${encoded}`,
    hasConfiguredNumber: false,
  };
}

/**
 * Builds a Gmail web compose URL pre-addressed to HIKON's business email.
 */
export function buildGmailComposeUrl(params?: {
  subject?: string;
  body?: string;
}): string {
  const query = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: siteConfig.contact.email,
  });
  if (params?.subject) query.set("su", params.subject);
  if (params?.body) query.set("body", params.body);
  return `https://mail.google.com/mail/?${query.toString()}`;
}
