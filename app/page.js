import Navbar from "@/components/homepage/Navbar";
import HeroSection from "@/components/homepage/HeroSection";
import WhoWeAreSection from "@/components/homepage/WhoWeAreSection";
import WhatWeDoSection from "@/components/homepage/WhatWeDoSection";
import ProductsSection from "@/components/homepage/ProductsSection";
import IndustriesSection from "@/components/homepage/IndustriesSection";
import ProcessSection from "@/components/homepage/ProcessSection";
import ClientsSection from "@/components/homepage/ClientsSection";
import CTASection from "@/components/homepage/CTASection";
import ContactSection from "@/components/homepage/ContactSection";
import ScrollManager from "@/components/homepage/ScrollManager";
import PageViewTracker from "@/components/homepage/PageViewTracker";
export { metadata } from "./metadata";

/**
 * Homepage - Server-rendered for optimal SEO and content visibility
 * Client-side features (scroll behavior, analytics) are handled by separate client components
 */
export default function Home() {
  return (
    <>
      {/* Client-side utilities - don't render visible content */}
      <ScrollManager />
      <PageViewTracker />

      {/* Main content - server-rendered for SEO */}
      <Navbar />

      <HeroSection />
      <ClientsSection />
      <WhatWeDoSection />
      <ProductsSection />
      <WhoWeAreSection />
      <IndustriesSection />
      <ProcessSection />
      <CTASection />
      <div id="contact-wrapper">
        <ContactSection />
      </div>
    </>
  );
}
