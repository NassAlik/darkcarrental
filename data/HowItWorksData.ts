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
  text: '+ 5,000 Clients satisfaits à travers le Maroc',
  count: '5,000',
  avatars: [
    '/categories/category1.jpg',
    '/categories/category2.jpg', 
    '/categories/category3.jpg',
    '/categories/category4.jpg'
  ]
};