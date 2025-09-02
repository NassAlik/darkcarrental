// data/FaqData.ts

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'Comment louer une voiture avec BNJ Luxe Cars à Casablanca ?',
    answer: 'La réservation est simple et rapide : choisissez votre véhicule, contactez-nous via WhatsApp ou téléphone, et confirmez votre date. Nous livrons la voiture à votre domicile, hôtel ou à l\'aéroport Mohammed V.'
  },
  {
    id: '2', 
    question: 'Quels documents sont nécessaires pour louer une voiture ?',
    answer: 'Pour louer une voiture avec BNJ Luxe Cars, vous devez présenter une pièce d\'identité valide (CIN ou passeport), un permis de conduire en cours de validité et un moyen de paiement.'
  },
  {
    id: '3',
    question: 'Proposez-vous la livraison à l\'aéroport Mohammed V ?',
    answer: 'Oui, nous assurons la livraison et la récupération de votre voiture directement à l\'aéroport Mohammed V, 24h/24, afin de faciliter vos déplacements dès votre arrivée à Casablanca.'
  },
  {
    id: '4',
    question: 'Quels types de voitures proposez-vous en location ?',
    answer: 'BNJ Luxe Cars propose une large flotte : citadines économiques, berlines confortables, SUV & 4x4 pour vos aventures, ainsi que des voitures de luxe pour une expérience haut de gamme.'
  },
  {
    id: '5',
    question: 'Puis-je louer une voiture pour une courte durée (1 à 3 jours) ?',
    answer: 'Absolument. Notre service de location courte durée est idéal pour un week-end, un séjour touristique ou un déplacement professionnel à Casablanca et Rabat.'
  },
  {
    id: '6',
    question: 'Y a-t-il des frais cachés dans vos tarifs de location ?',
    answer: 'Non. Chez BNJ Luxe Cars, la transparence est essentielle : nos prix incluent l\'assurance de base, l\'assistance routière et l\'entretien. Aucun frais caché ne sera ajouté à votre facture.'
  }
];