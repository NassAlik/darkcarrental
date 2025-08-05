'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Settings, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Car } from '@/data/CarData';

interface CarCardProps {
  car: Car;
  index?: number;
}

const CarCard = ({ car, index = 0 }: CarCardProps) => {
  const getSpecIcon = (iconType: string) => {
    switch (iconType) {
      case 'engine':
        return <Settings className="w-4 h-4 text-gray-400" />;
      case 'transmission':
        return <Zap className="w-4 h-4 text-gray-400" />;
      default:
        return <Settings className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all duration-300 group"
    >
      {/* Car Image */}
      <Link href={`/cars/${car.slug}`} className="block">
        <div className="relative h-48 sm:h-56 overflow-hidden bg-gray-800/50">
          <Image
            src={car.image}
            alt={car.name}
            fill
            className="object-contain group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-black/70 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium">
              {car.category}
            </span>
          </div>
        </div>
      </Link>

      {/* Card Content */}
      <div className="p-6">
        {/* Car Name */}
        <Link href={`/cars/${car.slug}`}>
          <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300 cursor-pointer">
            {car.name}
          </h3>
        </Link>

        {/* Specifications */}
        <div className="space-y-3 mb-6">
          {car.specs.map((spec, specIndex) => (
            <div key={specIndex} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {getSpecIcon(spec.icon)}
                <span className="text-gray-400 text-sm">{spec.label}</span>
              </div>
              <span className="text-white text-sm font-medium">{spec.value}</span>
            </div>
          ))}
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm mb-1">À partir de</p>
            <p className="text-2xl font-bold text-white">
              {car.price.amount} {car.price.currency}{' '}
              <span className="text-sm font-normal text-gray-400">/ {car.price.period}</span>
            </p>
          </div>

          <Link href={`/cars/${car.slug}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition-all duration-200 group/btn cursor-pointer"
            >
              <motion.div
                className="flex items-center justify-center"
                initial={{ rotate: -45 }}
                whileHover={{ rotate: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;