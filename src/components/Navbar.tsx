"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "work", label: "WORK", href: "/#work" },
  { id: "experience", label: "EXPERIENCE", href: "/#experience" },
  { id: "about", label: "ABOUT", href: "/#about" },
  { id: "skills", label: "SKILLS", href: "/#skills" },
  { id: "contact", label: "CONTACT", href: "/#contact" },
];

export function Navbar({ isSubpage = false }: { isSubpage?: boolean }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState<string>("work");

  useEffect(() => {
    if (isSubpage) return;
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSubpage]);

  return (
    <>
      {/* 3px fixed top scroll-progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="fixed top-0 right-0 left-0 z-[101] h-[3px] bg-[#f97316]"
      />

      <header className="sticky top-0 z-[100] w-full border-b border-white/[0.08] bg-[#0b0d10]/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-[56px] max-w-[1540px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-2.5 sm:h-[64px] sm:flex-nowrap sm:px-9 sm:py-0 lg:h-[72px] lg:px-[clamp(48px,5vw,80px)]">
          <Link
            href="/"
            className="shrink-0 text-[1.125rem] font-medium tracking-[-0.025em] text-[#f4f4f1] transition-opacity duration-200 hover:opacity-70"
          >
            {PROFILE.brandWordmark}
          </Link>

          <nav aria-label="Primary Navigation" className="w-full sm:w-auto">
            <ul className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 sm:justify-end sm:gap-0">
              {NAV_ITEMS.map((item) => {
                const isActive = !isSubpage && activeId === item.id;
                return (
                  <li key={item.id} className="flex shrink-0 items-center">
                    <Link
                      href={item.href}
                      className={`pb-0.5 text-[0.65rem] tracking-[0.05em] transition-colors duration-200 sm:text-[0.75rem] sm:tracking-[0.06em] ${
                        isActive
                          ? "border-b border-[#f97316] font-medium text-[#f4f4f1]"
                          : "border-b border-transparent font-normal text-[#a1a6b0] hover:text-[#f4f4f1]"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <span
                      aria-hidden="true"
                      className="mx-3 hidden text-[0.625rem] text-white/25 sm:inline lg:mx-5"
                    >
                      ·
                    </span>
                  </li>
                );
              })}

              <li className="flex shrink-0 items-center">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 border-b border-transparent pb-0.5 text-[0.65rem] font-medium tracking-[0.05em] text-[#f97316] transition-colors duration-200 hover:border-[#f97316] sm:text-[0.75rem] sm:tracking-[0.06em]"
                >
                  RESUME <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
