"use client";

import { useTranslations, useLocale } from "next-intl";
import { siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import {
  Mail,
  FileText,
  ArrowUp,
  Globe2,
} from "lucide-react";
import { trackContactIntent, trackDownloadCV } from "@/lib/analytics";

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { href: "#projects", label: t("navProjects") },
    { href: "#experience", label: t("navExperience") },
    { href: "#skills", label: t("navSkills") },
    { href: "#contact", label: t("navContact") },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] bg-space-950/90 backdrop-blur-2xl w-full overflow-hidden text-slate-300">
      {/* Top Radiant Line Accent */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent pointer-events-none" />

      {/* Compact Clean Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:py-10">
        {/* Top Row: Identity + Quick Navigation & Social Icons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-7 border-b border-white/[0.06]">
          {/* Left: Compact Brand & Role */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full drop-shadow-[0_0_12px_rgba(0,240,255,0.4)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="footer-ar-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00F0FF" />
                    <stop offset="45%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#818CF8" />
                  </linearGradient>
                  <linearGradient id="footer-thrust-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                <path d="M 12 86 L 39 14 L 54 14 L 27 86 Z" fill="url(#footer-ar-grad)" />
                <path d="M 46 14 L 75 14 C 89 14 98 23 98 37 C 98 50 89 59 75 59 L 55 59 L 50 45 L 73 45 C 80 45 84 41 84 37 C 84 32 80 28 73 28 L 51 28 Z" fill="url(#footer-ar-grad)" />
                <polygon points="25,64 59,64 55,50 21,50" fill="url(#footer-thrust-grad)" />
                <polygon points="57,55 72,55 93,86 78,86" fill="url(#footer-ar-grad)" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Ahmed Ragab
              </h3>
              <p className={`text-xs ${isArabic ? "font-sans" : "font-mono"} text-cyan-400`}>
                {isArabic ? siteConfig.role.ar : siteConfig.role.en}
              </p>
            </div>
          </div>

          {/* Center: Clean Horizontal Nav Links */}
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-cyan-300 transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Compact Social & CV Icons */}
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactIntent("github", { source: "footer" })}
              className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-cyan-400/10 hover:border-cyan-400/40 hover:text-cyan-300 flex items-center justify-center text-slate-300 transition-all"
              aria-label="GitHub"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactIntent("linkedin", { source: "footer" })}
              className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-cyan-400/10 hover:border-cyan-400/40 hover:text-cyan-300 flex items-center justify-center text-slate-300 transition-all"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={() => trackContactIntent("email", { source: "footer" })}
              className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-cyan-400/10 hover:border-cyan-400/40 hover:text-cyan-300 flex items-center justify-center text-slate-300 transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.links.cv}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDownloadCV(locale, "footer")}
              className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-cyan-400/10 hover:border-cyan-400/40 hover:text-cyan-300 flex items-center justify-center text-slate-300 transition-all"
              aria-label="Curriculum Vitae (PDF)"
              title={isArabic ? "تحميل السيرة الذاتية" : "Download CV"}
            >
              <FileText className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Bar: Back to Top on start side (opposite to Chat button on end side in both EN & AR) */}
        <div className={`pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs ${isArabic ? "font-sans" : "font-mono"} text-slate-400`}>
          <button
            onClick={scrollToTop}
            className="min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:text-cyan-300 text-slate-200 transition-all text-xs font-semibold shadow-md active:scale-95 cursor-pointer group shrink-0"
            aria-label={t("backToTop")}
          >
            <span>{t("backToTop")}</span>
            <ArrowUp className="w-4 h-4 text-cyan-400 group-hover:-translate-y-1 transition-transform" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-start sm:text-end sm:pe-36">
            <p>© {new Date().getFullYear()} Ahmed Ragab. {t("rights")}</p>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <Globe2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>{t("location")}</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
