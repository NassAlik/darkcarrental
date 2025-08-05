// data/carData.ts

export interface CarSpec {
  icon: string;
  label: string;
  value: string;
}

export interface Car {
  id: string;
  name: string;
  category: string;
  image: string;
  price: {
    amount: number;
    currency: string;
    period: string;
  };
  specs: CarSpec[];
}

export const carData: Car[] = [
  {
    id: "dacia-sandero-stepway",
    name: "Dacia Sandero Stepway",
    category: "SUV / 4x4",
    image: "/cars/dacia2.png",
    price: {
      amount: 329,
      currency: "DH",
      period: "Jour"
    },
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
    ]
  },
  {
    id: "dacia-logan",
    name: "Dacia Logan",
    category: "Citadines économiques",
    image: "/cars/dacia3.png",
    price: {
      amount: 329,
      currency: "DH",
      period: "Jour"
    },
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
    ]
  },
  {
    id: "volkswagen-touareg",
    name: "Volkswagen Touareg",
    category: "SUV / 4x4",
    image: "/cars/touareg.png",
    price: {
      amount: 1199,
      currency: "DH",
      period: "Jour"
    },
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
    ]
  },
  {
    id: "Hyunday tucson",
    name: "Hyunday tucson",
    category: "SUV / 4x4",
    image: "/cars/hyunday1.png",
    price: {
      amount: 699,
      currency: "DH",
      period: "Jour"
    },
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
    ]
  }
];

// Helper function to get cars by category
export const getCarsByCategory = (category: string): Car[] => {
  return carData.filter(car => car.category.toLowerCase().includes(category.toLowerCase()));
};

// Helper function to get car by id
export const getCarById = (id: string): Car | undefined => {
  return carData.find(car => car.id === id);
};