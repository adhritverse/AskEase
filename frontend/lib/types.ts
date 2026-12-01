export type GenderCategory = "Boys" | "Girls" | "Co-living";
export type RoomType = "Single" | "Double" | "Triple" | "PG";

export interface HostelListing {
  id: string;
  name: string;
  slug: string;
  locality: string;
  localitySlug: string;
  monthlyRent: number;
  category: GenderCategory;
  roomTypes: RoomType[];
  amenities: string[];
  furnished: boolean;
  wifi: boolean;
  foodIncluded: boolean;
  ac: boolean;
  laundry: boolean;
  parking: boolean;
  security: boolean;
  availabilityStatus: "Available" | "Limited Beds" | "Enquiry Open";
  image: string;
  imageAlt: string;
  description: string;
  nearbyLandmark: string;
  isDemo: boolean;
  createdAt: string;
}

export interface LocalityInfo {
  name: string;
  slug: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  isPriority?: boolean;
  overview?: string;
  suitability?: string;
  institutions?: string[];
  transport?: string;
  facilities?: string;
  categories?: string[];
}

export interface CategoryItem {
  title: string;
  slug: string;
  description: string;
  filterParams: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  isPlaceholder: boolean;
}

export interface AssociatedCompany {
  name: string;
  url?: string;
  description: string;
  badge: string;
}
