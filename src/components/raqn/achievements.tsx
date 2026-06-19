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
    ring: "ring-brand/30",
    points: "مسارات موثقة",
  },
  {
    icon: Clock,
    title: "توفير الوقت والجهد",
    desc: "أتمتة المهام الروتينية ليتفرغ فريقك لتحقيق أهداف المنظمة الاستراتيجية بدلاً من إنجاز الطلبات اليدوية.",
    accent: "from-gold to-amber",
    bg: "bg-gold-soft",
    text: "text-accent-foreground",
    ring: "ring-gold/40",
    points: "أتمتة كاملة",
  },
  {
    icon: BarChart3,
    title: "قرارات مبنية على البيانات",
    desc: "لوحات تحكم تفاعلية وتقارير فورية تدعم متخذي القرار برؤية شاملة لكل الإدارات في شاشة واحدة.",
    accent: "from-teal to-sky",
    bg: "bg-teal-soft",
    text: "text-teal",
    ring: "ring-teal/30",
    points: "تقارير لحظية",
  },
  {
    icon: FileText,
    title: "بيئة عمل بلا ورق",
    desc: "تحول رقمي 100% يشمل المراسلات، الطلبات، والاعتمادات الرسمية — كل شيء موثّق ومُتتبَّع.",
    accent: "from-rose to-violet",
    bg: "bg-rose-soft",
    text: "text-rose",
    ring: "ring-rose/30",
    points: "رقمنة 100%",
  },
];

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-cream via-background to-brand-soft/30 overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-40 -left-32 h-80 w-80 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 -right-32 h-80 w-80 rounded-full bg-rose/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-soft border border-brand/30 text-[13px] font-medium text-brand-deep"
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
            أربع قفزات نوعية تنتظر{" "}
            <span className="bg-gradient-to-l from-brand via-teal to-gold bg-clip-text text-transparent">
              مؤسستك
            </span>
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
              className={`group relative rounded-3xl border-2 ${a.ring} ring-inset bg-card p-6 hover:shadow-brand transition-all duration-300 hover:-translate-y-1 overflow-hidden`}
            >
              {/* Gradient header band */}
              <div
                className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-l ${a.accent}`}
              />
              {/* Decorative orb */}
              <div
                className={`absolute -top-12 -left-12 h-32 w-32 rounded-full bg-gradient-to-br ${a.accent} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}
              />

              <div className="relative">
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${a.bg} ${a.text} mb-5 group-hover:scale-110 transition-transform shadow-sm`}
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
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${a.text} px-2.5 py-1 rounded-full ${a.bg}`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {a.points}
                  </div>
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
          className="mt-12 rounded-3xl bg-gradient-to-l from-brand via-brand-deep to-teal text-white p-8 lg:p-10 relative overflow-hidden shadow-brand"
        >
          <div className="absolute inset-0 bg-grain opacity-20" />
          <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-gold/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-rose/20 blur-3xl" />
          <div className="relative grid lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-medium">
                <Gauge className="h-4 w-4" /> مقياس النجاح
              </div>
              <h3 className="mt-4 font-display text-2xl lg:text-3xl font-bold leading-snug">
                «روزان» يقيس نجاحك بأرقام، لا بانطباعات
              </h3>
              <p className="mt-3 text-white/85 leading-relaxed">
                كل ميزة في النظام تُترجم إلى مؤشر أداء واضح على لوحة التحكم —
                من زمن الاعتماد إلى نسبة إنجاز المشاريع — لتبقى مؤسستك دائماً
                في وضع القيادة لا رد الفعل.
              </p>
            </div>
            <div className="flex gap-3 lg:justify-end">
              {[
                { v: "−65%", l: "زمن الاعتماد", bg: "bg-gold", t: "text-ink" },
                { v: "+80%", l: "الإنتاجية", bg: "bg-white/15", t: "text-white" },
                { v: "100%", l: "الرقمنة", bg: "bg-rose/30", t: "text-white" },
              ].map((s) => (
                <div
                  key={s.l}
                  className={`rounded-2xl ${s.bg} ${s.t} backdrop-blur border border-white/15 px-4 py-3 text-center min-w-[80px]`}
                >
                  <div className="font-display text-2xl font-bold">{s.v}</div>
                  <div className="text-[11px] opacity-85 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
