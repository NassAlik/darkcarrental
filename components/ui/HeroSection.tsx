'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HeroSectionProps {
  title: string;
  backgroundImage: string;
  imageAlt: string;
  breadcrumbs?: BreadcrumbItem[];
  showBackButton?: boolean;
  backButtonText?: string;
  backButtonHref?: string;
  subtitle?: string;
  overlayOpacity?: number;
}

const HeroSection = ({
  title,
  backgroundImage,
  imageAlt,
  breadcrumbs = [],
  showBackButton = false,
  backButtonText = "Retour à l'accueil",
  backButtonHref = "/",
  subtitle,
  overlayOpacity = 0.4,
}: HeroSectionProps) => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative h-96 md:h-[450px] lg:h-[500px] w-full rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={backgroundImage}
                alt={imageAlt}
                fill
                className="object-cover object-center"
                priority
              />
              {/* Dark overlay for better text readability */}
              <div 
                className="absolute inset-0 bg-black"
                style={{ opacity: overlayOpacity }}
              />
            </div>
            
            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 text-white text-center">
              {/* Page Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg"
              >
                {title}
              </motion.h1>
              
              {/* Subtitle */}
              {subtitle && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-lg md:text-xl text-gray-200 mb-6 max-w-2xl drop-shadow-md"
                >
                  {subtitle}
                </motion.p>
              )}
              
              {/* Breadcrumb */}
              {breadcrumbs.length > 0 && (
                <motion.nav
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="flex items-center space-x-2 text-sm md:text-base opacity-90"
                >
                  {breadcrumbs.map((crumb, index) => (
                    <div key={index} className="flex items-center">
                      {crumb.href ? (
                        <Link 
                          href={crumb.href}
                          className="hover:text-blue-300 transition-colors duration-200"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="text-blue-400 font-medium">
                          {crumb.label}
                        </span>
                      )}
                      {index < breadcrumbs.length - 1 && (
                        <span className="mx-2 text-white/70">/</span>
                      )}
                    </div>
                  ))}
                </motion.nav>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Back Button Navigation */}
      
    </>
  );
};

export default HeroSection;