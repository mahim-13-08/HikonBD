/**
 * Centralized product database for HIKON LED Televisions.
 *
 * Names and prices match the official HIKON price sheet provided by the business.
 * Technical specifications (resolution, refreshRate, operatingSystem, memoryStorage,
 * panelTechnology, warranty) remain editable and are only displayed when verified.
 */

export type ScreenSize = '24"' | '32"' | '43"';

export type TvType = "D/G" | "D/G Voice" | "FL" | "FL Voice" | "Google";

export interface VerifiedSpecs {
  resolution?: string;
  refreshRate?: string;
  operatingSystem?: string;
  memoryStorage?: string;
  panelTechnology?: string;
  connectivity?: string;
  audio?: string;
  warranty?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface TvProduct {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  screenSize: ScreenSize;
  screenInches: 24 | 32 | 43;
  tvType: TvType;
  isFrameless: boolean;
  hasVoiceControl: boolean;
  priceBdt: number;
  priceConfirmationPending?: boolean;
  featured?: boolean;
  availability: "Available for Order" | "Inquiry Open" | "Out of Stock";
  shortDescription: string;
  highlights: string[];
  images: ProductImage[];
  verifiedSpecs: VerifiedSpecs;
}

const DIGITAL_IMAGES = (name: string): ProductImage[] => [
  {
    src: "/images/tv-digital-front.jpg",
    alt: `${name} front studio view`,
    label: "Front View",
  },
  {
    src: "/images/tv-profile-remote.jpg",
    alt: `${name} side profile and remote view`,
    label: "Profile & Remote",
  },
  {
    src: "/images/living-room-showcase.jpg",
    alt: `${name} modern living room placement`,
    label: "Living Space",
  },
];

const FRAMELESS_IMAGES = (name: string): ProductImage[] => [
  {
    src: "/images/tv-frameless-front.jpg",
    alt: `${name} frameless front studio view`,
    label: "Front View",
  },
  {
    src: "/images/tv-profile-remote.jpg",
    alt: `${name} side profile and remote view`,
    label: "Profile & Remote",
  },
  {
    src: "/images/living-room-showcase.jpg",
    alt: `${name} modern living room placement`,
    label: "Living Space",
  },
];

export const TV_PRODUCTS: TvProduct[] = [
  {
    id: "hikon-24-led-smart-dg",
    slug: "24-led-smart-dg",
    name: '24" LED Smart D/G',
    shortName: '24" LED Smart D/G',
    screenSize: '24"',
    screenInches: 24,
    tvType: "D/G",
    isFrameless: false,
    hasVoiceControl: false,
    priceBdt: 15500,
    featured: true,
    availability: "Available for Order",
    shortDescription:
      'A compact 24" HIKON LED Smart D/G television designed for bedrooms, study rooms, and everyday personal viewing.',
    highlights: ['24" Display', "Smart LED", "D/G Series"],
    images: DIGITAL_IMAGES('24" LED Smart D/G'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-32-led-smart-dg",
    slug: "32-led-smart-dg",
    name: '32" LED Smart D/G',
    shortName: '32" LED Smart D/G',
    screenSize: '32"',
    screenInches: 32,
    tvType: "D/G",
    isFrameless: false,
    hasVoiceControl: false,
    priceBdt: 28500,
    featured: false,
    availability: "Available for Order",
    shortDescription:
      'A balanced 32" HIKON LED Smart D/G television crafted for comfortable daily entertainment in living spaces and bedrooms.',
    highlights: ['32" Display', "Smart LED", "D/G Series"],
    images: DIGITAL_IMAGES('32" LED Smart D/G'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-32-led-smart-dg-voice",
    slug: "32-led-smart-dg-voice",
    name: '32" LED Smart DG Voice',
    shortName: '32" LED Smart DG Voice',
    screenSize: '32"',
    screenInches: 32,
    tvType: "D/G Voice",
    isFrameless: false,
    hasVoiceControl: true,
    priceBdt: 32500,
    featured: true,
    availability: "Available for Order",
    shortDescription:
      'A 32" HIKON LED Smart DG Voice television featuring voice-enabled control for effortless navigation and everyday convenience.',
    highlights: ['32" Display', "Smart LED", "Voice Control"],
    images: DIGITAL_IMAGES('32" LED Smart DG Voice'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-32-led-smart-fl",
    slug: "32-led-smart-fl",
    name: '32" LED Smart FL',
    shortName: '32" LED Smart FL',
    screenSize: '32"',
    screenInches: 32,
    tvType: "FL",
    isFrameless: true,
    hasVoiceControl: false,
    priceBdt: 28000,
    featured: true,
    availability: "Available for Order",
    shortDescription:
      'A modern 32" HIKON LED Smart FL television with a minimal frameless silhouette for clean, distraction-free viewing.',
    highlights: ['32" Display', "Smart LED", "FL Series"],
    images: FRAMELESS_IMAGES('32" LED Smart FL'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-32-led-smart-fl-voice",
    slug: "32-led-smart-fl-voice",
    name: '32" LED Smart FL Voice',
    shortName: '32" LED Smart FL Voice',
    screenSize: '32"',
    screenInches: 32,
    tvType: "FL Voice",
    isFrameless: true,
    hasVoiceControl: true,
    priceBdt: 32000,
    featured: false,
    availability: "Available for Order",
    shortDescription:
      'A 32" HIKON LED Smart FL Voice television combining a sleek frameless profile with voice-enabled smart control.',
    highlights: ['32" Display', "FL Series", "Voice Control"],
    images: FRAMELESS_IMAGES('32" LED Smart FL Voice'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-43-led-smart-dg",
    slug: "43-led-smart-dg",
    name: '43" LED Smart D/G',
    shortName: '43" LED Smart D/G',
    screenSize: '43"',
    screenInches: 43,
    tvType: "D/G",
    isFrameless: false,
    hasVoiceControl: false,
    priceBdt: 38500,
    featured: false,
    availability: "Available for Order",
    shortDescription:
      'A generous 43" HIKON LED Smart D/G television built as a reliable centerpiece for family living rooms.',
    highlights: ['43" Display', "Smart LED", "D/G Series"],
    images: DIGITAL_IMAGES('43" LED Smart D/G'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-43-led-smart-dg-voice",
    slug: "43-led-smart-dg-voice",
    name: '43" LED Smart D/G Voice',
    shortName: '43" LED Smart D/G Voice',
    screenSize: '43"',
    screenInches: 43,
    tvType: "D/G Voice",
    isFrameless: false,
    hasVoiceControl: true,
    priceBdt: 41500,
    featured: true,
    availability: "Available for Order",
    shortDescription:
      'A 43" HIKON LED Smart D/G Voice television pairing an expansive living-room screen with voice-enabled smart control.',
    highlights: ['43" Display', "Smart LED", "Voice Control"],
    images: DIGITAL_IMAGES('43" LED Smart D/G Voice'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-43-led-smart-fl",
    slug: "43-led-smart-fl",
    name: '43" LED Smart FL',
    shortName: '43" LED Smart FL',
    screenSize: '43"',
    screenInches: 43,
    tvType: "FL",
    isFrameless: true,
    hasVoiceControl: false,
    priceBdt: 38000,
    featured: true,
    availability: "Available for Order",
    shortDescription:
      'A refined 43" HIKON LED Smart FL television featuring an edge-to-edge frameless design for modern interiors.',
    highlights: ['43" Display', "Smart LED", "FL Series"],
    images: FRAMELESS_IMAGES('43" LED Smart FL'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-43-led-smart-fl-voice",
    slug: "43-led-smart-fl-voice",
    name: '43" LED Smart FL Voice',
    shortName: '43" LED Smart FL Voice',
    screenSize: '43"',
    screenInches: 43,
    tvType: "FL Voice",
    isFrameless: true,
    hasVoiceControl: true,
    priceBdt: 40500,
    featured: false,
    availability: "Available for Order",
    shortDescription:
      'A 43" HIKON LED Smart FL Voice television pairing a minimalist frameless aesthetic with voice-enabled smart control.',
    highlights: ['43" Display', "FL Series", "Voice Control"],
    images: FRAMELESS_IMAGES('43" LED Smart FL Voice'),
    verifiedSpecs: {},
  },
  {
    id: "hikon-43-led-google",
    slug: "43-led-google",
    name: '43" LED Google',
    shortName: '43" LED Google',
    screenSize: '43"',
    screenInches: 43,
    tvType: "Google",
    isFrameless: true,
    hasVoiceControl: true,
    priceBdt: 48500,
    featured: true,
    availability: "Available for Order",
    shortDescription:
      'Our flagship 43" HIKON LED Google television designed for modern smart home entertainment.',
    highlights: ['43" Display', "Google Series", "Smart LED"],
    images: FRAMELESS_IMAGES('43" LED Google'),
    verifiedSpecs: {},
  },
];

export const SCREEN_SIZES: ScreenSize[] = ['24"', '32"', '43"'];

export const TV_TYPES: TvType[] = [
  "D/G",
  "D/G Voice",
  "FL",
  "FL Voice",
  "Google",
];

export function getProductBySlug(slug: string): TvProduct | undefined {
  return TV_PRODUCTS.find((product) => product.slug === slug);
}

export function getFeaturedProducts(): TvProduct[] {
  return TV_PRODUCTS.filter((product) => product.featured);
}

export function getRelatedProducts(current: TvProduct, limit = 3): TvProduct[] {
  const sameSize = TV_PRODUCTS.filter(
    (p) => p.id !== current.id && p.screenSize === current.screenSize
  );
  const others = TV_PRODUCTS.filter(
    (p) => p.id !== current.id && p.screenSize !== current.screenSize
  );
  return [...sameSize, ...others].slice(0, limit);
}

/**
 * Generates a clean, structured WhatsApp inquiry message for an order or product inquiry.
 */
export function buildOrderWhatsAppMessage(params: {
  productName: string;
  priceBdt: number;
  priceConfirmationPending?: boolean;
  quantity: number;
  customerName?: string;
  phone?: string;
  deliveryAddress?: string;
  message?: string;
}): string {
  const total = params.priceBdt * params.quantity;
  const priceNote = params.priceConfirmationPending
    ? " (Price subject to confirmation)"
    : "";
  const lines = [
    "Hello HIKON Team, I would like to place an order:",
    "",
    `• Model: ${params.productName}`,
    `• Unit Price: ৳${params.priceBdt.toLocaleString("en-US")}${priceNote}`,
    `• Quantity: ${params.quantity}`,
    `• Estimated Total: ৳${total.toLocaleString("en-US")}`,
  ];

  if (params.customerName) {
    lines.push(`• Customer Name: ${params.customerName}`);
  }
  if (params.phone) {
    lines.push(`• Phone: ${params.phone}`);
  }
  if (params.deliveryAddress) {
    lines.push(`• Delivery Address: ${params.deliveryAddress}`);
  }
  if (params.message) {
    lines.push(`• Note: ${params.message}`);
  }

  return lines.join("\n");
}
