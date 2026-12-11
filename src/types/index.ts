export interface SiteContact {
  whatsapp: string;
  whatsappDisplay: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  hours: string;
  openingHoursSchema: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  city: string;
  region: string;
  country: string;
  isDemo: boolean;
  demoNotice: string;
  coverageAreas: string[];
  contact: SiteContact;
  cta: {
    whatsappDefaultMessage: string;
  };
  social: {
    instagram: string;
    facebook: string;
    instagramHandle: string;
    facebookPage: string;
  };
}

export interface ServiceItem {
  id: string;
  name: string;
  summary: string;
  details?: string[];
}

export interface ServiceCategory {
  id: "aseo" | "mantencion";
  title: string;
  description: string;
  items: ServiceItem[];
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface TrustPillar {
  title: string;
  description: string;
}
