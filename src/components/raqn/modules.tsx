"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Users,
  Wallet,
  FolderKanban,
  HeartHandshake,
  MonitorSmartphone,
  Target,
  ArrowLeft,
} from "lucide-react";

const MODULES = [
  {
    icon: Users,
    title: "الموارد البشرية (HR)",
    desc: "إدارة شؤون الموظفين، الحضور والانصراف المباشر، ومسيرات الرواتب بدقة وأتمتة كاملة.",
    points: ["ملفات موظفين مركزية", "بصمة وإدارة دوام", "ميزانيات الرواتب"],
    accent: "from-brand to-brand-deep",
    bg: "bg-brand-soft",
    text: "text-brand-deep",
  },
  {
    icon: Wallet,
    title: "الإدارة المالية",
    desc: "الإيرادات، المصروفات، القيود المحاسبية، والتقارير المالية الدقيقة وفقاً للمعايير المعتمدة.",
    points: ["قيود محاسبية مزدوجة", "ميزانيات ومراكز تكلفة", "قوائم مالية فورية"],
    accent: "from-gold to-amber-600",
    bg: "bg-gold-soft",
    text: "text-accent-foreground",
  },
  {
    icon: FolderKanban,
    title: "المشاريع والبرامج",
    desc: "تتبع دورة حياة المشاريع من الفكرة إلى الإنجاز والزيارات الميدانية بكل تفاصيلها.",
    points: ["خطط زمنية ومهام", "متابعة ميزانية المشروع", "زيارات ميدانية وتقارير"],
    accent: "from-emerald-600 to-teal-700",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
  },
  {
    icon: HeartHandshake,
    title: "الرعاية المجتمعية",
    desc: "إدارة ملفات المستفيدين، الكفالات، وتتبع الحالات وصرف المساعدات بمسؤولية وشفافية.",
    points: ["ملفات مستفيدين آمنة", "إدارة الكفالات", "تتبع المساعدات المالية والعينية"],
    accent: "from-rose-500 to-pink-600",
    bg: "bg-rose-50",
    text: "text-rose-700",
  },
  {
    icon: MonitorSmartphone,
    title: "المكتب الإلكتروني",
    desc: "بوابة ذاتية للموظف لتقديم الطلبات ومتابعة المهام والتقييمات في أي وقت ومن أي مكان.",
    points: ["طلبات إجازة ومهام", "تقييمات الأداء", "إشعارات شخصية"],
    accent: "from-indigo-500 to-violet-600",
    bg: "bg-indigo-50",
    text: "text-indigo-700",
  },
  {
    icon: Target,
    title: "الاستراتيجية والحوكمة",
    desc: "تتبع الخطط التشغيلية وقياس مؤشرات الأداء (KPIs) بشكل فوري ومقارنتها بالأهداف.",
    points: ["خطط تشغيلية سنوية", "مؤشرات أداء لحظية", "لوحة حوكمة شاملة"],
    accent: "from-stone-600 to-stone-800",
    bg: "bg-stone-100",
    text: "text-stone-700",
  },
];

export function Modules() {
  return (
    <section
      id="modules"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-cream/40 via-background to-background"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-soft border border-gold/20 text-[13px] font-medium text-accent-foreground"
          >
            <span className="text-base">🧩</span> مكونات النظام
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight text-balance"
          >
            ست وحدات متكاملة تعمل كنظام واحد
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty"
          >
            كل وحدة في روزان مصممة لتكون قوية بحد ذاتها، ومتناغمة مع بقية الوحدات
            — فبيانات الموظف تتدفّق تلقائياً إلى الرواتب، وميزانية المشروع
            ترتبط مباشرة بالقيود المالية، وملف المستفيد يربط الكفالة بالصرف.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((m, i) => (
            <motion.article
              key={m.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative rounded-3xl border border-border bg-card p-7 hover:shadow-brand hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Decorative gradient orb */}
              <div
                className={`absolute -top-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br ${m.accent} opacity-10 blur-2xl group-hover:opacity-25 transition-opacity`}
              />

              <div className="relative">
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${m.bg} ${m.text} mb-5 group-hover:scale-110 transition-transform`}
                >
                  <m.icon className="h-7 w-7" />
                </div>

                <h3 className="font-display text-xl font-bold text-ink mb-3">
                  {m.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 text-pretty">
                  {m.desc}
                </p>

                <ul className="space-y-2">
                  {m.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-sm text-foreground/80"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-gradient-to-l ${m.accent}`}
                      />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-border/60 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    وحدة قابلة للتخصيص
                  </span>
                  <ArrowLeft className="h-4 w-4 text-brand rotate-180 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
