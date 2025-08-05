'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  smallText?: string;
  title: string;
  className?: string;
}

const SectionHeader = ({ smallText, title, className = "" }: SectionHeaderProps) => {
  return (
    <div className={`text-center mb-12 sm:mb-16 ${className}`}>
      {smallText && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-blue-400 text-sm sm:text-base font-medium mb-4 tracking-wide uppercase"
        >
          {smallText}
        </motion.p>
      )}
      
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-4xl mx-auto"
      >
        {title}
      </motion.h2>
    </div>
  );
};

export default SectionHeader;