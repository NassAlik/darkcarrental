'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { FAQStep } from '@/data/HowItWorksData';

interface FAQAccordionProps {
  steps: FAQStep[];
}

const FAQAccordion = ({ steps }: FAQAccordionProps) => {
  const [openStep, setOpenStep] = useState<string>('1'); // First step open by default

  const toggleStep = (stepId: string) => {
    setOpenStep(openStep === stepId ? '' : stepId);
  };

  return (
    <div className="space-y-4">
      {steps.map((step, index) => (
        <motion.div
          key={step.id}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="border-b border-gray-800 pb-4"
        >
          <button
            onClick={() => toggleStep(step.id)}
            className="w-full flex items-center justify-between text-left group"
          >
            <div className="flex items-center space-x-4">
              <span className="text-blue-500 font-bold text-lg">
                {step.step}.
              </span>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                {step.title}
              </h3>
            </div>
            
            <motion.div
              animate={{ rotate: openStep === step.id ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-gray-400 group-hover:text-white transition-colors duration-300"
            >
              {openStep === step.id ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </motion.div>
          </button>

          <AnimatePresence>
            {openStep === step.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="mt-4 ml-8"
              >
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
};

export default FAQAccordion;