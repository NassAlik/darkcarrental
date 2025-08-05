'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import CarCard from '@/components/ui/CarCard';
import FilterBar, { FilterState } from '@/components/ui/FilterBar';
import { Car, CarFilters, filterCars, parseFiltersFromSearchParams, countActiveFilters } from '@/data/CarData';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, AlertCircle } from 'lucide-react';

interface CarsPageClientProps {
  initialCars: Car[];
  initialFilters: CarFilters;
  hasActiveFilters: boolean;
}

export default function CarsPageClient({ 
  initialCars, 
  initialFilters, 
  hasActiveFilters 
}: CarsPageClientProps) {
  const searchParams = useSearchParams();
  const [cars, setCars] = useState<Car[]>(initialCars);
  const [isLoading, setIsLoading] = useState(false);

  // Convert CarFilters to FilterState for the FilterBar component - simplified
  const convertToFilterState = (carFilters: CarFilters): FilterState => ({
    categories: carFilters.categories || [],
  });

  // Convert FilterState back to CarFilters - simplified
  const convertToCarFilters = (filterState: FilterState): CarFilters => ({
    categories: filterState.categories.length > 0 ? filterState.categories : undefined,
  });

  // Handle filter changes (for instant filtering)
  const handleFiltersChange = (filterState: FilterState) => {
    setIsLoading(true);
    
    // Convert to CarFilters format
    const carFilters = convertToCarFilters(filterState);
    
    // Apply filters
    const filteredCars = filterCars(carFilters);
    
    // Simulate slight delay for better UX (optional)
    setTimeout(() => {
      setCars(filteredCars);
      setIsLoading(false);
    }, 150);
  };

  // Update cars when URL search params change (for direct URL access or back/forward navigation)
  useEffect(() => {
    const urlSearchParams = new URLSearchParams(searchParams.toString());
    const filters = parseFiltersFromSearchParams(urlSearchParams);
    const filteredCars = filterCars(filters);
    setCars(filteredCars);
  }, [searchParams]);

  // Count active filters for display
  const activeFilterCount = countActiveFilters(initialFilters);

  return (
    <>
      {/* Filter Bar */}
      <section className="relative px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FilterBar 
            onFiltersChange={handleFiltersChange}
            showSearchButton={false} // Use instant filtering
          />
        </div>
      </section>

      {/* Results Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {hasActiveFilters ? 'Résultats de la recherche' : 'Toutes nos voitures'}
              </h2>
              <p className="text-gray-400">
                {isLoading ? (
                  <span className="flex items-center">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Filtrage en cours...
                  </span>
                ) : (
                  <>
                    <span className="text-blue-400 font-semibold">{cars.length}</span> 
                    {' '}véhicule{cars.length !== 1 ? 's' : ''} 
                    {hasActiveFilters && activeFilterCount > 0 && (
                      <span> avec {activeFilterCount} filtre{activeFilterCount !== 1 ? 's' : ''} actif{activeFilterCount !== 1 ? 's' : ''}</span>
                    )}
                  </>
                )}
              </p>
            </div>

            {/* Sort options (future enhancement) */}
            <div className="hidden md:block">
              <select className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="default">Trier par défaut</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="name">Nom A-Z</option>
              </select>
            </div>
          </div>

          {/* Loading State */}
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center py-16"
              >
                <div className="text-center">
                  <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
                  <p className="text-gray-400">Recherche en cours...</p>
                </div>
              </motion.div>
            ) : cars.length > 0 ? (
              /* Cars Grid */
              <motion.div
                key="cars-grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
              >
                {cars.map((car, index) => (
                  <motion.div
                    key={car.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <CarCard car={car} index={0} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* Empty State */
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-16"
              >
                <div className="max-w-md mx-auto">
                  <AlertCircle className="w-16 h-16 text-gray-600 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Aucune voiture trouvée
                  </h3>
                  <p className="text-gray-400 mb-8">
                    Aucun véhicule ne correspond à vos critères de recherche. 
                    Essayez de modifier vos filtres pour voir plus de résultats.
                  </p>
                  <button
                    onClick={() => {
                      // Reset filters by navigating to clean URL
                      window.location.href = '/cars';
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200"
                  >
                    Effacer tous les filtres
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section - Only show if we have results */}
      {cars.length > 0 && !isLoading && (
        <section className="relative px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-800">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-gray-800">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Besoin daide pour choisir ?
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Notre équipe est là pour vous conseiller et vous aider à trouver 
                le véhicule parfait selon vos besoins et votre budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+212123456789"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200"
                >
                  Appelez-nous
                </a>
                <a
                  href="/contact"
                  className="border border-gray-600 hover:border-gray-500 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200"
                >
                  Nous contacter
                </a>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}