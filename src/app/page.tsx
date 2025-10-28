"use client"; // Required for hooks and event handlers in Next.js app router

import React from "react";

// Layout Components
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Page Section Components
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

// Utility Components
import { AnimatedSection } from "@/components/core/AnimatedSection";

/**
 * Main Home Page Component
 * ----------------------------------------------------
 * Composes the full landing page with a fixed navbar,
 * animated content sections, and footer.
 * Uses AnimatedSection wrapper for scroll fade-in effects.
 * ----------------------------------------------------
 */
export default function Home() {
  return (
    // Reminder: Add 'dark' class to <html> in app/layout.tsx for dark mode styling
    <main className="flex min-h-screen flex-col items-center overflow-x-hidden bg-background px-4 text-foreground">
      {/* Persistent Navbar */}
      <Navbar />

      {/* Content wrapper with offset for fixed navbar */}
      <div className="mt-20 w-full">
        <HeroSection />
        <div className="flex w-full flex-col items-center">
          {/* Animated fade-in sections */}
          <AnimatedSection>
            <AboutSection />
          </AnimatedSection>
          <AnimatedSection>
            <WorkSection />
          </AnimatedSection>
          <AnimatedSection>
            <ServicesSection />
          </AnimatedSection>
          <AnimatedSection>
            <TestimonialsSection />
          </AnimatedSection>
          <AnimatedSection>
            <ContactSection />
          </AnimatedSection>
        </div>
      </div>

      {/* Site Footer */}
      <Footer />
    </main>
  );
}
