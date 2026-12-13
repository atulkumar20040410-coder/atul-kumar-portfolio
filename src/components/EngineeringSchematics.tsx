"use client";

import React from "react";
import { motion } from "framer-motion";

interface SchematicProps {
  type: "hero-chassis" | "watt-link" | "condenser" | "cfd-tank" | "portal";
  className?: string;
}

export function EngineeringSchematic({ type, className = "" }: SchematicProps) {
  if (type === "hero-chassis") {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-white/[0.1] bg-[#0e1116] p-4 ${className}`}
      >
        <div className="cad-subgrid-bg absolute inset-0 opacity-80" />
        {/* CAD Viewport Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-2 font-mono text-[10px] tracking-[0.1em] text-[#707784]">
          <span>CAD VIEWPORT // FS-HYBRID SPACEFRAME</span>
          <span className="text-[#f97316]">ISO VIEW · REV 2026</span>
        </div>

        {/* Technical Spaceframe & Linkage Blueprint */}
        <svg
          viewBox="0 0 640 360"
          className="relative z-10 mt-1 h-[calc(100%-36px)] w-full"
          fill="none"
          aria-label="Formula Student tubular space-frame CAD wireframe schematic"
        >
          {/* Construction axes */}
          <line x1="36" y1="312" x2="604" y2="312" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
          <line x1="84" y1="36" x2="84" y2="332" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />

          {/* Wheel envelope circles */}
          <circle cx="155" cy="248" r="56" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" strokeDasharray="5 4" />
          <circle cx="155" cy="248" r="24" stroke="rgba(249,115,22,0.45)" strokeWidth="1.2" />
          <circle cx="490" cy="248" r="56" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" strokeDasharray="5 4" />
          <circle cx="490" cy="248" r="24" stroke="rgba(249,115,22,0.45)" strokeWidth="1.2" />

          {/* Tubular Spaceframe Chassis */}
          <motion.path
            d="M125 235 L188 182 L272 178 L342 110 L402 110 L435 162 L515 178 L525 235 L430 245 L205 245 Z"
            stroke="#f4f4f1"
            strokeWidth="2"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Triangulated Structural Members */}
          <motion.path
            d="M188 182 L205 245 M188 182 L272 245 M272 178 L272 245 M272 178 L342 245 M342 110 L342 245 M402 110 L430 245 M342 110 L430 245 M435 162 L430 245 M435 162 L525 235 M272 178 L435 162"
            stroke="rgba(249,115,22,0.75)"
            strokeWidth="1.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Weld Node Markers */}
          {[
            [188, 182],
            [272, 178],
            [342, 110],
            [402, 110],
            [435, 162],
            [205, 245],
            [342, 245],
            [430, 245],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#0b0d10" stroke="#f97316" strokeWidth="1.5" />
          ))}

          {/* Dimension callouts */}
          <line x1="155" y1="324" x2="490" y2="324" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <line x1="155" y1="318" x2="155" y2="330" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <line x1="490" y1="318" x2="490" y2="330" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <text x="322" y="340" textAnchor="middle" fill="#a1a6b0" fontSize="10" fontFamily="monospace">
            CHASSIS WELDING &amp; FABRICATION · TEAM UTTEJIT
          </text>
          <text x="372" y="96" textAnchor="middle" fill="#f97316" fontSize="10" fontFamily="monospace">
            MAIN ROLL HOOP
          </text>
        </svg>

        {/* Corner Registration Marks */}
        <span className="pointer-events-none absolute bottom-2.5 left-4 font-mono text-[10px] text-[#707784]">
          VIT VELLORE · IIT MADRAS
        </span>
        <span className="pointer-events-none absolute right-4 bottom-2.5 font-mono text-[10px] text-[#707784]">
          SCALE: SCHEMATIC
        </span>
      </div>
    );
  }

  if (type === "watt-link") {
    return (
      <svg viewBox="0 0 800 450" className={`h-full w-full ${className}`} fill="none" aria-label="Watt's linkage kinematic schematic">
        <rect width="800" height="450" fill="#0d1015" />
        {/* Grid */}
        <path d="M0 90 H800 M0 180 H800 M0 270 H800 M0 360 H800 M160 0 V450 M320 0 V450 M480 0 V450 M640 0 V450" stroke="rgba(255,255,255,0.04)" />
        {/* Base Rigid Frame */}
        <rect x="130" y="340" width="540" height="18" rx="2" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        {/* Left & Right Rockers (Watt's linkage) */}
        <circle cx="170" cy="230" r="7" fill="#0d1015" stroke="#f97316" strokeWidth="2" />
        <circle cx="630" cy="230" r="7" fill="#0d1015" stroke="#f97316" strokeWidth="2" />
        <line x1="170" y1="230" x2="340" y2="175" stroke="#f4f4f1" strokeWidth="2.5" />
        <line x1="630" y1="230" x2="460" y2="285" stroke="#f4f4f1" strokeWidth="2.5" />
        {/* Coupler Link */}
        <line x1="340" y1="175" x2="460" y2="285" stroke="#f97316" strokeWidth="3" />
        <circle cx="340" cy="175" r="5" fill="#f97316" />
        <circle cx="460" cy="285" r="5" fill="#f97316" />
        {/* Straight-line Midpoint Locus */}
        <line x1="400" y1="125" x2="400" y2="335" stroke="rgba(249,115,22,0.5)" strokeDasharray="5 4" strokeWidth="1.5" />
        <circle cx="400" cy="230" r="8" fill="#f97316" />
        {/* Stretcher Bed Platform */}
        <rect x="210" y="132" width="380" height="20" rx="2" stroke="#f4f4f1" strokeWidth="2" fill="rgba(255,255,255,0.04)" />
        <line x1="400" y1="152" x2="400" y2="230" stroke="#f4f4f1" strokeWidth="2" />
        {/* Helical Spring Coils (left & right) */}
        <path d="M240 152 L226 175 L254 195 L226 215 L254 235 L226 255 L254 275 L240 340" stroke="rgba(161,166,176,0.75)" strokeWidth="1.8" />
        <path d="M560 152 L546 175 L574 195 L546 215 L574 235 L546 255 L574 275 L560 340" stroke="rgba(161,166,176,0.75)" strokeWidth="1.8" />
        {/* Annotations */}
        <text x="400" y="70" textAnchor="middle" fill="#f4f4f1" fontSize="14" fontFamily="monospace">
          WATT&apos;S LINKAGE VERTICAL STRAIGHT-LINE GUIDANCE
        </text>
        <text x="400" y="96" textAnchor="middle" fill="#f97316" fontSize="12" fontFamily="monospace">
          56–70% LOWER PEAK CHEST JOLT · 60 KG PATIENT MODEL
        </text>
        <text x="170" y="260" textAnchor="middle" fill="#707784" fontSize="11" fontFamily="monospace">FIXED PIVOT A</text>
        <text x="630" y="260" textAnchor="middle" fill="#707784" fontSize="11" fontFamily="monospace">FIXED PIVOT B</text>
      </svg>
    );
  }

  if (type === "condenser") {
    return (
      <svg viewBox="0 0 800 450" className={`h-full w-full ${className}`} fill="none" aria-label="Condenser digital twin schematic">
        <rect width="800" height="450" fill="#0d1015" />
        <path d="M0 90 H800 M0 180 H800 M0 270 H800 M0 360 H800 M160 0 V450 M320 0 V450 M480 0 V450 M640 0 V450" stroke="rgba(255,255,255,0.04)" />
        {/* Condenser Shell */}
        <rect x="130" y="135" width="320" height="175" rx="6" stroke="#f4f4f1" strokeWidth="2" />
        {/* Internal Tube Bundle */}
        <path d="M130 185 H450 M130 222 H450 M130 259 H450" stroke="rgba(249,115,22,0.7)" strokeWidth="2" />
        {/* Blocked tube indicator */}
        <line x1="255" y1="222" x2="325" y2="222" stroke="#ef4444" strokeWidth="5" />
        <text x="290" y="210" textAnchor="middle" fill="#ef4444" fontSize="10" fontFamily="monospace">30% / 45% FOULING TEST</text>
        {/* Data Pipeline Box */}
        <rect x="505" y="125" width="210" height="195" rx="4" stroke="rgba(249,115,22,0.65)" strokeWidth="1.5" fill="rgba(249,115,22,0.05)" />
        <text x="610" y="155" textAnchor="middle" fill="#f4f4f1" fontSize="12" fontFamily="monospace">DIGITAL TWIN PIPELINE</text>
        <text x="610" y="190" textAnchor="middle" fill="#a1a6b0" fontSize="11" fontFamily="monospace">1. Unit Conversion</text>
        <text x="610" y="218" textAnchor="middle" fill="#a1a6b0" fontSize="11" fontFamily="monospace">2. Quality Filtering</text>
        <text x="610" y="246" textAnchor="middle" fill="#a1a6b0" fontSize="11" fontFamily="monospace">3. Steady-State Detector</text>
        <text x="610" y="286" textAnchor="middle" fill="#22c55e" fontSize="11" fontFamily="monospace">0 FALSE ALERTS / 14 DAYS</text>
        {/* Connector */}
        <line x1="450" y1="222" x2="505" y2="222" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="400" y="72" textAnchor="middle" fill="#f4f4f1" fontSize="14" fontFamily="monospace">
          CONDENSER THERMAL HEALTH DIGITAL TWIN
        </text>
      </svg>
    );
  }

  if (type === "cfd-tank") {
    return (
      <svg viewBox="0 0 800 450" className={`h-full w-full ${className}`} fill="none" aria-label="CFD sedimentation tank schematic">
        <rect width="800" height="450" fill="#0d1015" />
        <path d="M0 90 H800 M0 180 H800 M0 270 H800 M0 360 H800 M160 0 V450 M320 0 V450 M480 0 V450 M640 0 V450" stroke="rgba(255,255,255,0.04)" />
        {/* 2D Rectangular Tank */}
        <path d="M110 155 H690 V335 H110 Z" stroke="#f4f4f1" strokeWidth="2" />
        {/* Inlet & Outlet */}
        <path d="M55 180 H110 M690 180 H745" stroke="#38bdf8" strokeWidth="4" />
        <text x="82" y="165" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace">INLET</text>
        <text x="718" y="165" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace">OUTLET</text>
        {/* Flow streamlines */}
        <path d="M110 180 C240 180, 420 175, 690 180" stroke="rgba(56,189,248,0.6)" strokeWidth="1.5" />
        <path d="M110 186 C220 220, 440 230, 690 184" stroke="rgba(56,189,248,0.4)" strokeWidth="1.2" />
        {/* Large particle settling path */}
        <path d="M110 188 Q215 245 275 332" stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx="275" cy="330" r="5" fill="#f97316" />
        <text x="275" y="362" textAnchor="middle" fill="#f97316" fontSize="11" fontFamily="monospace">LARGER PARTICLES SETTLE SOONER</text>
        {/* Fine particle escape path */}
        <path d="M110 182 Q400 205 690 182" stroke="#a855f7" strokeWidth="2" strokeDasharray="4 4" />
        <text x="515" y="232" textAnchor="middle" fill="#c084fc" fontSize="11" fontFamily="monospace">FINER PARTICLES ENTRAINED TO OUTLET</text>
        <text x="400" y="72" textAnchor="middle" fill="#f4f4f1" fontSize="14" fontFamily="monospace">
          2D ANSYS FLUENT SEDIMENTATION TANK SIMULATION
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 800 450" className={`h-full w-full ${className}`} fill="none" aria-label="Examination management portal architecture">
      <rect width="800" height="450" fill="#0d1015" />
      <path d="M0 90 H800 M0 180 H800 M0 270 H800 M0 360 H800 M160 0 V450 M320 0 V450 M480 0 V450 M640 0 V450" stroke="rgba(255,255,255,0.04)" />
      {[
        { x: 115, title: "ADMIN ROLE", sub: "Exam & Slot Config" },
        { x: 325, title: "EXAMINER ROLE", sub: "Rubric Scorecards" },
        { x: 535, title: "STUDENT ROLE", sub: "1 Active Booking Rule" },
      ].map((b) => (
        <g key={b.title}>
          <rect x={b.x} y="125" width="150" height="80" rx="3" stroke="#f4f4f1" strokeWidth="1.5" fill="rgba(255,255,255,0.03)" />
          <text x={b.x + 75} y="160" textAnchor="middle" fill="#f4f4f1" fontSize="12" fontFamily="monospace">{b.title}</text>
          <text x={b.x + 75} y="182" textAnchor="middle" fill="#a1a6b0" fontSize="10" fontFamily="monospace">{b.sub}</text>
          <line x1={b.x + 75} y1="205" x2={b.x + 75} y2="265" stroke="rgba(249,115,22,0.7)" strokeWidth="1.5" />
        </g>
      ))}
      <rect x="165" y="265" width="470" height="86" rx="3" stroke="#f97316" strokeWidth="1.8" fill="rgba(249,115,22,0.06)" />
      <text x="400" y="302" textAnchor="middle" fill="#f4f4f1" fontSize="13" fontFamily="monospace">
        FLASK + SQLALCHEMY · 10-TABLE SQLITE SCHEMA
      </text>
      <text x="400" y="326" textAnchor="middle" fill="#f97316" fontSize="11" fontFamily="monospace">
        SCRYPT HASHING · RBAC · JSON API · 18 UNIT TESTS
      </text>
      <text x="400" y="72" textAnchor="middle" fill="#f4f4f1" fontSize="14" fontFamily="monospace">
        EXAMINATION MANAGEMENT PORTAL ARCHITECTURE
      </text>
    </svg>
  );
}
