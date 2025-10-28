"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Send, Mail, MessageCircle, Sparkles, ArrowRight } from "lucide-react";

/**
 * ContactSection Component
 * -------------------------------------------------------
 * A visually rich, animated contact section with gradient effects,
 * interactive hover animations, and CTA elements built with Framer Motion.
 * -------------------------------------------------------
 */
export const ContactSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Contact details configuration for dynamic rendering
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "aryan@example.com",
      color: "text-blue-400",
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+91 9324438428",
      color: "text-green-400",
      gradient: "from-green-500/20 to-emerald-500/20",
    },
  ];

  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden 
                 bg-gradient-to-b from-black via-zinc-950 to-black py-16 sm:py-20 lg:py-32"
    >
      {/* ================== BACKGROUND ORBS ================== */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-1/4 top-1/4 h-[600px] w-[600px] rounded-full bg-purple-600/20 blur-[200px]"
          animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[180px]"
          animate={{ x: [0, -80, 0], y: [0, -60, 0], scale: [1.2, 1, 1.2] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 
                     rounded-full bg-pink-600/15 blur-[150px]"
          animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* ================== MAIN CONTAINER ================== */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
        >
          {/* ================== MAIN CARD ================== */}
          <div
            className="relative overflow-hidden rounded-3xl border border-white/[0.08] 
                       bg-zinc-950/50 p-8 backdrop-blur-xl sm:p-12 lg:rounded-[2.5rem] lg:p-20"
          >
            {/* Background gradient hover overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 
                         opacity-0 transition-opacity duration-1000"
              animate={{ opacity: isHovered ? 1 : 0 }}
            />

            {/* Top glowing accent */}
            <div
              className="absolute -top-24 left-1/2 h-48 w-full -translate-x-1/2 
                            opacity-60 [mask-image:linear-gradient(to_bottom,white,transparent)]"
            >
              <div
                className="h-full w-full 
                              [background:radial-gradient(ellipse_at_top,rgba(168,85,247,0.5),transparent_60%)]"
              />
            </div>

            {/* Border animation on hover */}
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 lg:rounded-[2.5rem]"
              animate={{ opacity: isHovered ? 1 : 0 }}
              style={{
                background:
                  "linear-gradient(135deg, transparent 30%, rgba(168, 85, 247, 0.3) 50%, transparent 70%)",
                backgroundSize: "200% 200%",
              }}
            >
              <motion.div
                className="h-full w-full"
                animate={{
                  backgroundPosition: isHovered
                    ? ["0% 0%", "100% 100%"]
                    : "0% 0%",
                }}
                transition={{
                  duration: 2,
                  ease: "linear",
                  repeat: isHovered ? Infinity : 0,
                }}
              />
            </motion.div>

            {/* ================== CONTENT ================== */}
            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Header badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 
                           bg-white/5 px-4 py-2 backdrop-blur-sm sm:mb-8"
              >
                <Sparkles className="h-4 w-4 text-purple-400" />
                <span className="text-xs font-medium tracking-wider text-white/70 sm:text-sm">
                  LET'S COLLABORATE
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                viewport={{ once: true }}
                className="mb-6 max-w-3xl text-3xl font-light leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
              >
                Let's Bring Your{" "}
                <span
                  className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 
                               bg-clip-text font-normal text-transparent"
                >
                  Vision to Life
                </span>
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                viewport={{ once: true }}
                className="mb-10 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base lg:mb-12 lg:text-lg"
              >
                Ready to collaborate or need a creative edit for your next
                project? Drop me a message — I reply within 24 hours.
              </motion.p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                viewport={{ once: true }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                className="mb-10 sm:mb-12 lg:mb-16"
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden rounded-full bg-gradient-to-r 
                             from-purple-500 via-pink-500 to-blue-500 px-8 py-6 text-base font-medium 
                             text-white shadow-2xl shadow-purple-500/30 transition-all duration-500 
                             hover:scale-105 hover:shadow-purple-500/50 sm:px-10 sm:py-7 sm:text-lg"
                >
                  {/* Animated gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600"
                    initial={{ x: "-100%" }}
                    animate={{ x: isHovered ? "0%" : "-100%" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                  {/* Button Content */}
                  <span className="relative z-10 flex items-center gap-2">
                    <Send className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12 sm:h-6 sm:w-6" />
                    <a href="mailto:aryan@example.com">Get In Touch</a>
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 sm:h-6 sm:w-6" />
                  </span>

                  {/* Button glow pulse */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-white/20 blur-xl"
                    animate={{
                      scale: isHovered ? [1, 1.5, 1] : 1,
                      opacity: isHovered ? [0.5, 0, 0.5] : 0,
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </Button>
              </motion.div>

              {/* Divider line */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100px" }}
                transition={{ delay: 0.6, duration: 0.8 }}
                viewport={{ once: true }}
                className="mb-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent sm:mb-10"
              />

              {/* Contact methods cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.7 }}
                viewport={{ once: true }}
                className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6"
              >
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <motion.div
                      key={method.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="group relative overflow-hidden rounded-2xl border border-white/[0.08] 
                                 bg-white/[0.02] p-6 backdrop-blur-sm transition-all duration-300 
                                 hover:border-white/20 hover:bg-white/[0.05]"
                    >
                      {/* Card hover gradient */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${method.gradient} 
                                    opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                      />
                      <div className="relative z-10 flex items-center gap-4">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-xl 
                                        bg-white/5 transition-all duration-300 group-hover:bg-white/10"
                        >
                          <Icon
                            className={`h-6 w-6 transition-all duration-300 ${method.color} group-hover:scale-110`}
                          />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="mb-1 text-xs font-medium text-white/50 transition-colors duration-300 group-hover:text-white/70">
                            {method.label}
                          </p>
                          <p className="text-sm font-light text-white/80 transition-colors duration-300 group-hover:text-white">
                            {method.value}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Response time footer */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.7 }}
                viewport={{ once: true }}
                className="mt-8 text-xs text-white/30 sm:mt-10 sm:text-sm"
              >
                Average response time:{" "}
                <span className="text-purple-400">24 hours</span>
              </motion.p>
            </div>

            {/* Bottom glow effect */}
            <div
              className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-full -translate-x-1/2 
                            opacity-40 [mask-image:linear-gradient(to_top,white,transparent)]"
            >
              <div
                className="h-full w-full 
                              [background:radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.5),transparent_60%)]"
              />
            </div>
          </div>

          {/* Floating particles animation */}
          <div className="pointer-events-none absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-purple-400/30"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 3) * 20}%`,
                }}
                animate={{ y: [0, -30, 0], opacity: [0, 1, 0] }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Grid overlay pattern */}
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
