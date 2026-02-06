// Lead/Contact Form Types
export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  projectInterested: string;
  message?: string;
}

export interface Lead extends LeadFormData {
  _id?: string;
  ipAddress?: string;
  userAgent?: string;
  source?: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  createdAt: Date;
  updatedAt: Date;
}

// Apartment Types
export interface ApartmentType {
  id: string;
  type: string;
  area: number;
  areaUnit: string;
  price: string;
  description: string;
  features: string[];
  image: string;
}

// Project Highlight
export interface ProjectHighlight {
  icon: string;
  title: string;
  description: string;
}

// Amenity
export interface Amenity {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
}

// Gallery Image
export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

// Location Advantage
export interface LocationAdvantage {
  title: string;
  items: string[];
}

// Navigation Link
export interface NavLink {
  name: string;
  href: string;
}

// SEO Data
export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  schema?: object;
}

// Contact Info
export interface ContactInfo {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
}

// Project Info
export interface ProjectInfo {
  name: string;
  tagline: string;
  location: string;
  reraNumber: string;
  developer: string;
  totalArea: string;
  totalTowers: number;
  totalUnits: number;
  apartmentsPerFloor: number;
  possessionDate: string;
  priceRange: string;
  contact: ContactInfo;
}
