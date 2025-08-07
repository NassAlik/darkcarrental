// data/CarCardsData.ts
export interface CarCategoryCard {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  gradient: string;
}

export const carCategoryCards: CarCategoryCard[] = [
  {
    id: '1',
    title: 'SUV & 4x4',
    description: 'Confort et puissance pour tous types de trajets',
    image: '/categories/category1.jpg',
    href: '/cars?categories=SUV+%2F+4x4',
    gradient: 'from-orange-500/20 to-red-500/20'
  },
  {
    id: '2',
    title: 'Citadines',
    description: 'Compactes, économiques et pratiques en ville',
    image: '/categories/category2.jpg',
    href: '/cars?categories=Citadines+economique',
    gradient: 'from-gray-500/20 to-gray-700/20'
  },
  {
    id: '3',
    title: 'Berlines',
    description: 'Élégance et confort pour vos déplacements pros',
    image: '/categories/category3.jpg',
    href: '/cars?categories=Berlines+premium',
    gradient: 'from-blue-500/20 to-blue-700/20'
  },
  {
    id: '4',
    title: 'Voitures de luxe',
    description: 'Une expérience de conduite exceptionnelle',
    image: '/categories/category4.jpg',
    href: '/cars?categories=Voitures+de+luxe',
    gradient: 'from-teal-500/20 to-cyan-600/20'
  }
];