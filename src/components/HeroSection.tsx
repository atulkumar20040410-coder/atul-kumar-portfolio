"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, ArrowUpRight, Phone, Github } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EngineeringSchematic } from "./EngineeringSchematics";

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Hero Introduction"
      className="relative flex min-h-[calc(88vh-72px)] flex-col justify-between pt-[clamp(48px,9vh,112px)] pb-12"
    >
      <div className="mx-auto grid w-full max-w-[1540px] grid-cols-1 items-center gap-10 px-6 sm:px-9 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12 lg:px-[clamp(48px,5vw,80px)]">
        {/* Left Display Column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 flex items-center gap-3 font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]"
          >
            <span className="h-[1px] w-7 bg-[#f97316]" />
            <span>{PROFILE.name.toUpperCase()}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.5rem,5.1vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.04em] text-[#f4f4f1]"
          >
            Engineering Ideas
            <br />
            Into Reality.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-mono text-[0.75rem] tracking-[0.06em] text-[#a1a6b0] uppercase"
          >
            {PROFILE.positioning}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-[540px] text-[0.9375rem] leading-[1.68] text-[#a1a6b0]"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Primary Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#f4f4f1] px-6 py-3 text-[0.84375rem] font-medium text-[#0b0d10] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#f97316] hover:text-[#0b0d10]"
            >
              View My Work
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Atul_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-[2px] border border-white/[0.16] bg-transparent px-5 py-3 text-[0.84375rem] font-medium text-[#f4f4f1] transition-all duration-200 hover:-translate-y-[1px] hover:border-[#f97316] hover:text-[#f97316]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 border-b border-transparent px-2 py-2 text-[0.8125rem] font-medium text-[#a1a6b0] transition-all duration-200 hover:border-[#f4f4f1] hover:text-[#f4f4f1]"
            >
              Contact Me <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Verified Direct Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.44 }}
            className="mt-7 flex flex-wrap items-center gap-5 text-[0.8125rem] text-[#707784]"
          >
            <a
              href={PROFILE.verifiedLinks.email}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f4f4f1]"
            >
              <Mail className="h-3.5 w-3.5 text-[#f97316]" />
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f4f4f1]"
            >
              <Phone className="h-3.5 w-3.5 text-[#f97316]" />
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.verifiedLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f4f4f1]"
            >
              <Github className="h-3.5 w-3.5 text-[#f97316]" />
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.verifiedLinks.cinematographyPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#f4f4f1]"
            >
              Visual Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Right CAD Visual Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:pl-4"
        >
          <EngineeringSchematic type="hero-chassis" />
        </motion.div>
      </div>

      {/* Minimal Scroll Anchor */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mx-auto mt-10 w-full max-w-[1540px] px-6 sm:px-9 lg:px-[clamp(48px,5vw,80px)]"
      >
        <a
          href="#work"
          aria-label="Scroll to Featured Engineering Work"
          className="inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.1em] text-[#707784] transition-all duration-200 hover:translate-y-0.5 hover:text-[#f4f4f1]"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#f97316]" />
          SCROLL TO SELECTED WORK
        </a>
      </motion.div>
    </section>
  );
}
