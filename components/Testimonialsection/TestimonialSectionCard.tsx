import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Image from 'next/image';
import { TestimonialItem } from '@/data/TestimonialData';

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  index: number;
}

const TestimonialSectionCard = ({ testimonial, index }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: '0 20px 40px rgba(59, 130, 246, 0.15)'
      }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-blue-500/30 transition-all duration-300 group h-full flex flex-col"
    >
      {/* Rating Stars */}
      <div className="flex items-center mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star
            key={i}
            className="w-5 h-5 text-blue-500 fill-current"
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="text-gray-300 leading-relaxed mb-6 flex-grow">
        {testimonial.review}
      </p>

      {/* User Info */}
      <div className="flex items-center space-x-3">
        <div className="relative">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover"
          />
          {/* Blue glow effect on hover */}
          <div className="absolute inset-0 rounded-full bg-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div>
          <h4 className="text-white font-semibold group-hover:text-blue-400 transition-colors duration-300">
            {testimonial.name}
          </h4>
          <p className="text-gray-400 text-sm">
            {testimonial.title}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialSectionCard;