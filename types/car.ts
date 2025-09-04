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

// Export the pickup locations for components - UPDATED with all airports
export const PICKUP_LOCATIONS = [
  'Casablanca Mohammed V Airport (CMN)',
  'Marrakech Airport (RAK)', 
  'Agadir Airport (AGA)',
  'Tangier Ibn Battuta Airport (TNG)',
  'Rabat-Salé Airport (RBA)',
  'Oujda Airport (OUD)',
  'Fes Airport (FEZ)',
  'Nador Al-Aroui Airport (NDR)',
  'Dakhla Airport (VIL)',
  'Essaouira Mogador Airport (ESU)'
] as const;

export type PickupLocation = typeof PICKUP_LOCATIONS[number];