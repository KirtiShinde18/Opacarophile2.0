import { PLACE } from "./Place";

export interface ItineraryDay {
  _id: string;
  tripId: string;
  dayNumber: number;
  title: string;
  date: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ItineraryLocation {
  _id: string;
  itineraryDayId: string;
  placeId?: PLACE;
  customName?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  visitTime?: string;
  estimatedDuration?: string;
  notes?: string;
  sortOrder: number;
  customImage?: string;
  description?: string;
  googleMapsUrl?: string;
  estimatedArrivalTime?: string;
  estimatedDepartureTime?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ItineraryDayResponse {
  success: boolean;
  data: ItineraryDay[];
}

export interface SingleItineraryDayResponse {
  success: boolean;
  data: ItineraryDay;
}

export interface ItineraryLocationResponse {
  success: boolean;
  data: ItineraryLocation[];
}

export interface SingleItineraryLocationResponse {
  success: boolean;
  data: ItineraryLocation;
}

export interface FullItineraryDay extends ItineraryDay {
  locations: ItineraryLocation[];
}

export interface FullItineraryResponse {
  success: boolean;
  hasItinerary: boolean;
  totalLocations: number;
  data: FullItineraryDay[];
}

export interface ReorderLocationsRequest {
  updates: { id: string; sortOrder: number }[];
}
