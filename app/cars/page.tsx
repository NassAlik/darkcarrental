import type { Metadata } from 'next';
import CarsPageClient from './CarsPageClient';
import { filterCars, parseFiltersFromSearchParams, hasActiveFilters as checkActiveFilters } from '@/data/CarData';

// Metadata for SEO
export const metadata: Metadata = {
  title: 'Toutes nos voitures - Location de voitures à Casablanca',
  description: 'Découvrez notre gamme complète de voitures de location à Casablanca. SUV, citadines économiques et véhicules de luxe disponibles.',
  keywords: 'location voiture Casablanca, voitures disponibles, SUV, citadines, location auto Maroc',
};

interface CarsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CarsPage({ searchParams }: CarsPageProps) {
  // Await the searchParams Promise
  const resolvedSearchParams = await searchParams;
  
  // Convert Next.js searchParams to URLSearchParams for our helper function
  const urlSearchParams = new URLSearchParams();
  
  Object.entries(resolvedSearchParams).forEach(([key, value]) => {
    if (value !== undefined) {
      if (Array.isArray(value)) {
        urlSearchParams.set(key, value.join(','));
      } else {
        urlSearchParams.set(key, value);
      }
    }
  });

  // Parse filters from URL
  const filters = parseFiltersFromSearchParams(urlSearchParams);
  
  // Get filtered cars
  const filteredCars = filterCars(filters);

  // Check if any filters are active
  const hasActiveFilters = checkActiveFilters(filters);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Toutes nos <span className="text-blue-400">voitures</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explorez notre gamme complète de véhicules disponibles à la location. 
            Du SUV familial à la citadine économique, trouvez la voiture parfaite pour votre voyage.
          </p>
        </div>
      </section>

      {/* Pass data to client component for interactivity */}
      <CarsPageClient 
        initialCars={filteredCars}
        initialFilters={filters}
        hasActiveFilters={hasActiveFilters}
      />
    </main>
  );
}