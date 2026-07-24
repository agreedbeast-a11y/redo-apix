export interface WorkingHours {
  day: string;
  hours: string; // e.g. "10:00 AM - 9:00 PM" or "Closed"
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  price?: string;
  description?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price?: string;
  image?: string;
}

export interface OfferItem {
  id: string;
  title: string;
  description: string;
  validTill?: string;
}

export interface Business {
  id: string;
  slug: string;
  name: string;
  category: string;
  subCategory?: string;
  city: string;
  area: string;
  shortDescription: string;
  about: string;
  logo?: string;
  coverImage: string;
  gallery: string[];
  services: ServiceItem[];
  products: ProductItem[];
  offers: OfferItem[];
  phone: string;
  whatsapp: string;
  email: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  address: string;
  mapEmbedUrl?: string;
  workingHours: WorkingHours[];
  reviews: ReviewItem[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  featured: boolean;
}

export interface LeadRecord {
  businessSlug: string;
  name: string;
  phone: string;
  submittedAt: string;
}

export interface MeetingRequest {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  businessType: string;
  preferredTime: string;
  message: string;
}
