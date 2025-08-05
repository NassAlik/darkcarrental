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
          title="Nos services de location de voiture à Casablanca"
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
              Diamonds Blue Auto propose des services de location de voiture flexibles et parfaitement 
              adaptés aux besoins de ses clients à Casablanca et Rabat. Que ce soit pour un court séjour 
              ou une longue durée, avec ou sans livraison à domicile ou à l aéroport, nous vous 
              garantissons une expérience simple, rapide et sans surprise. Réservez votre voiture en toute 
              confiance, au meilleur prix.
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