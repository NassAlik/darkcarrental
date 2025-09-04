'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import Link from 'next/link';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

interface FaqPageProps {
  pageTitle: string;
  heroImage: string;
  breadcrumbLabel: string;
  categories: FAQCategory[];
}

export default function FaqPage({
  pageTitle,
  heroImage,
  breadcrumbLabel,
  categories,
}: FaqPageProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggleItem = (itemId: string) => {
    setOpenItem(openItem === itemId ? null : itemId);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-80 md:h-[400px] lg:h-[450px] w-full rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImage})` }}
            />
            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 text-white text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                {pageTitle}
              </h1>

              <nav className="flex items-center space-x-2 text-sm md:text-base opacity-90">
                <Link
                  href="/"
                  className="hover:text-blue-300 transition-colors duration-200"
                >
                  Accueil
                </Link>
                <span className="mx-2 text-white/70">/</span>
                <span className="text-blue-400 font-medium">{breadcrumbLabel}</span>
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Main FAQ Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[30%_70%] gap-12 lg:gap-16">
          {/* Sticky Sidebar */}
          <div className="max-w-md mx-auto lg:mx-0 lg:sticky lg:top-24 h-fit">
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-3xl p-6 border border-gray-700/50 shadow-2xl space-y-4">
              {categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="block px-4 py-3 rounded-xl text-gray-300 hover:bg-gray-800/60 hover:text-white transition"
                >
                  {cat.title}
                </a>
              ))}
            </div>
          </div>

          {/* FAQ Content */}
          <div className="space-y-16">
            {categories.map((cat) => (
              <div key={cat.id} id={cat.id} className="scroll-mt-24">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                  {cat.title}
                </h2>

                <div className="space-y-4">
                  {cat.items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="border border-gray-800 rounded-2xl overflow-hidden bg-gray-900/40 backdrop-blur-sm hover:border-gray-700 transition-all duration-300"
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
                          className="text-gray-400 group-hover:text-white"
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
                            transition={{ duration: 0.3 }}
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
