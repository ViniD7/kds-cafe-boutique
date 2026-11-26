export interface Location {
  id: string;
  name: string;
  type: string;
  category: string;
  city: string;
  state: string;
  address?: string;
  neighborhood?: string;
  description?: string;
  coordinatesLabel?: string;
  altitude?: string;
  latitude: number;
  longitude: number;
  zoom: number;
  tags?: string[];
  features?: string[];
  googleMapsUrl?: string;
}
