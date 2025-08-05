'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import SectionHeader from '@/components/ui/SectionHeader';
import { faqData, FAQItem } from '@/data/FaqData';

const Faq = () => {
  const [openItem, setOpenItem] = useState<string>('1'); // First item open by default

  const toggleItem = (itemId: string) => {
    setOpenItem(openItem === itemId ? '' : itemId);
  };

  return (
    <section className="py-16 sm:py-24 bg-black overflow-hidden">
      <div className="max-w-none mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Main Container with Rounded Background */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-900/40 backdrop-blur-sm rounded-[3rem] p-8 sm:p-12 lg:p-16 border border-gray-800/50 relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Side - Car Image with Geometric Shapes */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Background Geometric Shapes */}
              <div className="relative aspect-square max-w-2xl mx-auto">
                {/* Triangle Shape */}
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 0.95, 1]
                  }}
                  transition={{ 
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-500/20 to-blue-600/30 rounded-3xl transform rotate-12 backdrop-blur-sm"
                  style={{
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'
                  }}
                />

                {/* Rectangle Shape */}
                <motion.div
                  animate={{ 
                    rotate: [0, -3, 3, 0],
                    scale: [1, 0.98, 1.02, 1]
                  }}
                  transition={{ 
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute bottom-0 right-0 w-80 h-64 bg-gradient-to-tr from-purple-500/20 to-blue-500/30 rounded-3xl transform -rotate-12 backdrop-blur-sm"
                />

                {/* Car Image */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="relative z-10 flex items-center justify-center h-full"
                >
                  <div className="relative w-full max-w-lg">
                    <Image
                      src="/images/mercedes-car.png"
                      alt="Mercedes Car"
                      width={600}
                      height={400}
                      className="w-full h-auto object-contain filter drop-shadow-2xl"
                    />
                    
                    {/* Car Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-transparent to-purple-500/20 blur-3xl scale-110 -z-10" />
                  </div>
                </motion.div>

                {/* Floating Particles */}
                <motion.div
                  animate={{ 
                    y: [-10, 10, -10],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-20 right-10 w-3 h-3 bg-blue-400 rounded-full"
                />
                
                <motion.div
                  animate={{ 
                    y: [10, -10, 10],
                    opacity: [0.3, 0.8, 0.3]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                  }}
                  className="absolute bottom-32 left-8 w-2 h-2 bg-purple-400 rounded-full"
                />
              </div>
            </motion.div>

            {/* Right Side - FAQ Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Section Header */}
              <div className="text-left">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-blue-500 font-semibold text-sm uppercase tracking-wider mb-4"
                >
                  Questions fréquentes
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
                >
                  Questions fréquentes sur la location de voiture à Casablanca
                </motion.h2>
              </div>

              {/* FAQ Accordion */}
              <div className="space-y-4">
                {faqData.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="border border-gray-800 rounded-2xl overflow-hidden bg-gray-900/30 backdrop-blur-sm hover:border-gray-700 transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full flex items-center justify-between p-6 text-left group"
                    >
                      <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors duration-300 pr-4">
                        {item.question}
                      </h3>
                      
                      <motion.div
                        animate={{ rotate: openItem === item.id ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-gray-400 group-hover:text-white transition-colors duration-300 flex-shrink-0"
                      >
                        {openItem === item.id ? (
                          <ChevronUp className="w-6 h-6" />
                        ) : (
                          <ChevronDown className="w-6 h-6" />
                        )}
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {openItem === item.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="border-t border-gray-800"
                        >
                          <div className="p-6 pt-4">
                            <p className="text-gray-300 leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Faq;