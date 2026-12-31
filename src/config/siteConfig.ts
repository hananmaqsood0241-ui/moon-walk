import type { BranchInfo, GalleryPhoto, MenuCardItem, SocialLinkItem } from '../types';

/**
 * ============================================================================
 * MOON WALK CAFE — CENTRALIZED BRAND & CONTENT CONFIGURATION
 * ============================================================================
 * Populated directly from the official uploaded Moon Walk Cafe logo and
 * menu cards:
 *  - Official transparent logo: `/brand/moon-walk-logo.png`
 *  - Branch phones & addresses directly from the official menu cover
 *  - Pattoki branch exclusively includes Pizza, Pasta, Roll & Broast menu
 *  - Faisalabad & Okara show the main menu WITHOUT Pizza & Broast
 */

export const BRAND = {
  name: 'MOON WALK CAFE',
  tagline: 'One Bite. Zero Gravity. Moon Walk.',
  subtitle: 'Where Flavor Takes You to the Moon',
  logoPath: '/brand/moon-walk-logo.png',
  colors: {
    royalBlue: '#2459C5',
    brightYellow: '#FFD928',
    pureWhite: '#FFFFFF',
    deepNavy: '#101B42',
  },
  copyrightYear: 2026,
} as const;

/**
 * OFFICIAL UPLOADED MENU CARDS
 * ----------------------------------------------------------------------------
 * Strictly organized per branch instruction:
 *  - Faisalabad & Okara: Main Menu + Shawarma/Wraps/Fried Chicken/Deals
 *    (NO Pizza & NO Broast)
 *  - Pattoki: Dedicated Pizza & Broast Menu + Main Menu + Shawarma/Wraps/Deals
 */
export const DEFAULT_MENU_CARDS: MenuCardItem[] = [
  {
    id: 'menu-pattoki-pizza-broast',
    title: 'Pizza, Pasta, Roll & Broast Menu',
    subtitle: 'Classic, Traditional & Signature Pizzas • Pasta • Spin/Mexican/Crunchy Rolls • Broast & Deals',
    branches: ['pattoki'],
    badge: 'Pattoki Exclusive',
    sectionsIncluded: [
      'Classic Pizza',
      'Traditional Pizza',
      'Signature Pizza',
      'Pasta',
      'Roll',
      'Broast',
      'Deal 1–5',
    ],
    imageUrl: '/menu/menu-pattoki-pizza-broast.jpg',
    source: 'config',
    order: 0,
    createdAt: 1,
  },
  {
    id: 'menu-burgers-fries-steaks',
    title: 'Burgers, Fries & Steaks Menu',
    subtitle: 'Official Cover, Branch Contacts • Burgers • Loaded Fries • Grilled & Zero Gravity Steaks',
    branches: ['faisalabad-okara', 'pattoki'],
    badge: 'All Branches',
    sectionsIncluded: ['Burgers', 'Fries', 'Steaks'],
    imageUrl: '/menu/menu-burgers-fries-steaks.jpg',
    source: 'config',
    order: 1,
    createdAt: 2,
  },
  {
    id: 'menu-wraps-shawarma-deals',
    title: 'Shawarma, Wraps, Rolls, Fried Chicken & Deals',
    subtitle: 'Shawarma • Wraps • Rolls • Sandwich • Fried Chicken • Platters • Drinks • Value & Kid Deals',
    branches: ['faisalabad-okara', 'pattoki'],
    badge: 'All Branches',
    sectionsIncluded: [
      'Shawarma',
      'Wraps',
      'Rolls',
      'Sandwich',
      'Add On',
      'Fried Chicken',
      'Platters',
      'Drinks',
      'Value Deals',
      'Kid Deal',
    ],
    imageUrl: '/menu/menu-wraps-shawarma-deals.jpg',
    source: 'config',
    order: 2,
    createdAt: 3,
  },
];

/**
 * QUICK REAL MENU HIGHLIGHTS (Strictly transcribed from the uploaded cards)
 */
