"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Building2, Handshake, Sparkles } from "lucide-react";

const PARTNERS = [
  { name: "جمعية الأمل الخيرية", c: "from-brand to-emerald", soft: "bg-brand-soft", text: "text-brand-deep" },
  { name: "مؤسسة بصمة التنموية", c: "from-gold to-amber", soft: "bg-gold-soft", text: "text-accent-foreground" },
  { name: "جمعية إحسان", c: "from-rose to-violet", soft: "bg-rose-soft", text: "text-rose" },
  { name: "مؤسسة وقف المستقبل", c: "from-teal to-sky", soft: "bg-teal-soft", text: "text-teal" },
  { name: "جمعية نماء", c: "from-violet to-sky", soft: "bg-violet-soft", text: "text-violet" },
  { name: "مؤسسة عطاء", c: "from-amber to-rose", soft: "bg-amber-soft", text: "text-amber" },
];

export function Partners() {
  return (
    <section
      id="partners"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-cream/60 via-background to-brand-soft/30 overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 h-72 w-72 rounded-full bg-teal/10 blur-3xl pointer-events-none" />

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
            <Handshake className="h-4 w-4" /> شركاء النجاح
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight text-balance"
          >
            ثقة{" "}
            <span className="bg-gradient-to-l from-brand to-gold bg-clip-text text-transparent">
              تبنى
            </span>{" "}
            بالأفعال لا بالأقوال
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
              key={p.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`group relative rounded-2xl border-2 border-border bg-card p-6 flex flex-col items-center justify-center gap-3 hover:shadow-brand hover:-translate-y-1 transition-all overflow-hidden`}
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-l ${p.c}`}
              />
              <div
                className={`h-12 w-12 rounded-xl bg-gradient-to-br ${p.c} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
              >
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div className="text-center">
                <div className="font-display text-sm font-bold text-ink leading-tight">
                  {p.name}
                </div>
                <div className={`text-[10px] mt-1 ${p.text} font-medium`}>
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
            { v: "+25", l: "مؤسسة تثق بروزان", bg: "from-brand to-emerald", soft: "bg-brand-soft", text: "text-brand-deep" },
            { v: "+8,000", l: "مستفيد شهرياً", bg: "from-gold to-amber", soft: "bg-gold-soft", text: "text-accent-foreground" },
            { v: "99.9%", l: "نسبة رضا العملاء", bg: "from-rose to-violet", soft: "bg-rose-soft", text: "text-rose" },
          ].map((s) => (
            <div
              key={s.l}
              className={`relative rounded-3xl border-2 border-border ${s.soft} p-7 text-center overflow-hidden`}
            >
              <div
                className={`absolute -top-10 -left-10 h-32 w-32 rounded-full bg-gradient-to-br ${s.bg} opacity-20 blur-2xl`}
              />
              <div
                className={`font-display text-4xl font-black bg-gradient-to-l ${s.bg} bg-clip-text text-transparent relative`}
              >
                {s.v}
              </div>
              <div className={`mt-2 text-sm font-medium ${s.text} relative`}>
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
