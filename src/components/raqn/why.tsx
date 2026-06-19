"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Network, AlertTriangle, TrendingUp, ArrowLeft } from "lucide-react";

export function WhyRozan() {
  return (
    <section
      id="why"
      className="relative py-20 lg:py-28 bg-gradient-to-bl from-background via-brand-soft/40 to-cream overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 h-72 w-72 rounded-full bg-teal/15 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Text */}
          <div className="lg:col-span-6 text-right">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-soft border border-gold/30 text-[13px] font-medium text-accent-foreground"
            >
              <span className="text-base">💡</span> لماذا نظام روزان؟
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight text-balance"
            >
              من تشتّت البيانات إلى بيئة عمل رقمية{" "}
              <span className="bg-gradient-to-l from-brand to-teal bg-clip-text text-transparent">
                مترابطة
              </span>{" "}
              بقرارات أسرع
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-6 text-lg text-muted-foreground leading-relaxed text-pretty"
            >
              تعاني العديد من المؤسسات من تشتت البيانات بين أقسام الموارد
              البشرية، المالية، وإدارة المشاريع، مما يبطئ اتخاذ القرار ويضعف
              الرقابة. جاء نظام روزان ليصنع بيئة عمل رقمية مترابطة، تضمن تدفق
              المعلومات بسلاسة بين جميع الإدارات، وترفع من كفاءة التشغيل بنسبة
              تتجاوز 80%.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-4 text-base text-foreground/80 leading-relaxed text-pretty"
            >
              بدلاً من جداول Excel المتناثرة وملفات الورق المكررة، تجد المؤسسة في
              روزان مصدراً موحداً للحقيقة: كل موظف يرى ما يحتاجه في الوقت المناسب،
              وكل معاملة تُسجّل مرة واحدة وتتدفّق تلقائياً عبر المسارات المعتمدة.
              هكذا يتحوّل القسم الإداري من «حارس سجلات» إلى «شريك قرار».
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex items-center gap-4 rounded-2xl bg-gradient-to-l from-brand to-teal text-white p-5 shadow-brand"
            >
              <div className="relative flex items-center justify-center">
                <div className="absolute h-16 w-16 rounded-full bg-white/20 animate-ping" />
                <div className="relative h-16 w-16 rounded-full bg-white/20 flex items-center justify-center">
                  <TrendingUp className="h-7 w-7 text-white" />
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold">+80%</div>
                <div className="text-sm text-white/85">
                  تحسّن في كفاءة التشغيل خلال أول 90 يوماً
                </div>
              </div>
            </motion.div>
          </div>

          {/* Visual diagram */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl border border-border bg-gradient-to-br from-white via-brand-soft/30 to-gold-soft/40 p-8 lg:p-10 shadow-brand"
            >
              <div className="absolute inset-0 bg-grain opacity-40 rounded-3xl pointer-events-none" />

              {/* Before / After comparison */}
              <div className="relative grid grid-cols-2 gap-4">
                {/* Before */}
                <div className="rounded-2xl bg-red-50/70 border-2 border-red-200/60 p-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-red-400 to-red-600" />
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-9 w-9 rounded-xl bg-red-100 flex items-center justify-center">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                    </div>
                    <div className="text-sm font-bold text-ink">قبل روزان</div>
                  </div>
                  <div className="space-y-2">
                    {["ملفات Excel متفرقة", "اعتمادات ورقية بطيئة", "تقارير يدوية متأخرة", "تكرار في إدخال البيانات"].map(
                      (t) => (
                        <div key={t} className="flex items-center gap-2 text-xs text-foreground/75">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                          {t}
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* After */}
                <div className="rounded-2xl bg-emerald-soft/50 border-2 border-emerald/30 p-5 relative overflow-hidden shadow-brand">
                  <div className="absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-emerald to-brand" />
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-9 w-9 rounded-xl bg-emerald-soft flex items-center justify-center">
                      <Network className="h-5 w-5 text-emerald" />
                    </div>
                    <div className="text-sm font-bold text-ink">مع روزان</div>
                  </div>
                  <div className="space-y-2">
                    {["مصدر موحد للبيانات", "مسارات اعتماد فورية", "تقارير لحظية", "أتمتة كاملة للمهام"].map(
                      (t) => (
                        <div key={t} className="flex items-center gap-2 text-xs text-foreground/85">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                          {t}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Connecting flow */}
              <div className="relative mt-6 rounded-2xl bg-white/80 border border-border p-5">
                <div className="text-xs text-muted-foreground text-center mb-4 font-medium">
                  تدفّق البيانات بين الإدارات
                </div>
                <div className="flex items-center justify-between gap-1 text-center">
                  {[
                    { label: "الموارد البشرية", c: "bg-brand" },
                    { label: "المالية", c: "bg-gold" },
                    { label: "المشاريع", c: "bg-rose" },
                    { label: "المستفيدون", c: "bg-teal" },
                  ].map((item, i, arr) => (
                    <React.Fragment key={item.label}>
                      <div className="flex-1">
                        <div className={`h-2.5 rounded-full ${item.c}`} />
                        <div className="text-[10px] text-foreground/75 mt-2 font-medium">
                          {item.label}
                        </div>
                      </div>
                      {i < arr.length - 1 && (
                        <ArrowLeft className="h-4 w-4 text-brand rotate-180 shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