export const BRANCH_HIGHLIGHTS = {
  faisalabadOkara: [
    'Signature Wraps (BBQ, Lebanese, Mexican, Tortilla, Red Dragon, Arabian, Mughlai)',
    'Burgers (Beef Smash, Rocket, Zinger, Fillet, Grill, Chapli & Beef Jalapeno)',
    'Loaded Fries (Galaxy Crunch & Mince, Moon Stinger, Zinger Loaded, Pizza Fries)',
    'Steaks (Grilled Steak & Zero Gravity Fried Steak)',
    'Shawarma, Paratha Rolls, Club & Grill Sandwiches, Platters & Fried Chicken',
    'Drinks (Zero Gravity Fizz, Orbit Cooler, Moonlight Mint, Ice Tea & Fresh Lime)',
  ],
  pattokiExtra: [
    'Classic Pizza (Chicken Fajita, Tikka, Euro, Hot & Spicy, Veggie Lover)',
    'Traditional Pizza (Malai Boti, Crown Crust, Kabab Crust, Cheese Crust, Sultan Seekh)',
    'Signature Pizza (LaZania, Crunch Twist, Chicken Extreme, Zero Gravity)',
    'Broast (Simple, Spicy Injected & Tangy Injected — Quarter / Half / Full)',
    'Pasta (Crunchy, Creamy & Zero Gravity Pasta) & Spin / Mexican / Crunchy Rolls',
    'Pattoki Exclusive Deals 1–5 (Pizza, Broast, Pasta & Drinks Combos)',
  ],
};

/**
 * THREE OFFICIAL BRANCHES (PAKISTAN)
 * ----------------------------------------------------------------------------
 * Phone numbers and locations directly read from the official menu cover.
 * Add exact Google Maps URLs & opening hours whenever ready.
 */
export const BRANCHES: BranchInfo[] = [
  {
    id: 'faisalabad',
    city: 'Faisalabad',
    branchName: 'Moon Walk Cafe — Faisalabad',
    photoUrl: undefined,
    photoPlaceholderLabel: 'Faisalabad Branch Photo Slot',
    address: 'Faisalabad Square, Faisalabad',
    phoneDisplay: '0327-0191111',
    whatsappDigits: '923270191111',
    googleMapsUrl: 'https://maps.app.goo.gl/ctK5eNLFZgNijvvK6',
    openingHours: null,
    tagline: 'Wraps, Burgers, Fries, Steaks & Deals',
    hasPizzaAndBroast: false,
  },
  {
    id: 'okara',
    city: 'Okara',
    branchName: 'Moon Walk Cafe — Okara',
    photoUrl: undefined,
    photoPlaceholderLabel: 'Okara Branch Photo Slot',
    address: 'M A Jinnah Road, Okara',
    phoneDisplay: '0328-1191111',
    whatsappDigits: '923281191111',
    googleMapsUrl: 'https://maps.app.goo.gl/YCcGiphymRQprAWs7',
    openingHours: null,
    tagline: 'Wraps, Burgers, Fries, Steaks & Deals',
    hasPizzaAndBroast: false,
  },
  {
    id: 'pattoki',
    city: 'Pattoki',
    branchName: 'Moon Walk Cafe — Pattoki',
    photoUrl: undefined,
    photoPlaceholderLabel: 'Pattoki Branch Photo Slot',
    address: 'Qaid e Azam Road, Pattoki',
    phoneDisplay: '0329-0191111',
    whatsappDigits: '923290191111',
    googleMapsUrl: 'https://maps.app.goo.gl/4K3cSrkzKAuwq3no9',
    openingHours: null,
    tagline: 'Full Menu + Exclusive Pizza & Broast',
    hasPizzaAndBroast: true,
  },
];

