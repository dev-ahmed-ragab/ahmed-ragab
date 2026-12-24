"use client";

import { useState, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Layout,
  Database,
  Server,
  FolderGit2,
  CheckCircle2,
  X,
} from "lucide-react";
import { GalaxySkillCloud, type NodeScreenPos } from "@/components/cosmic/GalaxySkillCloud";
import { SKILL_ITEMS, type SkillItem, type SkillCategory } from "@/data/skills";

export function SkillsSection() {
  const t = useTranslations("skills");
  const locale = useLocale() as "en" | "ar";
  const isAr = locale === "ar";

  const [activeCategory, setActiveCategory] = useState<SkillCategory | "all">("all");
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [nodePos, setNodePos] = useState<NodeScreenPos | null>(null);

  const handleSelectSkill = useCallback((skill: SkillItem | null, pos?: NodeScreenPos | null) => {
    setHoveredSkill(skill);
    setNodePos(pos || null);
  }, []);

  // Category filter tabs
  const categoryTabs: { id: SkillCategory | "all"; label: string; icon: typeof Layout }[] = [
    { id: "all", label: t("tabAll"), icon: Sparkles },
    { id: "frontend", label: t("tabFrontend"), icon: Layout },
    { id: "backend", label: t("tabBackend"), icon: Database },
    { id: "systems", label: t("tabSystems"), icon: Server },
  ];

  // Calculate smart playing-card position relative to the hovered node
  const getCardStyle = () => {
    if (!nodePos) return { left: 0, top: 0 };
    const { x, y, containerWidth, containerHeight } = nodePos;

    const cardWidth = 336;
    const cardHeight = 310;

    const isRightHalf = x > containerWidth * 0.5;
    let leftPos = isRightHalf ? x - cardWidth - 36 : x + 36;
    leftPos = Math.max(16, Math.min(containerWidth - cardWidth - 16, leftPos));

    let topPos = y - cardHeight / 2;
    topPos = Math.max(16, Math.min(containerHeight - cardHeight - 16, topPos));

    return {
      left: Math.round(leftPos),
      top: Math.round(topPos),
    };
  };

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 w-full overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10 w-full flex flex-col items-center">
        {/* Clean Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-10 space-y-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {t("title")}
          </h2>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mx-auto">
            {t("description")}
          </p>
        </div>

        {/* Sleek Floating Filter Navigation Dock */}
        <div className="flex items-center justify-center mb-5 sm:mb-4 z-20 w-full">
          <div className="inline-flex flex-nowrap items-center justify-center gap-1 sm:gap-1.5 p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-lg max-w-full overflow-x-auto">
            {categoryTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab.id);
                    setHoveredSkill(null);
                  }}
                  className={`min-h-[36px] sm:min-h-0 flex items-center gap-1 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? "bg-white/15 text-white shadow-[0_0_15px_rgba(255,255,255,0.2)] border border-white/20"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]"
                  }`}
                >
                  <Icon className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${isActive ? "text-cyan-300" : "text-slate-400"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* ALL SCREENS: FREE-FLOATING 3D GALAXY CLOUD                */}
        {/* ========================================================= */}
        <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center">
          <GalaxySkillCloud
            skills={SKILL_ITEMS}
            activeCategory={activeCategory}
            highlightedSkillId={hoveredSkill?.id ?? null}
            onSelectSkill={handleSelectSkill}
            showMesh={true}
            autoSpin={true}
          />

          {/* Mobile Anchored Skill Detail Card on Tap (<640px) */}
          <AnimatePresence mode="wait">
            {hoveredSkill && (
              <motion.div
                key={`mobile-${hoveredSkill.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.16 }}
                className="sm:hidden mt-2 p-4 rounded-2xl bg-[#030712]/95 border backdrop-blur-2xl shadow-2xl w-full text-start space-y-2.5"
                style={{
                  borderColor: `${hoveredSkill.color}55`,
                  boxShadow: `0 12px 30px rgba(0,0,0,0.85), 0 0 22px ${hoveredSkill.color}20`,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center p-2 shrink-0 border"
                      style={{
                        borderColor: hoveredSkill.color,
                        backgroundColor: "rgba(10, 15, 30, 0.85)",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={hoveredSkill.iconSrc}
                        alt={hoveredSkill.name}
                        className="w-6 h-6 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-extrabold text-white truncate">
                        {hoveredSkill.name}
                      </h4>
                      <span className="text-[11px] font-mono text-cyan-300 block truncate">
                        {hoveredSkill.level[locale]}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setHoveredSkill(null)}
                    aria-label={isAr ? "إغلاق" : "Close details"}
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {hoveredSkill.description[locale]}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1 border-t border-white/10">
                  {hoveredSkill.projects[locale].map((proj) => (
                    <span
                      key={proj}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-slate-200 flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{proj}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Contextual Playing Card on Hover */}
          <AnimatePresence>
            {hoveredSkill && nodePos && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  left: getCardStyle().left,
                  top: getCardStyle().top,
                }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{
                  opacity: { duration: 0.15 },
                  scale: { duration: 0.15 },
                  left: { type: "spring", stiffness: 360, damping: 30 },
                  top: { type: "spring", stiffness: 360, damping: 30 },
                }}
                className="absolute z-40 pointer-events-none hidden sm:flex flex-col w-[336px] p-5 rounded-2xl bg-[#030712]/95 border backdrop-blur-2xl select-none transition-colors duration-200"
                style={{
                  borderColor: `${hoveredSkill.color}65`,
                  boxShadow: `0 20px 50px rgba(0,0,0,0.95), 0 0 35px ${hoveredSkill.color}35, inset 0 1px 0 rgba(255,255,255,0.18)`,
                }}
              >
                {/* Playing Card Top Bar: Category & Score */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3.5">
                  <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-cyan-400">
                    {hoveredSkill.category} CORE
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/25 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                    {hoveredSkill.score}
                  </span>
                </div>

                {/* Card Header: Icon & Skill Name */}
                <div className="flex items-center gap-3.5 mb-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center p-2.5 shrink-0 border"
                    style={{
                      borderColor: hoveredSkill.color,
                      backgroundColor: "rgba(10, 15, 30, 0.8)",
                      boxShadow: `0 0 18px ${hoveredSkill.color}45`,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={hoveredSkill.iconSrc}
                      alt={hoveredSkill.name}
                      className="w-7 h-7 object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-base font-extrabold text-white tracking-tight truncate">
                      {hoveredSkill.name}
                    </h4>
                    <span className="text-xs font-mono text-cyan-300 block truncate mt-0.5">
                      {hoveredSkill.level[locale]}
                    </span>
                  </div>
                </div>

                {/* Projects Used In */}
                <div className="pt-2.5 border-t border-white/10 space-y-2 mb-3">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300">
                    <FolderGit2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{t("usedInProjects")}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {hoveredSkill.projects[locale].map((proj) => (
                      <span
                        key={proj}
                        className="text-[11px] font-sans font-medium px-2.5 py-1 rounded-lg bg-white/[0.07] border border-white/10 text-slate-100 flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{proj}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Short Practical Highlight */}
                <p className="text-xs text-slate-300 leading-relaxed font-sans line-clamp-3">
                  {hoveredSkill.description[locale]}
                </p>

                <div
                  className="absolute -top-1 -end-1 w-3 h-3 rounded-full blur-[2px]"
                  style={{ backgroundColor: hoveredSkill.color }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Idle Hint (Desktop hover vs Mobile tap) */}
          <div className="flex min-h-[32px] mt-1 items-center justify-center w-full z-20">
            <span className="hidden sm:inline text-[11px] font-mono text-slate-500 text-center">
              {t("interactiveHint")}
            </span>
            <span className="sm:hidden text-[11px] font-mono text-slate-400 text-center">
              {isAr ? "اسحب لتدوير المجرة • اضغط على أي مهارة للتفاصيل" : "Drag to spin • Tap any skill for details"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
