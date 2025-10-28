"use client";

import { motion } from "framer-motion";

/**
 * AnimatedSection Component
 * -----------------------------------
 * Wraps any content section with a smooth fade-in and slide-up animation
 * that triggers when the section enters the viewport.
 * Ensures consistent vertical padding and maximum width.
 *
 * Props:
 * - children: React.ReactNode - Content to be wrapped and animated.
 * -----------------------------------
 */
export const AnimatedSection = ({
  children,
}: {
  children: React.ReactNode;
}) => (
  <motion.section
    className="w-full max-w-5xl py-16 md:py-24"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
  >
    {children}
  </motion.section>
);
