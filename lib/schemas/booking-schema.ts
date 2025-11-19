import { PriceBreakdown } from "../utils/price-calculator";


export interface BusType {
  id: number;
  image: string;
  title: string;
  passengers: number;
  rating: number;
  reviews: number;
  features: string[];
  hourlyRate: number;
}

// Bus with calculated price
export interface BusWithPrice extends BusType {
  pricing: PriceBreakdown;
}
