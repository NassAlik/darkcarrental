
import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react'; // We import the specific icon we need
import Link from 'next/link';

const ContactCard = () => {
  return (
    // Main container with padding for the component
    <div className="p-4 sm:p-6 lg:p-8">
      {/* The main section with the dark background, border, and rounded corners */}
      <section 
        className=" mt-16 bg-gray-900/30 border backdrop-blur-sm rounded-[3rem] p-8 sm:p-12 lg:p-16 border-gray-800/50 md:p-12 flex flex-col md:flex-row items-center gap-8 ">
        {/* Left Div: Text content and CTA button */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Prêt à prendre la route ?
          </h2>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Réservez votre voiture dès maintenant !
          </h2>
          <p className="mt-4 text-zinc-400">
            Réservez votre voiture dès maintenant et profitez d&apos;un service simple et fiable.
            Notre équipe est disponible 7j/7 pour répondre à vos questions ou vous assister à tout moment.
          </p>

          <Link href="/contact">
            <button 
              className="
                mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer">
              Nous Contacter
              <ArrowUpRight size={20} strokeWidth={2.5} />
            </button>
          </Link>
          
        </div>

        {/* Right Div: Car Image */}
        <div className="md:w-1/2 mt-8 md:mt-0">
          <Image
            src="/cars/hyunday1.png" // Path to your image in the /public folder
            alt="Hyunday car"
            width={600} // Original width of the image
            height={400} // Original height of the image
            className="w-full h-auto" // Make image responsive
          />
        </div>
      </section>
    </div>
  );
};

export default ContactCard;