// data/HowItWorksData.ts

export interface FAQStep {
  id: string;
  step: number;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  text: string;
  count: string;
  avatars: string[];
}

export const faqSteps: FAQStep[] = [
  {
    id: '1',
    step: 1,
    title: 'Choisissez votre véhicule',
    description: 'Parcourez notre flotte, sélectionnez vos dates et l\'emplacement de retrait'
  },
  {
    id: '2', 
    step: 2,
    title: 'Réservez en quelques clics',
    description: 'Remplissez le formulaire de réservation en ligne, choisissez vos options et confirmez votre commande. Aucun paiement en ligne requis.'
  },
  {
    id: '3',
    step: 3,
    title: 'Conduisez et profitez',
    description: 'Récupérez votre véhicule à l\'heure et au lieu convenus. Profitez de votre trajet en toute sérénité avec notre assistance 24h/24.'
  }
];

export const testimonialData: Testimonial = {
  id: '1',
  text: 'Clients satisfaits à travers le Maroc',
  count: '5,000',
  avatars: [
    '/avatar/avatar1.jpeg',
    '/avatar/avatar2.jpeg', // Fixed the double slash
    '/avatar/avatar3.jpeg',
    '/avatar/avatar4.jpeg'
  ]
};