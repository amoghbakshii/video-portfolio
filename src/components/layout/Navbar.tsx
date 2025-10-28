"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion"; // <-- I also added Variants here
import { Menu, X, ArrowRight } from "lucide-react";
import { MagneticLink } from "@/components/MagenticLink"; // maintain your magnetic link import

/**
 * --- Motion Animation Variants ---
 * Responsible for mobile menu and link animation states.
 */
const mobileMenuVariant: Variants = {
  // <-- Option 1: You can add the type here
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, when: "beforeChildren" },
  },
};

const mobileLinkVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    // FIX: Add 'as const' to the transition object
    transition: { delay: i * 0.1, type: "spring", stiffness: 80 } as const,
  }),
};

/**
 * Navbar Component
 * ----------------------------------------------------
 * Responsive main navigation with animated transitions,
 * magnetic brand, desktop and mobile menus, and scroll
 * state awareness. Styled for minimal glass effect.
 * ----------------------------------------------------
 */
export const Navbar = () => {
  // State for mobile menu and scroll activation
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navigation item definitions
  const navItems = [
    { title: "About", id: "about" },
    { title: "Work", id: "work" },
    { title: "Services", id: "services" },
    { title: "Testimonials", id: "testimonials" },
    { title: "Contact", id: "contact" },
  ];

  // Listen for window scroll to modify nav style
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to target section and close menu (for mobile)
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      {/* ---- MAIN APPBAR ---- */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 transition-all duration-300 ${
          scrolled
            ? "bg-black/70 backdrop-blur-md border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        {/* Magentic Brand Title with click-to-scroll-top */}
        <MagneticLink
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <motion.h1
            className="text-lg sm:text-xl font-semibold text-white tracking-wide cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            Aryan{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Kapoor
            </span>
          </motion.h1>
        </MagneticLink>

        {/* Desktop Navbar */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              whileHover={{ scale: 1.05 }}
              className="text-sm text-white/70 hover:text-white transition-colors relative group"
            >
              {item.title}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full" />
            </motion.button>
          ))}
          <motion.button
            onClick={() => scrollTo("contact")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="ml-4 flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-5 py-2 text-sm font-medium text-white shadow-md hover:shadow-purple-500/30"
          >
            Let’s Collaborate <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Mobile Menu Open Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden p-2 text-white border border-white/10 rounded-lg bg-white/5 backdrop-blur-sm"
        >
          <Menu className="h-5 w-5" />
        </button>
      </motion.nav>

      {/* ---- MOBILE MENU OVERLAY ---- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={mobileMenuVariant}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md space-y-8"
          >
            {/* Mobile Close Icon */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 bg-white/5 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            {/* Animated Mobile Nav Links */}
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                custom={i}
                variants={mobileLinkVariant}
                initial="hidden"
                animate="visible"
                exit="hidden"
                onClick={() => scrollTo(item.id)}
                className="text-3xl font-semibold text-white/70 hover:text-white transition-all"
              >
                {item.title}
              </motion.button>
            ))}
            {/* CTA in Mobile Menu */}
            <motion.button
              onClick={() => scrollTo("contact")}
              className="mt-6 flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 text-sm font-medium text-white shadow-lg hover:shadow-purple-500/20"
              whileHover={{ scale: 1.05 }}
            >
              Let’s Collaborate
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
