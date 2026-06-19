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
    accent: "from-brand to-emerald",
    bg: "bg-brand-soft",
    text: "text-brand-deep",
    border: "hover:border-brand/40",
  },
  {
    icon: Wallet,
    title: "الإدارة المالية",
    desc: "الإيرادات، المصروفات، القيود المحاسبية، والتقارير المالية الدقيقة وفقاً للمعايير المعتمدة.",
    points: ["قيود محاسبية مزدوجة", "ميزانيات ومراكز تكلفة", "قوائم مالية فورية"],
    accent: "from-gold to-amber",
    bg: "bg-gold-soft",
    text: "text-accent-foreground",
    border: "hover:border-gold/40",
  },
  {
    icon: FolderKanban,
    title: "المشاريع والبرامج",
    desc: "تتبع دورة حياة المشاريع من الفكرة إلى الإنجاز والزيارات الميدانية بكل تفاصيلها.",
    points: ["خطط زمنية ومهام", "متابعة ميزانية المشروع", "زيارات ميدانية وتقارير"],
    accent: "from-teal to-sky",
    bg: "bg-teal-soft",
    text: "text-teal",
    border: "hover:border-teal/40",
  },
  {
    icon: HeartHandshake,
    title: "الرعاية المجتمعية",
    desc: "إدارة ملفات المستفيدين، الكفالات، وتتبع الحالات وصرف المساعدات بمسؤولية وشفافية.",
    points: ["ملفات مستفيدين آمنة", "إدارة الكفالات", "تتبع المساعدات المالية والعينية"],
    accent: "from-rose to-violet",
    bg: "bg-rose-soft",
    text: "text-rose",
    border: "hover:border-rose/40",
  },
  {
    icon: MonitorSmartphone,
    title: "المكتب الإلكتروني",
    desc: "بوابة ذاتية للموظف لتقديم الطلبات ومتابعة المهام والتقييمات في أي وقت ومن أي مكان.",
    points: ["طلبات إجازة ومهام", "تقييمات الأداء", "إشعارات شخصية"],
    accent: "from-violet to-sky",
    bg: "bg-violet-soft",
    text: "text-violet",
    border: "hover:border-violet/40",
  },
  {
    icon: Target,
    title: "الاستراتيجية والحوكمة",
    desc: "تتبع الخطط التشغيلية وقياس مؤشرات الأداء (KPIs) بشكل فوري ومقارنتها بالأهداف.",
    points: ["خطط تشغيلية سنوية", "مؤشرات أداء لحظية", "لوحة حوكمة شاملة"],
    accent: "from-amber to-rose",
    bg: "bg-amber-soft",
    text: "text-amber",
    border: "hover:border-amber/40",
  },
];

export function Modules() {
  return (
    <section
      id="modules"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-brand-soft/30 via-background to-cream/60 overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-1/3 -left-20 h-72 w-72 rounded-full bg-violet/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -right-20 h-72 w-72 rounded-full bg-teal/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-soft border border-gold/30 text-[13px] font-medium text-accent-foreground"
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
            ست وحدات متكاملة تعمل كـ{" "}
            <span className="bg-gradient-to-l from-brand via-gold to-rose bg-clip-text text-transparent">
              نظام واحد
            </span>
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
              className={`group relative rounded-3xl border-2 border-border bg-card p-7 ${m.border} hover:shadow-brand hover:-translate-y-1 transition-all duration-300 overflow-hidden`}
            >
              {/* Decorative gradient orb */}
              <div
                className={`absolute -top-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br ${m.accent} opacity-15 blur-2xl group-hover:opacity-30 transition-opacity`}
              />
              {/* Top color stripe */}
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l ${m.accent}`}
              />

              <div className="relative">
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${m.bg} ${m.text} group-hover:scale-110 transition-transform shadow-sm`}
                  >
                    <m.icon className="h-7 w-7" />
                  </div>
                  <div
                    className={`font-display text-4xl font-black opacity-15 ${m.text}`}
                  >
                    0{i + 1}
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-ink mb-3">
                  {m.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 text-pretty">
                  {m.desc}
                </p>

                <ul className="space-y-2.5">
                  {m.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2.5 text-sm text-foreground/85"
                    >
                      <span
                        className={`h-2 w-2 rounded-full bg-gradient-to-l ${m.accent} shrink-0`}
                      />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-border/60 flex items-center justify-between">
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${m.bg} ${m.text}`}
                  >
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
