import React from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import HeroSection from "./components/HeroSection.jsx";
import ProductsSection from "./components/ProductsSection.jsx";
import TestimonialsSection from "./components/TestimonialsSection.jsx";
import ApproachSection from "./components/ApproachSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main id="home">
        <HeroSection />
        <ProductsSection />
        <TestimonialsSection />
        <ApproachSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
