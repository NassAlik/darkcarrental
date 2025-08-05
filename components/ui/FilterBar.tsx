'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Search, X, Filter } from 'lucide-react';
import { getUniqueCategories } from '@/data/CarData';

interface FilterBarProps {
  onFiltersChange?: (filters: FilterState) => void;
  showSearchButton?: boolean; // Toggle between instant and search button modes
}

export interface FilterState {
  categories: string[];
}

const FilterBar = ({ onFiltersChange, showSearchButton = false }: FilterBarProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get categories dynamically from the actual car data
  const categories = getUniqueCategories();

  // Initialize filters from URL - only categories now
  const [filters, setFilters] = useState<FilterState>({
    categories: searchParams.get('categories')?.split(',').filter(Boolean) || [],
  });

  const [isOpen, setIsOpen] = useState(false);

  // Update URL with current filters - only categories
  const updateURL = (newFilters: FilterState) => {
    const params = new URLSearchParams();

    // Add categories to URL
    if (newFilters.categories.length > 0) {
      params.set('categories', newFilters.categories.join(','));
    }

    // Update URL
    const queryString = params.toString();
    const newURL = queryString ? `${pathname}?${queryString}` : pathname;
    
    router.push(newURL, { scroll: false }); // Don't scroll to top on filter change
  };

  // Handle filter changes
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    onFiltersChange?.(newFilters);

    // Update URL immediately if not using search button
    if (!showSearchButton) {
      updateURL(newFilters);
    }
  };

  // Handle search button click (for batch updates)
  const handleSearch = () => {
    updateURL(filters);
    setIsOpen(false);
  };

  // Clear all filters - only categories now
  const clearFilters = () => {
    const clearedFilters: FilterState = {
      categories: [],
    };
    
    setFilters(clearedFilters);
    updateURL(clearedFilters);
    onFiltersChange?.(clearedFilters);
  };

  // Handle category checkbox change
  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...filters.categories, category]
      : filters.categories.filter(c => c !== category);

    handleFilterChange({
      categories: newCategories,
    });
  };

  // Count active filters - only categories now
  const activeFilterCount = filters.categories.length;

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center w-full bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl px-4 py-3 text-white"
        >
          <Filter className="w-5 h-5 mr-2" />
          Filtres
          {activeFilterCount > 0 && (
            <span className="ml-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Desktop Filter Bar */}
      <div className="hidden lg:block bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Filtrer les voitures</h3>
          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center"
            >
              <X className="w-4 h-4 mr-1" />
              Effacer ({activeFilterCount})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {/* Categories */}
          <div className="md:col-span-2 lg:col-span-3 xl:col-span-5">
            <h4 className="text-white font-semibold mb-4 text-center">Choisissez votre type de véhicule</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {categories.map((category) => (
                <label key={category} className="flex items-center justify-center cursor-pointer bg-gray-800/30 hover:bg-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-all duration-200">
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category)}
                    onChange={(e) => handleCategoryChange(category, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2 mr-3"
                  />
                  <span className="text-gray-300 text-sm font-medium text-center">{category}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Search Button (if enabled) */}
        {showSearchButton && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200 flex items-center"
            >
              <Search className="w-5 h-5 mr-2" />
              Rechercher ({activeFilterCount} filtres)
            </button>
          </div>
        )}
      </div>

      {/* Mobile Filter Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="fixed bottom-0 left-0 right-0 bg-gray-900 rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Filtres</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile filter content - only categories */}
            <div className="space-y-6">
              {/* Categories */}
              <div>
                <h4 className="text-white font-semibold mb-4 text-center">Choisissez votre type de véhicule</h4>
                <div className="grid grid-cols-1 gap-3">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center justify-center cursor-pointer bg-gray-800/30 hover:bg-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-all duration-200">
                      <input
                        type="checkbox"
                        checked={filters.categories.includes(category)}
                        onChange={(e) => handleCategoryChange(category, e.target.checked)}
                        className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2 mr-3"
                      />
                      <span className="text-gray-300 font-medium text-center">{category}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="mt-8 flex gap-3">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="flex-1 border border-gray-600 hover:border-gray-500 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200"
                >
                  Effacer
                </button>
              )}
              <button
                onClick={showSearchButton ? handleSearch : () => setIsOpen(false)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200"
              >
                {showSearchButton ? `Rechercher (${activeFilterCount})` : 'Appliquer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FilterBar;