export interface TestimonialItem {
  id: string;
  rating: number;
  review: string;
  name: string;
  title: string;
  avatar: string;
}

export const testimonialData: TestimonialItem[] = [
  {
    id: '1',
    rating: 5,
    review: 'Excellente expérience client. Le service WhatsApp est super réactif, j\'ai pu tout réserver en quelques minutes',
    name: 'Mehdi R.',
    title: 'Client fidèle de Rabat',
    avatar: '/avatar/avatar1.jpeg'
  },
  {
    id: '2',
    rating: 5,
    review: 'Des prix très compétitifs pour une qualité irréprochable. La voiture était propre, récente et parfaitement entretenue',
    name: 'Salma B.',
    title: 'Cliente fidèle de Paris',
    avatar: '/avatar/avatar2.jpeg'
  },
  {
    id: '3',
    rating: 5,
    review: 'J\'ai loué un SUV pour une semaine à Marrakech, tout s\'est bien passé. Livraison rapide, voiture haut de gamme, rien à redire',
    name: 'Nadia L.',
    title: 'Cliente fidèle de Luxembourg',
    avatar: '/avatar/avatar3.jpeg'
  }
];