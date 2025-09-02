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
    review: 'BNJ Luxe Cars a rendu mon week-end à Casablanca parfait. La voiture était impeccable et la réservation via WhatsApp ultra rapide. Service impeccable !',
    name: 'Youssef El Amrani',
    title: 'Client fidèle de Casablanca',
    avatar: '/avatar/p1.jpeg'
  },
  {
    id: '2',
    rating: 5,
    review: 'J\'ai loué une voiture pour un déplacement professionnel avec BNJ Luxe Cars. Tout était simple et fiable, je recommande vivement !',
    name: 'Sofia Benkirane',
    title: 'Cliente fidèle de Rabat',
    avatar: '/avatar/p2.jpeg'
  },
  {
    id: '3',
    rating: 5,
    review: 'J\'ai loué un SUV pour une semaine à Marrakech, tout s\'est bien passé. Livraison rapide, voiture haut de gamme, rien à redire',
    name: 'Karim Haddad',
    title: 'Client fidèle du Luxembourg',
    avatar: '/avatar/p4.jpeg'
  },
  {
    id: '4',
    rating: 5,
    review: 'BNJ Luxe Cars a rendu mon séjour à Casablanca facile et agréable. La réservation était rapide et la voiture parfaite pour explorer la ville',
    name: 'Nadia L.',
    title: 'Cliente fidèle de Paris',
    avatar: '/avatar/p3.jpeg'
  },
  {
    id: '5',
    rating: 5,
    review: 'Une expérience sans stress avec BNJ Luxe Cars. Véhicules modernes, personnel sympathique et support réactif. Je recommande à tous !',
    name: 'Anna Schmidt',
    title: 'Cliente fidèle de Berlin',
    avatar: '/avatar/p5.jpeg'
  },
  {
    id: '6',
    rating: 5,
    review: 'Service très professionnel et flexible. BNJ Luxe Cars m\'a livré la voiture directement à l\'aéroport. Je suis très satisfait !',
    name: 'Luca Rossi',
    title: 'Client fidèle d\'Italie',
    avatar: '/avatar/p6.jpeg'
  }
];