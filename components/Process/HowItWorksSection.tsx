'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionHeader from '@/components/ui/SectionHeader';
import FAQAccordion from './FAQAccordion';
import FloatingTestimonial from './FloatingTestimonial';
import { faqSteps, testimonialData } from '@/data/HowItWorksData';

const HowItWorksSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-black overflow-hidden">
      <div className="max-w-none mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header */}
        <SectionHeader
          smallText="Comment ça marche"
          title="Comment louer une voiture avec Diamonds Blue Auto ?"
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - FAQ Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                Réservez en 3 étapes : choisissez votre voiture, validez votre réservation sur 
                WhatsApp, puis recevez votre véhicule à l endroit convenu (domicile, aéroport ou 
                agence). Aucun paiement en ligne requis. Support disponible 7j/7.
              </p>
            </motion.div>

            {/* FAQ Accordion */}
            <FAQAccordion steps={faqSteps} />
          </motion.div>

          {/* Right Side - Image with Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Morphed Image Container */}
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background Blob Shape */}
              <motion.div
                animate={{ 
                  borderRadius: [
                    "60% 40% 30% 70% / 60% 30% 70% 40%",
                    "30% 60% 70% 40% / 50% 60% 30% 60%",
                    "60% 40% 30% 70% / 60% 30% 70% 40%"
                  ]
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm"
              />

              {/* Main Image */}
              <motion.div
                animate={{ 
                  borderRadius: [
                    "60% 40% 30% 70% / 60% 30% 70% 40%",
                    "30% 60% 70% 40% / 50% 60% 30% 60%", 
                    "60% 40% 30% 70% / 60% 30% 70% 40%"
                  ]
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative overflow-hidden w-full h-full"
              >
                <Image
                  src="/categories/category1.jpg"
                  alt="Hassan II Mosque, Casablanca"
                  fill
                  className="object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </motion.div>

              {/* Floating Testimonial Card */}
              <FloatingTestimonial testimonial={testimonialData} />
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -top-4 -right-4 w-24 h-24 border border-blue-500/30 rounded-full"
            />
            
            <motion.div
              animate={{ 
                rotate: [360, 0],
                scale: [1, 0.9, 1]
              }}
              transition={{ 
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -bottom-8 -left-8 w-32 h-32 border border-purple-500/20 rounded-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;