"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Smartphone, Rocket, Puzzle, GitBranch, CheckCircle2 } from "lucide-react";

const ROADMAP = [
  {
    phase: "متوفر الآن",
    title: "هندسة مرنة (Modular)",
    desc: "النظام مبني بهندسة تسمح بإضافة وتخصيص وحدات جديدة لتواكب نمو مؤسستك دون إعادة بناء.",
    icon: Puzzle,
    status: "live",
    accent: "from-brand to-emerald",
    bg: "bg-brand-soft",
    text: "text-brand-deep",
  },
  {
    phase: "المرحلة القادمة",
    title: "تطبيقات الهواتف الذكية",
    desc: "تطبيقات iOS و Android للمستفيدين والموظفين لتسهيل إنجاز الأعمال ومتابعة الطلبات من أي مكان.",
    icon: Smartphone,
    status: "next",
    accent: "from-gold to-amber",
    bg: "bg-gold-soft",
    text: "text-accent-foreground",
  },
  {
    phase: "خطة مستقبلية",
    title: "ذكاء اصطناعي مساعد",
    desc: "تحليل تنبؤي للبيانات واقتراحات ذكية لمتخذي القرار، مع مساعد محادثي للاستعلامات السريعة.",
    icon: GitBranch,
    status: "future",
    accent: "from-violet to-rose",
    bg: "bg-violet-soft",
    text: "text-violet",
  },
];

export function Future() {
  return (
    <section
      id="future"
      className="relative py-20 lg:py-28 bg-gradient-to-bl from-cream via-background to-violet-soft/30 overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-1/4 -right-20 h-72 w-72 rounded-full bg-violet/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text side */}
          <div className="lg:col-span-5 text-right">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-l from-violet-soft to-gold-soft border border-violet/20 text-[13px] font-medium text-violet"
            >
              <Rocket className="h-4 w-4" />
              التطبيقات وتطوير المستقبل
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight text-balance"
            >
              في روزان،{" "}
              <span className="bg-gradient-to-l from-violet via-rose to-gold bg-clip-text text-transparent">
                التطور لا يتوقف
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty"
            >
              نحن في روزان نؤمن بأن التطور لا يتوقف. النظام مبني بهندسة مرنة
              (Modular) تسمح بإضافة وتخصيص وحدات جديدة لتواكب نمو مؤسستك. وفي
              خطتنا المستقبلية القريبة، سيتم إطلاق تطبيقات الهواتف الذكية
              (iOS &amp; Android) للمستفيدين والموظفين لتسهيل إنجاز الأعمال
              ومتابعة الطلبات من أي مكان وفي أي وقت.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-8 grid grid-cols-3 gap-3"
            >
              {[
                { icon: "📱", label: "iOS", bg: "from-brand to-emerald" },
                { icon: "🤖", label: "Android", bg: "from-gold to-amber" },
                { icon: "💻", label: "Web", bg: "from-violet to-rose" },
              ].map((p) => (
                <div
                  key={p.label}
                  className="rounded-2xl border border-border bg-card p-4 text-center"
                >
                  <div
                    className={`h-10 w-10 mx-auto rounded-xl bg-gradient-to-br ${p.bg} flex items-center justify-center text-lg mb-2`}
                  >
                    {p.icon}
                  </div>
                  <div className="font-display text-xs font-bold text-ink">
                    {p.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Roadmap timeline */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Vertical gradient line */}
              <div className="absolute right-5 top-4 bottom-4 w-1 rounded-full bg-gradient-to-b from-brand via-gold to-violet" />

              <div className="space-y-5">
                {ROADMAP.map((r, i) => (
                  <motion.div
                    key={r.title}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative pr-16"
                  >
                    {/* Node */}
                    <div
                      className={`absolute right-0 top-1 h-11 w-11 rounded-2xl flex items-center justify-center border-2 shadow-lg ${
                        r.status === "live"
                          ? `bg-gradient-to-br ${r.accent} border-white text-white shadow-brand`
                          : r.status === "next"
                          ? `bg-gradient-to-br ${r.accent} border-white text-white shadow-gold`
                          : `bg-gradient-to-br ${r.accent} border-white text-white`
                      }`}
                    >
                      <r.icon className="h-5 w-5" />
                    </div>

                    <div
                      className={`rounded-3xl border-2 p-6 overflow-hidden relative ${
                        r.status === "live"
                          ? "border-brand/40 bg-brand-soft/30 shadow-brand"
                          : r.status === "next"
                          ? "border-gold/40 bg-gold-soft/30"
                          : "border-violet/30 bg-violet-soft/20"
                      }`}
                    >
                      <div
                        className={`absolute -top-10 -left-10 h-32 w-32 rounded-full bg-gradient-to-br ${r.accent} opacity-10 blur-2xl`}
                      />

                      <div className="flex items-center justify-between gap-3 mb-2 flex-wrap relative">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full bg-gradient-to-l ${r.accent} text-white`}
                        >
                          {r.phase}
                        </span>
                        {r.status === "live" && (
                          <span className="inline-flex items-center gap-1.5 text-xs text-brand-deep font-medium">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                            </span>
                            متاح للعملاء
                          </span>
                        )}
                        {r.status === "next" && (
                          <span className="inline-flex items-center gap-1.5 text-xs text-accent-foreground font-medium">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            قيد التطوير
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold text-ink mb-2 relative">
                        {r.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed text-pretty relative">
                        {r.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
