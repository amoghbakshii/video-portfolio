"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Quote, Star, Sparkles } from "lucide-react";

/**
 * TestimonialsSection Component
 * -----------------------------------------------------------
 * Displays a dynamic, responsive grid of client testimonials
 * with animated accents, hover reveals, and glowing effects.
 * -----------------------------------------------------------
 */
export const TestimonialsSection = () => {
  // Track which testimonial card is hovered for animation
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Testimonials content configuration for grid
  const testimonials = [
    {
      quote:
        "Aryan's edits completely transformed our brand's storytelling. Professional, quick, and intuitive.",
      name: "Riya Sharma",
      title: "Creative Director at Lumiere Studio",
      gradient: "from-violet-500/20 via-purple-500/20 to-fuchsia-500/20",
      accentColor: "from-violet-400 to-purple-500",
      glowColor: "rgba(139, 92, 246, 0.3)",
      rating: 5,
    },
    {
      quote: "Every cut feels intentional. He makes videos that make you feel.",
      name: "Aditya Mehta",
      title: "YouTuber (100K+ subscribers)",
      gradient: "from-blue-500/20 via-cyan-500/20 to-teal-500/20",
      accentColor: "from-blue-400 to-cyan-500",
      glowColor: "rgba(59, 130, 246, 0.3)",
      rating: 5,
    },
    {
      quote:
        "Our wedding film was beyond expectations. Aryan captured emotions we didn't even know existed.",
      name: "Priya & Rohan",
      title: "Wedding Couple",
      gradient: "from-rose-500/20 via-pink-500/20 to-red-500/20",
      accentColor: "from-rose-400 to-pink-500",
      glowColor: "rgba(244, 63, 94, 0.3)",
      rating: 5,
    },
    {
      quote:
        "The attention to sound design and pacing is what sets Aryan apart. A true craftsman.",
      name: "Vikram Singh",
      title: "Film Producer",
      gradient: "from-amber-500/20 via-orange-500/20 to-yellow-500/20",
      accentColor: "from-amber-400 to-orange-500",
      glowColor: "rgba(251, 146, 60, 0.3)",
      rating: 5,
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden 
                 bg-gradient-to-b from-black via-zinc-950 to-black py-16 sm:py-20 lg:py-32"
    >
      {/* ============ BACKGROUND ANIMATION ORBS ============ */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-purple-600/10 blur-[150px]"
          animate={{ x: [0, -60, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/3 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]"
          animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* ---------- SECTION HEADER ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 space-y-4 text-center sm:mb-16 lg:mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wider text-white/70 backdrop-blur-sm"
          >
            TESTIMONIALS
          </motion.span>
          <h2 className="text-3xl font-light leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Words From{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text font-normal text-transparent">
              People I've Worked With
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-white/50 sm:text-base lg:text-lg">
            Real stories, real impact
          </p>
        </motion.div>

        {/* ---------- TESTIMONIALS GRID ---------- */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative"
            >
              {/* Testimonial Card */}
              <motion.div
                className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950/50 p-6 backdrop-blur-sm transition-all duration-500 sm:p-8 lg:rounded-3xl"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Hover Gradient Background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                {/* Hover Animated Border Glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:rounded-3xl"
                  style={{
                    background: `linear-gradient(135deg, transparent 30%, ${testimonial.glowColor} 50%, transparent 70%)`,
                    backgroundSize: "200% 200%",
                  }}
                  animate={{
                    backgroundPosition:
                      hoveredIndex === index ? ["0% 0%", "100% 100%"] : "0% 0%",
                  }}
                  transition={{
                    duration: 2,
                    ease: "linear",
                    repeat: hoveredIndex === index ? Infinity : 0,
                  }}
                />

                {/* Main Card Content */}
                <div className="relative z-10 flex h-full flex-col">
                  {/* Quote icon and sparkles accent */}
                  <motion.div
                    className="mb-5 flex items-start justify-between"
                    animate={{ y: hoveredIndex === index ? -3 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative">
                      <Quote className="h-10 w-10 text-white/20 transition-all duration-500 group-hover:text-white/40 sm:h-12 sm:w-12" />
                      {hoveredIndex === index && (
                        <motion.div
                          className="absolute inset-0"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.3, 0, 0.3],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Quote className="h-10 w-10 text-purple-400/50 blur-sm sm:h-12 sm:w-12" />
                        </motion.div>
                      )}
                    </div>
                    <motion.div
                      animate={{
                        rotate: hoveredIndex === index ? [0, 180, 360] : 0,
                        scale: hoveredIndex === index ? [1, 1.2, 1] : 1,
                      }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    >
                      <Sparkles className="h-5 w-5 text-white/30 transition-colors duration-500 group-hover:text-purple-400/70 sm:h-6 sm:w-6" />
                    </motion.div>
                  </motion.div>
                  {/* Quote text content */}
                  <blockquote className="mb-6 flex-grow text-base leading-relaxed text-white/80 transition-all duration-500 group-hover:text-white sm:text-lg lg:text-xl">
                    {testimonial.quote}
                  </blockquote>
                  {/* Accent gradient divider */}
                  <motion.div
                    className={`mb-5 h-0.5 rounded-full bg-gradient-to-r ${testimonial.accentColor}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: "80px" }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                    viewport={{ once: true }}
                  />
                  {/* Author and star rating */}
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="mb-1 text-base font-light text-white transition-colors duration-300 group-hover:text-white sm:text-lg">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-white/50 transition-colors duration-300 group-hover:text-white/70 sm:text-sm">
                        {testimonial.title}
                      </p>
                    </div>
                    <motion.div
                      className="flex gap-0.5"
                      animate={{
                        scale: hoveredIndex === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: 0.5 + index * 0.1 + i * 0.1,
                            duration: 0.4,
                          }}
                          viewport={{ once: true }}
                        >
                          <Star
                            className={`h-4 w-4 fill-current transition-colors duration-500 sm:h-5 sm:w-5 ${
                              hoveredIndex === index
                                ? "text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]"
                                : "text-yellow-500/70"
                            }`}
                          />
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                </div>
                {/* Card glow overlay on hover */}
                <motion.div
                  className="pointer-events-none absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle, ${testimonial.glowColor} 0%, transparent 70%)`,
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* ---------- CTA BELOW TESTIMONIALS ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center sm:mt-16 lg:mt-20"
        >
          <p className="text-sm text-white/40 sm:text-base">
            Want to be featured here?{" "}
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-1 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-medium text-transparent transition-all duration-300 hover:gap-2"
            >
              Let's create something amazing
            </button>
          </p>
        </motion.div>
      </div>
      {/* ========== SUBTLE GRID OVERLAY BACKGROUND ========== */}
      <div
        className="pointer-events-none absolute inset-0 
                   bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),
                        linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] 
                   bg-[size:80px_80px] opacity-20 
                   [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)] 
                   sm:bg-[size:100px_100px]"
      />
    </section>
  );
};
