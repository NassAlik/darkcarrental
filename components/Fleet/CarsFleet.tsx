
'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import CarCard from '@/components/ui/CarCard';
import { carData } from '@/data/CarData';

const CarsFleet = () => {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader
          smallText="Nos voitures"
          title="Explorez notre sélection de voitures à louer à Casablanca"
        />

        {/* Cars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {carData.map((car, index) => (
            <CarCard 
              key={car.id} 
              car={car} 
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarsFleet;