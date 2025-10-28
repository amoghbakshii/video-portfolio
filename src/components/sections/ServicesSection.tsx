"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Video, Palette, Music, Smartphone, ArrowUpRight } from "lucide-react";

/**
 * ServicesSection Component
 * --------------------------------------------------------
 * Displays a responsive, animated grid of offered services
 * with interaction-driven on-hover detail reveal and glowing effects.
 * --------------------------------------------------------
 */
export const ServicesSection = () => {
  // Track the currently hovered service for animation control
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Service offerings configuration (dynamic grid)
  const services = [
    {
      icon: Video,
      title: "Video Editing",
      description: "Short films, brand videos, vlogs, reels.",
      gradient: "from-purple-500/20 via-violet-500/20 to-indigo-500/20",
      iconColor: "text-purple-400",
      glowColor: "rgba(168, 85, 247, 0.4)",
      detail: "Precision cuts, seamless transitions, cinematic flow",
    },
    {
      icon: Palette,
      title: "Color Grading",
      description: "Mood-driven LUTs and consistent tone.",
      gradient: "from-blue-500/20 via-cyan-500/20 to-teal-500/20",
      iconColor: "text-blue-400",
      glowColor: "rgba(59, 130, 246, 0.4)",
      detail: "Film-grade color science, emotional depth",
    },
    {
      icon: Music,
      title: "Sound Design",
      description: "Enhancing emotion through sound cues.",
      gradient: "from-green-500/20 via-emerald-500/20 to-teal-500/20",
      iconColor: "text-green-400",
      glowColor: "rgba(34, 197, 94, 0.4)",
      detail: "Layered audio, foley work, immersive mix",
    },
    {
      icon: Smartphone,
      title: "Reel Packaging",
      description: "High-impact social media edits.",
      gradient: "from-red-500/20 via-orange-500/20 to-yellow-500/20",
      iconColor: "text-red-400",
      glowColor: "rgba(239, 68, 68, 0.4)",
      detail: "Viral-ready content, platform optimization",
    },
  ];

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black py-16 sm:py-20 lg:py-32"
    >
      {/* ================== BACKGROUND ANIMATION ORBS ================== */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/3 top-1/4 h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[120px]"
          animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 h-[350px] w-[350px] rounded-full bg-blue-600/10 blur-[100px]"
          animate={{ x: [0, -40, 0], y: [0, -40, 0], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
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
            SERVICES
          </motion.span>
          <h2 className="text-3xl font-light leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            What I{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text font-normal text-transparent">
              Deliver
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-white/50 sm:text-base lg:text-lg">
            From concept to final export, every service is crafted with
            intention
          </p>
        </motion.div>

        {/* ---------- SERVICES GRID ---------- */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="group relative"
              >
                {/* Service Card */}
                <motion.div
                  className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-950/50 p-6 backdrop-blur-sm transition-all duration-500 sm:p-8 lg:rounded-3xl"
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Hover gradient background */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                  />
                  {/* Animated border glow */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:rounded-3xl"
                    style={{
                      background: `linear-gradient(135deg, transparent 30%, ${service.glowColor} 50%, transparent 70%)`,
                      backgroundSize: "200% 200%",
                    }}
                    animate={{
                      backgroundPosition:
                        hoveredIndex === index
                          ? ["0% 0%", "100% 100%"]
                          : "0% 0%",
                    }}
                    transition={{
                      duration: 2,
                      ease: "linear",
                      repeat: hoveredIndex === index ? Infinity : 0,
                    }}
                  />

                  {/* Card Content */}
                  <div className="relative z-10 flex h-full flex-col items-center text-center">
                    {/* Icon with animated glow */}
                    <motion.div
                      className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 backdrop-blur-sm transition-all duration-500 group-hover:bg-white/10 sm:h-20 sm:w-20 sm:rounded-3xl lg:mb-6"
                      animate={{
                        rotate: hoveredIndex === index ? [0, -5, 5, -5, 0] : 0,
                      }}
                      transition={{
                        duration: 0.5,
                        ease: "easeInOut",
                      }}
                    >
                      <Icon
                        className={`h-8 w-8 transition-all duration-500 sm:h-10 sm:w-10 ${service.iconColor} group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_currentColor]`}
                      />
                      {/* Pulsing icon glow on hover */}
                      {hoveredIndex === index && (
                        <motion.div
                          className="absolute inset-0 rounded-2xl sm:rounded-3xl"
                          style={{
                            background: `radial-gradient(circle, ${service.glowColor} 0%, transparent 70%)`,
                          }}
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </motion.div>
                    {/* Service Title */}
                    <h3 className="mb-3 text-xl font-light tracking-tight text-white transition-all duration-500 group-hover:text-white sm:text-2xl lg:mb-4">
                      {service.title}
                    </h3>
                    {/* Accent gradient line */}
                    <motion.div
                      className={`mb-4 h-0.5 rounded-full bg-gradient-to-r ${service.gradient.replace(
                        /\/20/g,
                        ""
                      )} opacity-50`}
                      initial={{ width: 0 }}
                      whileInView={{ width: "50px" }}
                      transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                      viewport={{ once: true }}
                    />
                    {/* Service description */}
                    <p className="mb-3 text-sm leading-relaxed text-white/60 transition-all duration-500 group-hover:text-white/80 sm:text-base">
                      {service.description}
                    </p>
                    {/* Detail text shown only when hovered */}
                    <motion.p
                      className="text-xs text-white/40 transition-all duration-500 group-hover:text-white/60 sm:text-sm"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: hoveredIndex === index ? 1 : 0,
                        height: hoveredIndex === index ? "auto" : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {service.detail}
                    </motion.p>
                    {/* Arrow icon on hover */}
                    <motion.div
                      className="mt-auto pt-4"
                      animate={{
                        opacity: hoveredIndex === index ? 1 : 0,
                        y: hoveredIndex === index ? 0 : 10,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowUpRight className="h-5 w-5 text-white/50 transition-colors duration-300 group-hover:text-white/80" />
                    </motion.div>
                  </div>
                  {/* Card pulse glow overlay on hover */}
                  <motion.div
                    className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle, ${service.glowColor} 0%, transparent 70%)`,
                    }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* ---------- CTA BELOW SERVICES GRID ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center sm:mt-16 lg:mt-20"
        >
          <p className="text-sm text-white/40 sm:text-base">
            Need something custom?{" "}
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-1 text-purple-400 transition-all duration-300 hover:gap-2 hover:text-purple-300"
            >
              Let's talk
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </p>
        </motion.div>
      </div>

      {/* ========== SUBTLE GRID OVERLAY BACKGROUND ========== */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
    </section>
  );
};
