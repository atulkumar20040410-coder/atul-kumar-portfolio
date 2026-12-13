"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Github, Mail, MapPin, Phone, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send message");
      }
      setStatus("sent");
      setFeedback(data.message || "Message received! You can also reach me directly via email.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err: unknown) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Failed to submit message.");
    }
  };

  return (
    <>
      <section
        id="contact"
        aria-label="Contact"
        className="mx-auto w-full max-w-[1540px] border-t border-white/[0.08] px-6 py-[clamp(56px,9vh,104px)] sm:px-9 lg:px-[clamp(48px,5vw,80px)]"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left Editorial CTA */}
          <div>
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
              CONTACT
            </div>
            <h2 className="mt-3 text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[#f4f4f1]">
              Open to Mechanical Engineering Internships.
            </h2>
            <p className="mt-4 max-w-[460px] text-[0.9375rem] leading-[1.68] text-[#a1a6b0]">
              Seeking Design, Production, Manufacturing, EV, or Simulation internship roles. Reach
              out directly via email, phone, or the inquiry form.
            </p>

            {/* Tiered CTAs inspired by reference */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.verifiedLinks.email}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#f4f4f1] px-6 py-3 text-[0.84375rem] font-medium text-[#0b0d10] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#f97316]"
              >
                {PROFILE.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Atul_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/[0.16] px-5 py-3 text-[0.84375rem] font-medium text-[#f4f4f1] transition-all duration-200 hover:-translate-y-[1px] hover:border-[#f97316] hover:text-[#f97316]"
              >
                Resume PDF <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.verifiedLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/[0.16] rounded-[2px] px-4 py-3 text-[0.8125rem] font-medium text-[#f4f4f1] transition-colors hover:border-[#f97316] hover:text-[#f97316]"
              >
                <Github className="h-3.5 w-3.5" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.verifiedLinks.cinematographyPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-transparent px-2 py-2 text-[0.8125rem] text-[#707784] transition-colors hover:border-[#f4f4f1] hover:text-[#f4f4f1]"
              >
                Visual Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Verified Contact Details */}
            <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-6 text-sm text-[#a1a6b0]">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#f97316]" />
                <span>{PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#f97316]" />
                <span>{PROFILE.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#f97316]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Right Functional Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[2px] border border-white/[0.09] bg-[#12151b] p-6 sm:p-8"
          >
            <div className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-[#f97316]">
              DIRECT MESSAGE
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#a1a6b0]">
                  Name
                </label>
                <input
                  id="contact-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-[2px] border border-white/[0.12] bg-[#0b0d10] px-3.5 py-2.5 text-sm text-[#f4f4f1] placeholder:text-[#707784] focus:border-[#f97316] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#a1a6b0]">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="recruiter@company.com"
                  className="mt-1.5 w-full rounded-[2px] border border-white/[0.12] bg-[#0b0d10] px-3.5 py-2.5 text-sm text-[#f4f4f1] placeholder:text-[#707784] focus:border-[#f97316] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="block text-xs font-medium text-[#a1a6b0]">
                Subject
              </label>
              <input
                id="contact-subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Mechanical Engineering Internship Inquiry"
                className="mt-1.5 w-full rounded-[2px] border border-white/[0.12] bg-[#0b0d10] px-3.5 py-2.5 text-sm text-[#f4f4f1] placeholder:text-[#707784] focus:border-[#f97316] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#a1a6b0]">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share role details, timeline, or project questions..."
                className="mt-1.5 w-full rounded-[2px] border border-white/[0.12] bg-[#0b0d10] px-3.5 py-2.5 text-sm text-[#f4f4f1] placeholder:text-[#707784] focus:border-[#f97316] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                className={`mt-4 flex items-center gap-2 rounded-[2px] border px-3.5 py-2.5 text-xs ${
                  status === "sent"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                }`}
              >
                {status === "sent" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#f97316] px-5 py-2.5 text-[0.84375rem] font-medium text-[#0b0d10] transition hover:bg-[#fb923c] disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>

              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                  subject || "Mechanical Engineering Internship"
                )}&body=${encodeURIComponent(message || "")}`}
                className="text-xs text-[#707784] underline-offset-4 hover:text-[#f4f4f1] hover:underline"
              >
                Or open in mail client ↗
              </a>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#0b0d10]">
        <div className="mx-auto flex max-w-[1540px] flex-wrap items-center justify-between gap-4 px-6 py-7 sm:px-9 lg:px-[clamp(48px,5vw,80px)]">
          <div className="text-[0.875rem] font-medium text-[#a1a6b0]">
            {PROFILE.brandWordmark} · © {new Date().getFullYear()} {PROFILE.name}
          </div>
          <a
            href="#top"
            className="font-mono text-[0.6875rem] tracking-[0.08em] text-[#707784] uppercase transition-colors hover:text-[#f4f4f1]"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </>
  );
}
