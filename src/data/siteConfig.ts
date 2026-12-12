/**
 * Centralized business & integration configuration for HIKON.
 */

export interface ShowroomLocation {
  id: string;
  label: string;
  address: string;
  googleMapsLink: string;
  googleMapsEmbedUrl: string;
}

const UDAYAN_MARKET_MAP_QUERY =
  "উদয়ন মার্কেট, 35, 36 শাহীদ আবরার ফাহাদ এভানিউ, ঢাকা 1000";

const PRIMARY_LOCATION: ShowroomLocation = {
  id: "udayan-market-gulistan",
  label: "Udayan Market, Gulistan",
  address:
    "35 Bangabandhu Avenue, Shop # 78, Udayan Market (Opposite of GPO), Gulistan, Dhaka-1000",
  googleMapsLink: `https://www.google.com/maps/place/${encodeURIComponent(
    UDAYAN_MARKET_MAP_QUERY
  )}/@23.7270873,90.4113858,18z/data=!4m5!3m4!1s0x3755b947d81375b3:0x9d0856399d1c8465!8m2!3d23.7270873!4d90.4113858`,
  googleMapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
    UDAYAN_MARKET_MAP_QUERY
  )}&ll=23.7270873,90.4113858&z=17&output=embed`,
};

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
    address: PRIMARY_LOCATION.address,
    addressPlaceholder: PRIMARY_LOCATION.address,
    googleMapsLink: PRIMARY_LOCATION.googleMapsLink,
    googleMapsEmbedUrl: PRIMARY_LOCATION.googleMapsEmbedUrl,
    locations: [PRIMARY_LOCATION],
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
