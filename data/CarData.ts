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
    id: "dacia-sandero-stepway-manuel",
    slug: "dacia-sandero-stepway-manuel",
    name: "Dacia Sandero Stepway Manuel",
    category: "Voitures compactes",
    image: "/cars/dacia-sandero-stepway-manuel.png",
    price: {
      amount: 269,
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
    description: "Le Dacia Sandero Stepway combine style robuste et practicité pour vos aventures urbaines et rurales avec transmission manuelle.",
    features: ["Climatisation", "Direction assistée", "Vitres électriques", "Radio Bluetooth"],
    generalInfo: {
      model: "Stepway Manuel",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Manuelle",
      year: "2024"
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
    id: "dacia-sandero-stepway-auto",
    slug: "dacia-sandero-stepway-automatique",
    name: "Dacia Sandero Stepway Automatique",
    category: "Voitures compactes",
    image: "/cars/dacia-sandero-stepway-auto.png",
    price: {
      amount: 329,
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
    description: "Le Dacia Sandero Stepway avec transmission automatique pour un confort de conduite optimal.",
    features: ["Climatisation", "Direction assistée", "Vitres électriques", "Radio Bluetooth", "Boîte automatique"],
    generalInfo: {
      model: "Stepway Automatique",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Manuelle",
      year: "2024"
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
      comfort: ["Climatisation manuelle", "Direction assistée", "Boîte automatique"]
    }
  },
  {
    id: "dacia-duster-extreme",
    slug: "dacia-duster-extreme",
    name: "Dacia Duster Extrême",
    category: "SUV / 4x4",
    image: "/cars/dacia-duster-extreme.png",
    price: {
      amount: 399,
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
    description: "SUV robuste et polyvalent, parfait pour tous les terrains avec finition Extrême.",
    features: ["Climatisation automatique", "Jantes alliage", "Barres de toit", "Caméra de recul"],
    generalInfo: {
      model: "Duster Extrême",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique",
      year: "2024"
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
      interior: ["Sièges tissu Extrême", "Volant cuir", "Barres de toit", "Protections plastiques"],
      technology: ["Écran MediaNav", "Bluetooth", "USB", "Caméra de recul"],
      safety: ["ABS", "ESP", "Airbags frontaux", "Aide au démarrage en côte"],
      comfort: ["Climatisation automatique", "Jantes alliage 17'", "Vitres électriques", "Direction assistée"]
    }
  },
  {
    id: "renault-arkana",
    slug: "renault-arkana",
    name: "Renault Arkana Alpine ",
    category: "SUV / 4x4",
    image: "/cars/renault-arkana.png",
    price: {
      amount: 449,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence/Hybride",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence/Hybride"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "SUV coupé hybride alliant élégance et efficacité énergétique pour une conduite moderne.",
    features: ["Motorisation Essence/Hybride", "Easy Link", "Toit panoramique", "Feux LED Matrix"],
    generalInfo: {
      model: "Arkana Alpine Hybride",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique hybride spécialisé"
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
      interior: ["Sièges tissu premium", "Volant cuir", "Éclairage d'ambiance", "Finitions modernes"],
      technology: ["Easy Link 9.3'", "Apple CarPlay", "Android Auto", "GPS intégré", "Bose Audio"],
      safety: ["ABS/ESP", "Airbags multiples", "Feux LED Matrix", "Régulateur adaptatif", "Alerte collision"],
      comfort: ["Climatisation bi-zone", "Motorisation hybride", "Toit panoramique", "Jantes alliage 18'"]
    }
  },

  // Citadines economique Category
  {
    id: "dacia-sandero-manuel",
    slug: "dacia-sandero-manuel",
    name: "Dacia Sandero Manuel",
    category: "Citadines economique",
    image: "/cars/dacia-sandero-manuel.png",
    price: {
      amount: 249,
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
    description: "Citadine économique et pratique, idéale pour vos déplacements quotidiens en ville.",
    features: ["Consommation réduite", "Entretien économique", "Direction assistée", "Vitres électriques"],
    generalInfo: {
      model: "Sandero Manuel",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Manuelle",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support économique et efficace"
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
      interior: ["Sièges tissu", "Volant standard", "Coffre spacieux"],
      technology: ["Radio MP3", "USB", "Bluetooth", "Prise 12V"],
      safety: ["ABS", "ESP", "Airbags frontaux"],
      comfort: ["Climatisation manuelle", "Direction assistée", "Vitres électriques avant"]
    }
  },
  {
    id: "dacia-logan-manuel",
    slug: "dacia-logan-manuel",
    name: "Dacia Logan Manuel",
    category: "Citadines economique",
    image: "/cars/dacia-logan-manuel.png",
    price: {
      amount: 249,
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
    description: "Berline spacieuse et économique, parfaite pour vos déplacements quotidiens avec un grand coffre.",
    features: ["Coffre spacieux", "Consommation économique", "Entretien accessible", "Confort de conduite"],
    generalInfo: {
      model: "Logan Manuel",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Manuelle",
      year: "2024"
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
      technology: ["Radio MP3", "USB", "Prise 12V", "Bluetooth"],
      safety: ["ABS", "Airbags frontaux", "Ceintures 3 points"],
      comfort: ["Climatisation manuelle", "Direction assistée", "Vitres électriques avant"]
    }
  },

  // Voitures compactes Category
  {
    id: "renault-clio-5-alpine-manuel",
    slug: "renault-clio-5-alpine-manuel",
    name: "Renault Clio 5 Alpine Manuel",
    category: "Citadines economique",
    image: "/cars/renault-clio-5-alpine-manuel.png",
    price: {
      amount: 249,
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
    description: "Clio sportive avec finition Alpine, alliant performance et style distinctif.",
    features: ["Finition Alpine", "Jantes alliage spécifiques", "Sièges sport", "Échappement sport"],
    generalInfo: {
      model: "Clio 5 Alpine",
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
        description: "Support technique Alpine spécialisé"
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
      interior: ["Sièges sport Alpine", "Volant sport cuir", "Pédalier aluminium", "Finitions Alpine"],
      technology: ["R-LINK Evolution", "Écran 9.3'", "Apple CarPlay", "Android Auto", "Bose Audio"],
      safety: ["ABS/ESP", "Airbags multiples", "Feux LED", "Régulateur adaptatif"],
      comfort: ["Climatisation automatique", "Jantes alliage Alpine", "Vitres teintées", "Échappement sport"]
    }
  },
  {
    id: "renault-clio-5-alpine-auto",
    slug: "renault-clio-5-alpine-automatique",
    name: "Renault Clio 5 Alpine Automatique",
    category: "Citadines economique",
    image: "/cars/renault-clio-5-alpine-auto.png",
    price: {
      amount: 330,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence",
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
    description: "Clio Alpine avec transmission automatique pour un parfait équilibre entre sport et confort.",
    features: ["Finition Alpine", "Boîte automatique", "Sièges sport", "Échappement sport"],
    generalInfo: {
      model: "Clio 5 Alpine",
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
        description: "Support technique Alpine spécialisé"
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
      interior: ["Sièges sport Alpine", "Volant sport cuir", "Pédalier aluminium", "Finitions Alpine"],
      technology: ["R-LINK Evolution", "Écran 9.3'", "Apple CarPlay", "Android Auto", "Bose Audio"],
      safety: ["ABS/ESP", "Airbags multiples", "Feux LED", "Régulateur adaptatif"],
      comfort: ["Climatisation automatique", "Boîte automatique", "Jantes alliage Alpine", "Échappement sport"]
    }
  },

  // Additional SUV / 4x4 Cars
  {
    id: "renault-austral-hybride",
    slug: "renault-austral-hybride",
    name: "Renault Austral",
    category: "SUV / 4x4",
    image: "/cars/renault-austral-hybride.png",
    price: {
      amount: 549,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence/Hybride",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence/Hybride"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "SUV nouvelle génération avec technologie hybride avancée et design moderne.",
    features: ["Motorisation hybride E-Tech", "OpenR Link", "Toit panoramique", "Conduite autonome niveau 2"],
    generalInfo: {
      model: "Austral Alpine",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique tri-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique hybride spécialisé"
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
      interior: ["Sièges premium", "Volant chauffant", "Éclairage d'ambiance", "Console flottante"],
      technology: ["OpenR Link 12'", "Google intégré", "Apple CarPlay", "Android Auto", "Harman Kardon"],
      safety: ["ABS/ESP", "Airbags multiples", "Conduite autonome niveau 2", "Vision nocturne", "Alerte fatigue"],
      comfort: ["Climatisation tri-zone", "Motorisation E-Tech", "Toit panoramique", "Suspension adaptative"]
    }
  },
 
  {
    id: "hyundai-creta",
    slug: "hyundai-creta",
    name: "Hyundai Creta",
    category: "SUV / 4x4",
    image: "/cars/hyundai-creta.png",
    price: {
      amount: 399,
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
    description: "SUV compact moderne offrant style, efficacité et technologies avancées.",
    features: ["Design moderne", "Écran tactile 10.25'", "Caméra de recul", "Bluetooth multipoint"],
    generalInfo: {
      model: "Creta",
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
        description: "Support technique Hyundai spécialisé"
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
      interior: ["Sièges tissu premium", "Volant multifonction", "Éclairage LED", "Console centrale"],
      technology: ["Écran tactile 10.25'", "Apple CarPlay", "Android Auto", "Caméra de recul", "Bluetooth"],
      safety: ["ABS/ESP", "Airbags multiples", "Assistance freinage", "Contrôle stabilité"],
      comfort: ["Climatisation automatique", "Vitres électriques", "Jantes alliage", "Direction assistée"]
    }
  },
  {
    id: "hyundai-tucson-diesel",
    slug: "hyundai-tucson-diesel",
    name: "Hyundai Tucson",
    category: "SUV / 4x4",
    image: "/cars/hyundai-tucson-diesel.png",
    price: {
      amount: 599,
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
    description: "SUV familial premium avec motorisation diesel efficace et équipements haut de gamme.",
    features: ["Design distinctif", "SmartSense", "Écran panoramique", "Système audio Bose"],
    generalInfo: {
      model: "Tucson",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique premium Hyundai"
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
      interior: ["Sièges cuir", "Volant chauffant", "Éclairage d'ambiance", "Finitions premium"],
      technology: ["Écran panoramique 12.3'", "Navigation intégrée", "Apple CarPlay", "Android Auto", "Bose Audio"],
      safety: ["Hyundai SmartSense", "Airbags multiples", "Détecteur angle mort", "Assistance collision", "Régulateur adaptatif"],
      comfort: ["Climatisation bi-zone", "Sièges chauffants", "Toit panoramique", "Jantes alliage 19'"]
    }
  },

  // Additional Voitures compactes
  {
    id: "peugeot-208-manuelle",
    slug: "peugeot-208-manuelle",
    name: "Peugeot 208",
    category: "Citadines economique",
    image: "/cars/peugeot-208-hybride.png",
    price: {
      amount: 269,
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
    description: "Citadine moderne alliant efficacité énergétique et style français distinctif.",
    features: ["Motorisation Diesel", "Peugeot i-Cockpit", "Feux LED", "Conduite semi-autonome"],
    generalInfo: {
      model: "208 Diesel",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "1-2 valises",
      airConditioning: "Automatique",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique Peugeot"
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
      interior: ["Sièges premium", "Peugeot i-Cockpit", "Volant compact", "Finitions modernes"],
      technology: ["Écran tactile 10'", "3D Connected Navigation", "Apple CarPlay", "Android Auto", "Mirror Screen"],
      safety: ["ABS/ESP", "Airbags multiples", "Drive Assist Pack", "Feux LED Matrix", "Alerte collision"],
      comfort: ["Climatisation automatique", "Motorisation hybride", "Jantes alliage", "Vitres surteintées"]
    }
  },
  {
    id: "peugeot-208-hybride",
    slug: "peugeot-208-hybride",
    name: "Peugeot 208 Hybride",
    category: "Citadines economique",
    image: "/cars/peugeot-208-essence.png",
    price: {
      amount: 329,
      currency: "DH",
      period: "Jour"
    },
    transmission: "Automatique",
    engine: "Essence/Hybride",
    specs: [
      {
        icon: "engine",
        label: "Moteur",
        value: "Essence/Hybride"
      },
      {
        icon: "transmission",
        label: "Boite",
        value: "Automatique"
      }
    ],
    description: "Citadine essence dynamique avec design moderne et équipements connectés.",
    features: ["Moteur PureTech hybride", "Peugeot i-Cockpit", "Aide au stationnement", "Feux de jour LED"],
    generalInfo: {
      model: "208 hybride",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "1-2 valises",
      airConditioning: "Automatique",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique Peugeot spécialisé"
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
      interior: ["Sièges tissu", "Peugeot i-Cockpit", "Volant compact", "Éclairage d'ambiance"],
      technology: ["Écran tactile 7'", "Mirror Screen", "Apple CarPlay", "Android Auto", "Bluetooth"],
      safety: ["ABS/ESP", "Airbags multiples", "Aide au stationnement", "Feux LED", "Régulateur vitesse"],
      comfort: ["Climatisation automatique", "Direction assistée", "Jantes alliage", "Vitres électriques"]
    }
  },
  {
    id: "hyundai-accent",
    slug: "hyundai-accent",
    name: "Hyundai Accent",
    category: "Citadines economique",
    image: "/cars/hyundai-accent.png",
    price: {
      amount: 299,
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
    description: "Berline compacte élégante et économique, parfaite pour la conduite urbaine et autoroutière.",
    features: ["Design moderne", "Écran tactile", "Caméra de recul", "Bluetooth"],
    generalInfo: {
      model: "Accent",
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
        description: "Support technique Hyundai fiable"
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
      interior: ["Sièges tissu", "Volant réglable", "Coffre spacieux", "Finitions soignées"],
      technology: ["Écran tactile 8'", "Apple CarPlay", "Android Auto", "Caméra de recul", "USB"],
      safety: ["ABS/ESP", "Airbags multiples", "Assistance freinage", "Contrôle stabilité"],
      comfort: ["Climatisation automatique", "Direction assistée", "Vitres électriques", "Jantes alliage"]
    }
  },

  // Additional Voitures compactes - Volkswagen Golf 8 variants
  {
    id: "volkswagen-golf-8-normal",
    slug: "volkswagen-golf-8-normal",
    name: "Volkswagen Golf 8 ",
    category: "Voitures compactes",
    image: "/cars/volkswagen-golf-8-normal.png",
    price: {
      amount: 549,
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
    description: "La nouvelle Golf 8 en version normale, alliant qualité allemande et efficacité énergétique.",
    features: ["Digital Cockpit", "Car-Net", "Assist Pack", "LED"],
    generalInfo: {
      model: "Golf 8 Normal",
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
      interior: ["Sièges tissu", "Digital Cockpit Pro", "Volant multifonction", "Finitions modernes"],
      technology: ["Car-Net", "Écran 10'", "Apple CarPlay", "Android Auto", "We Connect"],
      safety: ["ABS/ESP", "Front Assist", "Airbags multiples", "Lane Assist"],
      comfort: ["Climatisation automatique", "Jantes alliage 16'", "Vitres électriques", "Direction progressive"]
    }
  },
  {
    id: "volkswagen-golf-8-style",
    slug: "volkswagen-golf-8-style",
    name: "Volkswagen Golf 8 Style",
    category: "Voitures compactes",
    image: "/cars/volkswagen-golf-8-style.png",
    price: {
      amount: 599,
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
    description: "Golf 8 Style avec finitions premium et équipements de confort supérieurs.",
    features: ["Finition Style", "Sièges chauffants", "Éclairage d'ambiance", "Jantes alliage Style"],
    generalInfo: {
      model: "Golf 8 Style",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Automatique bi-zone",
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
      interior: ["Sièges tissu premium", "Digital Cockpit Pro", "Éclairage d'ambiance", "Finitions Style"],
      technology: ["Car-Net Plus", "Écran 10'", "Navigation", "Apple CarPlay", "Android Auto"],
      safety: ["ABS/ESP", "IQ.DRIVE", "Airbags multiples", "Travel Assist", "Emergency Assist"],
      comfort: ["Climatisation bi-zone", "Sièges chauffants", "Jantes alliage 17' Style", "Toit panoramique"]
    }
  },
  {
    id: "volkswagen-golf-8-r",
    slug: "volkswagen-golf-8-r",
    name: "Volkswagen Golf 8 R",
    category: "Voitures compactes",
    image: "/cars/volkswagen-golf-8-r.png",
    price: {
      amount: 849,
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
    description: "Golf 8 avec Pack R sportif, pour les amateurs de performances et de style distinctif.",
    features: ["Pack R sportif", "Suspension sport", "Échappement sport", "Jantes R 18'"],
    generalInfo: {
      model: "Golf 8 Pack R",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service Volkswagen R spécialisé"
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
      interior: ["Sièges sport R", "Digital Cockpit R", "Volant sport R", "Pédalier sport", "Finitions R"],
      technology: ["Car-Net R", "Écran 10'", "Navigation Pro", "Apple CarPlay", "Harman Kardon"],
      safety: ["ABS/ESP Sport", "R Performance", "Airbags multiples", "Travel Assist", "Emergency Assist"],
      comfort: ["Climatisation bi-zone", "Suspension sport R", "Jantes R 18'", "Échappement sport", "LED Matrix"]
    }
  },

  {
  id: "volkswagen-golf-8-5-r",
  slug: "volkswagen-golf-8-5-r",
  name: "Volkswagen Golf 8.5 R",
  category: "Voitures compactes",
  image: "/cars/volkswagen-golf-8-5-r.png",
  price: {
    amount: 849,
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
  description: "La Golf 8.5 R, version restylée avec des performances exceptionnelles et un design raffiné pour une expérience de conduite ultime.",
  features: ["Pack R Performance", "4Motion AWD", "DCC suspension", "Mode Race", "Akrapović"],
  generalInfo: {
    model: "Golf 8.5 R",
    doors: "5 portes",
    passengers: "5 places",
    baggage: "2-3 valises",
    airConditioning: "Automatique tri-zone",
    year: "2024"
  },
  serviceFeatures: [
    {
      icon: "support",
      label: "Assistance 24h/24 à Casablanca et aéroport",
      description: "Service Volkswagen R Performance"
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
    interior: ["Sièges sport R cuir/Alcantara", "Digital Cockpit R Pro", "Volant sport R perforé", "Pédalier aluminium", "Finitions carbone"],
    technology: ["Car-Net R Pro", "Écran 12'", "Navigation Pro 3D", "Apple CarPlay sans fil", "Harman Kardon Premium", "We Connect Plus"],
    safety: ["ABS/ESP R Performance", "IQ.DRIVE MAX", "Airbags 9x", "Travel Assist 2.0", "Emergency Assist Plus", "Park Assist Pro"],
    comfort: ["Climatisation tri-zone", "DCC suspension adaptative", "Jantes Estoril R 19'", "Échappement Akrapović", "LED Matrix IQ.LIGHT", "Toit ouvrant panoramique"]
  }
},

  // Berlines premium - Audi A3 S-Line
  {
    id: "audi-a3-s-line",
    slug: "audi-a3-s-line",
    name: "Audi A3 S-Line",
    category: "Voitures compactes",
    image: "/cars/audi-a3-s-line.png",
    price: {
      amount: 949,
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
    description: "Berline premium compacte avec finition S-Line sportive et technologies Audi avancées.",
    features: ["Finition S-Line", "Virtual Cockpit Plus", "MMI Navigation", "Système audio Audi"],
    generalInfo: {
      model: "A3 S-Line",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium Audi S-Line"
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
        label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
        description: "Service de livraison inclus dans le prix"
      }
    ],
    equipment: {
      interior: ["Sièges sport S-Line", "Virtual Cockpit Plus", "Volant sport S-Line", "Finitions aluminium"],
      technology: ["MMI Navigation Plus", "Audi Connect", "Apple CarPlay", "Android Auto", "Bang & Olufsen"],
      safety: ["Quattro disponible", "ABS/ESP", "Airbags multiples", "Audi Pre Sense", "Lane Assist"],
      comfort: ["Climatisation bi-zone", "Suspension sport S-Line", "Jantes S-Line 18'", "LED Premium"]
    }
  },
  {
  id: "audi-a3-berline-automatique-diesel",
  slug: "audi-a3-berline-automatique-diesel",
  name: "Audi A3 S-Line Berline",
  category: "Berlines premium",
  image: "/cars/audi-a3-berline-automatique-diesel.png",
  price: {
    amount: 899,
    currency: "DH",
    period: "Jour"
  },
  transmission: "Automatique",
  engine: "Diesel",
  specs: [
    {
      icon: "engine",
      label: "Moteur",
      value: "Diesel TDI"
    },
    {
      icon: "transmission",
      label: "Boite",
      value: "Automatique S tronic"
    }
  ],
  description: "L'Audi A3 Berline alliant l'élégance du design Audi et l'efficacité du moteur diesel, parfaite pour les trajets urbains et autoroutiers.",
  features: ["Design Audi", "S tronic", "Virtual Cockpit", "MMI", "LED"],
  generalInfo: {
    model: "A3 Berline TDI",
    doors: "4 portes",
    passengers: "5 places",
    baggage: "2-3 valises",
    airConditioning: "Automatique",
    year: "2024"
  },
  serviceFeatures: [
    {
      icon: "support",
      label: "Assistance 24h/24 à Casablanca et aéroport",
      description: "Service Audi premium"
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
    interior: ["Sièges tissu sport", "Virtual Cockpit", "Volant sport 3 branches", "Finitions aluminium", "Éclairage d'ambiance"],
    technology: ["MMI Navigation", "Écran 10.1'", "Audi connect", "Apple CarPlay", "Android Auto", "Audi Phone Box"],
    safety: ["ABS/ESP", "Audi pre sense front", "Airbags multiples", "Assistant de maintien de voie", "Régulateur adaptatif"],
    comfort: ["Climatisation automatique", "Jantes alliage 17'", "Vitres électriques", "Rétroviseurs électriques", "LED avant/arrière", "Capteurs de stationnement"]
  }
},

  // SUV / 4x4 - Audi Q3 S-Line
  {
    id: "audi-q3-s-line",
    slug: "audi-q3-s-line",
    name: "Audi Q3 S-Line",
    category: "SUV / 4x4",
    image: "/cars/audi-q3-s-line.png",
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
    description: "SUV compact premium avec finition S-Line sportive et transmission quattro disponible.",
    features: ["Finition S-Line", "Quattro", "Virtual Cockpit", "Matrix LED"],
    generalInfo: {
      model: "Q3 S-Line",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium Audi Q avec assistance quattro"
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
        label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
        description: "Service de livraison inclus dans le prix"
      }
    ],
    equipment: {
      interior: ["Sièges sport S-Line", "Virtual Cockpit Plus", "Volant sport", "Finitions premium S-Line"],
      technology: ["MMI Navigation Plus", "Audi Connect", "Apple CarPlay", "Android Auto", "Bang & Olufsen 3D"],
      safety: ["Quattro AWD", "ABS/ESP", "Audi Pre Sense", "Matrix LED", "Assistance parking", "Lane Assist"],
      comfort: ["Climatisation bi-zone", "Suspension sport S-Line", "Jantes S-Line 19'", "Toit panoramique"]
    }
  },

  // Voitures de luxe - Audi Q8 S-Line
  {
    id: "audi-q8-s-line",
    slug: "audi-q8-s-line",
    name: "Audi Q8 S-Line",
    category: "Voitures de luxe",
    image: "/cars/audi-q8-s-line.png",
    price: {
      amount: 2199,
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
    description: "SUV coupé de luxe avec finition S-Line, incarnant le summum de l'élégance et de la performance Audi.",
    features: ["Design coupé luxueux", "Quattro permanent", "Suspension pneumatique", "Bang & Olufsen 3D"],
    generalInfo: {
      model: "Q8 S-Line",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "4-5 valises",
      airConditioning: "Automatique 4 zones",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service VIP Audi avec chauffeur professionnel disponible"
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
        label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
        description: "Service de livraison premium inclus"
      },
      {
        icon: "vip",
        label: "Service chauffeur privé",
        description: "Chauffeur professionnel disponible sur demande"
      }
    ],
    equipment: {
      interior: ["Cuir Valcona S-Line", "Sièges sport massants", "Virtual Cockpit Plus", "Éclairage d'ambiance premium"],
      technology: ["MMI touch response", "Audi Connect Plus", "Bang & Olufsen 3D", "Head-Up Display", "Matrix LED"],
      safety: ["Quattro permanent", "ABS/ESP", "Audi AI", "Vision nocturne", "Assistance conduite", "Pre Sense 360°"],
      comfort: ["Climatisation 4 zones", "Suspension pneumatique", "Toit panoramique", "Jantes S-Line 21'", "Hayon électrique"]
    }
  },

  // Additional SUV / 4x4 - Volkswagen Touareg variants
  {
    id: "volkswagen-touareg-normal",
    slug: "volkswagen-touareg-normal",
    name: "Volkswagen Touareg",
    category: "SUV / 4x4",
    image: "/cars/volkswagen-touareg-normal.png",
    price: {
      amount: 999,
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
    description: "SUV premium allemand alliant luxe, technologie et capacités tout-terrain exceptionnelles.",
    features: ["4MOTION", "Air Suspension", "Digital Cockpit Pro", "Innovision Cockpit"],
    generalInfo: {
      model: "Touareg",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "4-5 valises",
      airConditioning: "Automatique tri-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support premium Volkswagen 4MOTION"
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
      interior: ["Cuir Vienna", "Sièges chauffants", "Innovision Cockpit", "Finitions bois"],
      technology: ["Digital Cockpit Pro", "Discover Premium", "Apple CarPlay", "Android Auto", "Dynaudio"],
      safety: ["4MOTION AWD", "ABS/ESP", "Front Assist", "Lane Assist", "Area View", "Emergency Assist"],
      comfort: ["Air Suspension", "Climatisation tri-zone", "Toit panoramique", "Jantes alliage 19'"]
    }
  },
  {
    id: "volkswagen-touareg-extreme",
    slug: "volkswagen-touareg-extreme",
    name: "Volkswagen Touareg Extrême",
    category: "SUV / 4x4",
    image: "/cars/volkswagen-touareg-extreme.png",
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
    description: "Touareg Extrême avec équipements renforcés pour les aventures les plus exigeantes.",
    features: ["4MOTION renforcé", "Off-Road Package", "Protection sous-caisse", "Barres de toit"],
    generalInfo: {
      model: "Touareg Extrême",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "4-5 valises",
      airConditioning: "Automatique tri-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support spécialisé tout-terrain"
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
      interior: ["Cuir renforcé", "Sièges sport", "Barres de toit", "Protections extrême"],
      technology: ["Digital Cockpit Pro", "Off-Road Display", "Apple CarPlay", "Android Auto", "Dynaudio Premium"],
      safety: ["4MOTION Off-Road", "Hill Descent", "Off-Road Package", "Protection sous-caisse", "Assistance tout-terrain"],
      comfort: ["Air Suspension Off-Road", "Climatisation tri-zone", "Jantes tout-terrain 20'", "Éclairage LED adaptatif"]
    }
  },
  {
    id: "volkswagen-touareg-r-line",
    slug: "volkswagen-touareg-r-line",
    name: "Volkswagen Touareg R-Line",
    category: "SUV / 4x4",
    image: "/cars/volkswagen-touareg-r-line.png",
    price: {
      amount: 1299,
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
    description: "Touareg R-Line sportif combinant luxe premium et design dynamique R distinctif.",
    features: ["Design R-Line", "Suspension sport", "Pack R extérieur", "Finitions sportives"],
    generalInfo: {
      model: "Touareg R-Line",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "4-5 valises",
      airConditioning: "Automatique tri-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium Volkswagen R"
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
      interior: ["Cuir Nappa R-Line", "Sièges sport R", "Volant sport R", "Finitions aluminium R"],
      technology: ["Digital Cockpit R", "Discover Pro", "Apple CarPlay", "Android Auto", "Dynaudio Excite"],
      safety: ["4MOTION sport", "ABS/ESP R", "R Performance", "Assistance conduite R", "Vision nocturne"],
      comfort: ["Suspension sport R", "Climatisation tri-zone", "Jantes R 21'", "Toit panoramique", "LED Matrix"]
    }
  },

  // Additional SUV / 4x4 - Range Rover variants
  {
    id: "range-rover-evoque",
    slug: "range-rover-evoque",
    name: "Range Rover Evoque",
    category: "SUV / 4x4",
    image: "/cars/range-rover-evoque.png",
    price: {
      amount: 899,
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
    description: "SUV compact de luxe britannique au design distinctif et capacités tout-terrain légendaires.",
    features: ["Terrain Response", "ClearSight", "Pivi Pro", "Design coupé"],
    generalInfo: {
      model: "Evoque",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium Land Rover spécialisé"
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
      interior: ["Cuir Windsor", "Sièges chauffants", "Volant chauffant", "Finitions premium"],
      technology: ["Pivi Pro", "ClearSight", "Apple CarPlay", "Android Auto", "Meridian Audio"],
      safety: ["Terrain Response 2", "All Wheel Drive", "Wade Sensing", "Emergency Braking", "Lane Keep Assist"],
      comfort: ["Climatisation bi-zone", "Suspension adaptative", "Toit panoramique", "Jantes alliage 20'"]
    }
  },
  {
    id: "range-rover-sport",
    slug: "range-rover-sport",
    name: "Range Rover Sport",
    category: "SUV / 4x4",
    image: "/cars/range-rover-sport.png",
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
    description: "SUV sportif de luxe offrant performances dynamiques et capacités tout-terrain exceptionnelles.",
    features: ["Dynamic Response", "Terrain Response Pro", "Air Suspension", "Configurable Dynamics"],
    generalInfo: {
      model: "Sport",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "4-5 valises",
      airConditioning: "Automatique 4 zones",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium Land Rover Sport"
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
      interior: ["Cuir premium Oxford", "Sièges sport chauffants", "Volant sport", "Finitions sport"],
      technology: ["Pivi Pro", "Curved Display", "Apple CarPlay", "Android Auto", "Meridian Surround"],
      safety: ["Dynamic Response", "Terrain Response Pro", "Emergency Braking", "Blind Spot Monitor", "Wade Sensing"],
      comfort: ["Air Suspension", "Climatisation 4 zones", "Toit panoramique", "Jantes sport 21'"]
    }
  },

  // Additional Voitures de luxe - Range Rover Vogue
  {
    id: "range-rover-vogue",
    slug: "range-rover-vogue",
    name: "Range Rover Vogue",
    category: "Voitures de luxe",
    image: "/cars/range-rover-vogue.png",
    price: {
      amount: 4199,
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
    description: "Le summum du luxe automobile britannique, incarnant l'élégance et la sophistication absolues.",
    features: ["Chauffeur privé disponible", "Sièges Executive", "Cabin Air Purification", "Deployable Side Steps"],
    generalInfo: {
      model: "Vogue",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "5-6 valises",
      airConditioning: "Automatique 4 zones",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service VIP Land Rover avec chauffeur professionnel"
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
        label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
        description: "Service de livraison premium inclus"
      },
      {
        icon: "vip",
        label: "Service chauffeur privé",
        description: "Chauffeur professionnel disponible sur demande"
      }
    ],
    equipment: {
      interior: ["Cuir semi-aniline", "Sièges Executive massants", "Console arrière Executive", "Éclairage signature"],
      technology: ["Pivi Pro", "Rear Seat Entertainment", "Meridian Signature", "Head-Up Display", "Cabin Air Purification"],
      safety: ["Terrain Response Pro", "All Terrain Progress Control", "ClearSight", "Emergency Braking", "360° Camera"],
      comfort: ["Air Suspension Pro", "Climatisation 4 zones", "Deployable Side Steps", "Soft Door Close", "Heated Windscreen"]
    }
  },

  // Additional SUV / 4x4 - Cupra Formentor
  {
    id: "cupra-formentor",
    slug: "cupra-formentor",
    name: "Cupra Formentor",
    category: "SUV / 4x4",
    image: "/cars/cupra-formentor.png",
    price: {
      amount: 749,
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
    description: "SUV coupé sportif au design radical, incarnant l'esprit performance et rebelle de Cupra.",
    features: ["Design Cupra", "Drive Profile", "Dynamic Chassis Control", "Cupra Connect"],
    generalInfo: {
      model: "Formentor",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique Cupra performance"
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
      interior: ["Sièges baquets Cupra", "Volant sport Cupra", "Éclairage d'ambiance Cupra", "Finitions Carbon"],
      technology: ["Digital Cockpit", "Cupra Connect", "Apple CarPlay", "Android Auto", "Beats Audio"],
      safety: ["4Drive disponible", "ABS/ESP Sport", "Front Assist", "Emergency Assist", "Blind Spot Detection"],
      comfort: ["Dynamic Chassis Control", "Climatisation bi-zone", "Jantes Cupra 19'", "LED Matrix", "Drive Profile"]
    }
  },
  // Additional Voitures compactes - Mercedes Classe A variants
  {
    id: "mercedes-classe-a",
    slug: "mercedes-classe-a",
    name: "Mercedes Classe A",
    category: "Voitures compactes",
    image: "/cars/mercedes-classe-a.png",
    price: {
      amount: 949,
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
    description: "Compacte premium Mercedes alliant luxe, technologie et efficacité dans un format urbain.",
    features: ["MBUX", "LED High Performance", "Assistance conduite", "Mercedes me connect"],
    generalInfo: {
      model: "Classe A",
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
        description: "Service Mercedes premium"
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
      interior: ["Sièges ARTICO", "Volant sport", "Éclairage d'ambiance", "Finitions premium"],
      technology: ["MBUX", "Écran 10.25'", "Apple CarPlay", "Android Auto", "Mercedes me"],
      safety: ["Mercedes-Benz Intelligent Drive", "Active Brake Assist", "Attention Assist", "LED High Performance"],
      comfort: ["Climatisation automatique", "Suspension adaptative", "Jantes AMG", "Vitres teintées"]
    }
  },
  {
    id: "mercedes-classe-a-berline",
    slug: "mercedes-classe-a-berline",
    name: "Mercedes Classe A Berline",
    category: "Berlines premium",
    image: "/cars/mercedes-classe-a-berline.png",
    price: {
      amount: 1049,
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
    description: "Berline compacte premium Mercedes avec élégance et technologies de pointe.",
    features: ["Design berline", "MBUX", "Mercedes me connect", "Pack LED"],
    generalInfo: {
      model: "Classe A Berline",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3 valises",
      airConditioning: "Automatique",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service Mercedes premium"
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
      interior: ["Cuir ARTICO/DINAMICA", "Sièges chauffants", "Volant sport", "Finitions aluminum"],
      technology: ["MBUX", "Écran 10.25'", "Navigation Premium", "Apple CarPlay", "Mercedes me"],
      safety: ["Mercedes-Benz Intelligent Drive", "Active Distance Assist", "Active Brake Assist", "Blind Spot Assist"],
      comfort: ["Climatisation automatique", "Pack LED", "Jantes AMG 18'", "Coffre spacieux"]
    }
  },
  // Additional Berlines premium - Mercedes variants
  {
    id: "mercedes-classe-c",
    slug: "mercedes-classe-c",
    name: "Mercedes Classe C",
    category: "Berlines premium",
    image: "/cars/mercedes-classe-c.png",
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
    description: "Berline premium de référence alliant confort exceptionnel et technologies Mercedes avancées.",
    features: ["MBUX nouvelle génération", "Digital Light", "Air Body Control", "Mercedes me"],
    generalInfo: {
      model: "Classe C",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium Mercedes Classe C"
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
      interior: ["Cuir ARTICO/DINAMICA", "Sièges chauffants", "Éclairage d'ambiance 64 couleurs", "Volant AMG"],
      technology: ["MBUX", "Écran vertical 11.9'", "Digital Light", "Apple CarPlay", "Burmester"],
      safety: ["Mercedes-Benz Intelligent Drive", "Digital Light", "Active Distance Assist", "Active Steering Assist"],
      comfort: ["Air Body Control", "Climatisation bi-zone", "Toit panoramique", "Jantes AMG 18'"]
    }
  },
  {
    id: "mercedes-classe-e-diesel",
    slug: "mercedes-classe-e-diesel",
    name: "Mercedes Classe E ",
    category: "Berlines premium",
    image: "/cars/mercedes-classe-e-diesel.png",
    price: {
      amount: 1599,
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
    description: "Berline premium diesel offrant un parfait équilibre entre performance, efficacité et luxe.",
    features: ["AIRMATIC", "MBUX Hyperscreen disponible", "Digital Light", "Mercedes me connect"],
    generalInfo: {
      model: "Classe E Diesel",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "4 valises",
      airConditioning: "Automatique tri-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service premium Mercedes avec chauffeur disponible"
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
      interior: ["Cuir Nappa", "Sièges chauffants/massants", "Console arrière", "Éclairage d'ambiance premium"],
      technology: ["MBUX", "Écran 12.8'", "Burmester Surround", "Head-Up Display", "Digital Light"],
      safety: ["Mercedes-Benz Intelligent Drive", "AIRMATIC", "Active Distance Assist", "Active Steering Assist"],
      comfort: ["AIRMATIC", "Climatisation tri-zone", "Toit panoramique", "Suspension pneumatique"]
    }
  },
  {
    id: "mercedes-cla",
    slug: "mercedes-cla",
    name: "Mercedes CLA",
    category: "Berlines premium",
    image: "/cars/mercedes-cla.png",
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
    description: "Coupé 4 portes au design sportif et élégant, incarnant l'esprit jeune de Mercedes.",
    features: ["Design coupé", "MBUX", "AMG Line disponible", "LED High Performance"],
    generalInfo: {
      model: "CLA Coupé",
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
        description: "Service Mercedes spécialisé CLA"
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
      interior: ["Sièges sport", "Volant sport AMG", "Éclairage d'ambiance", "Design coupé"],
      technology: ["MBUX", "Écran 10.25'", "Apple CarPlay", "Android Auto", "Mercedes me"],
      safety: ["Mercedes-Benz Intelligent Drive", "Active Brake Assist", "LED High Performance", "Attention Assist"],
      comfort: ["Climatisation automatique", "Suspension sport", "Jantes AMG", "Toit panoramique disponible"]
    }
  },
  {
  id: "mercedes-gle",
  slug: "mercedes-gle",
  name: "Mercedes GLE",
  category: "SUV / 4x4",
  image: "/cars/mercedes-gle.png",
  price: {
    amount: 2300,
    currency: "DH",
    period: "Jour"
  },
  transmission: "Automatique",
  engine: "Diesel",
  specs: [
    {
      icon: "engine",
      label: "Moteur",
      value: "Diesel CDI"
    },
    {
      icon: "transmission",
      label: "Boite",
      value: "Automatique 9G-TRONIC"
    }
  ],
  description: "Le Mercedes GLE, SUV de luxe alliant confort exceptionnel, technologies avancées et performances remarquables pour tous vos déplacements.",
  features: ["AIRMATIC", "4MATIC", "MBUX", "Burmester", "LED Intelligent"],
  generalInfo: {
    model: "GLE CDI",
    doors: "5 portes",
    passengers: "5 places",
    baggage: "4-5 valises",
    airConditioning: "Automatique THERMOTRONIC",
    year: "2024"
  },
  serviceFeatures: [
    {
      icon: "support",
      label: "Assistance 24h/24 à Casablanca et aéroport",
      description: "Service Mercedes-Benz premium"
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
    interior: ["Sièges cuir Artico", "Cockpit numérique 12.3'", "Volant cuir nappa", "Finitions bois", "Éclairage d'ambiance 64 couleurs"],
    technology: ["MBUX Navigation", "Écran tactile 11.9'", "Mercedes me connect", "Apple CarPlay sans fil", "Android Auto", "Burmester 3D"],
    safety: ["PRE-SAFE", "Active Brake Assist", "Airbags 9x", "Active Lane Keeping", "Attention Assist", "Parktronic"],
    comfort: ["AIRMATIC suspension", "THERMOTRONIC tri-zone", "Jantes AMG 20'", "Toit panoramique", "LED Intelligent Light", "Hayon électrique", "Sièges chauffants/ventilés"]
  }
},
{
  id: "mercedes-glc",
  slug: "mercedes-glc",
  name: "Mercedes GLC",
  category: "SUV / 4x4",
  image: "/cars/mercedes-glc.png",
  price: {
    amount: 1899,
    currency: "DH",
    period: "Jour"
  },
  transmission: "Automatique",
  engine: "Diesel",
  specs: [
    {
      icon: "engine",
      label: "Moteur",
      value: "Diesel CDI"
    },
    {
      icon: "transmission",
      label: "Boite",
      value: "Automatique 9G-TRONIC"
    }
  ],
  description: "Le Mercedes GLC, SUV compact premium offrant le parfait équilibre entre agilité urbaine et confort Mercedes-Benz traditionnel.",
  features: ["4MATIC", "MBUX", "LED High Performance", "DYNAMIC SELECT", "Mirror Package"],
  generalInfo: {
    model: "GLC CDI",
    doors: "5 portes",
    passengers: "5 places",
    baggage: "3-4 valises",
    airConditioning: "Automatique THERMOTRONIC",
    year: "2024"
  },
  serviceFeatures: [
    {
      icon: "support",
      label: "Assistance 24h/24 à Casablanca et aéroport",
      description: "Service Mercedes-Benz premium"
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
    interior: ["Sièges cuir Artico", "Cockpit numérique 10.25'", "Volant sport cuir", "Finitions aluminium", "Éclairage d'ambiance"],
    technology: ["MBUX Navigation", "Écran tactile 10.25'", "Mercedes me connect", "Apple CarPlay", "Android Auto", "Système audio premium"],
    safety: ["PRE-SAFE", "Active Brake Assist", "Airbags 7x", "Active Lane Keeping", "Attention Assist", "Blind Spot Assist"],
    comfort: ["DYNAMIC SELECT", "THERMOTRONIC bi-zone", "Jantes alliage 18'", "LED High Performance", "Rétroviseurs rabattables", "Sièges chauffants", "Détecteur de pluie"]
  }
},
{
  id: "hyundai-santa-fe",
  slug: "hyundai-santa-fe",
  name: "Hyundai Santa Fe",
  category: "SUV / 4x4",
  image: "/cars/hyundai-santa-fe.png",
  price: {
    amount: 849,
    currency: "DH",
    period: "Jour"
  },
  transmission: "Automatique",
  engine: "Diesel",
  specs: [
    {
      icon: "engine",
      label: "Moteur",
      value: "Diesel CRDi"
    },
    {
      icon: "transmission",
      label: "Boite",
      value: "Automatique 8 vitesses"
    }
  ],
  description: "Le Hyundai Santa Fe, SUV familial spacieux et polyvalent, offrant confort, sécurité et technologies modernes pour toute la famille.",
  features: ["SmartSense", "All Terrain", "Écran 12.3'", "7 places", "HTRAC AWD"],
  generalInfo: {
    model: "Santa Fe CRDi",
    doors: "5 portes",
    passengers: "7 places",
    baggage: "3-4 valises",
    airConditioning: "Automatique tri-zone",
    year: "2024"
  },
  serviceFeatures: [
    {
      icon: "support",
      label: "Assistance 24h/24 à Casablanca et aéroport",
      description: "Service Hyundai premium"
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
    interior: ["Sièges tissu premium", "Tableau de bord numérique 12.3'", "Volant multifonction cuir", "Console centrale", "Éclairage LED intérieur"],
    technology: ["Écran tactile 12.3'", "Navigation GPS", "Bluelink", "Apple CarPlay sans fil", "Android Auto", "Système audio Bose", "Chargeur sans fil"],
    safety: ["Hyundai SmartSense", "Autonomous Emergency Braking", "Airbags 9x", "Lane Keeping Assist", "Blind Spot Detection", "Rear Cross Traffic Alert"],
    comfort: ["Climatisation tri-zone", "HTRAC AWD", "Jantes alliage 19'", "Toit ouvrant panoramique", "Sièges chauffants avant/arrière", "Caméra 360°", "Hayon électrique"]
  }
},
  // Additional SUV / 4x4 - Mercedes Vito & Kia Sportage
  {
    id: "mercedes-vito",
    slug: "mercedes-vito",
    name: "Mercedes Vito",
    category: "SUV / 4x4",
    image: "/cars/mercedes-vito.png",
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
    description: "Véhicule utilitaire premium Mercedes idéal pour transport de groupe et bagages volumineux.",
    features: ["Capacité 8-9 places", "Grand volume bagages", "Confort premium", "Technologies Mercedes"],
    generalInfo: {
      model: "Vito",
      doors: "5 portes",
      passengers: "8-9 places",
      baggage: "8-10 valises",
      airConditioning: "Automatique arrière",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support spécialisé véhicules de groupe"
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
      interior: ["Sièges modulables", "Climatisation arrière", "Espace maximisé", "Finitions Mercedes"],
      technology: ["Audio 10", "Bluetooth", "USB multiples", "Caméra de recul"],
      safety: ["ABS/ESP", "Airbags multiples", "Assistance freinage", "Contrôle stabilité"],
      comfort: ["Climatisation avant/arrière", "Direction assistée", "Vitres électriques", "Accès facilité"]
    }
  },
  {
    id: "kia-sportage",
    slug: "kia-sportage",
    name: "Kia Sportage",
    category: "SUV / 4x4",
    image: "/cars/kia-sportage.png",
    price: {
      amount: 599,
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
    description: "SUV moderne et stylé offrant excellent rapport qualité-prix avec design distinctif.",
    features: ["Design moderne", "Écran tactile", "Caméra 360°", "Kia Connect"],
    generalInfo: {
      model: "Sportage",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique Kia fiable"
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
      interior: ["Sièges tissu premium", "Volant cuir", "Éclairage LED", "Console moderne"],
      technology: ["Écran tactile 12.3'", "Kia Connect", "Apple CarPlay", "Android Auto", "Caméra 360°"],
      safety: ["ABS/ESP", "Forward Collision-Avoidance", "Blind-Spot Collision-Avoidance", "Lane Keeping Assist"],
      comfort: ["Climatisation bi-zone", "Vitres électriques", "Jantes alliage 17'", "Toit panoramique"]
    }
  },
  // Additional Voitures compactes - Hyundai i20
  {
    id: "hyundai-i20",
    slug: "hyundai-i20",
    name: "Hyundai i20",
    category: "Voitures compactes",
    image: "/cars/hyundai-i20.png",
    price: {
      amount: 349,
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
    description: "Citadine moderne et économique avec design européen et technologies connectées.",
    features: ["Design européen", "Écran tactile", "SmartSense", "Bluelink"],
    generalInfo: {
      model: "i20",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "1-2 valises",
      airConditioning: "Manuelle",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support Hyundai économique et fiable"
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
      interior: ["Sièges tissu", "Volant réglable", "Finitions modernes", "Éclairage LED"],
      technology: ["Écran tactile 8'", "Apple CarPlay", "Android Auto", "Bluelink", "USB"],
      safety: ["ABS/ESP", "Hyundai SmartSense", "Forward Collision-Avoidance Assist", "Lane Keeping Assist"],
      comfort: ["Climatisation manuelle", "Direction assistée", "Vitres électriques", "Jantes alliage"]
    }
  },
  // Additional Voitures compactes - Cupra Leon
  {
    id: "cupra-leon",
    slug: "cupra-leon",
    name: "Cupra Leon",
    category: "Voitures compactes",
    image: "/cars/cupra-leon.png",
    price: {
      amount: 649,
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
    description: "Compacte sportive au caractère affirmé, incarnant l'ADN performance de Cupra.",
    features: ["Design Cupra", "Drive Profile", "Cupra Connect", "Sièges baquets"],
    generalInfo: {
      model: "Leon",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "2-3 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Support technique Cupra performance"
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
      interior: ["Sièges baquets Cupra", "Volant sport Cupra", "Pédalier sport", "Finitions Carbon Look"],
      technology: ["Digital Cockpit", "Cupra Connect", "Apple CarPlay", "Android Auto", "Beats Audio"],
      safety: ["ABS/ESP Sport", "Front Assist", "Emergency Assist", "Lane Assist", "Travel Assist"],
      comfort: ["Drive Profile", "Climatisation bi-zone", "Suspension sport", "Jantes Cupra 18'"]
    }
  },
  // Additional Voitures de luxe - Porsche Macan variants
  {
    id: "porsche-macan",
    slug: "porsche-macan",
    name: "Porsche Macan",
    category: "Voitures de luxe",
    image: "/cars/porsche-macan.png",
    price: {
      amount: 1999,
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
    description: "SUV de sport de luxe incarnant l'héritage sportif Porsche dans un format compact premium.",
    features: ["Traction intégrale", "Porsche Communication Management", "Suspension pneumatique", "Sport Chrono"],
    generalInfo: {
      model: "Macan",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3-4 valises",
      airConditioning: "Automatique tri-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24 à Casablanca et aéroport",
        description: "Service VIP Porsche avec assistance spécialisée"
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
        label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
        description: "Service de livraison premium inclus"
      }
    ],
    equipment: {
      interior: ["Cuir premium", "Sièges sport", "Volant sport multifonction", "Finitions aluminium"],
      technology: ["PCM", "Écran 10.9'", "Apple CarPlay", "Bose Surround", "Connect Plus"],
      safety: ["Traction intégrale", "Porsche Stability Management", "Airbags multiples", "Vision nocturne"],
      comfort: ["Suspension pneumatique", "Climatisation tri-zone", "Toit panoramique", "Jantes 19'"]
    }
  },
  // Additional Voitures de luxe - Porsche Macan variants
{
  id: "porsche-macan-s",
  slug: "porsche-macan-s",
  name: "Porsche Macan S",
  category: "Voitures de luxe",
  image: "/cars/porsche-macan-s.png",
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
  description: "Version S du Porsche Macan, offrant plus de puissance et un confort supérieur avec un design sportif raffiné.",
  features: ["Traction intégrale", "Suspension Active Porsche", "Pack Sport Chrono", "Porsche Communication Management"],
  generalInfo: {
    model: "Macan S",
    doors: "5 portes",
    passengers: "5 places",
    baggage: "3-4 valises",
    airConditioning: "Automatique tri-zone",
    year: "2024"
  },
  serviceFeatures: [
    {
      icon: "support",
      label: "Assistance 24h/24 à Casablanca et aéroport",
      description: "Service VIP Porsche avec assistance spécialisée"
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
      label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
      description: "Service de livraison premium inclus"
    }
  ],
  equipment: {
    interior: ["Cuir sport", "Sièges avant chauffants", "Volant sport multifonction", "Finitions aluminium"],
    technology: ["PCM", "Écran 10.9'", "Apple CarPlay", "Système audio Bose", "Connect Plus"],
    safety: ["Traction intégrale", "Porsche Stability Management", "Airbags multiples", "Caméra de recul"],
    comfort: ["Suspension Active Porsche", "Climatisation tri-zone", "Toit panoramique", "Jantes 20'"]
  }
},
{
  id: "porsche-macan-t",
  slug: "porsche-macan-t",
  name: "Porsche Macan T",
  category: "Voitures de luxe",
  image: "/cars/porsche-macan-t.png",
  price: {
    amount: 2349,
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
  description: "Macan T, une version dynamique et agile, conçue pour une conduite sportive au quotidien.",
  features: ["Traction intégrale", "Suspension sport", "Éléments de design exclusifs", "Sport Chrono Package"],
  generalInfo: {
    model: "Macan T",
    doors: "5 portes",
    passengers: "5 places",
    baggage: "3-4 valises",
    airConditioning: "Automatique tri-zone",
    year: "2024"
  },
  serviceFeatures: [
    {
      icon: "support",
      label: "Assistance 24h/24 à Casablanca et aéroport",
      description: "Service VIP Porsche avec assistance spécialisée"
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
      label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
      description: "Service de livraison premium inclus"
    }
  ],
  equipment: {
    interior: ["Cuir sport", "Sièges sport spécifiques T", "Volant GT multifonction", "Insert décoratifs en argent"],
    technology: ["PCM", "Écran 10.9'", "Apple CarPlay", "Connect Plus", "Audio Sound Package"],
    safety: ["Porsche Stability Management", "Airbags multiples", "Système anti-collision", "Caméra de recul"],
    comfort: ["Suspension sport", "Climatisation tri-zone", "Toit panoramique", "Jantes 20' spécifiques T"]
  }
},
{
  id: "porsche-macan-gts",
  slug: "porsche-macan-gts",
  name: "Porsche Macan GTS",
  category: "Voitures de luxe",
  image: "/cars/porsche-macan-gts.png",
  price: {
    amount: 2999,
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
  description: "Macan GTS, la version la plus sportive et puissante de la gamme, pour des sensations incomparables.",
  features: ["Moteur V6 bi-turbo", "Suspension Active PASM", "Freins Porsche Surface Coated", "Pack Sport Chrono"],
  generalInfo: {
    model: "Macan GTS",
    doors: "5 portes",
    passengers: "5 places",
    baggage: "3-4 valises",
    airConditioning: "Automatique tri-zone",
    year: "2024"
  },
  serviceFeatures: [
    {
      icon: "support",
      label: "Assistance 24h/24 à Casablanca et aéroport",
      description: "Service VIP Porsche avec assistance spécialisée"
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
      label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
      description: "Service de livraison premium inclus"
    }
  ],
  equipment: {
    interior: ["Cuir GTS", "Sièges sport GTS", "Volant sport chauffant", "Finitions Alcantara"],
    technology: ["PCM", "Écran 10.9'", "Apple CarPlay", "Système audio Bose", "Connect Plus"],
    safety: ["Porsche Stability Management", "Airbags multiples", "Caméra 360°", "Freinage d’urgence"],
    comfort: ["Suspension Active PASM", "Climatisation tri-zone", "Toit panoramique", "Jantes 21' spécifiques GTS"]
  }
},
{
    id: "hyundai-staria",
    slug: "hyundai-staria",
    name: "Hyundai Staria",
    category: "SUV / 4x4",
    image: "/cars/hyundai-staria.png",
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
    description: "Monospace spacieux et moderne, idéal pour les familles et groupes avec confort et praticité.",
    features: ["7-9 places modulables", "Portes coulissantes", "Caméra de recul", "Système multimédia"],
    generalInfo: {
      model: "Staria",
      doors: "5 portes",
      passengers: "7-9 places",
      baggage: "5-6 valises",
      airConditioning: "Automatique multi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24",
        description: "Support complet pour vos trajets en famille"
      },
      {
        icon: "cancel",
        label: "Annulation gratuite jusqu'à 24h avant",
        description: "Flexibilité garantie pour vos projets"
      },
      {
        icon: "payment",
        label: "Réservez en ligne, payez à la livraison",
        description: "Paiement simple et sécurisé"
      },
      {
        icon: "delivery",
        label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
        description: "Praticité incluse pour tous vos déplacements"
      }
    ],
    equipment: {
      interior: ["Sièges confort tissu/cuir", "Éclairage d'ambiance", "Volant multifonction"],
      technology: ["Écran tactile 10.25'", "Android Auto & Apple CarPlay", "Navigation intégrée"],
      safety: ["ABS", "Airbags multiples", "Aide au maintien de voie", "Caméra 360°"],
      comfort: ["Climatisation multi-zone", "Sièges arrière modulables", "Toit panoramique"]
    }
  },
  {
    id: "volkswagen-t-roc",
    slug: "volkswagen-t-roc",
    name: "Volkswagen T-Roc",
    category: "SUV / 4x4",
    image: "/cars/volkswagen-t-roc.png",
    price: {
      amount: 649,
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
    description: "SUV compact dynamique et polyvalent, parfait pour la ville et les escapades.",
    features: ["Design moderne", "Digital Cockpit", "Conduite assistée", "Écran tactile 8'"],
    generalInfo: {
      model: "T-Roc",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "3 valises",
      airConditioning: "Automatique bi-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24",
        description: "Conduite en toute tranquillité au Maroc"
      },
      {
        icon: "cancel",
        label: "Annulation gratuite jusqu'à 24h avant",
        description: "Voyagez sans contraintes"
      },
      {
        icon: "payment",
        label: "Réservez en ligne, payez à la livraison",
        description: "Flexibilité totale de paiement"
      },
      {
        icon: "delivery",
        label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
        description: "Livraison rapide et incluse"
      }
    ],
    equipment: {
      interior: ["Sièges tissu/cuir", "Volant multifonction", "Éclairage LED intérieur"],
      technology: ["Digital Cockpit", "App-Connect", "Écran tactile 8'", "Bluetooth"],
      safety: ["ESP", "Airbags multiples", "Détection piétons", "Régulateur adaptatif"],
      comfort: ["Climatisation bi-zone", "Sièges confort", "Jantes alliage 17'"]
    }
  },
  {
    id: "volkswagen-tiguan",
    slug: "volkswagen-tiguan",
    name: "Volkswagen Tiguan",
    category: "SUV / 4x4",
    image: "/cars/volkswagen-tiguan.png",
    price: {
      amount: 899,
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
    description: "SUV spacieux et élégant, offrant confort, sécurité et technologie avancée.",
    features: ["Cockpit numérique", "Système de navigation", "Assistance à la conduite", "Toit ouvrant"],
    generalInfo: {
      model: "Tiguan",
      doors: "5 portes",
      passengers: "5 places",
      baggage: "4 valises",
      airConditioning: "Automatique tri-zone",
      year: "2024"
    },
    serviceFeatures: [
      {
        icon: "support",
        label: "Assistance 24h/24",
        description: "Conduite sécurisée en toutes circonstances"
      },
      {
        icon: "cancel",
        label: "Annulation gratuite jusqu'à 24h avant",
        description: "Flexibilité de réservation"
      },
      {
        icon: "payment",
        label: "Réservez en ligne, payez à la livraison",
        description: "Paiement flexible et sécurisé"
      },
      {
        icon: "delivery",
        label: "Livraison gratuite à l'aéroport Mohammed V Casablanca",
        description: "Service pratique et inclus"
      }
    ],
    equipment: {
      interior: ["Cuir/tissu haut de gamme", "Volant multifonction chauffant", "Éclairage d’ambiance"],
      technology: ["Écran 10.25'", "Navigation GPS", "Apple CarPlay & Android Auto", "Bluetooth"],
      safety: ["Airbags multiples", "Lane Assist", "Front Assist", "Détection de fatigue"],
      comfort: ["Climatisation tri-zone", "Sièges arrière rabattables", "Toit panoramique", "Jantes 18'"]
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