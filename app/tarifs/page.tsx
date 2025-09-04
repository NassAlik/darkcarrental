
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Check, 
  Phone,
  Car,
  ArrowUpRight,
  Users,
  Clock,
  Shield,
  Headphones,
  CreditCard,
  Truck,
  Star
} from 'lucide-react';
import PricingCalculator from '@/components/PricingCalculator';
import Testimonial from '@/components/Testimonials/Testimonial';
import TestimonialSection from '@/components/Testimonialsection/TestimonialSection';

export const metadata: Metadata = {
  title: 'Contact - BNJ Luxe Cars | Location de Voiture à Casablanca',
  description: 'Contactez BNJ Luxe Cars pour la location de voiture à Casablanca, Rabat, Mohammedia et aéroport Mohammed V. Réservation simplifiée via WhatsApp, service 24h/24.',
  keywords: 'contact BNJ Luxe Cars, location voiture Casablanca, service client, réservation WhatsApp, aéroport Mohammed V, Rabat, Mohammedia',
};

export default function Tarifs() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-96 md:h-[450px] lg:h-[500px] w-full rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/categories/category1.jpg" // Replace with your hero image
                alt="Nos Tarifs"
                fill
                className="object-cover object-center"
                priority
              />
              {/* Dark overlay for better text readability */}
              <div className="absolute inset-0 bg-black/40" />
            </div>
            
            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 text-white text-center">
              {/* Page Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                Tarifs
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
                <span className="text-blue-400 font-medium">
                  Tarifs
                </span>
              </nav>
            </div>
          </div>
        </div>
      </section>
      
      {/* Full Width Content Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="w-full space-y-16">
            {/* Tarif content section */}
              <section>
                {/*<PricingCalculator className="max-w-md mx-auto" />*/}
              </section>
    
            {/* Why Choose Us Section */}
            <div className="space-y-8 text-gray-300">
              <section>
                <div className="mb-12 text-center">
                  <p className="text-blue-400 text-sm font-medium mb-2">Nos avantages</p>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                    Pourquoi choisir nos services ?
                  </h2>
                  <p className="text-gray-400 max-w-2xl mx-auto">
                    Nous nous engageons à vous offrir une expérience de location exceptionnelle avec un service personnalisé.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Headphones className="w-6 h-6 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Support 24h/24</h3>
                    <p className="text-gray-400">Un service client disponible à tout moment pour répondre à vos questions et vous assister.</p>
                  </div>
                  
                  <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                    <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Shield className="w-6 h-6 text-green-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Annulation gratuite</h3>
                    <p className="text-gray-400">Annulez votre réservation gratuitement jusqu&apos;à 24h avant la prise en charge.</p>
                  </div>
                  
                  <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                    <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center mb-4">
                      <CreditCard className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Paiement flexible</h3>
                    <p className="text-gray-400">Plusieurs options de paiement disponibles pour votre confort et sécurité.</p>
                  </div>

                  <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                    <div className="w-12 h-12 bg-orange-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Truck className="w-6 h-6 text-orange-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Livraison gratuite</h3>
                    <p className="text-gray-400">Livraison et récupération gratuites à Casablanca et dans les environs.</p>
                  </div>

                  <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Car className="w-6 h-6 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Véhicules récents</h3>
                    <p className="text-gray-400">Flotte de véhicules récents, bien entretenus et régulièrement révisés.</p>
                  </div>

                  <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300">
                    <div className="w-12 h-12 bg-yellow-600/20 rounded-lg flex items-center justify-center mb-4">
                      <Star className="w-6 h-6 text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">Service premium</h3>
                    <p className="text-gray-400">Une expérience de location haut de gamme avec une attention aux détails.</p>
                  </div>
                </div>
              </section>

              {/* Additional Information */}
              <section className="mt-16">
                <h2 className="text-2xl font-bold text-white mb-6">Informations importantes</h2>
                <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">Conditions de location</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-blue-400 flex-shrink-0 mt-1" />
                          <span className="text-sm">Âge minimum : 21 ans</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-blue-400 flex-shrink-0 mt-1" />
                          <span className="text-sm">Permis de conduire valide requis</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-blue-400 flex-shrink-0 mt-1" />
                          <span className="text-sm">Caution remboursable à la fin de la location</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">Inclus dans nos tarifs</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-1" />
                          <span className="text-sm">Assurance responsabilité civile</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-1" />
                          <span className="text-sm">Assistance 24h/24</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-1" />
                          <span className="text-sm">Entretien et nettoyage</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            </div>
             {/* Contact Section */}
              <section className="py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                  <div className="bg-gray-900/30 border backdrop-blur-sm rounded-[3rem] p-8 sm:p-12 lg:p-16 border-gray-800/50 flex flex-col md:flex-row items-center gap-8">
                    {/* Left Content */}
                    <div className="md:w-1/2 text-center md:text-left">
                      <h2 className="text-3xl sm:text-4xl font-bold text-white">
                        Prêt à prendre la route ?
                      </h2>
                      <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                        Réservez votre voiture dès maintenant !
                      </h2>
                      <p className="mt-4 text-zinc-400 leading-relaxed">
                        Notre équipe est là pour vous accompagner. N&apos;hésitez pas à nous contacter à tout moment pour toute question ou assistance.
                      </p>

                      <Link href="/contact">
                        <button 
                          className="
                            mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer">
                          Nous Contacter
                          <ArrowUpRight size={20} strokeWidth={2.5} />
                        </button>
                      </Link>
                    </div>

                    {/* Right Content - Car Image */}
                    <div className="md:w-1/2 mt-8 md:mt-0">
                      <div className="relative">
                        <Image
                          src="/cars/hyunday1.png"
                          alt="Voiture Hyundai"
                          width={600}
                          height={400}
                          className="w-full h-auto drop-shadow-2xl"
                        />
                        
                        {/* Floating badge */}
                        <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                          Disponible maintenant
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section>
                <TestimonialSection />
              </section>

          </div>
        </div>
      </section>
    </main>
  );
}
