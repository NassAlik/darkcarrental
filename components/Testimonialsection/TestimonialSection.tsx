'use client';

import { motion } from 'framer-motion';
import TestimonialCard from './TestimonialSectionCard';
import { testimonialData } from '@/data/TestimonialData';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const TestimonialSection = () => {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Container */}
        <div className="mt-16 bg-gray-900/30 backdrop-blur-sm rounded-[3rem] p-8 sm:p-12 lg:p-16 border border-gray-800/50 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
          
          <div className="relative z-10">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-blue-500 font-semibold text-sm uppercase tracking-wider mb-4">
                Avis de nos clients
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                Découvrez les avis vérifiés de
              </h2>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                nos clients satisfaits
              </h2>
            </motion.div>

            {/* Testimonials Swiper */}
            <div className="relative overflow-hidden mb-8">
              <Swiper
                modules={[Navigation, A11y]}
                spaceBetween={24}
                loop={true}
                loopAdditionalSlides={2}
                centeredSlides={false}
                navigation={{
                  nextEl: '.swiper-button-next-testimonials',
                  prevEl: '.swiper-button-prev-testimonials',
                }}
                breakpoints={{
                  // Mobile: 1 slide
                  320: {
                    slidesPerView: 1,
                    spaceBetween: 16,
                  },
                  // Small tablet: 2 slides
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                  },
                  // Large tablet and desktop: 3 slides
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 24,
                  },
                }}
                className="testimonials-swiper"
              >
                {testimonialData.map((testimonial, index) => (
                  <SwiperSlide key={testimonial.id}>
                    <TestimonialCard
                      testimonial={testimonial}
                      index={index}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Navigation Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex justify-center items-center mt-12"
              style={{ gap: '50px' }}
            >
              <button
                className="swiper-button-prev-testimonials w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Previous testimonials"
              >
                <svg 
                  className="w-6 h-6" 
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
              
              <button
                className="swiper-button-next-testimonials w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Next testimonials"
              >
                <svg 
                  className="w-6 h-6" 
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
            </motion.div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        /* Testimonials Swiper Styles */
        .testimonials-swiper {
          overflow: hidden;
          width: 100%;
        }

        .testimonials-swiper .swiper-wrapper {
          display: flex;
          align-items: stretch;
        }

        .testimonials-swiper .swiper-slide {
          height: auto;
          display: flex;
          align-items: stretch;
        }

        .testimonials-swiper .swiper-slide > * {
          width: 100%;
        }

        /* Hide default Swiper navigation */
        .testimonials-swiper .swiper-button-next,
        .testimonials-swiper .swiper-button-prev {
          display: none;
        }

        /* Hide default pagination */
        .testimonials-swiper .swiper-pagination {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default TestimonialSection;