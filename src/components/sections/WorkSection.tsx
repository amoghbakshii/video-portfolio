"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowRight, PlayCircle, Award, Eye } from "lucide-react";
import { VideoPlayer } from "@/components/core/VideoPlayer";
import { motion } from "framer-motion";

/**
 * WorkSection Component
 * ---------------------------------------------------------------
 * Displays a responsive, animated grid of video projects, featuring
 * modal dialogs for previews, hover effects, and cinematic layouts.
 * ---------------------------------------------------------------
 */
const projects = [
  {
    title: "Beyond Limits",
    category: "Brand Film",
    description:
      "A visceral journey through human potential. Speed, focus, and raw determination.",
    videoId: "1udJsv1VcII",
    year: "2024",
    duration: "2:45",
    color: "from-orange-500/20 via-red-500/20 to-pink-500/20",
    accent: "from-orange-400 to-red-500",
    stats: { views: "2.1M", awards: "3" },
  },
  {
    title: "The Hustle Diaries",
    category: "YouTube Series",
    description:
      "Dynamic storytelling that captures the pulse of modern ambition.",
    videoId: "j6Keg3XKKjM",
    year: "2024",
    duration: "12:30",
    color: "from-blue-500/20 via-cyan-500/20 to-teal-500/20",
    accent: "from-blue-400 to-cyan-500",
    stats: { views: "1.8M", awards: "2" },
  },
  {
    title: "Midnight Echoes",
    category: "Music Video",
    description:
      "Where darkness meets rhythm. Every beat synchronized to visual poetry.",
    videoId: "Wpov9na0sPM",
    year: "2023",
    duration: "3:20",
    color: "from-purple-500/20 via-violet-500/20 to-indigo-500/20",
    accent: "from-purple-400 to-violet-500",
    stats: { views: "950K", awards: "5" },
  },
  {
    title: "Arjun & Nisha",
    category: "Wedding Film",
    description:
      "Two souls, one story. Intimate moments crafted into timeless cinema.",
    videoId: "MyFjVPUtK1w",
    year: "2024",
    duration: "8:15",
    color: "from-rose-500/20 via-pink-500/20 to-fuchsia-500/20",
    accent: "from-rose-400 to-pink-500",
    stats: { views: "500K", awards: "1" },
  },
];

