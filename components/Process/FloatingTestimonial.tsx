'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Testimonial } from '@/data/HowItWorksData';

interface FloatingTestimonialProps {
  testimonial: Testimonial;
}

const FloatingTestimonial = ({ testimonial }: FloatingTestimonialProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      viewport={{ once: true }}
      className="absolute bottom-8 right-8 z-10"
    >
      <motion.div
        animate={{ 
          x: [-10, 10, -10],
          y: [-5, 5, -5]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="bg-blue-600 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-blue-500/20 max-w-sm"
      >
        {/* Top section with count */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-white font-bold text-2xl">
            + {testimonial.count}
          </div>
          <Plus className="w-6 h-6 text-white/80" />
        </div>

        {/* Main text */}
        <p className="text-white text-sm font-medium mb-4 leading-relaxed">
          Clients satisfaits à travers le Maroc
        </p>

        {/* Avatars row */}
        <div className="flex items-center space-x-2">
          <div className="flex -space-x-2">
            {testimonial.avatars.slice(0, 3).map((avatar, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                </div>
              </motion.div>
            ))}
            
            {/* Plus more indicator */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 1.1 }}
              viewport={{ once: true }}
              className="w-8 h-8 rounded-full bg-white/20 border-2 border-white flex items-center justify-center"
            >
              <Plus className="w-4 h-4 text-white" />
            </motion.div>
          </div>
        </div>

        {/* Subtle glow effect */}
        <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl -z-10 scale-110" />
      </motion.div>
    </motion.div>
  );
};

export default FloatingTestimonial;