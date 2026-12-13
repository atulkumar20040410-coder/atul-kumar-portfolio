"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export function ExperienceAboutEducation() {
  return (
    <>
      {/* EXPERIENCE SECTION (Numbered 2-Column Editorial Rows) */}
      <section
        id="experience"
        aria-label="Experience"
        className="mx-auto w-full max-w-[1540px] border-t border-white/[0.08] px-6 py-[clamp(56px,8vh,96px)] sm:px-9 lg:px-[clamp(48px,5vw,80px)]"
      >
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
              EXPERIENCE
            </div>
            <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.4rem)] font-medium tracking-[-0.03em] text-[#f4f4f1] uppercase">
              Formula Student &amp; Leadership
            </h2>
          </div>
        </div>

        <div className="divide-y divide-white/[0.08]">
          {EXPERIENCE.map((exp) => (
            <motion.div
              key={exp.index}
              initial={{ opacity: 1, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12"
            >
              <div>
                <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
                  {exp.index}
                </div>
                <h3 className="mt-2 text-[clamp(1.4rem,2.2vw,1.875rem)] leading-[1.15] font-medium tracking-[-0.025em] text-[#f4f4f1]">
                  {exp.organization}
                </h3>
                <div className="mt-1 text-[0.9375rem] font-medium text-[#a1a6b0]">{exp.role}</div>
                <div className="mt-2 font-mono text-[0.6875rem] tracking-[0.09em] text-[#707784] uppercase">
                  {exp.context}
                </div>
              </div>

              <div>
                <div className="font-mono text-[0.6875rem] tracking-[0.1em] text-[#707784] uppercase">
                  {exp.period}
                </div>
                <ul className="mt-3 space-y-2.5 text-[0.9375rem] leading-[1.65] text-[#a1a6b0]">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT & EDUCATION TIMELINE */}
      <section
        id="about"
        aria-label="About and Education"
        className="mx-auto w-full max-w-[1540px] border-t border-white/[0.08] px-6 py-[clamp(56px,8vh,96px)] sm:px-9 lg:px-[clamp(48px,5vw,80px)]"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.95fr] lg:gap-16">
          {/* Left Narrative */}
          <div>
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
              ABOUT ME
            </div>
            <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.4rem)] font-medium tracking-[-0.03em] text-[#f4f4f1]">
              Hardware Discipline Meets Data-Driven Simulation.
            </h2>
            <div className="mt-6 space-y-4 text-[0.9375rem] leading-[1.7] text-[#a1a6b0]">
              {PROFILE.aboutParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          {/* Right Education Timeline */}
          <div id="education">
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
              EDUCATION TIMELINE
            </div>
            <div className="mt-6 space-y-6 border-l border-white/[0.12] pl-6">
              {EDUCATION.map((edu) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 1, x: 6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45 }}
                  className="relative rounded-[2px] border border-white/[0.09] bg-[#12151b] p-5"
                >
                  <span className="absolute top-6 -left-[31px] h-3 w-3 rounded-full border-2 border-[#f97316] bg-[#0b0d10]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[0.6875rem] tracking-[0.1em] text-[#f97316]">
                      {edu.index} {edu.period}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-[#f4f4f1]">
                    {edu.institution}
                  </h3>
                  <div className="mt-1 text-sm font-medium text-[#d4d7de]">{edu.degree}</div>
                  <p className="mt-2.5 text-[0.875rem] leading-[1.6] text-[#a1a6b0]">{edu.focus}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS MATRIX */}
      <section
        id="skills"
        aria-label="Technical Skills"
        className="mx-auto w-full max-w-[1540px] border-t border-white/[0.08] px-6 py-[clamp(56px,8vh,96px)] sm:px-9 lg:px-[clamp(48px,5vw,80px)]"
      >
        <div className="mb-10">
          <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
            TECHNICAL CAPABILITIES
          </div>
          <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.4rem)] font-medium tracking-[-0.03em] text-[#f4f4f1] uppercase">
            Tools, Simulation &amp; Manufacturing
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-[2px] border border-white/[0.09] bg-[#12151b] p-5 transition-colors hover:border-white/[0.2]"
            >
              <h3 className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
                {cat.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-[2px] border border-white/[0.09] bg-white/[0.04] px-3 py-1.5 text-[0.8125rem] text-[#d4d7de]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS & ACTIVITIES */}
      <section
        id="achievements"
        aria-label="Achievements and Activities"
        className="mx-auto w-full max-w-[1540px] border-t border-white/[0.08] px-6 py-[clamp(56px,8vh,96px)] sm:px-9 lg:px-[clamp(48px,5vw,80px)]"
      >
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
              ACHIEVEMENTS &amp; ACTIVITIES
            </div>
            <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.4rem)] font-medium tracking-[-0.03em] text-[#f4f4f1] uppercase">
              Competitions, Chapters &amp; Outreach
            </h2>
          </div>

          <a
            href={PROFILE.verifiedLinks.cinematographyPortfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-[0.8125rem] font-medium text-[#f97316] transition-colors hover:border-[#f97316]"
          >
            Cinematography &amp; Visual Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.index}
              className="rounded-[2px] border border-white/[0.09] bg-[#12151b] p-5"
            >
              <div className="font-mono text-[0.6875rem] tracking-[0.1em] text-[#f97316]">
                {ach.index}
              </div>
              <h3 className="mt-2 text-base font-medium text-[#f4f4f1]">{ach.title}</h3>
              <div className="mt-1 font-mono text-[11px] text-[#707784] uppercase">
                {ach.organization}
              </div>
              <p className="mt-3 text-[0.875rem] leading-[1.6] text-[#a1a6b0]">{ach.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
