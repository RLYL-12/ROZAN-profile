"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Smartphone, Rocket, Puzzle, GitBranch, ArrowLeft } from "lucide-react";

const ROADMAP = [
  {
    phase: "متوفر الآن",
    title: "هندسة مرنة (Modular)",
    desc: "النظام مبني بهندسة تسمح بإضافة وتخصيص وحدات جديدة لتواكب نمو مؤسستك دون إعادة بناء.",
    icon: Puzzle,
    status: "live",
  },
  {
    phase: "المرحلة القادمة",
    title: "تطبيقات الهواتف الذكية",
    desc: "تطبيقات iOS و Android للمستفيدين والموظفين لتسهيل إنجاز الأعمال ومتابعة الطلبات من أي مكان.",
    icon: Smartphone,
    status: "next",
  },
  {
    phase: "خطة مستقبلية",
    title: "ذكاء اصطناعي مساعد",
    desc: "تحليل تنبؤي للبيانات واقتراحات ذكية لمتخذي القرار، مع مساعد محادثي للاستعلامات السريعة.",
    icon: GitBranch,
    status: "future",
  },
];

export function Future() {
  return (
    <section id="future" className="relative py-20 lg:py-28 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text side */}
          <div className="lg:col-span-5 text-right">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-soft border border-gold/20 text-[13px] font-medium text-accent-foreground"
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
              <span className="text-brand">التطور لا يتوقف</span>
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
              className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-border bg-brand-soft/40 px-5 py-3"
            >
              <div className="flex -space-x-2 -space-x-reverse">
                <div className="h-9 w-9 rounded-xl bg-brand text-white flex items-center justify-center text-lg">
                  📱
                </div>
                <div className="h-9 w-9 rounded-xl bg-gold text-white flex items-center justify-center text-lg">
                  🤖
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-sm font-bold text-ink">
                  iOS · Android · Web
                </div>
                <div className="text-xs text-muted-foreground">
                  تجربة موحّدة على كل الأجهزة
                </div>
              </div>
            </motion.div>
          </div>

          {/* Roadmap timeline */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute right-5 top-4 bottom-4 w-px bg-gradient-to-b from-brand via-gold to-brand/30" />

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
                      className={`absolute right-0 top-1 h-11 w-11 rounded-2xl flex items-center justify-center border-2 ${
                        r.status === "live"
                          ? "bg-brand border-brand text-white shadow-brand"
                          : r.status === "next"
                          ? "bg-gold-soft border-gold text-accent-foreground"
                          : "bg-background border-border text-muted-foreground"
                      }`}
                    >
                      <r.icon className="h-5 w-5" />
                    </div>

                    <div
                      className={`rounded-3xl border p-6 ${
                        r.status === "live"
                          ? "border-brand/30 bg-brand-soft/30 shadow-brand"
                          : "border-border bg-card"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
                        <span
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                            r.status === "live"
                              ? "bg-brand text-white"
                              : r.status === "next"
                              ? "bg-gold text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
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
                      </div>
                      <h3 className="font-display text-xl font-bold text-ink mb-2">
                        {r.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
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
