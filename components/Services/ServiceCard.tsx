'use client';

import { motion } from 'framer-motion';
import { CalendarClock, CalendarDays, Truck } from 'lucide-react';
import { Service } from '@/data/ServicesData';

interface ServiceCardProps {
  service: Service;
  index?: number;
}

const ServiceCard = ({ service, index = 0 }: ServiceCardProps) => {
  const getIcon = (iconType: string) => {
    const iconProps = { className: "w-12 h-12 mb-6 relative z-10 transition-colors duration-500" };
    
    switch (iconType) {
      case 'calendar-clock':
        return <CalendarClock {...iconProps} />;
      case 'calendar-days':
        return <CalendarDays {...iconProps} />;
      case 'truck':
        return <Truck {...iconProps} />;
      default:
        return <CalendarClock {...iconProps} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-3xl bg-gray-900/50 border border-gray-800 p-8 hover:border-gray-700 transition-all duration-500"
    >
      {/* Hover Background Effect - Fills from bottom */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-t ${service.hoverColor} opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out`}
        initial={{ y: '100%' }}
        whileHover={{ y: '0%' }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="text-gray-400 group-hover:text-white transition-colors duration-500">
          {getIcon(service.icon)}
        </div>

        {/* Title */}
        <motion.h3 
          className="text-xl font-bold text-white mb-4 group-hover:text-white transition-colors duration-500"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
          viewport={{ once: true }}
        >
          {service.title}
        </motion.h3>

        {/* Description */}
        <motion.p 
          className="text-gray-400 leading-relaxed group-hover:text-white/90 transition-colors duration-500"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
          viewport={{ once: true }}
        >
          {service.description}
        </motion.p>
      </div>

      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-500" />
    </motion.div>
  );
};

export default ServiceCard;