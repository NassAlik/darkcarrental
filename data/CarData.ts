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
  // Existing cars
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
  },

  // New Premium Berlines
  {
    id: "mercedes-e-class",
    slug: "mercedes-e-class",
    name: "Mercedes Classe E",
    category: "Berlines premium",
    image: "/cars/classa.webp",
    price: {
      amount: 1599,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "Berline premium offrant un parfait équilibre entre élégance, confort et performance.",
    features: ["Intérieur cuir Nappa", "Suspension pneumatique", "Système multimédia MBUX", "Conduite semi-autonome"]
  },
  {
    id: "bmw-5-series",
    slug: "bmw-5-series",
    name: "BMW Série 5",
    category: "Berlines premium",
    image: "/cars/bmw-serie-5.png",
    price: {
      amount: 1499,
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
    description: "La référence des berlines sportives premium, alliant dynamisme et raffinement.",
    features: ["Système iDrive", "Sièges sport", "Toit panoramique", "Système audio Harman Kardon"]
  },
  {
    id: "audi-a6",
    slug: "audi-a6",
    name: "Audi A6",
    category: "Berlines premium",
    image: "/cars/audi-a6.png",
    price: {
      amount: 1399,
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
    description: "Berline technologique premium combinant innovation et élégance intemporelle.",
    features: ["Virtual Cockpit", "Quattro", "Matrix LED", "Système MMI Navigation"]
  },

  // New Compact Cars
  {
    id: "peugeot-208",
    slug: "peugeot-208",
    name: "Peugeot 208",
    category: "Voitures compactes",
    image: "/cars/Peugeot-208.webp",
    price: {
      amount: 399,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Manuelle",
    engine: "Essence",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Manuelle"
      }
    ],
    description: "Citadine moderne et dynamique, parfaite pour la conduite urbaine.",
    features: ["Écran tactile 7'", "Climatisation manuelle", "Feux LED", "Aide au stationnement"]
  },
  {
    id: "renault-clio",
    slug: "renault-clio",
    name: "Renault Clio",
    category: "Voitures compactes",
    image: "/cars/Renault-Clio-5-2024.webp",
    price: {
      amount: 379,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Manuelle",
    engine: "Essence",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Manuelle"
      }
    ],
    description: "Compacte élégante et économique, idéale pour tous vos déplacements.",
    features: ["R-LINK Evolution", "Climatisation automatique", "Régulateur de vitesse", "Feux de jour LED"]
  },
  {
    id: "volkswagen-golf",
    slug: "volkswagen-golf",
    name: "Volkswagen Golf",
    category: "Voitures compactes",
    image: "/cars/Volkswagen-Golf-8.5.webp",
    price: {
      amount: 499,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "La référence des compactes, offrant qualité allemande et technologies avancées.",
    features: ["Car-Net", "Digital Cockpit", "Assist Pack", "LED Plus"]
  },
  
  // New Luxury Cars
  {
    id: "mercedes-s-class",
    slug: "mercedes-s-class",
    name: "Mercedes Classe S",
    category: "Voitures de luxe",
    image: "/cars/mercedes-class-s-350-.png",
    price: {
      amount: 2499,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "Le summum du luxe automobile, avec technologies de pointe et confort exceptionnel.",
    features: ["Chauffeur privé disponible", "Sièges massants", "Système audio Burmester", "Magic Sky Control"]
  },
  {
    id: "bmw-7-series",
    slug: "bmw-7-series",
    name: "BMW Série 7",
    category: "Voitures de luxe",
    image: "/cars/bmw-serie-7.png",
    price: {
      amount: 2299,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "Limousine de prestige offrant un mélange parfait de luxe et de performance.",
    features: ["Gesture Control", "Sky Lounge", "Bowers & Wilkins", "Laser Light"]
  },
  {
    id: "audi-a8",
    slug: "audi-a8",
    name: "Audi A8",
    category: "Voitures de luxe",
    image: "/cars/audi-a6.png",
    price: {
      amount: 2199,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "Berline de luxe technologique, symbole d'innovation et d'excellence.",
    features: ["AI Traffic Jam Pilot", "Relaxation Seat", "Bang & Olufsen 3D", "Foot Massager"]
  },
  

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