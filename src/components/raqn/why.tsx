"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Network, AlertTriangle, TrendingUp, ArrowLeft } from "lucide-react";

export function WhyRozan() {
  return (
    <section id="why" className="relative py-20 lg:py-28 bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Text */}
          <div className="lg:col-span-6 text-right">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-soft border border-gold/20 text-[13px] font-medium text-accent-foreground"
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
              <span className="text-brand">مترابطة</span> بقرارات أسرع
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
              className="mt-8 flex items-center gap-4"
            >
              <div className="relative flex items-center justify-center">
                <div className="absolute h-16 w-16 rounded-full bg-brand/10 animate-ping" />
                <div className="relative h-16 w-16 rounded-full bg-brand/15 flex items-center justify-center">
                  <TrendingUp className="h-7 w-7 text-brand" />
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-ink">
                  +80%
                </div>
                <div className="text-sm text-muted-foreground">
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
              className="relative rounded-3xl border border-border bg-gradient-to-br from-brand-soft/40 via-background to-gold-soft/40 p-8 lg:p-10 shadow-brand"
            >
              <div className="absolute inset-0 bg-grain opacity-50 rounded-3xl pointer-events-none" />

              {/* Before / After comparison */}
              <div className="relative grid grid-cols-2 gap-6">
                {/* Before */}
                <div className="rounded-2xl bg-background/80 border border-red-200/50 p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-8 rounded-lg bg-red-100 flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    </div>
                    <div className="text-sm font-bold text-ink">قبل روزان</div>
                  </div>
                  <div className="space-y-2">
                    {["ملفات Excel متفرقة", "اعتمادات ورقية بطيئة", "تقارير يدوية متأخرة", "تكرار في إدخال البيانات"].map(
                      (t) => (
                        <div key={t} className="flex items-center gap-2 text-xs text-foreground/70">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                          {t}
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* After */}
                <div className="rounded-2xl bg-background/80 border border-brand/30 p-5 shadow-brand">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-8 rounded-lg bg-brand-soft flex items-center justify-center">
                      <Network className="h-4 w-4 text-brand" />
                    </div>
                    <div className="text-sm font-bold text-ink">مع روزان</div>
                  </div>
                  <div className="space-y-2">
                    {["مصدر موحد للبيانات", "مسارات اعتماد فورية", "تقارير لحظية", "أتمتة كاملة للمهام"].map(
                      (t) => (
                        <div key={t} className="flex items-center gap-2 text-xs text-foreground/80">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                          {t}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Connecting flow */}
              <div className="relative mt-8 rounded-2xl bg-background/80 border border-border p-5">
                <div className="text-xs text-muted-foreground text-center mb-3">
                  تدفّق البيانات بين الإدارات
                </div>
                <div className="flex items-center justify-between gap-1 text-center">
                  {["الموارد البشرية", "المالية", "المشاريع", "المستفيدون"].map(
                    (label, i, arr) => (
                      <React.Fragment key={label}>
                        <div className="flex-1">
                          <div className="h-2 rounded-full bg-gradient-to-l from-brand to-gold" />
                          <div className="text-[10px] text-foreground/70 mt-2">
                            {label}
                          </div>
                        </div>
                        {i < arr.length - 1 && (
                          <ArrowLeft className="h-4 w-4 text-brand rotate-180 shrink-0" />
                        )}
                      </React.Fragment>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