export const WorkSection = () => {
  // Track which project is hovered for animation control
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="work"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black"
    >
      {/* ============ BACKGROUND ANIMATION ORBS ============ */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/4 top-1/4 h-[400px] w-[400px] sm:h-[600px] sm:w-[600px] rounded-full bg-violet-600/20 blur-[150px] sm:blur-[200px]"
          animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 h-[350px] w-[350px] sm:h-[500px] sm:w-[500px] rounded-full bg-blue-600/15 blur-[130px] sm:blur-[180px]"
          animate={{ x: [0, -80, 0], y: [0, -60, 0], scale: [1.2, 1, 1.2] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ============ MAIN CONTENT WRAPPER ============ */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-32 xl:px-16">
        {/* --------- SECTION HEADER --------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mb-12 space-y-4 sm:mb-16 sm:space-y-6 lg:mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block"
          >
            <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] sm:px-4 sm:text-xs font-medium tracking-wider text-white/70 backdrop-blur-sm">
              SELECTED WORK
            </span>
          </motion.div>
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-3xl font-light leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Featured{" "}
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text font-normal text-transparent">
                Projects
              </span>
            </h2>
            <p className="max-w-2xl text-sm text-white/50 sm:text-base lg:text-lg">
              Every frame is intentional. Every cut tells a story.
            </p>
          </div>
        </motion.div>

        {/* --------- PROJECTS GRID --------- */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8 xl:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, margin: "-50px" }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative"
            >
              <Dialog>
                <DialogTrigger asChild>
                  {/* Project Card */}
                  <motion.div
                    className="relative aspect-[16/11] sm:aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-zinc-950/50 backdrop-blur-sm"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Card gradient background on hover */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${project.color}`}
                      animate={{
                        opacity: hoveredIndex === index ? 0.4 : 0.2,
                      }}
                      transition={{ duration: 0.5 }}
                    />
                    {/* Animated border glow */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(135deg, transparent 30%, rgba(167, 139, 250, 0.3) 50%, transparent 70%)`,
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
                    {/* Card content layout */}
                    <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6 md:p-8 lg:p-10">
                      {/* Top meta row */}
                      <div className="flex items-start justify-between gap-2">
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + index * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-light tracking-wider text-white/90 backdrop-blur-md whitespace-nowrap">
                            {project.category}
                          </span>
                        </motion.div>
                        <div className="flex gap-2 text-[10px] sm:text-xs text-white/50 whitespace-nowrap">
                          <span>{project.year}</span>
                          <span>•</span>
                          <span>{project.duration}</span>
                        </div>
                      </div>
                      {/* Bottom section: Title, accent, description, stats, play CTA */}
                      <div className="space-y-3 sm:space-y-4">
                        <div className="space-y-2 sm:space-y-3">
                          <h3 className="text-xl font-light leading-tight tracking-tight text-white transition-all duration-500 sm:text-2xl md:text-3xl lg:text-4xl">
                            {project.title}
                          </h3>
                          <motion.div
                            className={`h-0.5 sm:h-1 rounded-full bg-gradient-to-r ${project.accent}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: "60px" }}
                            transition={{
                              delay: 0.5 + index * 0.1,
                              duration: 0.8,
                            }}
                            viewport={{ once: true }}
                          />
                        </div>
                        <p className="max-w-md text-xs leading-relaxed text-white/60 transition-all duration-500 group-hover:text-white/80 sm:text-sm md:text-base">
                          {project.description}
                        </p>
                        <div className="flex items-center gap-3 sm:gap-4 pt-1 sm:pt-2 text-[10px] sm:text-xs text-white/50">
                          <div className="flex items-center gap-1 sm:gap-1.5">
                            <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            <span>{project.stats.views}</span>
                          </div>
                          <div className="flex items-center gap-1 sm:gap-1.5">
                            <Award className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            <span>{project.stats.awards} Awards</span>
                          </div>
                        </div>
                        {/* Play showreel button */}
                        <motion.div
                          className="flex items-center gap-2 sm:gap-3 pt-2 sm:pt-3"
                          initial={{ opacity: 0.7 }}
                          animate={{
                            opacity: hoveredIndex === index ? 1 : 0.7,
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <motion.div
                            className="relative"
                            animate={{
                              scale: hoveredIndex === index ? 1.15 : 1,
                            }}
                            transition={{
                              duration: 0.3,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <PlayCircle className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-white drop-shadow-lg transition-all duration-300" />
                            {hoveredIndex === index && (
                              <motion.div
                                className="absolute inset-0 rounded-full bg-white/30 blur-lg"
                                animate={{
                                  scale: [1, 1.5, 1],
                                  opacity: [0.5, 0, 0.5],
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                              />
                            )}
                          </motion.div>
                          <span className="text-[10px] sm:text-xs md:text-sm font-light tracking-widest text-white/70 transition-colors duration-300 group-hover:text-white/90">
                            WATCH PROJECT
                          </span>
                        </motion.div>
                      </div>
                    </div>
                    {/* Card glow overlay on hover */}
                    <motion.div
                      className="pointer-events-none absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%)`,
                      }}
                    />
                  </motion.div>
                </DialogTrigger>

                {/* Modal dialog content */}
                <DialogContent className="max-w-[95vw] sm:max-w-5xl border border-white/10 bg-zinc-950/95 p-0 backdrop-blur-xl">
                  <DialogHeader className="p-4 sm:p-6">
                    <DialogTitle className="text-xl sm:text-2xl md:text-3xl font-light text-white">
                      {project.title}
                    </DialogTitle>
                    <p className="text-xs sm:text-sm text-white/50">
                      {project.category} • {project.year}
                    </p>
                  </DialogHeader>
                  <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                    <VideoPlayer videoId={project.videoId} />
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </div>

        {/* --------- CTA BUTTON BELOW PROJECTS --------- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 lg:mt-32 flex justify-center"
        >
          <Button
            variant="outline"
            size="lg"
            className="group relative overflow-hidden rounded-full border-white/20 bg-white/5 px-6 py-5 sm:px-8 sm:py-6 text-sm sm:text-base font-light text-white backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:border-white/40 hover:bg-white/10 hover:shadow-2xl hover:shadow-violet-500/20"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-violet-500/30 via-purple-500/30 to-pink-500/30"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            <span className="relative z-10 flex items-center gap-2">
              View Full Portfolio
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Button>
        </motion.div>
      </div>

      {/* Fade gradient for bottom visual separation */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-black to-transparent" />

      {/* Subtle grid overlay accent */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:80px_80px] sm:bg-[size:100px_100px] opacity-30 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
    </section>
  );
};
