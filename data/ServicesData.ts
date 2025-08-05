
import { LucideIcon } from 'lucide-react';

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
    description: 'La solution idéale pour vos besoins ponctuels : week-end à Casablanca, déplacements professionnels ou visites touristiques. Nos véhicules sont disponibles immédiatement, avec un service rapide et réactif via WhatsApp. Réservez maintenant.',
    icon: 'calendar-clock',
    hoverColor: 'from-blue-500/90 to-blue-600/90'
  },
  {
    id: '2',
    title: 'Location longue durée',
    description: 'Pour les professionnels, résidents ou entreprises à la recherche d\'une voiture fiable pour plusieurs semaines ou mois. Profitez de tarifs dégressifs, d\'un suivi personnalisé, et d\'un entretien régulier inclus. Une solution avantageuse pour une mobilité durable au Maroc.',
    icon: 'calendar-days',
    hoverColor: 'from-green-500/90 to-green-600/90'
  },
  {
    id: '3',
    title: 'Livraison à domicile ou à l\'aéroport',
    description: 'Gagnez du temps : nous livrons votre véhicule directement à votre domicile, votre hôtel ou à l\'aéroport Mohammed V. Service rapide, sans frais cachés, avec confirmation instantanée via WhatsApp. Où que vous soyez, votre voiture vient à vous.',
    icon: 'truck',
    hoverColor: 'from-purple-500/90 to-purple-600/90'
  }
];