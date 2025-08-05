// data/FaqData.ts

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'Quels documents dois-je fournir pour louer une voiture ?',
    answer: 'Vous devez fournir un permis de conduire valide (depuis au moins 2 ans), une carte d\'identité ou un passeport, ainsi qu\'une carte bancaire au nom du conducteur. Une pré-autorisation sera également effectuée à la signature du contrat.'
  },
  {
    id: '2', 
    question: 'Quel est l\'âge minimum pour louer une voiture ?',
    answer: 'L\'âge minimum requis est de 21 ans avec un permis de conduire valide depuis au moins 2 ans. Pour certains véhicules haut de gamme, l\'âge minimum peut être porté à 25 ans.'
  },
  {
    id: '3',
    question: 'Puis-je payer avec une carte de débit ou en espèces ?',
    answer: 'Le paiement peut être effectué en espèces, par carte de débit ou de crédit. Cependant, une carte de crédit au nom du conducteur principal est obligatoire pour la caution et la pré-autorisation.'
  },
  {
    id: '4',
    question: 'Que se passe-t-il en cas d\'accident ou de panne ?',
    answer: 'En cas d\'accident, contactez immédiatement la police et notre service client 24h/24. Pour les pannes, notre assistance routière intervient rapidement. Tous nos véhicules sont assurés tous risques.'
  },
  {
    id: '5',
    question: 'Puis-je modifier ou annuler ma réservation ?',
    answer: 'Oui, vous pouvez modifier ou annuler votre réservation jusqu\'à 24h avant la prise en charge sans frais. Les modifications et annulations de dernière minute peuvent être soumises à des frais.'
  },
  {
    id: '6',
    question: 'Y a-t-il des frais cachés ?',
    answer: 'Non, tous nos tarifs sont transparents et incluent l\'assurance de base, la TVA et l\'assistance 24h/24. Les seuls frais supplémentaires sont les options que vous choisissez (GPS, siège bébé, conducteur supplémentaire, etc.).'
  }
];