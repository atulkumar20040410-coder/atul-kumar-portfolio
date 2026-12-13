import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceAboutEducation } from "@/components/ExperienceAboutEducation";
import { ContactFooter } from "@/components/ContactFooter";

export default function PortfolioHomePage() {
  return (
    <div className="cad-grid-bg min-h-screen bg-[#0b0d10] text-[#f4f4f1]">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ExperienceAboutEducation />
        <ContactFooter />
      </main>
    </div>
  );
}
