"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  MessageCircle,
  Download,
  Send,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Radio,
  FileText,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { trackContactIntent, trackDownloadCV } from "@/lib/analytics";

export function ContactSection() {
  const t = useTranslations("contact");
  const locale = useLocale() as "en" | "ar";
  const isAr = locale === "ar";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState<"primary" | "secondary" | null>(null);

  const topicPresets = [
    {
      id: "role",
      label: { en: "💼 Full-Stack Role", ar: "💼 وظيفة عن بُعد" },
      subject: { en: "Remote Full-Stack Role Inquiry", ar: "استفسار بخصوص وظيفة عن بُعد" },
    },
    {
      id: "contract",
      label: { en: "🚀 Startup Contract", ar: "🚀 تعاقد مشروع ناشئ" },
      subject: { en: "Contract & MVP Collaboration", ar: "تعاقد لتطوير منتج رقمي أو MVP" },
    },
    {
      id: "consulting",
      label: { en: "⚡ Architecture Review", ar: "⚡ استشارة معمارية" },
      subject: { en: "Technical Architecture Consultation", ar: "استشارة معمارية برمجية" },
    },
    {
      id: "hello",
      label: { en: "💬 Say Hello", ar: "💬 تحية وتعارف" },
      subject: { en: "Networking & Connecting", ar: "تحية وتواصل مهني" },
    },
  ];

  const handleSelectTopic = (topic: (typeof topicPresets)[0]) => {
    setSelectedTopic(topic.id);
    setFormData((prev) => ({
      ...prev,
      subject: topic.subject[locale],
    }));
  };

  const handleCopyEmail = async (e: React.MouseEvent, targetEmail: string, kind: "primary" | "secondary") => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(targetEmail);
      setCopiedEmail(kind);
      trackContactIntent("email", { action: "copied_to_clipboard", email: targetEmail });
      setTimeout(() => setCopiedEmail(null), 2500);
    } catch {
      setCopiedEmail(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("submitting");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        trackContactIntent("form", { subject: formData.subject });
        setStatusMessage(
          isAr
            ? "تم إرسال رسالتك بنجاح! سيتواصل معك أحمد رجب في غضون 24 ساعة."
            : "Transmission confirmed! Ahmed Ragab will reply to your message within 24 hours."
        );
        setFormData({ name: "", email: "", subject: "", message: "" });
        setSelectedTopic("");
      } else {
        setStatus("error");
        setStatusMessage(
          data.error ||
            (isAr
              ? "تعذر إرسال الرسالة، يمكنك مراسلة أحمد مباشرة عبر البريد الإلكتروني."
              : "Failed to transmit message. Please contact Ahmed directly via email.")
        );
      }
    } catch {
      setStatus("error");
      setStatusMessage(
        isAr
          ? "حدث خطأ في شبكة الاتصال، يرجى إعادة المحاولة أو مراسلة البريد مباشرة."
          : "Network communication error. Please try again or use direct email."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative pt-14 pb-24 sm:py-24 px-4 sm:px-6 lg:px-8 w-full z-10 overflow-hidden"
    >
      {/* Subtle Ambient Nebula Glows */}
      <div className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] bg-cyan-500/5 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 end-10 w-[260px] sm:w-[420px] h-[260px] sm:h-[420px] bg-violet-600/5 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 w-full space-y-10 sm:space-y-16">
        {/* ================================================================= */}
        {/* SECTION HEADER: MONUMENTAL EDITORIAL TYPOGRAPHY                   */}
        {/* ================================================================= */}
        <div className="flex flex-col items-start space-y-3 max-w-3xl">
          {/* Availability Beacon (Moved here from Hero for a cleaner Hero) */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/35 bg-emerald-950/45 backdrop-blur-md text-[11px] sm:text-xs font-mono font-semibold text-emerald-300 shadow-sm">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>
              {isAr
                ? siteConfig.status.badgeText.ar
                : siteConfig.status.badgeText.en}
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.14]">
            {isAr ? "لنبدأ العمل معاً." : "Let's Build Something Great."}
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
            {isAr
              ? "متاح للعمل عن بُعد (بارت تايم / تعاقدات) وفرص تطوير المنتجات والاستشارات التقنية."
              : "Open to remote part-time & contract roles, flexible full-time, and startup MVPs."}
          </p>
        </div>

        {/* ================================================================= */}
        {/* 2-COLUMN ARCHITECTURAL MASTER PANELS (Equal-Height on Desktop)    */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch w-full">
          {/* =============================================================== */}
          {/* LEFT PANEL (5 cols): COMPACT UNIFIED DIRECT CHANNELS HUB        */}
          {/* =============================================================== */}
          <div className="lg:col-span-5 flex flex-col min-w-0 w-full">
            <div
              style={{
                backgroundColor: "#080d19",
                boxShadow:
                  "0 20px 50px -10px rgba(0, 0, 0, 0.75), 0 1px 1px rgba(255, 255, 255, 0.05) inset",
              }}
              className="flex-1 flex flex-col justify-between rounded-[24px] sm:rounded-[28px] border border-white/10 hover:border-cyan-500/30 p-5 sm:p-7 gap-5 relative overflow-hidden transition-colors w-full"
            >
              {/* Top Hairline Sheen */}
              <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent pointer-events-none" />

              <div className="space-y-5">
                {/* 1. Direct Email Row (Primary + Secondary) */}
                <div className="space-y-2.5 pb-4 border-b border-white/[0.08]">
                  <div className="flex items-center justify-between gap-3">
                    <span className={`text-xs ${isAr ? "font-sans" : "font-mono uppercase tracking-wider"} font-semibold text-cyan-300 flex items-center gap-2`}>
                      <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{isAr ? "البريد الإلكتروني المباشر" : "Direct Email"}</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => handleCopyEmail(e, siteConfig.email, "primary")}
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs ${isAr ? "font-sans" : "font-mono"} bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer shrink-0`}
                      title="Copy primary email address"
                    >
                      {copiedEmail === "primary" ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">{isAr ? "تم النسخ" : "Copied!"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-400" />
                          <span>{isAr ? "نسخ" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    onClick={() => trackContactIntent("email", { action: "clicked_mailto", email: siteConfig.email })}
                    className="min-h-[40px] text-sm sm:text-base font-mono font-bold text-white hover:text-cyan-300 transition-colors flex items-center justify-between gap-2 break-all py-0.5"
                  >
                    <span>{siteConfig.email}</span>
                    <ArrowUpRight className="w-4 h-4 text-cyan-400 shrink-0" />
                  </a>

                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/[0.05]">
                    <a
                      href={`mailto:${siteConfig.secondaryEmail}`}
                      onClick={() => trackContactIntent("email", { action: "clicked_mailto_secondary", email: siteConfig.secondaryEmail })}
                      className="text-xs font-mono text-slate-300 hover:text-cyan-300 transition-colors break-all"
                    >
                      {siteConfig.secondaryEmail}
                    </a>
                    <button
                      type="button"
                      onClick={(e) => handleCopyEmail(e, siteConfig.secondaryEmail, "secondary")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.03] hover:bg-white/[0.08] text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer shrink-0"
                      title="Copy secondary email address"
                    >
                      {copiedEmail === "secondary" ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedEmail === "secondary" ? (isAr ? "نسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}</span>
                    </button>
                  </div>
                </div>

                {/* 2. Compact 3-Column Social Quick Pills (WhatsApp, LinkedIn, GitHub) */}
                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href="https://wa.me/201096097617"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactIntent("whatsapp")}
                    className="min-h-[54px] px-2.5 py-3 rounded-xl border border-white/[0.08] hover:border-emerald-500/40 bg-white/[0.02] hover:bg-emerald-950/20 flex flex-col items-center justify-center gap-1.5 transition-all group cursor-pointer text-center"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-emerald-300">
                      WhatsApp
                    </span>
                  </a>

                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactIntent("linkedin")}
                    className="min-h-[54px] px-2.5 py-3 rounded-xl border border-white/[0.08] hover:border-blue-500/40 bg-white/[0.02] hover:bg-blue-950/20 flex flex-col items-center justify-center gap-1.5 transition-all group cursor-pointer text-center"
                  >
                    <LinkedInIcon className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-blue-300">
                      LinkedIn
                    </span>
                  </a>

                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactIntent("github")}
                    className="min-h-[54px] px-2.5 py-3 rounded-xl border border-white/[0.08] hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.06] flex flex-col items-center justify-center gap-1.5 transition-all group cursor-pointer text-center"
                  >
                    <GitHubIcon className="w-4 h-4 text-slate-200" />
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300">
                      GitHub
                    </span>
                  </a>
                </div>

                {/* 3. Direct CV Download Bar */}
                <a
                  href={siteConfig.links.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackDownloadCV(locale, "contact")}
                  className="min-h-[50px] flex items-center justify-between px-4 py-3 rounded-xl border border-cyan-500/30 hover:border-cyan-400 bg-cyan-950/20 hover:bg-cyan-950/40 transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-cyan-200 group-hover:text-white truncate">
                      {isAr ? "تحميل السيرة الذاتية (PDF)" : "Download Resume (PDF)"}
                    </span>
                  </div>
                  <Download className="w-4 h-4 text-cyan-400 group-hover:translate-y-0.5 transition-transform shrink-0" />
                </a>
              </div>

              {/* 4. Compact Location & Timezone Footer Block (Anchored at bottom to align with right card) */}
              <div className="pt-4 border-t border-white/[0.08] space-y-2 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Cairo / Menoufia, Egypt • 100% Remote</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                  <span>UTC+2 • Seamless overlap with GCC, EU &amp; US hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* RIGHT PANEL (7 cols): ARCHITECTURAL TRANSMISSION TERMINAL (FORM) */}
          {/* =============================================================== */}
          <div className="lg:col-span-7 flex flex-col min-w-0 w-full">
            <div
              style={{
                backgroundColor: "#080d19",
                boxShadow:
                  "0 20px 50px -10px rgba(0, 0, 0, 0.75), 0 1px 1px rgba(255, 255, 255, 0.05) inset",
              }}
              className="flex-1 flex flex-col justify-between rounded-[28px] sm:rounded-[32px] border border-white/10 hover:border-cyan-500/30 p-5 sm:p-8 space-y-5 relative overflow-hidden transition-colors w-full"
            >
              {/* Top Hairline Sheen */}
              <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent pointer-events-none" />

              {/* Terminal Title */}
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
                  <span>{isAr ? "إرسال رسالة مباشرة" : "Send a Direct Message"}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {isAr
                    ? "اختر الموضوع واكتب تفاصيلك، وسأرد عليك خلال 24 ساعة."
                    : "Pick a topic and share your details. I reply within 24 hours."}
                </p>
              </div>

              {/* Preset Topic Selector */}
              <div className="space-y-2">
                <span className={`text-xs ${isAr ? "font-sans" : "font-mono uppercase tracking-wider"} font-semibold text-slate-400 block`}>
                  {isAr ? "موضوع الاستفسار السريع:" : "Inquiry Preset Topic:"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {topicPresets.map((preset) => {
                    const isSelected = selectedTopic === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectTopic(preset)}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                          isSelected
                            ? "bg-cyan-500/20 border-cyan-400/60 text-cyan-200 shadow-sm shadow-cyan-500/20"
                            : "bg-white/[0.03] hover:bg-white/[0.07] border-white/10 text-slate-300 hover:text-white"
                        }`}
                      >
                        {preset.label[locale]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Precision Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-4 pt-1">
                {/* Name & Email (2 columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className={`text-xs ${isAr ? "font-sans" : "font-mono"} font-semibold text-slate-300 flex items-center gap-1`}>
                      <span>{isAr ? "الاسم الكريم" : "Your Name"}</span>
                      <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder={isAr ? "أحمد مصطفى" : "Alex Mercer"}
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#050811] text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className={`text-xs ${isAr ? "font-sans" : "font-mono"} font-semibold text-slate-300 flex items-center gap-1`}>
                      <span>{isAr ? "البريد الإلكتروني" : "Your Email"}</span>
                      <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#050811] text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Subject Field */}
                <div className="space-y-1.5">
                  <label className={`text-xs ${isAr ? "font-sans" : "font-mono"} font-semibold text-slate-300 block`}>
                    {isAr ? "عنوان الموضوع" : "Subject"}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder={
                      isAr
                        ? "فرصة عمل / تعاقد مشروع ناشئ / استشارة معمارية"
                        : "Remote Contract Role / Project Collaboration"
                    }
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#050811] text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all font-sans"
                  />
                </div>

                {/* Message Field */}
                <div className="space-y-1.5">
                  <label className={`text-xs ${isAr ? "font-sans" : "font-mono"} font-semibold text-slate-300 flex items-center gap-1`}>
                    <span>{isAr ? "تفاصيل المشروع أو الدور الوظيفي" : "Project Details or Role Scope"}</span>
                    <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder={
                      isAr
                        ? "أخبرني عن طبيعة المشروع، حزمة التقنيات، أو دور العمل المطلوب..."
                        : "Describe your project timeline, technical stack, or role details..."
                    }
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-[#050811] text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all resize-none leading-relaxed font-sans"
                  />
                </div>

                {/* Status Feedback Banner */}
                <AnimatePresence>
                  {statusMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`p-4 rounded-xl border flex items-start gap-3 text-xs sm:text-sm ${
                        status === "success"
                          ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
                          : "bg-rose-950/40 border-rose-500/40 text-rose-300"
                      }`}
                    >
                      {status === "success" ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      )}
                      <p className="leading-relaxed">{statusMessage}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full min-h-[50px] rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-600 hover:brightness-110 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? (
                    <>
                      <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                      <span>{isAr ? "جارٍ إرسال الرسالة..." : "Sending Message..."}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-cyan-200" />
                      <span>{isAr ? "إرسال الرسالة الآن" : "Send Message"}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
