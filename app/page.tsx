import CarCategoriesSection from "@/components/CarsCards/CarCategoriesSection";
import ContactCard from "@/components/ContactSection/ContactCard";
import Faq from "@/components/FAQ/Faq";
import CarsFleet from "@/components/Fleet/CarsFleet";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import NavBar from "@/components/NavBar/NavBar";
import HowItWorksSection from "@/components/Process/HowItWorksSection";
import ServicesSection from "@/components/Services/ServicesSection";
import Testimonial from "@/components/Testimonials/Testimonial";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <div className="flex flex-col gap-[32px]">
          <CarsFleet />
          <CarCategoriesSection />
          <ServicesSection />
          <HowItWorksSection />
          <Faq />
          <Testimonial />
          <ContactCard />
        </div>
        <Footer />
      </main>
    </>
  );
}