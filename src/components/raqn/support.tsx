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
  },
  {
    icon: GraduationCap,
    title: "تدريب الموظفين",
    desc: "جلسات تدريب تفاعلية لكل إدارة حسب دورها — حتى يصبح فريقك مستخدماً ماهراً من اليوم الأول.",
  },
  {
    icon: ShieldCheck,
    title: "ضمان الاستقرار",
    desc: "متابعة مستمرة لأداء النظام على مدار الساعة مع نسخ احتياطية دورية وتدخّل فوري عند أي طارئ.",
  },
];

export function Support() {
  return (
    <section
      id="support"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-background to-cream/60"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left side - heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 text-right">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-soft border border-brand/20 text-[13px] font-medium text-brand-deep"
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
              نجاحك هو <span className="text-brand">نجاحنا</span>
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
              className="mt-8 inline-flex items-center gap-4 rounded-2xl bg-brand text-white px-5 py-4 shadow-brand"
            >
              <div className="h-12 w-12 rounded-xl bg-white/15 flex items-center justify-center">
                <Headphones className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display text-base font-bold">
                  دعم 24/7
                </div>
                <div className="text-xs text-white/80">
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
                className="group relative rounded-3xl border border-border bg-card p-7 hover:shadow-brand hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-start gap-5">
                  <div className="relative shrink-0">
                    <div className="absolute inset-0 rounded-2xl bg-brand/15 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-brand to-brand-deep flex items-center justify-center text-white">
                      <s.icon className="h-7 w-7" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-display text-xs font-bold text-brand bg-brand-soft rounded-full px-2.5 py-0.5">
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
              className="rounded-3xl border border-gold/30 bg-gold-soft/40 p-6 flex items-center gap-4"
            >
              <Clock className="h-8 w-8 text-gold shrink-0" />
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
