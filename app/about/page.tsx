import AboutSection from '@/components/ui/AboutSection'; // Adjust path as needed
import FeaturesSection from '@/components/ui/AboutSectionFeatures'; // Adjust path as needed
import TabsSection from '@/components/ui/TabsSection'; 
import HeroSection from '@/components/ui/HeroSection'; // Adjust path as needed

export default function About() {
  const aboutFeatures = [
    {
      icon: "Smartphone" as const,
      title: "Réservation simplifiée",
      description: "Nous avons optimisé le processus de réservation pour vous offrir un service rapide, fluide et sécurisé"
    },
    {
      icon: "RotateCcw" as const,
      title: "Retrait et retour flexibles",
      description: "Récupérez et restituez votre voiture où et quand vous voulez : aéroport, hôtel ou domicile"
    }
  ];

  const leftFeatures = [
    {
      icon: "Car" as const,
      title: "Large choix de véhicules",
      description: "Profitez d\'une flotte variée : SUV spacieux, berlines élégantes, citadines économiques et modèles premium. Que ce soit pour vos déplacements professionnels, vos vacances ou un événement spécial, nous avons la voiture adaptée à chaque occasion."
    },
    {
      icon: "Headphones" as const,
      title: "Service client réactif et disponible",
      description: "Notre équipe vous accompagne 7j/7, avec une assistance rapide via WhatsApp, téléphone ou en agence. Nous faisons de votre satisfaction notre priorité pour une expérience sans tracas."
    }
  ];

  const rightFeatures = [
    {
      icon: "MapPin" as const,
      title: "Livraison flexible et pratique",
      description: "Recevez votre véhicule où vous le souhaitez : à domicile, à l\'hôtel ou directement à l\'aéroport. Nous couvrons Casablanca, Rabat, Marrakech et plusieurs autres grandes villes du Maroc pour plus de confort."
    },
    {
      icon: "Shield" as const,
      title: "Fiabilité et sécurité garanties",
      description: "Toutes nos voitures sont régulièrement contrôlées, entretenues et désinfectées. Vous pouvez ainsi profiter de chaque trajet en toute sécurité et sérénité."
    }
  ];

  const tabsData = [
    {
      id: "citadines",
      title: "Citadines",
      description: "Agiles et économiques, idéales pour vos trajets en ville.",
      features: [
        { text: "Faible consommation" },
        { text: "Faciles à garer" },
        { text: "Parfaites pour déplacements courts" }
      ],
      image: "/categories/category2.jpg",
      imageAlt: "Voiture citadine économique"
    },
    {
      id: "suv",
      title: "SUV",
      description: "Spacieux et polyvalents, parfaits pour familles et longues routes.",
      features: [
        { text: "Grand confort intérieur" },
        { text: "Coffre généreux" },
        { text: "Conduite surélevée sécurisante" }
      ],
      image: "/categories/category1.jpg", 
      imageAlt: "SUV familial spacieux"
    },
    {
      id: "luxe",
      title: "Véhicules de Luxe",
      description: "Alliez élégance, performance et confort haut de gamme.",
      features: [
        { text: "Design raffiné" },
        { text: "Équipements premium" },
        { text: "Service personnalisé" }
      ],
      image: "/categories/category4.jpg",
      imageAlt: "Véhicule de luxe premium"
    },
    {
      id: "berline",
      title: "Berlines Premium",
      description: "Confort et distinction pour vos voyages d\'affaires ou privés.",
      features: [
        { text: "Conduite fluide et stable" },
        { text: "Intérieur élégant et spacieux" },
        { text: "Idéales pour trajets longs" }
      ],
      image: "/categories/category3.jpg",
      imageAlt: "Véhicule berline premium"
    }
  ];

    return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      {/* Hero Section */}
      <HeroSection
        title="À propos de nous"
        backgroundImage="/about/about4.jpeg"
        imageAlt="À propos de Diamonds Blue Auto"
        breadcrumbs={[
          { label: "Accueil", href: "/" },
          { label: "À propos" }
        ]}
        showBackButton={true}
        backButtonText="Retour à l'accueil"
        backButtonHref="/"
      />

      {/* About Section */}
      <AboutSection
        smallText="À propos de nous"
        title="Votre partenaire de confiance pour la location de voiture à Casablanca"
        description="Basée à Casablanca, BNJ Luxe Cars est une agence spécialisée dans la location de voitures à Casablanca, Rabat et à l\'aéroport Mohammed V. Réputée pour ses tarifs compétitifs, son service client réactif et sa flotte moderne et variée, notre entreprise vous propose des SUV, citadines, berlines et voitures de luxe. Nous assurons également la livraison à domicile, à l\'hôtel ou directement à l\'aéroport, pour un confort maximal."
        features={aboutFeatures}
        buttonText="Nous Contacter"
        buttonLink="/contact"
        primaryImage="/about/about3.jpeg"
        secondaryImage="/about/about1.jpeg"
        primaryImageAlt="Diamonds Blue Auto Building"
        secondaryImageAlt="Customer Service Representative"
      />
      {/* Tabs Section */}
      <TabsSection
        smallText="Choisissez Votre Voiture"
        mainTitle="Découvrez nos véhicules adaptés à chaque besoin"
        tabs={tabsData}
      />
      

      {/* Features Section */}
      <FeaturesSection
        smallText="Pourquoi nous choisir"
        title="Une qualité et un service inégalés pour tous vos besoins"
        leftFeatures={leftFeatures}
        rightFeatures={rightFeatures}
        centerImage="/about/about3.jpeg"
        centerImageAlt="Volkswagen T-Roc in Casablanca"
      />

      
      {/* You can add more sections here */}
    </main>
  );
}