'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-8 sm:pb-12">
      {/* Video Container with Rounded Edges */}
      <div className="relative w-full max-w-none mx-auto" style={{ width: '100%' }}>
        <div className="relative h-[85vh] sm:h-[90vh] lg:h-[95vh] rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl">
          {/* Video Background */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="/hero-poster.jpg" // Optional: Add a poster image
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            {/* Fallback for browsers that don't support video */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-black" />
          </video>

          {/* Dark Overlay for Better Text Readability */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Content Overlay */}
          <div className="relative z-10 flex items-center justify-center h-full px-4">
            <div className="text-center text-white max-w-4xl mx-auto">
              {/* Small Text */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-blue-400 text-xs sm:text-sm font-medium mb-3 tracking-wide uppercase"
              >
                Bienvenue chez BNJ Luxe Car
              </motion.p>

              {/* Big Title */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 leading-tight"
              >
                Location de voiture à Casablanca -{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                  Réservez facilement
                </span>{' '}
                dès aujourd&apos;hui
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-gray-200 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed"
              >
                Découvrez le confort et la liberté avec BNJ Luxe Cars, votre partenaire de confiance pour 
                la location de voiture à Casablanca, Rabat, Mohammedia et à l&apos;aéroport Mohammed V. 
                Que ce soit pour une courte escapade, un séjour prolongé ou vos déplacements professionnels, 
                nous mettons à votre disposition une large gamme de véhicules modernes, climatisés et parfaitement 
                entretenus. Profitez de tarifs compétitifs, 
                d&apos;un service rapide et d&apos;une réservation simplifiée via WhatsApp.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
              >
                {/* Primary CTA - Réserver Maintenant */}
                <Link href="/cars">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full flex items-center space-x-2 sm:space-x-3 transition-all duration-200 font-semibold text-sm sm:text-base group shadow-lg hover:shadow-xl"
                  >
                    <span>Réserver Maintenant</span>
                    <motion.div
                      className="w-6 h-6 sm:w-8 sm:h-8 bg-white/20 rounded-full flex items-center justify-center"
                      initial={{ rotate: -45 }}
                      whileHover={{ rotate: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </motion.div>
                  </motion.button>
                </Link>

                {/* Secondary CTA - Contactez-Nous */}
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/30 hover:border-white/50 px-6 sm:px-8 py-3 sm:py-4 rounded-full flex items-center space-x-2 sm:space-x-3 transition-all duration-200 font-semibold text-sm sm:text-base group shadow-lg hover:shadow-xl"
                  >
                    <span>Contactez-Nous</span>
                    <motion.div
                      className="w-6 h-6 sm:w-8 sm:h-8 bg-white/20 rounded-full flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </motion.div>
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <a 
          href="https://wa.me/212665036561" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <svg 
              className="w-8 h-8 text-white" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.886 3.75"/>
            </svg>
          </motion.button>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;