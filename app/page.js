import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import CTAStrip from "@/components/CTAStrip";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import VehicleCard from "@/components/VehicleCard";
import VehiclesSection from "@/components/Vehiclessection";
import WhyChooseUs from "@/components/WhyChooseUs";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <VehiclesSection />
      <HowItWorks />
      <Pricing />
      <WhyChooseUs />
      <Testimonials />
      <CTAStrip />
      <Contact />
      <BackToTop />
      <Footer />
    </div>
  );
};

export default page;
