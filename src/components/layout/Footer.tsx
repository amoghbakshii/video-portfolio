"use client";

import React, { useState } from "react";
import {
  Instagram,
  Youtube,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  Heart,
  Sparkles,
} from "lucide-react";

/**
 * Footer Component
 * ---------------------------------------------------------
 * Responsive footer with three columns: brand/contact info,
 * quick links, social media, and CTA. Includes back-to-top,
 * animated backgrounds, and hover states.
 * ---------------------------------------------------------
 */
export const Footer = () => {
  // Track hovered social icon for animated state
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  // Social media links for third column
  const socialLinks = [
    {
      icon: Instagram,
      href: "#",
      label: "Instagram",
      color: "hover:text-pink-400",
      bgGradient: "hover:from-pink-500/20 hover:to-rose-500/20",
    },
    {
      icon: Youtube,
      href: "#",
      label: "YouTube",
      color: "hover:text-red-400",
      bgGradient: "hover:from-red-500/20 hover:to-orange-500/20",
    },
    {
      icon: Linkedin,
      href: "#",
      label: "LinkedIn",
      color: "hover:text-blue-400",
      bgGradient: "hover:from-blue-500/20 hover:to-cyan-500/20",
    },
    {
      icon: Mail,
      href: "mailto:aryan@example.com",
      label: "Email",
      color: "hover:text-purple-400",
      bgGradient: "hover:from-purple-500/20 hover:to-violet-500/20",
    },
  ];

  // Quick navigation links for middle column
  const quickLinks = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  // Back-to-top scroll handler
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full overflow-hidden bg-black">
      {/* Top border gradient accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Background gradient base */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950 to-black" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-20">
        {/* --------- FOOTER GRID WRAPPER --------- */}
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* BRAND AND CONTACT INFO */}
          <div className="lg:col-span-5">
            <div className="space-y-4 sm:space-y-6">
              {/* Logo/Name */}
              <h3 className="text-2xl font-light tracking-tight text-white sm:text-3xl lg:text-4xl">
                Aryan{" "}
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text font-normal text-transparent">
                  Kapoor
                </span>
              </h3>
              {/* Tagline */}
              <p className="max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
                Crafting visual stories that move people. Every frame, every
                cut, every emotion — intentional.
              </p>
              {/* Contact Info */}
              <div className="space-y-2 text-sm text-white/50">
                <div className="flex items-center gap-2 transition-colors duration-300 hover:text-white/70">
                  <MapPin className="h-4 w-4 text-purple-400" />
                  <span>Mumbai, India</span>
                </div>
                <div className="flex items-center gap-2 transition-colors duration-300 hover:text-white/70">
                  <Phone className="h-4 w-4 text-blue-400" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-2 transition-colors duration-300 hover:text-white/70">
                  <Mail className="h-4 w-4 text-pink-400" />
                  <span>aryan@example.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* QUICK LINKS COLUMN */}
          <div className="lg:col-span-3">
            <div className="space-y-4 sm:space-y-6">
              <h4 className="text-sm font-medium tracking-wider text-white/70 sm:text-base">
                QUICK LINKS
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/60 transition-all duration-300 hover:text-white sm:text-base"
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .querySelector(link.href)
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      <span className="h-px w-0 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-4" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* SOCIAL AND NEWSLETTER CTA COLUMN */}
          <div className="lg:col-span-4">
            <div className="space-y-6">
              <h4 className="text-sm font-medium tracking-wider text-white/70 sm:text-base">
                CONNECT WITH ME
              </h4>
              {/* Social media links */}
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      onMouseEnter={() => setHoveredSocial(index)}
                      onMouseLeave={() => setHoveredSocial(null)}
                      className={`group relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-white/30 hover:bg-white/10 hover:-translate-y-1 ${social.color}`}
                      aria-label={social.label}
                    >
                      <Icon className="relative z-10 h-5 w-5 text-white/70 transition-colors duration-300 group-hover:text-current" />
                      {/* Glow accent on hover */}
                      <div
                        className={`absolute inset-0 rounded-xl bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${social.bgGradient}`}
                      />
                      {hoveredSocial === index && (
                        <div className="absolute inset-0 animate-ping rounded-xl bg-current opacity-20" />
                      )}
                    </a>
                  );
                })}
              </div>
              {/* CTA/Newsletter box */}
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 p-5 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-white/20 hover:shadow-xl hover:shadow-purple-500/10">
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 animate-pulse text-purple-400" />
                    <p className="text-sm font-medium text-white">
                      Let's Create Together
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-white/60">
                    Have a project in mind? Let's turn your vision into reality.
                  </p>
                  <button
                    onClick={() =>
                      document
                        .getElementById("contact")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="flex items-center gap-2 text-xs font-medium text-purple-400 transition-all duration-300 hover:gap-3 hover:text-purple-300"
                  >
                    Start a conversation
                    <ArrowUp className="h-3 w-3 rotate-45 transition-transform duration-300 group-hover:rotate-90" />
                  </button>
                </div>
                {/* Gradient on hover accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-blue-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </div>
          </div>
        </div>

        {/* Divider line accent */}
        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent sm:my-10 lg:my-12" />

        {/* --------- BOTTOM BAR --------- */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Copyright & credits */}
          <p className="flex items-center gap-2 text-xs text-white/40 sm:text-sm">
            <span>© 2025 Aryan Kapoor</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              Built by Amogh Bakshi using Next.js
            </span>
          </p>
          {/* Back to Top CTA */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/60 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-white/20 hover:bg-white/10 hover:text-white hover:-translate-y-1 active:scale-95 sm:text-sm"
          >
            Back to Top
            <ArrowUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>

      {/* Bottom glowing blur accent */}
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-full -translate-x-1/2 opacity-30 [mask-image:linear-gradient(to_top,white,transparent)]">
        <div className="h-full w-full [background:radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.3),transparent_70%)]" />
      </div>
      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:50px_50px] opacity-10" />
    </footer>
  );
};
