export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Destination {
  id: string;
  country: string;
  city: string;
  title: string;
  region: "Europe" | "Asia" | "Americas" | "Africa";
  price: number;
  durationDays: number;
  rating: number;
  featured: boolean;
  image: string;
  summary: string;
  description: string;
  itinerary: string[];
}

export interface BookingRecord {
  id: string;
  destinationId: string;
  destinationTitle: string;
  fullName: string;
  email: string;
  travelDate: string;
  guests: number;
  totalPrice: number;
  createdAt: string;
}