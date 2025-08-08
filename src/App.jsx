import React from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FeatureSection } from "./components/FeatureSection";
import { WorkFlow } from "./components/WorkFlow";
import { Pricing } from "./components/Pricing";
import { Testimonial } from "./components/Testimonial";
import { Footer } from "./components/Footer";

export const App = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto pt-16 px-12">
        <HeroSection />
        <FeatureSection />
        <WorkFlow />
        <Pricing />
        <Testimonial />
        <Footer />
      </div>
    </>
  );
};
