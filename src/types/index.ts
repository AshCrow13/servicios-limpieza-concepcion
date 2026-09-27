export interface SiteContact {
  whatsapp: string;
  whatsappDisplay: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  address: string;
  hours: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  city: string;
  region: string;
  country: string;
  coverageAreas: string[];
  contact: SiteContact;
  cta: {
    whatsappDefaultMessage: string;
    whatsappRentalMessage: string;
    whatsappSaleMessage: string;
    whatsappBusinessMessage: string;
  };
  social?: {
    instagram?: string;
    facebook?: string;
    instagramHandle?: string;
    facebookPage?: string;
  };
}

export interface ServiceItem {
  id: string;
  name: string;
  summary: string;
  details?: string[];
  secRequired?: boolean;
}

export interface ServiceCategory {
  id: "aseo" | "mantencion";
  title: string;
  tagline: string;
  description: string;
  icon: string;
  items: ServiceItem[];
  secDisclaimer?: boolean;
}

export interface SolutionPack {
  id: string;
  badge: string;
  title: string;
  targetAudience: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  wspPreloadedMessage: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface TrustPillar {
  title: string;
  description: string;
  icon: string;
}
