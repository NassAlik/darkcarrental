// data/CarData.ts

export interface CarSpec {
  icon: string;
  label: string;
  value: string;
}

export interface GeneralInfo {
  model: string;
  doors: string;
  passengers: string;
  baggage: string;
  airConditioning: string;
  year?: string;
}

export interface ServiceFeature {
  icon: string;
  label: string;
  description: string;
}

export interface Equipment {
  interior: string[];
  technology: string[];
  safety: string[];
  comfort: string[];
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
  // New structured data
  generalInfo: GeneralInfo;
  serviceFeatures: ServiceFeature[];
  equipment: Equipment;
  // Additional fields for filtering
  transmission: string;
  engine: string;
}

export const carData: Car[] = [
  // Existing cars with enhanced data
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
    features: ["Climatisation", "Direction assistée", "Vitres électriques", "Radio Bluetooth"],
    generalInfo: {
      model: "Stepway",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Manuelle",
      year: "2023"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique et dépannage disponible"
      },
      {
        icon: "cancel",
        label: "Annulation gratuite jusqu'à 24h avant",
        description: "Flexibilité totale pour vos réservations"
      },
      {
        icon: "payment",
        label: "Réservez en ligne, payez à la livraison",
        description: "Paiement sécurisé et flexible"
      }
    ],
    equipment: {
      interior: ["Sièges tissu", "Volant réglable", "Vitres électriques avant"],
      technology: ["Radio Bluetooth", "USB/AUX", "Ordinateur de bord"],
      safety: ["ABS", "ESP", "Airbags frontaux"],
      comfort: ["Climatisation manuelle", "Direction assistée", "Lève-vitres électriques"]
    }
  },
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
    features: ["Intérieur cuir Nappa", "Suspension pneumatique", "Système multimédia MBUX", "Conduite semi-autonome"],
    generalInfo: {
      model: "Classe E",
      doors: "4 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium avec chauffeur disponible"
      },
      {
        icon: "cancel",
        label: "Annulation gratuite jusqu'à 24h avant",
        description: "Flexibilité totale pour vos réservations"
      },
      {
        icon: "payment",
        label: "Réservez en ligne, payez à la livraison",
        description: "Paiement sécurisé et flexible"
      },
      {
        icon: "delivery",
        label: "Livraison gratuite à Casablanca",
        description: "Service de livraison inclus dans le prix"
      }
    ],
    equipment: {
      interior: ["Cuir premium Nappa", "Sièges chauffants", "Volant sport", "Éclairage d'ambiance LED"],
      technology: ["Écran tactile MBUX", "Apple CarPlay", "Android Auto", "GPS intégré", "Caméra de recul", "Système audio Burmester"],
      safety: ["ABS/ESP", "Airbags multiples", "Détecteur d'angle mort", "Freinage d'urgence automatique", "Régulateur de vitesse adaptatif"],
      comfort: ["Climatisation automatique", "Sièges électriques", "Toit panoramique", "Vitres teintées", "Suspension pneumatique"]
    }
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
    features: ["Navigation GPS", "Sièges cuir", "Climatisation automatique", "Système audio premium"],
    generalInfo: {
      model: "Touareg",
      doors: "5 portes",
      passengers: "7 places",
      baggage: "4-5 valises",
      airConditioning: "Automatique tri-zone",
      year: "2023"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique spécialisé SUV"
      },
      {
        icon: "cancel",
        label: "Annulation gratuite jusqu'à 24h avant",
        description: "Flexibilité totale pour vos réservations"
      },
      {
        icon: "payment",
        label: "Réservez en ligne, payez à la livraison",
        description: "Paiement sécurisé et flexible"
      }
    ],
    equipment: {
      interior: ["Cuir premium", "Sièges sport", "Volant multifonction", "Console centrale premium"],
      technology: ["Écran tactile 12'", "GPS intégré", "Apple CarPlay", "Android Auto", "Caméra 360°", "Système audio premium"],
      safety: ["4Motion AWD", "ABS/ESP", "Airbags multiples", "Assistance au parking", "Détection fatigue"],
      comfort: ["Climatisation tri-zone", "Sièges chauffants", "Hayon électrique", "Jantes alliage 20'"]
    }
  },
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
    features: ["Écran tactile 7'", "Climatisation manuelle", "Feux LED", "Aide au stationnement"],
    generalInfo: {
      model: "208",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "1-2 valises",
      airConditioning: "Manuelle",
      year: "2023"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support adapté aux véhicules urbains"
      },
      {
        icon: "cancel",
        label: "Annulation gratuite jusqu'à 24h avant",
        description: "Flexibilité totale pour vos réservations"
      },
      {
        icon: "payment",
        label: "Réservez en ligne, payez à la livraison",
        description: "Paiement sécurisé et flexible"
      }
    ],
    equipment: {
      interior: ["Sièges tissu", "Volant cuir", "Pédalier aluminium"],
      technology: ["Écran tactile 7'", "Bluetooth", "USB", "Aide au stationnement"],
      safety: ["ABS", "ESP", "Airbags frontaux", "Feux de jour LED"],
      comfort: ["Climatisation manuelle", "Direction assistée", "Vitres électriques"]
    }
  }
];

// Keep all existing helper functions
export interface CarFilters {
  categories?: string[];
}

export const getCarsByCategory = (category: string): Car[] => {
  return carData.filter(car => 
    car.category.toLowerCase().includes(category.toLowerCase())
  );
};

export const getCarBySlug = (slug: string): Car | undefined => {
  return carData.find(car => car.slug === slug);
};

export const getCarById = (id: string): Car | undefined => {
  return carData.find(car => car.id === id);
};

export const getUniqueCategories = (): string[] => {
  const categories = carData.map(car => car.category);
  return [...new Set(categories)];
};

export const getUniqueTransmissions = (): string[] => {
  const transmissions = carData.map(car => car.transmission);
  return [...new Set(transmissions)];
};

export const getUniqueEngines = (): string[] => {
  const engines = carData.map(car => car.engine);
  return [...new Set(engines)];
};

export const getAllCarSlugs = (): string[] => {
  return carData.map(car => car.slug);
};

export const filterCars = (filters: CarFilters): Car[] => {
  return carData.filter(car => {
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

export const parseFiltersFromSearchParams = (searchParams: URLSearchParams): CarFilters => {
  const filters: CarFilters = {};
  const categories = searchParams.get('categories');
  if (categories) {
    filters.categories = categories.split(',').filter(Boolean);
  }
  return filters;
};

export const hasActiveFilters = (filters: CarFilters): boolean => {
  return !!(filters.categories && filters.categories.length > 0);
};

export const countActiveFilters = (filters: CarFilters): number => {
  return filters.categories?.length || 0;
};

export const filtersToSearchParams = (filters: CarFilters): URLSearchParams => {
  const params = new URLSearchParams();
  if (filters.categories && filters.categories.length > 0) {
    params.set('categories', filters.categories.join(','));
  }
  return params;
};