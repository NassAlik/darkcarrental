// types/car.ts - Create this file to define shared types

import { Car } from '@/data/CarData';

// Type for reservation components
export interface ReservationCar {
  name: string;
  price: {
    amount: number;
    currency: string;
    period: string;
  };
  category: string;
  slug: string;
}

// Helper function to convert Car to ReservationCar
export const toReservationCar = (car: Car): ReservationCar => ({
  name: car.name,
  price: {
    amount: car.price.amount,
    currency: car.price.currency,
    period: car.price.period,
  },
  category: car.category,
  slug: car.slug,
});

// Export the pickup locations for components (keep this simple)
export const PICKUP_LOCATIONS = [
  'Mohammed V International Airport (CMN)',
  'Rabat-Salé Airport (RBA)', 
  'Agadir-Al Massira Airport (AGA)'
] as const;

export type PickupLocation = typeof PICKUP_LOCATIONS[number];