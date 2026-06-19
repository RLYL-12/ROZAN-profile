"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  KeyRound,
  BellRing,
  Lock,
  Activity,
} from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "تفاعل فوري (Real-Time)",
    desc: "واجهات سريعة التجاوب بتقنية Livewire لا تحتاج إلى إعادة تحميل الصفحة. كل تحديث يظهر فوراً لدى جميع المستخدمين المعنيين.",
    badge: "Livewire",
  },
  {
    icon: ShieldCheck,
    title: "أمان بيانات عالي",
    desc: "طبقات حماية متقدمة وتشفير شامل للبيانات الحساسة، مع سجلات (Logs) ترصد كل حركة داخل النظام لأغراض التدقيق.",
    badge: "Encrypted",
  },
  {
    icon: KeyRound,
    title: "صلاحيات مخصصة (RBAC)",
    desc: "تحكم دقيق بصلاحيات كل مستخدم بما يتوافق مع الهيكل التنظيمي للمؤسسة — من المسؤول العام إلى موظف البيانات الميداني.",
    badge: "Role-Based",
  },
  {
    icon: BellRing,
    title: "إشعارات ذكية",
    desc: "تنبيهات فورية عبر البريد الإلكتروني، الرسائل النصية SMS، وإشعارات النظام الداخلية على نحو قابل للتخصيص لكل مستخدم.",
    badge: "Multi-Channel",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative py-20 lg:py-28 bg-ink text-white overflow-hidden"
    >
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>
      <div className="absolute -top-40 right-1/3 h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-32 h-96 w-96 rounded-full bg-gold/20 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[13px] font-medium text-white"
          >
            <span className="text-base">⚙️</span> مميزات النظام
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-balance"
          >
            تقنية لحظية، أمان مؤسسي، تحكم كامل
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed text-pretty"
          >
            بُني روزان على أحدث التقنيات ليوفر تجربة استخدام سلسة وأداءً
            عالياً تحت الضغط، مع أمان بمستوى المؤسسات الكبرى.
          </motion.p>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur p-7 hover:bg-white/[0.08] transition-all"
            >
              <div className="flex items-start gap-5">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 rounded-2xl bg-brand/40 blur-xl" />
                  <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-brand to-brand-deep flex items-center justify-center">
                    <f.icon className="h-7 w-7 text-white" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 flex-wrap mb-2">
                    <h3 className="font-display text-xl font-bold">
                      {f.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-gold/20 text-gold text-[11px] font-medium font-mono">
                      {f.badge}
                    </span>
                  </div>
                  <p className="text-sm text-white/75 leading-relaxed text-pretty">
                    {f.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech badges band */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur p-6 lg:p-8"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Lock, label: "تشفير AES-256", sub: "للبيانات الحساسة" },
              { icon: Activity, label: "Uptime 99.9%", sub: "ضمان الاستمرارية" },
              { icon: ShieldCheck, label: "Audit Logs", sub: "تتبّع كامل للحركات" },
              { icon: KeyRound, label: "RBAC", sub: "صلاحيات دقيقة لكل دور" },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-brand/20 flex items-center justify-center shrink-0">
                  <b.icon className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <div className="font-display text-base font-bold">
                    {b.label}
                  </div>
                  <div className="text-xs text-white/65">{b.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
