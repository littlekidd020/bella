"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, Globe, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const MaintenancePage = () => {
  const { lang, toggleLang, t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const copy = t.maintenance;

  return (
    <main
      role="main"
      aria-labelledby="maintenance-heading"
      className="relative min-h-screen w-full bg-[#FFEAEF] text-[#593A48] flex flex-col justify-between overflow-hidden font-sans"
    >
      {/* Subtle Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full bg-[#FFD1DC]/55 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[380px] h-[260px] rounded-full bg-[#F05C88]/10 blur-3xl" />
      </div>

      {/* Top Bar: Language Toggle Only */}
      <header className="relative z-10 w-full max-w-3xl mx-auto px-5 pt-5 flex items-center justify-end">
        <button
          type="button"
          onClick={toggleLang}
          aria-label={lang === "cn" ? "Switch to English" : "切换为中文"}
          className="min-h-[44px] min-w-[44px] px-4 rounded-full bg-white/80 hover:bg-white active:scale-[0.98] border border-[#F05C88]/20 shadow-[0_2px_10px_rgba(240,92,136,0.08)] inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-[#593A48] transition-all cursor-pointer"
        >
          <Globe size={15} className="text-[#F05C88]" aria-hidden="true" />
          <span>{lang === "cn" ? "EN" : "中文"}</span>
        </button>
      </header>

      {/* Main Centered Content */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 py-6">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xl flex flex-col items-center text-center"
        >
          {/* Brand Logo */}
          <div className="w-[82%] max-w-[340px] flex items-center justify-center relative overflow-hidden -mb-7 sm:-mb-9">
            <img
              src="/images/age-gate-logo.webp"
              alt="天使小可爱 - Angel Cuties"
              className="w-full h-auto object-contain"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 shadow-[inset_0_0_24px_16px_#FFEAEF] pointer-events-none"
            />
          </div>

          {/* Maintenance Card */}
          <div className="w-full max-w-md mx-auto">
            <div className="p-7 sm:p-9 rounded-[2rem] bg-white/80 backdrop-blur-md border border-[#F05C88]/15 shadow-[0_8px_32px_rgba(240,92,136,0.09)] relative overflow-hidden">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE3EC] border border-[#F05C88]/20 mb-5">
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full bg-[#F05C88] ${
                    shouldReduceMotion ? "" : "animate-rose-pulse"
                  }`}
                />
                <span className="text-[11px] font-bold tracking-[0.22em] text-[#C83D68] uppercase">
                  {copy.badge}
                </span>
              </div>

              {/* Decorated Heading */}
              <div className="flex items-center justify-center gap-3 mb-2">
                <img
                  src="/images/logo-icon.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5 object-contain opacity-75 flex-shrink-0"
                />
                <h1
                  id="maintenance-heading"
                  className="text-2xl sm:text-3xl font-serif font-bold text-[#C83D68] tracking-wider"
                >
                  {copy.title}
                </h1>
                <img
                  src="/images/logo-icon.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5 object-contain opacity-75 flex-shrink-0"
                />
              </div>

              <p className="text-xs sm:text-[13px] font-medium tracking-[0.25em] text-[#7D5566] uppercase mb-5">
                {copy.subtitle}
              </p>

              {/* Hairline Heart Divider */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-3 max-w-[180px] mx-auto mb-5"
              >
                <div className="flex-1 h-[1px] bg-[#F05C88]/25" />
                <span className="text-[#F05C88] text-xs opacity-75">♥</span>
                <div className="flex-1 h-[1px] bg-[#F05C88]/25" />
              </div>

              {/* Message */}
              <div className="space-y-2 text-[#593A48] text-[14px] sm:text-[15px] leading-relaxed mb-7">
                {copy.message.split("\n").map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>

              {/* Status Pill Box */}
              <div className="rounded-2xl bg-[#FFF5F8] border border-[#F05C88]/15 px-4 py-3.5 flex items-center justify-center gap-2.5 text-xs sm:text-[13px] text-[#593A48]">
                <Clock
                  size={16}
                  className="text-[#F05C88] flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#7D5566]">
                  {copy.statusLabel}:
                </span>
                <span className="font-medium text-[#593A48]">
                  {copy.statusValue}
                </span>
                <Sparkles
                  size={14}
                  className="text-[#F05C88]/70 flex-shrink-0 hidden sm:inline"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#593A48]/55 font-medium">
          {copy.footer}
        </p>
      </footer>
    </main>
  );
};

export default MaintenancePage;
