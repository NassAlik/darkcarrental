import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Check, Settings, Zap, Phone, Mail } from 'lucide-react';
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
      title: 'Voiture non trouvÃƒÂ©e',
    };
  }

  return {
    title: `${car.name} - Location Ãƒ  partir de ${car.price.amount}${car.price.currency}`,
    description: car.description || `Louez la ${car.name} Ãƒ  Casablanca. ${car.category} disponible Ãƒ  partir de ${car.price.amount}${car.price.currency} par ${car.price.period.toLowerCase()}.`,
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
        return <Settings className="w-5 h-5 text-blue-400" />;
      case 'transmission':
        return <Zap className="w-5 h-5 text-blue-400" />;
      default:
        return <Settings className="w-5 h-5 text-blue-400" />;
    }
  };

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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Car Image */}
            <div className="relative">
              <div className="relative h-96 lg:h-[500px] bg-gray-800/50 rounded-3xl overflow-hidden">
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
            </div>

            {/* Car Information */}
            <div className="flex flex-col justify-center">
              {/* Car Name and Price */}
              <div className="mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                  {car.name}
                </h1>
                
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-blue-400">
                    {car.price.amount} {car.price.currency}
                  </span>
                  <span className="text-gray-400 text-lg">
                    / {car.price.period}
                  </span>
                </div>

                {car.description && (
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {car.description}
                  </p>
                )}
              </div>

              {/* Specifications */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-6">SpÃƒÂ©cifications</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {car.specs.map((spec, index) => (
                    <div 
                      key={index}
                      className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700"
                    >
                      <div className="flex items-center space-x-3">
                        {getSpecIcon(spec.icon)}
                        <div>
                          <p className="text-gray-400 text-sm">{spec.label}</p>
                          <p className="text-white font-semibold">{spec.value}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              {car.features && car.features.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Ãƒâ€°quipements inclus</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {car.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <ReservationButton car={toReservationCar(car)} />
                <a
                  href={`tel:+212123456789`}
                  className="flex items-center justify-center border border-gray-600 hover:border-gray-500 text-white px-8 py-4 rounded-full font-semibold transition-colors duration-200"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Appeler maintenant
                </a>
                <a
                  href={`mailto:contact@example.com?subject=Demande de location - ${car.name}`}
                  className="flex items-center justify-center border border-gray-600 hover:border-gray-500 text-white px-8 py-4 rounded-full font-semibold transition-colors duration-200"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Demander un devis
                </a>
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