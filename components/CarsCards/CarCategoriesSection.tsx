'use client';

import { motion } from 'framer-motion';
import CarCategoryCard from './CarCategoryCard';
import { carCategoryCards } from '@/data/CarCategoryData';
import SectionHeader from '@/components/ui/SectionHeader';

const CarCategoriesSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-black">
      <div className="max-w-none mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Section Header */}
                  <SectionHeader
                    smallText="Notre flotte de véhicules"
                    title=" Découvrez notre gamme complète de véhicules adaptés à tous vos besoins"
                  />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {carCategoryCards.map((card, index) => (
            <CarCategoryCard
              key={card.id}
              card={card}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarCategoriesSection;