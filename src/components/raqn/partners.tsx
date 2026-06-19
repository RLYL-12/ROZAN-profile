"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Building2, Handshake, Sparkles } from "lucide-react";

const PARTNERS = [
  "جمعية الأمل الخيرية",
  "مؤسسة بصمة التنموية",
  "جمعية إحسان",
  "مؤسسة وقف المستقبل",
  "جمعية نماء",
  "مؤسسة عطاء",
];

export function Partners() {
  return (
    <section
      id="partners"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-background via-cream/50 to-background"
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
            <Handshake className="h-4 w-4" /> شركاء النجاح
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight text-balance"
          >
            ثقة <span className="text-brand">تبنى</span> بالأفعال لا بالأقوال
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty"
          >
            نفتخر بثقة مجموعة من أبرز المنظمات والجمعيات التي اختارت «روزان»
            ليكون المحرك التقني لنجاحاتها.
          </motion.p>
        </div>

        {/* Logo wall */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {PARTNERS.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative rounded-2xl border border-border bg-card p-6 flex flex-col items-center justify-center gap-3 hover:shadow-brand hover:-translate-y-1 transition-all"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand/15 to-gold/15 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-brand" />
              </div>
              <div className="text-center">
                <div className="font-display text-sm font-bold text-ink leading-tight">
                  {p}
                </div>
                <div className="text-[10px] text-muted-foreground mt-0.5">
                  شريك موثّق
                </div>
              </div>
              <Sparkles className="absolute top-2 left-2 h-3 w-3 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Stats band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid sm:grid-cols-3 gap-6"
        >
          {[
            { v: "+25", l: "مؤسسة تثق بروزان" },
            { v: "+8,000", l: "مستفيد شهرياً" },
            { v: "99.9%", l: "نسبة رضا العملاء" },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-3xl border border-border bg-card p-7 text-center"
            >
              <div className="font-display text-4xl font-bold text-brand">
                {s.v}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