export function buildWhatsAppUrl(branch: BranchInfo, customMessage?: string): string | null {
  if (!branch.whatsappDigits) return null;
  const digits = branch.whatsappDigits.replace(/\D/g, '');
  if (!digits) return null;
  const message =
    customMessage?.trim() ||
    `Assalam-o-Alaikum! I would like to place an order at ${branch.branchName}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const ABOUT_CONTENT = {
  eyebrow: 'OUR STORY',
  heading: 'One Bite. Zero Gravity. Where Flavor Takes You to the Moon.',
  lead: 'Moon Walk Cafe brings bold flavors, loaded wraps, smash burgers, sizzling steaks, crispy fried chicken, and signature Pattoki-exclusive pizzas & broast to three vibrant cities across Pakistan.',
  paragraphs: [
    'From Faisalabad Square to M A Jinnah Road in Okara and Qaid e Azam Road in Pattoki, every branch is designed around the energetic Moon Walk Cafe spirit—royal blue aesthetics, bright yellow warmth, and food crafted to turn casual hangouts into unforgettable nights.',
    'Replace or expand this section anytime with your full founding story, kitchen milestones, and behind-the-scenes journey.',
  ],
  pillars: [
    { label: 'Branches', value: '03', note: 'Faisalabad • Okara • Pattoki' },
    { label: 'Pattoki Only', value: 'P+B', note: 'Pizza, Pasta & Broast' },
    { label: 'Signature', value: '100%', note: 'Zero Gravity Mood' },
  ],
};

/**
 * GALLERY PHOTOS — Real uploaded Moon Walk Cafe photos
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-real-interior',
    title: 'One Bite. Zero Gravity. Lounge',
    caption: 'Real Moon Walk Cafe royal blue & bright yellow seating with glowing astronaut neon art.',
    category: 'Cafe Interior',
    imageUrl: '/gallery/moonwalk-interior.jpg',
    span: 'normal',
  },
  {
    id: 'gal-newyear-2027',
    title: 'New Year 2027 — 25% Discount (Pattoki)',
    caption: 'Special one-day 25% discount for Dine-In & Takeaway at Moon Walk Cafe Pattoki (0329-0191111).',
    category: 'Offers & Posters',
    imageUrl: '/gallery/moonwalk-newyear-offer.jpg',
    span: 'normal',
  },
  {
    id: 'gal-pattoki-opening',
    title: 'Moon Walk Cafe — Pattoki Branch',
    caption: 'Real storefront & grand opening celebration on Qaid e Azam Road, Pattoki.',
    category: 'Branches',
    imageUrl: '/gallery/moonwalk-pattoki-opening.jpg',
    span: 'normal',
  },
];

export interface Showcase3DItem {
  id: string;
  name: string;
  category: string;
  price: string;
  priceNote?: string;
  imageUrl: string;
}

/**
 * 3D TURNTABLE SPOTLIGHT — Exact item names & prices from uploaded menus
 */
export const SHOWCASE_3D_ITEMS: Showcase3DItem[] = [
  {
    id: 'spot-beef-smash',
    name: 'Beef Smash Burger',
    category: 'Burgers',
    price: 'Rs. 900/-',
    priceNote: 'Available at all 3 branches',
    imageUrl: '/images/hero-burger.jpg',
  },
  {
    id: 'spot-tortilla-wrap',
    name: 'Tortilla Wrap',
    category: 'Signature Wraps',
    price: 'Rs. 490 / 680',
    priceNote: 'Small / Large • Also try BBQ, Mexican & Red Dragon',
    imageUrl: '/images/hero-wrap.jpg',
  },
  {
    id: 'spot-zinger-burger',
    name: 'Zinger Burger',
    category: 'Burgers',
    price: 'Rs. 370/-',
    priceNote: 'Available at all 3 branches',
    imageUrl: '/images/gallery-crispy-chicken.jpg',
  },
  {
    id: 'spot-chicken-loaded',
    name: 'Chicken Loaded Fries',
    category: 'Loaded Fries',
    price: 'Rs. 400 / 750',
    priceNote: 'Half / Full • Available at all 3 branches',
    imageUrl: '/images/gallery-loaded-fries.jpg',
  },
  {
    id: 'spot-crunchy-bite',
    name: 'Crunchy Bite',
    category: 'Fried Chicken',
    price: 'Rs. 350 / 600',
    priceNote: 'Served crisp with signature dips',
    imageUrl: '/images/gallery-spread.jpg',
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { id: 'instagram', label: 'Instagram', handlePlaceholder: '@moonwalkcafe', url: null },
  { id: 'facebook', label: 'Facebook', handlePlaceholder: 'Moon Walk Cafe', url: null },
  { id: 'tiktok', label: 'TikTok', handlePlaceholder: '@moonwalkcafe', url: null },
];
