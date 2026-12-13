"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus, Minus, Image as ImageIcon } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { EngineeringSchematic } from "./EngineeringSchematics";

function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      id={project.slug}
      initial={{ opacity: 1, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="border-t border-white/[0.08] pt-10 pb-14 lg:pt-14 lg:pb-20"
    >
      {/* Header Row (Reference style: index + uppercase title on left, specs/metrics on right) */}
      <div className="mb-7 grid grid-cols-1 items-end gap-4 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
        <div>
          <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
            {project.index} {project.category.toUpperCase()}
          </div>
          <h3 className="mt-2 text-[clamp(1.6rem,2.8vw,2.45rem)] leading-[1.1] font-medium tracking-[-0.03em] text-[#f4f4f1]">
            {project.title}
          </h3>
          <p className="mt-2 font-mono text-[0.75rem] tracking-[0.06em] text-[#707784]">
            {project.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 lg:justify-end">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-[2px] border border-white/[0.09] bg-[#12151b] px-3.5 py-2"
            >
              <div className="font-mono text-[10px] tracking-[0.08em] text-[#707784] uppercase">
                {m.label}
              </div>
              <div className="mt-0.5 text-sm font-medium text-[#f4f4f1]">{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 16:9 Interactive CAD / Schematic Viewport + Summary Split */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
        <Link
          href={`/projects/${project.slug}`}
          className="group relative block aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-white/[0.09] bg-[#0d1015] shadow-[0_4px_20px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-white/[0.24] hover:shadow-[0_14px_36px_rgba(0,0,0,0.65)] active:scale-[0.997]"
        >
          <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.018]">
            <EngineeringSchematic type={project.schematicType} />
          </div>
          <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex translate-y-1 items-center gap-1 rounded-[2px] border border-white/15 bg-[#0b0d10]/90 px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#f4f4f1] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            OPEN CASE STUDY <ArrowUpRight className="h-3.5 w-3.5 text-[#f97316]" />
          </span>
        </Link>

        <div className="flex flex-col justify-between space-y-5">
          <p className="text-[0.9375rem] leading-[1.68] text-[#a1a6b0]">{project.summary}</p>

          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-[2px] border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 text-[0.75rem] text-[#a1a6b0]"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* Action Links Row */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-[0.8125rem]">
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-medium text-[#f4f4f1] transition-colors hover:border-[#f97316] hover:text-[#f97316]"
            >
              Full Engineering Case Study
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-medium text-[#a1a6b0] transition-colors hover:border-white/40 hover:text-[#f4f4f1]"
            >
              {expanded ? (
                <>
                  Hide technical brief <Minus className="h-3.5 w-3.5 text-[#f97316]" />
                </>
              ) : (
                <>
                  Expand technical brief <Plus className="h-3.5 w-3.5 text-[#f97316]" />
                </>
              )}
            </button>

            {project.externalLink && (
              <a
                href={project.externalLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 border-b border-transparent pb-0.5 font-medium text-[#f97316] transition-colors hover:border-[#f97316]"
              >
                {project.externalLink.label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Inline Engineering Breakdown */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 grid grid-cols-1 gap-6 rounded-[2px] border border-white/[0.09] bg-[#12151b] p-6 lg:grid-cols-3"
        >
          <div>
            <h4 className="font-mono text-[0.6875rem] font-medium tracking-[0.1em] text-[#f97316] uppercase">
              Problem Statement
            </h4>
            <p className="mt-2 text-[0.875rem] leading-[1.65] text-[#a1a6b0]">
              {project.problemStatement}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[0.6875rem] font-medium tracking-[0.1em] text-[#f97316] uppercase">
              Engineering Approach &amp; Contribution
            </h4>
            <p className="mt-2 text-[0.875rem] leading-[1.65] text-[#a1a6b0]">
              {project.engineeringApproach}
            </p>
            <p className="mt-2 text-[0.8125rem] leading-[1.6] text-[#707784]">
              {project.contribution}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-[0.6875rem] font-medium tracking-[0.1em] text-[#f97316] uppercase">
              Verified Results &amp; Learnings
            </h4>
            <ul className="mt-2 space-y-1.5 text-[0.875rem] leading-[1.6] text-[#a1a6b0]">
              {project.resultsAndLearnings.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f97316]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-[2px] border border-dashed border-white/[0.14] bg-[#0b0d10]/60 p-3 text-xs text-[#707784]">
              <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] text-[#a1a6b0] uppercase">
                <ImageIcon className="h-3.5 w-3.5 text-[#f97316]" />
                Media / CAD Gallery Slot
              </div>
              <p className="mt-1">{project.mediaPlaceholders[0]?.caption}</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="work"
      aria-label="Featured Engineering Projects"
      className="mx-auto w-full max-w-[1540px] px-6 py-[clamp(48px,7vh,88px)] sm:px-9 lg:px-[clamp(48px,5vw,80px)]"
    >
      {/* Section Intro */}
      <div className="mb-10 grid grid-cols-1 items-end gap-4 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
        <div>
          <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
            SELECTED ENGINEERING WORK
          </div>
          <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.4rem)] font-medium tracking-[-0.03em] text-[#f4f4f1] uppercase">
            Mechanical Design, Simulation &amp; Systems
          </h2>
        </div>
        <p className="text-[0.875rem] leading-[1.6] text-[#707784]">
          Four technical projects spanning SolidWorks mechanism synthesis, thermal digital twins,
          ANSYS Fluent CFD, and database-backed engineering tools — documented directly from verified coursework and lab evaluations.
        </p>
      </div>

      <div>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
