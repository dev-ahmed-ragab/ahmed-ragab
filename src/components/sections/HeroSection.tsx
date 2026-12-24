"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTranslations, useLocale } from "next-intl";
import { siteConfig } from "@/config/site";
import { Download, Mail, Terminal, Layers, Cpu, ArrowDown } from "lucide-react";
import { FloatingAstronaut } from "@/components/cosmic/FloatingAstronaut";
import { RingedPlanet } from "@/components/cosmic/CelestialElements";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { trackContactIntent, trackDownloadCV } from "@/lib/analytics";

const LottieSatellite = dynamic(
  () => import("@/components/cosmic/CelestialElements").then((m) => m.LottieSatellite),
  { ssr: false }
);

export function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const [showDesktopDecor, setShowDesktopDecor] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setShowDesktopDecor(window.innerWidth >= 640);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100dvh-2rem)] sm:min-h-[84vh] flex items-center justify-center pt-16 pb-6 sm:pt-24 sm:pb-10 px-4 sm:px-6 lg:px-8 w-full overflow-hidden"
    >
      {/* Ambient nebula glows */}
      <div className="absolute top-1/4 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[540px] h-[260px] sm:h-[540px] bg-nebula-indigo/15 rounded-full blur-[90px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 end-4 sm:end-10 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-nebula-cyan/12 rounded-full blur-[80px] sm:blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 -start-10 sm:-start-20 w-[220px] sm:w-[280px] h-[220px] sm:h-[280px] bg-nebula-violet/10 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 md:gap-8 lg:gap-12 items-center">

        {/* Left Column (Below astronaut on mobile, First on Tablet/Desktop >= 768px) */}
        <div className="order-2 md:order-1 md:col-span-7 flex flex-col items-start space-y-2.5 sm:space-y-4 text-start w-full">

          {/* Minimal Calm Status Eyebrow (No bulky border pill) */}
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium text-emerald-300/95">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>{t("badge")}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.1] break-words">
            {t("headline")}
          </h1>

          {/* Calm 1-2 Line Subheadline */}
          <p className="text-xs sm:text-sm md:text-base text-slate-300/90 max-w-xl leading-relaxed">
            {t("subheadline")}
          </p>

          {/* Clean Single-Row CTAs on Desktop/Tablet, Compact 2-Row on Small Mobile */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full pt-1">
            <a
              href="#projects"
              className="flex-1 sm:flex-initial min-h-[42px] sm:min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-nebula-indigo via-nebula-violet to-nebula-indigo bg-size-200 hover:brightness-110 shadow-lg shadow-nebula-indigo/30 transition-all active:scale-[0.98] whitespace-nowrap"
            >
              <span>{t("ctaProjects")}</span>
              <ArrowDown className="w-3.5 h-3.5 shrink-0" />
            </a>

            <a
              href={siteConfig.links.cv}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackDownloadCV(locale, "hero")}
              className="flex-1 sm:flex-initial min-h-[42px] sm:min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 sm:px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm text-slate-200 border border-white/15 bg-white/5 hover:bg-white/10 hover:border-nebula-cyan/40 backdrop-blur-md transition-all shadow-sm active:scale-[0.98] whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-nebula-cyan shrink-0" />
              <span>{t("ctaResume")}</span>
            </a>

            <a
              href="#contact"
              onClick={() => trackContactIntent("form", { source: "hero_cta" })}
              aria-label={t("ctaContact")}
              title={t("ctaContact")}
              className="min-w-[42px] min-h-[42px] sm:min-h-[44px] px-3 sm:px-4 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-cyan-400/40 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-all active:scale-95 whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
              <span className="hidden lg:inline">{t("ctaContact")}</span>
            </a>

            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactIntent("linkedin", { source: "hero" })}
              aria-label="LinkedIn"
              title="LinkedIn"
              className="min-w-[42px] min-h-[42px] sm:min-h-[44px] shrink-0 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 hover:bg-blue-500/15 hover:border-blue-400/50 text-slate-200 hover:text-blue-300 transition-all active:scale-95"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-5 pt-2 w-full max-w-xl border-t border-white/10">
            <div className="flex flex-col space-y-0.5 pt-2 sm:pt-3 min-w-0 pe-1">
              <span className="text-[10px] sm:text-xs text-nebula-cyan font-mono uppercase tracking-wider flex items-center gap-1">
                <Terminal className="w-3 h-3 shrink-0" />
                <span className="truncate">{t("statsLabels.experience")}</span>
              </span>
              <span className="text-[11px] sm:text-sm font-bold text-white leading-snug">
                {t("quickStats.experience")}
              </span>
            </div>

            <div className="flex flex-col space-y-0.5 pt-2 sm:pt-3 min-w-0 border-s border-white/10 ps-2.5 sm:ps-4 pe-1">
              <span className="text-[10px] sm:text-xs text-nebula-violet font-mono uppercase tracking-wider flex items-center gap-1">
                <Layers className="w-3 h-3 shrink-0" />
                <span className="truncate">{t("statsLabels.specialty")}</span>
              </span>
              <span className="text-[11px] sm:text-sm font-bold text-white leading-snug">
                {t("quickStats.specialty")}
              </span>
            </div>

            <div className="flex flex-col space-y-0.5 pt-2 sm:pt-3 min-w-0 border-s border-white/10 ps-2.5 sm:ps-4">
              <span className="text-[10px] sm:text-xs text-nebula-emerald font-mono uppercase tracking-wider flex items-center gap-1">
                <Cpu className="w-3 h-3 shrink-0" />
                <span className="truncate">{t("statsLabels.discipline")}</span>
              </span>
              <span className="text-[11px] sm:text-sm font-bold text-white leading-snug">
                {t("quickStats.architecture")}
              </span>
            </div>
          </div>

        </div>

        {/* Right Column: Astronaut scene (Above text on mobile, Second on Tablet/Desktop) */}
        <div className="order-1 md:order-2 md:col-span-5 relative flex flex-col items-center justify-center overflow-visible min-h-[165px] sm:min-h-[260px] md:min-h-[320px]">
          <div className="absolute w-[190px] sm:w-[290px] lg:w-[360px] h-[190px] sm:h-[290px] lg:h-[360px] rounded-full border border-nebula-indigo/15 animate-spin-slow pointer-events-none" />
          <div className="absolute w-[235px] sm:w-[350px] lg:w-[430px] h-[235px] sm:h-[350px] lg:h-[430px] rounded-full border border-nebula-cyan/10 pointer-events-none" />

          <div className="absolute -top-1 end-3 sm:-top-6 sm:-end-4 z-0 opacity-80 sm:opacity-90 pointer-events-none scale-75 sm:scale-90">
            <RingedPlanet size={115} variant="violet" tilt={-22} />
          </div>

          {showDesktopDecor && (
            <div className="hidden sm:block absolute top-2 -start-4 z-20 pointer-events-none">
              <LottieSatellite size={82} direction="right" speed={0.8} showPings={true} />
            </div>
          )}

          <div className="relative z-10 w-full flex justify-center items-center">
            <FloatingAstronaut sizeClassName="w-[155px] sm:w-[235px] md:w-[270px] lg:w-[310px]" />
          </div>
        </div>

      </div>
    </section>
  );
}
