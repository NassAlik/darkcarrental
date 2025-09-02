
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // We'll map this to actual icons in the component
  hoverColor: string;
}

export const servicesData: Service[] = [
  {
    id: '1',
    title: 'Location courte durée',
    description: 'La solution idéale pour vos besoins ponctuels à Casablanca ou Rabat : week-end, rendez-vous professionnels ou séjours touristiques. Avec BNJ Luxe Cars, réservez rapidement par WhatsApp et profitez de véhicules modernes disponibles immédiatement.',
    icon: 'calendar-clock',
    hoverColor: 'from-blue-500/90 to-blue-600/90'
  },
  {
    id: '2',
    title: 'Location longue durée',
    description: 'Parfaite pour les entreprises, expatriés ou résidents au Maroc souhaitant une mobilité fiable sur plusieurs semaines ou mois. BNJ Luxe Cars propose des tarifs dégressifs, un entretien inclus et un accompagnement personnalisé pour une expérience sans souci.',
    icon: 'calendar-days',
    hoverColor: 'from-green-500/90 to-green-600/90'
  },
  {
    id: '3',
    title: 'Livraison à domicile ou à l\'aéroport',
    description: 'Gagnez du temps avec notre service de livraison flexible : à votre domicile, votre hôtel ou directement à l\'aéroport Mohammed V. BNJ Luxe Cars vous garantit une remise rapide, sans frais cachés, avec confirmation instantanée via WhatsApp.',
    icon: 'truck',
    hoverColor: 'from-purple-500/90 to-purple-600/90'
  }
];