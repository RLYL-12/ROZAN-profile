"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  LifeBuoy,
  Database,
  GraduationCap,
  Clock,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const STEPS = [
  {
    icon: Database,
    title: "نقل البيانات",
    desc: "نُهاجر بياناتك من الأنظمة السابقة (Excel، أنظمة قديمة) إلى روزان بدقة وأمان كامل.",
    accent: "from-brand to-emerald",
    bg: "bg-brand-soft",
    text: "text-brand-deep",
  },
  {
    icon: GraduationCap,
    title: "تدريب الموظفين",
    desc: "جلسات تدريب تفاعلية لكل إدارة حسب دورها — حتى يصبح فريقك مستخدماً ماهراً من اليوم الأول.",
    accent: "from-gold to-amber",
    bg: "bg-gold-soft",
    text: "text-accent-foreground",
  },
  {
    icon: ShieldCheck,
    title: "ضمان الاستقرار",
    desc: "متابعة مستمرة لأداء النظام على مدار الساعة مع نسخ احتياطية دورية وتدخّل فوري عند أي طارئ.",
    accent: "from-rose to-violet",
    bg: "bg-rose-soft",
    text: "text-rose",
  },
];

export function Support() {
  return (
    <section
      id="support"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-soft/30 via-background to-cream/60 overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-1/4 -right-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 h-72 w-72 rounded-full bg-teal/15 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left side - heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 text-right">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-soft border border-brand/30 text-[13px] font-medium text-brand-deep"
            >
              <LifeBuoy className="h-4 w-4" /> الدعم الفني
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight text-balance"
            >
              نجاحك هو{" "}
              <span className="bg-gradient-to-l from-brand to-gold bg-clip-text text-transparent">
                نجاحنا
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty"
            >
              نوفر لك في روزان فريق دعم فني متخصص لمساندتك بدءاً من مرحلة نقل
              البيانات وتدريب الموظفين، وصولاً إلى ضمان استقرار النظام على مدار
              الساعة. كن مطمئناً، نحن معك خطوة بخطوة لضمان سير عملك بلا توقف.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-8 inline-flex items-center gap-4 rounded-2xl bg-gradient-to-l from-brand to-teal text-white px-5 py-4 shadow-brand"
            >
              <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Headphones className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display text-base font-bold">
                  دعم 24/7
                </div>
                <div className="text-xs text-white/85">
                  فريق متخصص يردّ خلال أقل من ساعة
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right side - steps */}
          <div className="lg:col-span-7 space-y-5">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative rounded-3xl border-2 bg-card p-7 hover:shadow-brand hover:-translate-y-0.5 transition-all overflow-hidden ${
                  i === 0
                    ? "border-brand/30"
                    : i === 1
                    ? "border-gold/40"
                    : "border-rose/30"
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l ${s.accent}`}
                />
                <div
                  className={`absolute -top-12 -left-12 h-32 w-32 rounded-full bg-gradient-to-br ${s.accent} opacity-10 blur-2xl group-hover:opacity-25 transition-opacity`}
                />

                <div className="flex items-start gap-5 relative">
                  <div className="relative shrink-0">
                    <div
                      className={`absolute inset-0 rounded-2xl ${s.bg} blur-lg opacity-50 group-hover:opacity-100 transition-opacity`}
                    />
                    <div
                      className={`relative h-14 w-14 rounded-2xl bg-gradient-to-br ${s.accent} flex items-center justify-center text-white shadow-md`}
                    >
                      <s.icon className="h-7 w-7" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`font-display text-xs font-black ${s.text} ${s.bg} rounded-full px-2.5 py-1`}
                      >
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-xl font-bold text-ink">
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                      {s.desc}
                    </p>
                  </div>
                </div>

                {i < STEPS.length - 1 && (
                  <div className="absolute -bottom-3 right-12 h-6 w-px bg-border" />
                )}
              </motion.div>
            ))}

            {/* Bottom badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-3xl border-2 border-gold/40 bg-gradient-to-l from-gold-soft to-amber-soft p-6 flex items-center gap-4"
            >
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-gold to-amber flex items-center justify-center shrink-0 shadow-gold">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div className="text-right">
                <div className="font-display text-base font-bold text-ink">
                  اتفاقية مستوى خدمة (SLA) مضمونة
                </div>
                <div className="text-sm text-muted-foreground">
                  زمن استجابة أقل من ساعة · زمن حلّ خلال 24 ساعة لأي طارئ
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
