"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Send, Film } from "lucide-react";
import { VideoPlayer } from "@/components/core/VideoPlayer";

/**
 * HeroSection Component
 * ---------------------------------------------------------
 * Immersive introductory landing section with animated text,
 * background video, dialog-based showreel, and CTA.
 * ---------------------------------------------------------
 */
export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden text-center"
    >
      {/* ================== BACKGROUND VIDEO AND OVERLAY ================== */}
      <div className="absolute top-0 left-0 h-full w-full z-0">
        {/* Background motion video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://www.pexels.com/download/video/3190131/"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for legibility */}
        <div className="absolute inset-0 z-10 bg-background/60 backdrop-blur-sm" />
      </div>

      {/* ================== FOREGROUND CONTENT ================== */}
      <div className="relative z-20 flex flex-col items-center px-4">
        {/* Heading with animated gradient text */}
        <motion.h1
          className="max-w-4xl bg-gradient-to-r from-white via-neutral-300 to-white bg-clip-text text-5xl font-extrabold tracking-tighter text-transparent md:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          Crafting Motion That Speaks Louder Than Words
        </motion.h1>

        {/* Descriptive tagline */}
        <motion.p
          className="mt-6 max-w-2xl text-lg text-neutral-300 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
        >
          I’m Aryan Kapoor, a video editor obsessed with rhythm, storytelling,
          and emotion. From cinematic wedding films to high-impact brand promos
          — I turn raw footage into stories that move people.
        </motion.p>

        {/* CTA Buttons — Showreel & Contact */}
        <motion.div
          className="mt-10 flex flex-col gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeInOut" }}
        >
          {/* Showreel Dialog Presentation */}
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="group px-8 py-6 text-lg">
                <Film className="mr-2 h-5 w-5" />
                Watch Showreel
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl border-neutral-800 bg-background">
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  Aryan Kapoor - 2025 Showreel
                </DialogTitle>
                <DialogDescription>
                  A compilation of my best work across various genres.
                </DialogDescription>
              </DialogHeader>
              <VideoPlayer videoId="Scq-8-Qvx1o" />
            </DialogContent>
          </Dialog>

          {/* Smooth scroll Contact button */}
          <Button
            variant="outline"
            size="lg"
            className="group px-8 py-6 text-lg"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Let's Collaborate
            <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
