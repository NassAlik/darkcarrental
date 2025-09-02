'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import ServiceCard from './ServiceCard';
import { servicesData } from '@/data/ServicesData';

const ServicesSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-black">
      <div className="max-w-none mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        
        {/* Services Container with Rounded Edges */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-gray-900/30 backdrop-blur-sm rounded-[3rem] p-8 sm:p-12 lg:p-16 border border-gray-800/50"
        >
          {/* Section Header */}
        <SectionHeader
          smallText="Nos Services"
          title="Services de location de voiture à Casablanca et Rabat"
        />

          {/* Description Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-12 lg:mb-16"
          >
            <p className="text-gray-300 text-lg sm:text-xl leading-relaxed max-w-4xl mx-auto">
              Avec BNJ Luxe Cars, profitez d&apos;une offre complète de location de voiture à Casablanca, Rabat et à l&apos;aéroport Mohammed V. 
              Que vous recherchiez une solution pour une journée, un week-end ou une longue durée, nous adaptons nos services à vos besoins. 
              Livraison à domicile ou directement à l&apos;aéroport, réservation rapide par WhatsApp et véhicules 
              modernes garantissent une expérience de conduite fluide, pratique et au meilleur prix.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {servicesData.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;