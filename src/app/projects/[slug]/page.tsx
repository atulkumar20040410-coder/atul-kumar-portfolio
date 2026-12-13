import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { EngineeringSchematic } from "@/components/EngineeringSchematics";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }

  return (
    <div className="cad-grid-bg min-h-screen bg-[#0b0d10] text-[#f4f4f1]">
      <Navbar isSubpage />

      <main className="mx-auto max-w-[1540px] px-6 py-12 sm:px-9 lg:px-[clamp(48px,5vw,80px)] lg:py-16">
        <Link
          href={`/#${project.slug}`}
          className="inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.06em] text-[#a1a6b0] transition-colors hover:text-[#f97316]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to portfolio
        </Link>

        {/* Header Banner */}
        <div className="mt-8 grid grid-cols-1 items-end gap-6 border-b border-white/[0.08] pb-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
              {project.index} {project.category.toUpperCase()}
            </div>
            <h1 className="mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.03em]">
              {project.title}
            </h1>
            <p className="mt-3 font-mono text-xs tracking-[0.06em] text-[#707784]">
              {project.subtitle}
            </p>
            <p className="mt-5 max-w-[680px] text-[0.9375rem] leading-[1.7] text-[#a1a6b0]">
              {project.overview}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            {project.externalLink && (
              <a
                href={project.externalLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#f4f4f1] px-5 py-3 text-[0.84375rem] font-medium text-[#0b0d10] transition hover:bg-[#f97316]"
              >
                {project.externalLink.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-[2px] border border-white/[0.09] bg-[#12151b] p-5"
            >
              <div className="font-mono text-[11px] tracking-[0.08em] text-[#707784] uppercase">
                {m.label}
              </div>
              <div className="mt-1.5 text-xl font-medium text-[#f4f4f1]">{m.value}</div>
            </div>
          ))}
        </div>

        {/* Primary Schematic Showcase */}
        <div className="mt-10 aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-white/[0.1] bg-[#0d1015]">
          <EngineeringSchematic type={project.schematicType} />
        </div>

        {/* Structured Engineering Breakdown */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-[2px] border border-white/[0.09] bg-[#12151b] p-6">
            <h2 className="font-mono text-xs font-medium tracking-[0.1em] text-[#f97316] uppercase">
              01 / Problem Statement
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#a1a6b0]">
              {project.problemStatement}
            </p>
          </div>

          <div className="rounded-[2px] border border-white/[0.09] bg-[#12151b] p-6">
            <h2 className="font-mono text-xs font-medium tracking-[0.1em] text-[#f97316] uppercase">
              02 / Engineering Approach
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#a1a6b0]">
              {project.engineeringApproach}
            </p>
          </div>

          <div className="rounded-[2px] border border-white/[0.09] bg-[#12151b] p-6">
            <h2 className="font-mono text-xs font-medium tracking-[0.1em] text-[#f97316] uppercase">
              03 / My Contribution &amp; Tools
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#a1a6b0]">
              {project.contribution}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-[2px] border border-white/[0.09] bg-white/[0.04] px-3 py-1 text-xs text-[#d4d7de]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[2px] border border-white/[0.09] bg-[#12151b] p-6">
            <h2 className="font-mono text-xs font-medium tracking-[0.1em] text-[#f97316] uppercase">
              04 / Results &amp; Learnings
            </h2>
            <ul className="mt-3 space-y-2.5 text-[0.9375rem] leading-[1.68] text-[#a1a6b0]">
              {project.resultsAndLearnings.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Media / Gallery Placeholders */}
        <div className="mt-12">
          <div className="font-mono text-xs font-medium tracking-[0.1em] text-[#f97316] uppercase">
            05 / CAD &amp; Experimental Media Gallery
          </div>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.mediaPlaceholders.map((slot) => (
              <div
                key={slot.label}
                className="flex aspect-[16/9] flex-col items-center justify-center rounded-[2px] border border-dashed border-white/[0.16] bg-[#12151b]/70 p-6 text-center"
              >
                <ImageIcon className="h-7 w-7 text-[#f97316]" />
                <div className="mt-3 font-mono text-xs font-medium text-[#f4f4f1] uppercase">
                  {slot.label}
                </div>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#707784]">
                  {slot.caption}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-[2px] border border-white/[0.16] px-5 py-2.5 text-sm font-medium text-[#f4f4f1] hover:border-[#f97316] hover:text-[#f97316]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Selected Work
          </Link>
          {project.externalLink && (
            <a
              href={project.externalLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#f4f4f1] px-5 py-2.5 text-sm font-medium text-[#0b0d10] hover:bg-[#f97316]"
            >
              {project.externalLink.label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </main>
    </div>
  );
}
