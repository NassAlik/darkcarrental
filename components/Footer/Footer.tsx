// src/components/Footer.tsx

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Facebook, Instagram, Linkedin } from 'lucide-react'; 

const usefulLinks = [
  { href: '/cars', label: 'Location voiture Casablanca' },
  { href: '/cars?categories=SUV+%2F+4x4', label: 'Location SUV luxe Maroc' },
  { href: '/cars?categories=Citadines+economique', label: 'Location voitures économiques' },
  { href: '/cars?categories=Berlines+premium', label: 'Location voitures Berline Premium' },
  { href: '/cars?categories=Voitures+de+luxe', label: 'Location voiture de luxe Casablanca' },
];

const quickLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/cars', label: 'Nos voitures' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
  { href: '/politique-confidentialite', label: 'Politique de confidentialité' },
];

const socialLinks = [
    { href: 'https://www.facebook.com/share/16y3nic8nP/?mibextid=wwXIfr', icon: Facebook, label: 'Facebook' },
    { href: 'https://www.instagram.com/bnjluxecar?igsh=empjeXRseXdvN3I4', icon: Instagram, label: 'Instagram' },
    { href: 'https://www.tiktok.com/@bnjluxecar?_t=ZN-8zYlmHm3T9i&_r=1', icon: 'tiktok', label: 'TikTok' }, 
];


const Footer = () => {
  return (
    <footer className="relative px-4 sm:px-6 lg:px-8">
      {/* Main container with the user-provided classes */}
      <div className="mt-16 bg-gray-900/30 backdrop-blur-sm rounded-[3rem] p-8 sm:p-12 lg:p-16 border border-gray-800/50">
        
        {/* First Row: 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Logo and Description */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image 
                src="/logo-white.png"
                alt="BNJ LUXE logo"
                width={180}
                height={50}
                className="h-auto"
              />
            </Link>
            <p className="text-zinc-400 mt-4 text-sm leading-relaxed">
              Profitez d’un service de location de voiture simple, rapide et fiable avec BNJ Luxe Cars à Casablanca et partout au Maroc.
            </p>
          </div>

          {/* Column 2: Useful Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">Liens Utiles</h3>
            <ul className="mt-4 space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-zinc-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">Liens Rapides</h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-zinc-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter and Social */}
          <div>
            <h3 className="text-lg font-semibold text-white">Newsletter</h3>
            <p className="text-zinc-400 mt-4 text-sm">
              Restez informé de nos offres exclusives et nouveautés.
            </p>
            <form className="mt-6 relative">
              <input 
                type="email"
                placeholder="Email..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-full py-3 pl-6 pr-14 text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500"
              />
              <button 
                type="submit"
                aria-label="Submit email"
                className="absolute top-1/2 right-1 transform -translate-y-1/2 h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <ArrowUpRight size={20} className="text-white" />
              </button>
            </form>
            
            <div className="flex items-center gap-4 mt-6">
                {socialLinks.map((social) => (
                    <Link key={social.label} href={social.href} aria-label={social.label}  target="_blank" rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white transition-colors border border-zinc-700 rounded-full p-2.5 hover:bg-zinc-800">
                        {social.icon === 'tiktok' ? (
                            <Image
                                src="/tik-tok.svg"
                                alt="TikTok"
                                width={18}
                                height={18}
                                className="object-contain"
                                style={{ width: 18, height: 18 }}
                            />
                        ) : (
                            <social.icon size={18} />
                        )}
                    </Link>
                ))}
            </div>

          </div>
        </div>

        {/* Separator */}
        <hr className="mt-12 mb-8 border-zinc-800" />

        {/* Second Row: Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-zinc-500 gap-4">
          <p>&copy; {new Date().getFullYear()} BNJ LUXE CAR. Tous droits réservés.</p>
          
        </div>
      </div>
      
      
    </footer>
  );
};

export default Footer;