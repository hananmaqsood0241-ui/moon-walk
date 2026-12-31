export type BranchMenuScope = 'all-branches' | 'faisalabad-okara' | 'pattoki';

export interface MenuCardItem {
  id: string;
  title: string;
  subtitle?: string;
  /** Which branch menu sections include this card */
  branches: ('faisalabad-okara' | 'pattoki')[];
  /** Highlight badge on the card (e.g. 'Pattoki Exclusive') */
  badge?: string;
  /** Real category summary read directly from the uploaded menu card */
  sectionsIncluded: string[];
  /** Uploaded image URL or data URL */
  imageUrl?: string;
  aspectHint?: string;
  source: 'placeholder' | 'config' | 'uploaded';
  order: number;
  createdAt: number;
}

export interface BranchInfo {
  id: 'faisalabad' | 'pattoki' | 'okara';
  city: string;
  branchName: string;
  photoUrl?: string;
  photoPlaceholderLabel: string;
  address: string | null;
  phoneDisplay: string | null;
  whatsappDigits: string | null;
  googleMapsUrl: string | null;
  openingHours: string | null;
  tagline: string;
  /** True only for branches serving Pizza, Pasta & Broast */
  hasPizzaAndBroast?: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Cafe Interior'
  | 'Offers & Posters'
  | 'Branches';

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  imageUrl: string;
  span?: 'tall' | 'wide' | 'normal';
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handlePlaceholder: string;
  url: string | null;
}
