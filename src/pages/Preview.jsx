import React from "react";
import { Navbar } from "../components/Navbar";
import HeroSection from "../components/Hero";
import FeaturesSection from "../components/Features";
import HowItWorksSection from "../components/HowItWorks";
import MarketplaceSection from "../components/Market";
import AiBotSection from "../components/Bot";
import AnalyticsSection from "../components/Analytics";
import GlobalMapSection from "../components/Map";
import ComparisonSection from "../components/Comparison";
import CalculatorSection from "../components/Calculator";
import ContactFooter from "../components/Contact";

const Preview = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AiBotSection />
      <MarketplaceSection />
      <HowItWorksSection />
      <CalculatorSection />
      <AnalyticsSection />
      <ComparisonSection />
      <GlobalMapSection />
      <ContactFooter />
    </div>
  );
};

export default Preview;
