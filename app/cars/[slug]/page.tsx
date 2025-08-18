import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Check, 
  Settings, 
  Zap, 
  Phone, 
  Mail,
  Car,
  Users,
  Briefcase,
  Snowflake,
  DoorOpen,
  Calendar,
  Shield,
  Headphones,
  CreditCard,
  Truck,
  MessageCircle 
} from 'lucide-react';
import { getCarBySlug, getAllCarSlugs, carData } from '@/data/CarData';
import ReservationButton from '@/components/ReservationButton';
import { toReservationCar } from '@/types/car';

// Generate static params for all cars
export async function generateStaticParams() {
  const slugs = getAllCarSlugs();
  
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

// Updated interface for Next.js 15
interface CarDetailPageProps {
  params: Promise<{ slug: string }>;
}

// Generate metadata for each car page - Fixed parameter type
export async function generateMetadata({ 
  params 
}: CarDetailPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const car = getCarBySlug(resolvedParams.slug);
  
  if (!car) {
    return {
      title: 'Voiture non trouvée',
    };
  }

  return {
    title: `${car.name} - Location à partir de ${car.price.amount}${car.price.currency}`,
    description: car.description || `Louez la ${car.name} à Casablanca. ${car.category} disponible à partir de ${car.price.amount}${car.price.currency} par ${car.price.period.toLowerCase()}.`,
    keywords: `${car.name}, location voiture, ${car.category}, Casablanca, ${car.specs.map(spec => spec.value).join(', ')}`,
    openGraph: {
      title: `${car.name} - Location voiture Casablanca`,
      description: car.description,
      images: [car.image],
    },
  };
}

export default async function CarDetailPage({ params }: CarDetailPageProps) {
  const resolvedParams = await params;
  const car = getCarBySlug(resolvedParams.slug);

  // If car not found, show 404
  if (!car) {
    notFound();
  }

  const getSpecIcon = (iconType: string) => {
    switch (iconType) {
      case 'engine':
      case 'moteur':
        return <Settings className="w-5 h-5 text-blue-400" />;
      case 'transmission':
      case 'boite':
        return <Zap className="w-5 h-5 text-blue-400" />;
      case 'model':
      case 'modele':
        return <Car className="w-5 h-5 text-blue-400" />;
      case 'doors':
      case 'portes':
        return <DoorOpen className="w-5 h-5 text-blue-400" />;
      case 'passengers':
      case 'passagers':
        return <Users className="w-5 h-5 text-blue-400" />;
      case 'baggage':
      case 'baggages':
        return <Briefcase className="w-5 h-5 text-blue-400" />;
      case 'climatization':
      case 'climatisation':
        return <Snowflake className="w-5 h-5 text-cyan-400" />;
      case 'year':
      case 'annee':
        return <Calendar className="w-5 h-5 text-blue-400" />;
      default:
        return <Settings className="w-5 h-5 text-blue-400" />;
    }
  };

  const getServiceIcon = (iconType: string) => {
    switch (iconType) {
      case 'support':
        return <Headphones className="w-5 h-5 text-blue-400" />;
      case 'cancel':
        return <Shield className="w-5 h-5 text-green-400" />;
      case 'payment':
        return <CreditCard className="w-5 h-5 text-purple-400" />;
      case 'delivery':
        return <Truck className="w-5 h-5 text-orange-400" />;
      default:
        return <Check className="w-5 h-5 text-blue-400" />;
    }
  };

  // Create enhanced specifications from generalInfo
  const enhancedSpecs = [
    // Keep existing specs from car.specs (engine and transmission)
    ...car.specs,
    // Add new specifications from generalInfo
    {
      icon: 'model',
      label: 'Modèle',
      value: car.generalInfo.model
    },
    {
      icon: 'portes',
      label: 'Portes',
      value: car.generalInfo.doors
    },
    {
      icon: 'passagers',
      label: 'Passagers',
      value: car.generalInfo.passengers
    },
    {
      icon: 'baggages',
      label: 'Bagages',
      value: car.generalInfo.baggage
    },
    {
      icon: 'climatisation',
      label: 'Climatisation',
      value: car.generalInfo.airConditioning
    }
  ];

  // Get related cars (same category, excluding current car)
  const relatedCars = carData
    .filter(c => c.category === car.category && c.id !== car.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-96 md:h-[450px] lg:h-[500px] w-full rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={car.image}
                alt={car.name}
                fill
                className="object-cover object-center"
                priority
              />
              {/* Dark overlay for better text readability */}
              <div className="absolute inset-0 bg-black/40" />
            </div>
            
            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 text-white text-center">
              {/* Car Name */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                {car.name}
              </h1>
              
              {/* Breadcrumb */}
              <nav className="flex items-center space-x-2 text-sm md:text-base opacity-90">
                <Link 
                  href="/"
                  className="hover:text-blue-300 transition-colors duration-200"
                >
                  Accueil
                </Link>
                <span className="mx-2 text-white/70">/</span>
                <Link 
                  href="/cars"
                  className="hover:text-blue-300 transition-colors duration-200"
                >
                  Voitures
                </Link>
                <span className="mx-2 text-white/70">/</span>
                <span className="text-blue-400 font-medium">
                  {car.name}
                </span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="relative px-4 sm:px-6 lg:px-8 pt-8 pb-8">
        <div className="max-w-7xl mx-auto">
          <Link 
            href="/cars"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors duration-200 mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux voitures
          </Link>
        </div>
      </div>
      
      <section className="relative px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-12 lg:gap-16">

            {/* Car Information Card */}
            <div className="max-w-md mx-auto lg:mx-0 lg:sticky lg:top-20 h-fit">
              <div className="bg-gray-900/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 shadow-2xl">
                {/* Price Header */}
                <div className="mb-8">
                  <p className="text-gray-400 text-sm mb-2">À partir de</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-white">
                      {car.price.amount}
                    </span>
                    <span className="text-white text-xl font-medium">
                      {car.price.currency}
                    </span>
                    <span className="text-gray-400 text-lg">
                      / {car.price.period}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-8"></div>

                {/* Enhanced Specifications Grid */}
                <div className="space-y-4 mb-8">
                  {enhancedSpecs.map((spec, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between py-3"
                    >
                      <div className="flex items-center space-x-3">
                        {getSpecIcon(spec.icon)}
                        <span className="text-gray-300 font-medium">{spec.label}</span>
                      </div>
                      <span className="text-white font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <ReservationButton car={toReservationCar(car)} />  
                  <div className="text-center pt-2">
                    <span className="text-xs text-gray-500">OU</span>
                  </div>
                  
                  <a
                    href={`https://wa.me/212123456789?text=Bonjour, je suis intéressé par la location de ${car.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center bg-green-600/20 hover:bg-green-600/30 text-green-400 px-4 py-3 rounded-2xl text-sm font-medium transition-colors duration-200 border border-green-600/30"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    WhatsApp
                  </a>
                  
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="relative">
              {/* Car Image */}
              <div className="relative h-96 lg:h-[500px] bg-gray-800/50 rounded-3xl overflow-hidden mb-12">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-contain"
                  priority
                />
                
                {/* Category Badge */}
                <div className="absolute top-6 left-6">
                  <span className="bg-black/70 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-full font-medium">
                    {car.category}
                  </span>
                </div>
              </div>

              {/* Informations générales Section */}
              <div className="space-y-8 text-gray-300 mb-12">
                <section>
                  <div className="mb-6">
                    <p className="text-blue-400 text-sm font-medium mb-2">Informations générales</p>
                    <h2 className="text-3xl font-bold text-white">
                      Location {car.name} Casablanca - Berline premium & élégante
                    </h2>
                  </div>
                  
                  <div className="space-y-4">
                    <p>
                      Louez une <strong>{car.name} à Casablanca</strong> avec BNJ Luxe Cars et profitez d&apos;une{' '}
                      <strong>berline premium</strong> à la fois sportive, élégante et confortable. Que ce soit pour un usage 
                      professionnel ou personnel, c&apos;est le véhicule idéal pour rouler avec style dans les rues de Casablanca 
                      ou en direction de Rabat ou l&apos;Aéroport Mohamed V.
                    </p>
                    
                    <p>
                      La {car.name} séduit par son design moderne, ses courbes dynamiques et ses équipements haut de gamme. 
                      À bord, vous bénéficiez d&apos;un intérieur tout cuir, d&apos;un système multimédia intelligent, de radars de recul 
                      et d&apos;un confort de conduite optimal. Tout est pensé pour offrir une expérience de location premium.
                    </p>

                    <p>
                      Disponible en version tout option, elle convient aussi bien aux rendez-vous professionnels qu&apos;aux escapades du week-end. 
                      Chez <strong>BNJ Luxe Cars</strong>, vous profitez d&apos;un tarif compétitif, d&apos;un service flexible, et d&apos;une livraison 
                      possible à Casablanca, Rabat ou à l&apos;Aéroport Mohamed V.
                    </p>

                    {/* Service Features */}
                    <div className="grid grid-cols-1 gap-3 mt-8">
                      {car.serviceFeatures.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-1">
                            {getServiceIcon(feature.icon)}
                          </div>
                          <div>
                            <h4 className="text-white font-medium">{feature.label}</h4>
                            <p className="text-gray-400 text-sm">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="mt-8">
                      <strong>Réservez dès maintenant votre {car.name} à Casablanca</strong> avec BNJ Luxe Cars et bénéficiez du 
                      meilleur service de location premium au prix le plus avantageux.
                    </p>
                  </div>
                </section>
              </div>

              {/* Équipements Section */}
              <div className="space-y-8 text-gray-300">
                <section>
                  <div className="mb-6">
                    <p className="text-blue-400 text-sm font-medium mb-2">Équipements</p>
                    <h2 className="text-3xl font-bold text-white">
                      Véhicule tout option - confort et technologies embarquées
                    </h2>
                  </div>
                  
                  <p className="mb-8">
                    Louez la <strong>{car.name} tout équipée</strong> chez BNJ Luxe Cars et profitez d&apos;un{' '}
                    <strong>niveau de confort exceptionnel et de technologies avancées</strong>, pensées pour vos déplacements 
                    professionnels, privés ou événementiels à Casablanca et dans les grandes villes du Maroc.
                  </p>

                  {/* Equipment Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Interior */}
                    {car.equipment.interior.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Intérieur</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {car.equipment.interior.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-blue-400 flex-shrink-0" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Technology */}
                    {car.equipment.technology.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Technologie</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {car.equipment.technology.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-blue-400 flex-shrink-0" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Safety */}
                    {car.equipment.safety.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Sécurité</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {car.equipment.safety.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-blue-400 flex-shrink-0" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Comfort */}
                    {car.equipment.comfort.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Confort</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {car.equipment.comfort.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-blue-400 flex-shrink-0" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Why Choose This Car */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">Pourquoi choisir cette voiture ?</h2>
                  <p>
                    En louant la <strong>{car.name}</strong>, vous bénéficiez d&apos;une expérience de conduite agréable et sécurisée.  
                    Ses avantages incluent :
                  </p>
                  <ul className="list-disc list-inside space-y-2 mt-2">
                    <li>Un prix compétitif à partir de {car.price.amount}{car.price.currency} par {car.price.period.toLowerCase()}</li>
                    <li>Un design moderne et élégant qui attire tous les regards</li>
                    <li>Un espace intérieur généreux et confortable</li>
                    <li>Un service client disponible 24/7 pour répondre à vos besoins</li>
                    <li>Livraison gratuite à Casablanca et ses environs</li>
                  </ul>
                </section>

                {/* SEO Keywords */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4">Location {car.name} à Casablanca</h2>
                  <p>
                    Réservez dès aujourd&apos;hui la <strong>{car.name}</strong> pour vos déplacements à Casablanca et ses environs.  
                    Que vous recherchiez une <em>location de voiture économique</em>, un véhicule pour vos voyages d&apos;affaires 
                    ou une voiture confortable pour vos vacances, notre service vous garantit une expérience fiable et accessible 
                    avec <strong>BNJ Luxe Cars</strong>.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Cars */}
      {relatedCars.length > 0 && (
        <section className="relative px-4 sm:px-6 lg:px-8 py-16 border-t border-gray-800">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-12 text-center">
              Voitures similaires
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedCars.map((relatedCar, index) => (
                <div
                  key={relatedCar.id}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300 group"
                >
                  <Link href={`/cars/${relatedCar.slug}`} className="block">
                    <div className="relative h-48 overflow-hidden bg-gray-800/50">
                      <Image
                        src={relatedCar.image}
                        alt={relatedCar.name}
                        fill
                        className="object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                        {relatedCar.name}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4">{relatedCar.category}</p>
                      <p className="text-2xl font-bold text-white">
                        {relatedCar.price.amount} {relatedCar.price.currency}
                        <span className="text-sm font-normal text-gray-400 ml-1">
                          / {relatedCar.price.period}
                        </span>
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}