export interface Property {
  id: string;
  title: string;
  price: number;
  currency: 'USD' | 'ARS';
  type: 'House' | 'Apartment' | 'Condo' | 'Land' | 'Office' | 'Commercial';
  operation: 'Sale' | 'Rent';
  location: string;
  address?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  beds: number;
  baths: number;
  sqft: number; // Covered surface
  totalSqft?: number; // Total surface
  imageUrl: string;
  images: string[];
  description: string;
  features: string[];
  // Detailed fields
  condition?: string; // e.g., 'Excelente', 'Bueno'
  age?: number | string; // e.g., 30, 'A estrenar'
  orientation?: string; // e.g., 'Norte', 'Sur'
  disposition?: string; // e.g., 'Frente', 'Contrafrente'
  expenses?: number;
  professionalApto?: boolean;
  floors?: number;
  environments?: string[]; // e.g., ['Cocina', 'Living', 'Comedor']
  services?: string[]; // e.g., ['Agua Corriente', 'Gas Natural']
  additionalInfo?: string[]; // e.g., ['Calefacción', 'Luminoso']
  requirements?: string[]; // For rent
  entranceCosts?: string[]; // For rent
  agent: {
    name: string;
    photo: string;
    phone: string;
    email?: string;
  };
}

export interface Development {
  id: string;
  title: string;
  priceFrom: number;
  currency: 'USD' | 'ARS';
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  status: 'Pre-sale' | 'In Construction' | 'Ready';
  deliveryDate: string;
  unitsAvailable: number;
  imageUrl: string;
  images: string[];
  description: string;
  features: string[];
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  photo: string;
  location: string;
  listingsCount: number;
}

export interface Office {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  imageUrl: string;
  location: string;
}

export interface FilterState {
  operation: 'Sale' | 'Rent';
  type: string;
  minPrice: number;
  maxPrice: number;
  location: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

// Leaflet minimal types to replace 'any'
export interface LeafletMap {
  remove: () => void;
  setView: (center: [number, number], zoom: number) => LeafletMap;
  addLayer: (layer: unknown) => LeafletMap;
  removeLayer: (layer: unknown) => LeafletMap;
}

export interface LeafletMarker {
  addTo: (map: LeafletMap | unknown) => LeafletMarker;
  bindPopup: (content: string) => LeafletMarker;
  remove: () => void;
}

export interface LeafletFeatureGroup {
  clearLayers: () => void;
  addLayer: (layer: unknown) => void;
  addTo: (map: LeafletMap | unknown) => void;
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    L: any;
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const L: any;
}
