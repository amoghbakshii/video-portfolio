"use client";

import React from "react";
import { motion } from "framer-motion";
import { Film, Users, Clock, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

/**
 * AboutSection Component
 * ------------------------------------------------
 * Cleaned and hydration-safe version for Next.js.
 * All classNames are single-line and deterministic.
 * ------------------------------------------------
 */
export const AboutSection = () => {
  const stats = [
    {
      icon: <Film className="h-6 w-6" />,
      value: "120+",
      label: "Videos Edited",
      gradient: "from-violet-500 to-purple-600",
    },
    {
      icon: <Users className="h-6 w-6" />,
      value: "30+",
      label: "Clients Worldwide",
      gradient: "from-blue-500 to-cyan-600",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      value: "3",
      label: "Years Experience",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: <Eye className="h-6 w-6" />,
      value: "5M+",
      label: "Views Generated",
      gradient: "from-rose-500 to-pink-600",
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black"
    >
      {/* ===== Background Animated Orbs ===== */}
      <motion.div
        className="pointer-events-none absolute left-1/4 top-1/4 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[150px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[140px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ===== Main Grid Layout ===== */}
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20 lg:px-12">
        <div className="grid w-full grid-cols-1 items-center gap-20 lg:grid-cols-2 lg:gap-24">
          {/* ----- LEFT: TEXT CONTENT ----- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="inline-block"
              >
                <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wider text-white/70 backdrop-blur-sm">
                  ABOUT
                </span>
              </motion.div>

              <motion.h2
                className="text-5xl font-light leading-[1.1] tracking-tight text-white lg:text-7xl"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.9 }}
                viewport={{ once: true }}
              >
                Editing isn't about{" "}
                <span className="font-normal italic text-white/40">cuts</span>
                <br />
                it's about{" "}
                <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text font-medium text-transparent">
                  connection
                </span>
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="space-y-6 border-l border-white/10 pl-6"
            >
              <p className="text-lg leading-relaxed text-white/60">
                Every frame tells a story. My edits focus on pacing, tone, and
                emotion — not effects for the sake of noise.
              </p>
              <p className="text-base leading-relaxed text-white/40">
                I've spent 3 years shaping raw footage into cinematic stories
                for creators, brands, and artists across the world.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="pt-4"
            >
              <p className="text-sm font-light uppercase tracking-[0.2em] text-white/30">
                Philosophy
              </p>
              <p className="mt-2 text-xl font-light italic leading-relaxed text-white/80">
                Feel it. Cut it. Polish it. Deliver it.
              </p>
            </motion.div>
          </motion.div>

          {/* ----- RIGHT: STATS GRID ----- */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.6 + index * 0.1,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="group"
                >
                  <Card className="relative h-full overflow-hidden border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl transition-all duration-700 hover:border-white/20 hover:bg-white/[0.05]">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 transition-opacity duration-700 group-hover:opacity-[0.07]`}
                    />

                    <CardContent className="relative flex h-full flex-col items-start justify-between p-6">
                      <motion.div
                        className={`inline-flex rounded-xl bg-gradient-to-br ${stat.gradient} p-2.5 text-white shadow-lg transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-violet-500/20`}
                        whileHover={{ rotate: [0, -5, 5, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        {stat.icon}
                      </motion.div>

                      <div className="mt-6 space-y-1">
                        <p className="text-4xl font-light tracking-tight text-white transition-all duration-500 group-hover:text-white/90">
                          {stat.value}
                        </p>
                        <p className="text-xs font-light uppercase tracking-widest text-white/40 transition-all duration-500 group-hover:text-white/60">
                          {stat.label}
                        </p>
                      </div>
                    </CardContent>

                    <motion.div
                      className="absolute -inset-full bg-gradient-to-r from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{
                        duration: 1.5,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 3,
                      }}
                    />
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-violet-500/20 to-transparent blur-3xl"
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>

      {/* ===== Subtle Grid Overlay ===== */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
    </section>
  );
};
