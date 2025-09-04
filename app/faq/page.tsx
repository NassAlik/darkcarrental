import FaqPage from '@/components/FaqPage';

const categories = [
  {
    id: 'general',
    title: 'Informations générales',
    items: [
      {
        id: '1',
        question: 'Quels services propose BNJ Luxe Cars ?',
        answer:
          'BNJ Luxe Cars propose la location de voitures de luxe et de confort avec livraison et restitution dans différents aéroports du Maroc.',
      },
      {
        id: '2',
        question: 'Dans quels aéroports livrez-vous les véhicules ?',
        answer:
          'Nous livrons dans les principaux aéroports marocains, notamment Casablanca, Marrakech, Rabat, Tanger, Agadir et Fès.',
      },
      {
        id: '3',
        question: 'Puis-je restituer le véhicule dans un autre aéroport que celui de départ ?',
        answer:
          'Oui, vous pouvez restituer la voiture dans un aéroport différent, sous réserve de disponibilité et de frais supplémentaires éventuels.',
      },
    ],
  },
  {
    id: 'reservation',
    title: 'Réservation et disponibilité',
    items: [
      {
        id: '4',
        question: 'Comment puis-je réserver un véhicule ?',
        answer:
          'Vous pouvez réserver en ligne via notre site web, par téléphone ou par e-mail. Une confirmation vous sera envoyée rapidement.',
      },
      {
        id: '5',
        question: 'Combien de temps à l’avance dois-je réserver ?',
        answer:
          'Nous vous conseillons de réserver le plus tôt possible, surtout en haute saison, afin de garantir la disponibilité du véhicule souhaité.',
      },
      {
        id: '6',
        question: 'Puis-je modifier ou annuler ma réservation ?',
        answer:
          'Oui, il est possible de modifier ou d’annuler une réservation. Les conditions varient selon le délai et le type de réservation.',
      },
    ],
  },
  {
    id: 'tarifs',
    title: 'Tarifs et paiement',
    items: [
      {
        id: '7',
        question: 'Quels modes de paiement acceptez-vous ?',
        answer:
          'Nous acceptons les paiements par carte bancaire, virement bancaire et espèces selon les conditions du contrat.',
      },
      {
        id: '8',
        question: 'Les tarifs incluent-ils l’assurance ?',
        answer:
          'Oui, nos tarifs incluent une assurance de base. Des options d’assurance complémentaire sont disponibles pour une couverture maximale.',
      },
      {
        id: '9',
        question: 'Y a-t-il une caution à prévoir ?',
        answer:
          'Oui, une caution est demandée lors de la remise du véhicule. Elle est restituée à la fin de la location si aucune anomalie n’est constatée.',
      },
    ],
  },
  {
    id: 'vehicules',
    title: 'Informations sur les véhicules',
    items: [
      {
        id: '10',
        question: 'Quels types de véhicules proposez-vous ?',
        answer:
          'Nous proposons une large gamme de voitures : citadines, berlines, SUV, et véhicules de luxe adaptés à vos besoins.',
      },
      {
        id: '11',
        question: 'Vos véhicules sont-ils récents et bien entretenus ?',
        answer:
          'Oui, notre flotte est régulièrement renouvelée et entretenue afin de garantir confort, sécurité et fiabilité.',
      },
      {
        id: '12',
        question: 'Le kilométrage est-il limité ?',
        answer:
          'Nos offres incluent un kilométrage défini. Des options de kilométrage illimité peuvent être proposées sur demande.',
      },
    ],
  },
];

export default function FAQ() {
  return (
    <FaqPage
      pageTitle="FAQ"
      heroImage="/categories/category1.jpg"
      breadcrumbLabel="FAQ"
      categories={categories}
    />
  );
}
