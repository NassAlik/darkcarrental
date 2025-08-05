// data/CarData.ts

export interface CarSpec {
  icon: string;
  label: string;
  value: string;
}

export interface Car {
  id: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  price: {
    amount: number;
    currency: string;
    period: string;
  };
  specs: CarSpec[];
  description?: string;
  features?: string[];
  // Additional fields for filtering
  transmission: string; // Extracted from specs for easier filtering
  engine: string; // Extracted from specs for easier filtering
}

export const carData: Car[] = [
  {
    id: "dacia-sandero-stepway",
    slug: "dacia-sandero-stepway",
    name: "Dacia Sandero Stepway",
    category: "SUV / 4x4",
    image: "/cars/dacia2.png",
    price: {
      amount: 329,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Manuelle",
    engine: "Diesel",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Diesel"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Manuelle"
      }
    ],
    description: "Le Dacia Sandero Stepway combine style robuste et praticité pour vos aventures urbaines et rurales.",
    features: ["Climatisation", "Direction assistée", "Vitres électriques", "Radio Bluetooth"]
  },
  {
    id: "dacia-logan",
    slug: "dacia-logan",
    name: "Dacia Logan",
    category: "Citadines economique",
    image: "/cars/dacia3.png",
    price: {
      amount: 329,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Manuelle",
    engine: "Diesel",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Diesel"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Manuelle"
      }
    ],
    description: "Une berline spacieuse et économique, parfaite pour vos déplacements quotidiens en ville.",
    features: ["Coffre spacieux", "Consommation économique", "Entretien accessible", "Confort de conduite"]
  },
  {
    id: "volkswagen-touareg",
    slug: "volkswagen-touareg",
    name: "Volkswagen Touareg",
    category: "SUV / 4x4",
    image: "/cars/touareg.png",
    price: {
      amount: 1199,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Diesel",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Diesel"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "SUV haut de gamme alliant luxe, performance et technologie avancée.",
    features: ["Navigation GPS", "Sièges cuir", "Climatisation automatique", "Système audio premium"]
  },
  {
    id: "hyundai-tucson",
    slug: "hyundai-tucson",
    name: "Hyundai Tucson",
    category: "SUV / 4x4",
    image: "/cars/hyunday1.png",
    price: {
      amount: 699,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Diesel",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Diesel"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "SUV moderne et stylé, idéal pour les familles recherchant confort et sécurité.",
    features: ["Caméra de recul", "Régulateur de vitesse", "Détecteur d'angle mort", "Écran tactile"]
  }
];

// Simplified filter interface - only categories
export interface CarFilters {
  categories?: string[];
}

// Helper function to get cars by category
export const getCarsByCategory = (category: string): Car[] => {
  return carData.filter(car => 
    car.category.toLowerCase().includes(category.toLowerCase())
  );
};

// Helper function to get car by slug
export const getCarBySlug = (slug: string): Car | undefined => {
  return carData.find(car => car.slug === slug);
};

// Helper function to get car by id
export const getCarById = (id: string): Car | undefined => {
  return carData.find(car => car.id === id);
};

// Helper function to get all unique categories
export const getUniqueCategories = (): string[] => {
  const categories = carData.map(car => car.category);
  return [...new Set(categories)];
};

// Helper function to get all unique transmission types (kept for potential future use)
export const getUniqueTransmissions = (): string[] => {
  const transmissions = carData.map(car => car.transmission);
  return [...new Set(transmissions)];
};

// Helper function to get all unique engine types (kept for potential future use)
export const getUniqueEngines = (): string[] => {
  const engines = carData.map(car => car.engine);
  return [...new Set(engines)];
};

// Helper function to generate static params for dynamic routes
export const getAllCarSlugs = (): string[] => {
  return carData.map(car => car.slug);
};

// Simplified main filtering function - only categories
export const filterCars = (filters: CarFilters): Car[] => {
  return carData.filter(car => {
    // Category filter - exact match or partial match
    if (filters.categories && filters.categories.length > 0) {
      const matchesCategory = filters.categories.some(category => 
        car.category.toLowerCase() === category.toLowerCase() ||
        car.category.toLowerCase().includes(category.toLowerCase()) ||
        category.toLowerCase().includes(car.category.toLowerCase())
      );
      if (!matchesCategory) return false;
    }

    return true;
  });
};

// Simplified helper function to parse URL search params - only categories
export const parseFiltersFromSearchParams = (searchParams: URLSearchParams): CarFilters => {
  const filters: CarFilters = {};

  // Parse categories
  const categories = searchParams.get('categories');
  if (categories) {
    filters.categories = categories.split(',').filter(Boolean);
  }

  return filters;
};

// Simplified helper function to check if filters have active values
export const hasActiveFilters = (filters: CarFilters): boolean => {
  return !!(filters.categories && filters.categories.length > 0);
};

// Simplified helper function to count active filters
export const countActiveFilters = (filters: CarFilters): number => {
  return filters.categories?.length || 0;
};

// Simplified helper function to get filter-friendly URL from filters object
export const filtersToSearchParams = (filters: CarFilters): URLSearchParams => {
  const params = new URLSearchParams();

  if (filters.categories && filters.categories.length > 0) {
    params.set('categories', filters.categories.join(','));
  }

  return params;
};