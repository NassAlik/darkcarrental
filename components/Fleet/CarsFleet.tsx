'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import CarCard from '@/components/ui/CarCard';
import { carData } from '@/data/CarData';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const CarsFleet = () => {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader
          smallText="Nos voitures disponibles"
          title="Location de voitures à Casablanca – Découvrez notre large sélection"
        />

        {/* Cars Swiper */}
        <div className="relative overflow-hidden">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            spaceBetween={32}
            // CHANGED THIS LINE: Make it responsive
            breakpoints={{
              // Mobile (default)
              0: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              // Small tablets
              640: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              // Medium tablets
              768: {
                slidesPerView: 3,
                spaceBetween: 28,
              },
              // Desktop
              1024: {
                slidesPerView: 4,
                spaceBetween: 32,
              },
            }}
            loop={true}
            loopAdditionalSlides={2}
            centeredSlides={false}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            className="cars-swiper"
          >
            {carData.map((car, index) => (
              <SwiperSlide key={car.id}>
                <CarCard 
                  car={car} 
                  index={index}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons - Centered with 50px gap */}
          <div className="flex justify-center items-center mt-8" style={{ gap: '50px' }}>
            {/* Previous Button */}
            <button 
              className="swiper-button-prev-custom w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous cars"
            >
              <svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M15 19l-7-7 7-7" 
                />
              </svg>
            </button>

            {/* Next Button */}
            <button 
              className="swiper-button-next-custom w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next cars"
            >
              <svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M9 5l7 7-7 7" 
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* Fix overflow and horizontal scroll issues */
        .cars-swiper {
          overflow: hidden;
          width: 100%;
        }

        .cars-swiper .swiper-wrapper {
          display: flex;
          align-items: stretch;
        }

        .cars-swiper .swiper-slide {
          height: auto;
          display: flex;
          align-items: stretch;
        }

        .cars-swiper .swiper-slide > * {
          width: 100%;
        }

        /* Prevent horizontal page scrolling */
        body {
          overflow-x: hidden;
        }

        /* Hide default Swiper navigation */
        .cars-swiper .swiper-button-next,
        .cars-swiper .swiper-button-prev {
          display: none;
        }

        /* Hide default pagination */
        .cars-swiper .swiper-pagination {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default CarsFleet;