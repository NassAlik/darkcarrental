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
  // SUV / 4x4 Category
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
    description: "Le Dacia Sandero Stepway combine style robuste et practicité pour vos aventures urbaines et rurales.",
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
      },
      {
        icon: "delivery",
        label: "Livraison gratuite à Casablanca",
        description: "Service de livraison inclus dans le prix"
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
    features: ["Caméra de recul", "Régulateur de vitesse", "Détecteur d'angle mort", "Écran tactile"],
    generalInfo: {
      model: "Tucson",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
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
      interior: ["Sièges tissu premium", "Volant cuir", "Console centrale", "Éclairage LED"],
      technology: ["Écran tactile 8'", "Apple CarPlay", "Android Auto", "Caméra de recul", "Bluetooth"],
      safety: ["ABS/ESP", "Airbags multiples", "Détecteur d'angle mort", "Régulateur de vitesse", "Assistance freinage"],
      comfort: ["Climatisation automatique", "Sièges chauffants", "Vitres teintées", "Jantes alliage"]
    }
  },

  // Citadines economique Category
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
    features: ["Coffre spacieux", "Consommation économique", "Entretien accessible", "Confort de conduite"],
    generalInfo: {
      model: "Logan",
      doors: "4 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Manuelle",
      year: "2023"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique économique et efficace"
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
      interior: ["Sièges tissu", "Volant standard", "Coffre spacieux 510L"],
      technology: ["Radio MP3", "USB", "Prise 12V"],
      safety: ["ABS", "Airbags frontaux", "Ceintures 3 points"],
      comfort: ["Climatisation manuelle", "Direction assistée", "Vitres électriques avant"]
    }
  },

  // Berlines premium Category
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
    features: ["Système iDrive", "Sièges sport", "Toit panoramique", "Système audio Harman Kardon"],
    generalInfo: {
      model: "Série 5",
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
        description: "Service premium BMW avec assistance spécialisée"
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
      interior: ["Cuir Dakota", "Sièges sport", "Volant M", "Finitions bois"],
      technology: ["Système iDrive 7.0", "Écran 12.3'", "Apple CarPlay", "GPS intégré", "Caméra de recul"],
      safety: ["ABS/DSC", "Airbags multiples", "Assistance parking", "Détection piétons", "Régulateur adaptatif"],
      comfort: ["Climatisation automatique", "Toit panoramique", "Sièges chauffants", "Système audio Harman Kardon"]
    }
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
    features: ["Virtual Cockpit", "Quattro", "Matrix LED", "Système MMI Navigation"],
    generalInfo: {
      model: "A6",
      doors: "4 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique tri-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium Audi avec assistance technique"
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
      interior: ["Cuir Milan", "Sièges S line", "Virtual Cockpit Plus", "Éclairage d'ambiance"],
      technology: ["MMI Navigation Plus", "Audi Connect", "Apple CarPlay", "Android Auto", "Bang & Olufsen"],
      safety: ["Quattro AWD", "ABS/ESP", "Airbags multiples", "Matrix LED", "Assistance parking"],
      comfort: ["Climatisation tri-zone", "Sièges chauffants", "Suspension adaptative", "Toit panoramique"]
    }
  },

  // Voitures compactes Category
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
    features: ["R-LINK Evolution", "Climatisation automatique", "Régulateur de vitesse", "Feux de jour LED"],
    generalInfo: {
      model: "Clio V",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2 valises",
      airConditioning: "Automatique",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique Renault spécialisé"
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
      interior: ["Sièges tissu premium", "Volant cuir", "Finitions modernes"],
      technology: ["R-LINK Evolution", "Écran 7'", "Apple CarPlay", "Android Auto", "Bluetooth"],
      safety: ["ABS/ESP", "Airbags multiples", "Feux LED", "Régulateur de vitesse"],
      comfort: ["Climatisation automatique", "Direction assistée", "Vitres électriques", "Jantes alliage"]
    }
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
    features: ["Car-Net", "Digital Cockpit", "Assist Pack", "LED Plus"],
    generalInfo: {
      model: "Golf 8.5",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Automatique",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service Volkswagen premium"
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
      interior: ["Sièges sport", "Digital Cockpit", "Volant multifonction", "Finitions premium"],
      technology: ["Car-Net", "Écran 10'", "Apple CarPlay", "Android Auto", "GPS intégré"],
      safety: ["ABS/ESP", "Front Assist", "Airbags multiples", "Lane Assist", "Assist Pack"],
      comfort: ["Climatisation automatique", "LED Plus", "Jantes alliage", "Vitres teintées"]
    }
  },

  // Voitures de luxe Category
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
    features: ["Chauffeur privé disponible", "Sièges massants", "Système audio Burmester", "Magic Sky Control"],
    generalInfo: {
      model: "Classe S 350",
      doors: "4 portes",
      passengers: "5 places",
      baggage: "4-5 valises",
      airConditioning: "Automatique 4 zones",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service VIP avec chauffeur professionnel disponible"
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
        label: "Livraison gratuite partout au Maroc",
        description: "Service de livraison premium inclus"
      },
      {
        icon: "vip",
        label: "Service chauffeur privé",
        description: "Chauffeur professionnel disponible sur demande"
      }
    ],
    equipment: {
      interior: ["Cuir Nappa exclusif", "Sièges massants", "Éclairage d'ambiance 64 couleurs", "Console arrière"],
      technology: ["MBUX Hyperscreen", "Burmester High-End 4D", "Head-Up Display", "Magic Sky Control", "Caméra 360°"],
      safety: ["Mercedes-Benz Intelligent Drive", "Airbags multiples", "Vision nocturne", "Assistance conduite", "Freinage autonome"],
      comfort: ["Climatisation 4 zones", "Suspension pneumatique", "Vitres teintées", "Toit panoramique", "Insonorisation premium"]
    }
  },
  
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