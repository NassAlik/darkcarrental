'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CarCategoryCard as CarCategoryCardType } from '@/data/CarCategoryData';

interface CarCategoryCardProps {
  card: CarCategoryCardType;
  index?: number;
}

const CarCategoryCard = ({ card, index = 0 }: CarCategoryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link href={card.href}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative h-96 sm:h-[28rem] lg:h-[32rem] rounded-3xl overflow-hidden cursor-pointer"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={card.image}
              alt={card.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t ${card.gradient} to-black/60 from-black/20`} />

          {/* Content */}
          <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between">
            {/* Top Content */}
            <div className="space-y-2">
              <motion.h3 
                className="text-2xl sm:text-3xl font-bold text-white leading-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                viewport={{ once: true }}
              >
                {card.title}
              </motion.h3>
              <motion.p 
                className="text-white/90 text-sm sm:text-base max-w-xs leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
              >
                {card.description}
              </motion.p>
            </div>

            {/* Bottom Right Icon */}
            <div className="flex justify-end">
              <motion.div
                className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full p-3 sm:p-4"
                whileHover={{ 
                  scale: 1.1,
                  backgroundColor: "rgba(255, 255, 255, 0.3)" 
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <motion.div
                  initial={{ rotate: 45 }}
                  whileHover={{ rotate: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Subtle Border on Hover */}
          <motion.div
            className="absolute inset-0 rounded-3xl border-2 border-transparent"
            whileHover={{ borderColor: "rgba(255, 255, 255, 0.2)" }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </Link>
    </motion.div>
  );
};

export default CarCategoryCard;