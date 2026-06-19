"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  BarChart3,
  FileText,
  Scale,
  Gauge,
} from "lucide-react";

const ACHIEVEMENTS = [
  {
    icon: Scale,
    title: "حوكمة وشفافية",
    desc: "تطبيق أعلى معايير الحوكمة الإدارية والمالية مع مسارات تعميد رقمية موثقة بالكامل.",
    accent: "from-brand to-brand-deep",
    bg: "bg-brand-soft",
    text: "text-brand-deep",
  },
  {
    icon: Clock,
    title: "توفير الوقت والجهد",
    desc: "أتمتة المهام الروتينية ليتفرغ فريقك لتحقيق أهداف المنظمة الاستراتيجية بدلاً من إنجاز الطلبات اليدوية.",
    accent: "from-gold to-amber-600",
    bg: "bg-gold-soft",
    text: "text-accent-foreground",
  },
  {
    icon: BarChart3,
    title: "قرارات مبنية على البيانات",
    desc: "لوحات تحكم تفاعلية وتقارير فورية تدعم متخذي القرار برؤية شاملة لكل الإدارات في شاشة واحدة.",
    accent: "from-emerald-600 to-teal-700",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
  },
  {
    icon: FileText,
    title: "بيئة عمل بلا ورق",
    desc: "تحول رقمي 100% يشمل المراسلات، الطلبات، والاعتمادات الرسمية — كل شيء موثّق ومُتتبَّع.",
    accent: "from-stone-600 to-stone-800",
    bg: "bg-stone-100",
    text: "text-stone-700",
  },
];

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-background via-cream/60 to-background"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-soft border border-brand/20 text-[13px] font-medium text-brand-deep"
          >
            <span className="text-base">📈</span> ماذا ستحقق المنظمة من روزان؟
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight text-balance"
          >
            أربع قفزات نوعية تنتظر مؤسستك
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty"
          >
            روزان لا يكتفي بأرشفة بياناتك — بل يعيد هندسة طريقة عمل المؤسسة،
            ليحوّل كل قسم إلى مركز قيمة قابل للقياس ومسؤول أمام أهداف المنظمة.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-3xl border border-border bg-card p-6 hover:shadow-brand transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-gradient-to-l ${a.accent} opacity-80`}
              />

              <div
                className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${a.bg} ${a.text} mb-5 group-hover:scale-110 transition-transform`}
              >
                <a.icon className="h-7 w-7" />
              </div>

              <h3 className="font-display text-xl font-bold text-ink mb-3">
                {a.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                {a.desc}
              </p>

              <div className="mt-5 pt-5 border-t border-border/60">
                <div className="flex items-center gap-2 text-xs text-foreground/60">
                  <ShieldCheck className="h-4 w-4 text-brand" />
                  موثّق · قابل للتدقيق
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom highlight band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 rounded-3xl bg-brand text-white p-8 lg:p-10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-grain opacity-20" />
          <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-gold/20 blur-3xl" />
          <div className="relative grid lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-medium">
                <Gauge className="h-4 w-4" /> مقياس النجاح
              </div>
              <h3 className="mt-4 font-display text-2xl lg:text-3xl font-bold leading-snug">
                «روزان» يقيس نجاحك بأرقام، لا بانطباعات
              </h3>
              <p className="mt-3 text-white/80 leading-relaxed">
                كل ميزة في النظام تُترجم إلى مؤشر أداء واضح على لوحة التحكم —
                من زمن الاعتماد إلى نسبة إنجاز المشاريع — لتبقى مؤسستك دائماً
                في وضع القيادة لا رد الفعل.
              </p>
            </div>
            <div className="flex gap-4 lg:justify-end">
              {[
                { v: "−65%", l: "زمن الاعتماد" },
                { v: "+80%", l: "الإنتاجية" },
                { v: "100%", l: "الرقمنة" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 px-4 py-3 text-center"
                >
                  <div className="font-display text-2xl font-bold text-gold">
                    {s.v}
                  </div>
                  <div className="text-[11px] text-white/80 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
