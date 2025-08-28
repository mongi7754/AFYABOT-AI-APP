export interface Symptom {
  id: string;
  name: string;
  severity: 'low' | 'medium' | 'high' | 'emergency';
  keywords: string[];
  translations: {
    en: string;
    sw: string; // Kiswahili
    sheng: string;
  };
}

export interface Condition {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  severity: 'low' | 'medium' | 'high' | 'emergency';
  recommendations: string[];
  urgencyLevel: number; // 1-5 scale
  commonInKenya: boolean;
}

export interface HealthFacility {
  id: string;
  name: string;
  type: 'hospital' | 'clinic' | 'pharmacy' | 'laboratory';
  location: {
    county: string;
    town: string;
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  services: string[];
  openingHours: string;
  consultationFee: {
    min: number;
    max: number;
    currency: string;
  };
  contactInfo: {
    phone: string;
    email?: string;
  };
  rating: number;
  emergency: boolean;
}

export interface SymptomCheckResult {
  possibleConditions: Condition[];
  urgencyLevel: number;
  recommendations: string[];
  shouldSeekImmediate: boolean;
  nearbyFacilities: HealthFacility[];
}

export interface HealthRecord {
  id: string;
  userId: string;
  symptoms: string[];
  diagnosis: string;
  recommendations: string[];
  timestamp: Date;
  followUpRequired: boolean;
}