"use client";

import * as React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Gauge,
  Database,
  Workflow,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingStats = [
  { icon: Gauge, label: "ارتفاع كفاءة التشغيل", value: "+80%" },
  { icon: ShieldCheck, label: "حوكمة وشفافية", value: "100%" },
  { icon: Database, label: "بيانات مترابطة", value: "6 وحدات" },
  { icon: Workflow, label: "أتمتة كاملة", value: "24/7" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-soft via-cream to-gold-soft">
      {/* Decorative backgrounds — colorful blobs */}
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand/25 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-gold/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-rose/15 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 h-60 w-60 rounded-full bg-teal/15 blur-3xl pointer-events-none" />

      {/* Floating colorful shapes */}
      <div className="absolute top-32 left-10 h-3 w-3 rounded-full bg-gold opacity-70 hidden lg:block" />
      <div className="absolute top-1/2 left-20 h-2 w-2 rounded-full bg-rose opacity-60 hidden lg:block" />
      <div className="absolute top-1/3 right-10 h-4 w-4 rounded-sm bg-teal/60 rotate-12 hidden lg:block" />
      <div className="absolute bottom-40 left-1/4 h-2.5 w-2.5 rounded-full bg-violet opacity-50 hidden lg:block" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-20 lg:pb-32 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Right column — copy (in RTL this appears first) */}
          <div className="lg:col-span-7 text-right">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-soft/70 border border-brand/15 text-brand-deep text-sm font-medium"
            >
              <Sparkles className="h-4 w-4" />
              نظام ERP مصمم للقطاع غير الربحي
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] text-ink text-balance"
            >
              نظام <span className="text-brand">روزان</span>
              <span className="block mt-2">
                الإدارة المتكاملة لمؤسستك في مكان واحد
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mr-0 ml-auto text-pretty"
            >
              وداعاً للأنظمة المشتتة والعمل الورقي! «روزان» هو نظام التخطيط الشامل
              (ERP) المصمم خصيصاً للارتقاء بحوكمة وإنتاجية القطاع غير الربحي عبر
              أتمتة كافة العمليات الإدارية، المالية، والميدانية.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-brand hover:bg-brand-deep text-white shadow-brand rounded-xl text-base px-7 h-13"
              >
                <Link href="#contact">
                  اطلب عرضاً تعريفياً الآن
                  <ArrowLeft className="mr-2 h-5 w-5 rotate-180" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl text-base px-7 h-13 border-brand/30 text-brand-deep hover:bg-brand-soft/50"
              >
                <Link href="#modules">اكتشف روزان</Link>
              </Button>
            </motion.div>

            {/* Floating mini stats */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {floatingStats.map((s, i) => {
                const colors = [
                  "bg-brand-soft text-brand-deep",
                  "bg-gold-soft text-accent-foreground",
                  "bg-rose-soft text-rose",
                  "bg-teal-soft text-teal",
                ];
                return (
                  <div
                    key={i}
                    className={`rounded-2xl border border-border/60 ${colors[i]} backdrop-blur px-4 py-3 text-right`}
                  >
                    <s.icon className="h-5 w-5 mb-2" />
                    <div className="font-display text-xl font-bold">
                      {s.value}
                    </div>
                    <div className="text-xs opacity-80 mt-0.5">
                      {s.label}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Left column — dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 -m-4 rounded-[2rem] bg-gradient-to-tr from-brand/20 via-transparent to-gold/20 blur-2xl" />

              {/* Dashboard card */}
              <div className="relative glass-card rounded-[2rem] border border-border shadow-brand p-5">
                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 mb-4">
                  <div className="h-3 w-3 rounded-full bg-red-400/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <div className="mr-auto text-xs text-muted-foreground font-mono">
                    rozan.app/dashboard
                  </div>
                </div>

                {/* Header row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="relative h-9 w-9 rounded-xl bg-white border border-border overflow-hidden p-0.5">
                      <Image
                        src="/raqn/logo-rozan.png"
                        alt="Rozan"
                        fill
                        className="object-contain p-0.5"
                        sizes="36px"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-ink">
                        لوحة تحكم روزان
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        آخر تحديث: قبل ثانيتين
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-gold" />
                  </div>
                </div>

                {/* KPI cards */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {[
                    { label: "مشاريع نشطة", value: "18", trend: "+4", color: "bg-brand-soft text-brand-deep" },
                    { label: "مستفيدون", value: "1,247", trend: "+86", color: "bg-gold-soft text-accent-foreground" },
                    { label: "موظفون", value: "64", trend: "+2", color: "bg-rose-soft text-rose" },
                    { label: "كفالة نشطة", value: "312", trend: "+12", color: "bg-teal-soft text-teal" },
                  ].map((k, i) => (
                    <div
                      key={i}
                      className={`rounded-xl ${k.color} border border-white/40 p-3`}
                    >
                      <div className="text-[10px] opacity-80">
                        {k.label}
                      </div>
                      <div className="font-display text-lg font-bold mt-0.5">
                        {k.value}
                      </div>
                      <div className="text-[10px] font-medium mt-0.5">
                        ▲ {k.trend}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div className="rounded-xl bg-background/80 border border-border p-3 mb-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs font-medium text-ink">
                      أداء الإيرادات الشهري
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      riyal · 2025
                    </div>
                  </div>
                  <div className="flex items-end gap-1.5 h-24">
                    {[40, 55, 48, 70, 62, 85, 78, 95, 88, 100, 92, 110].map(
                      (h, i) => {
                        const colors = [
                          "bg-teal/70",
                          "bg-teal/80",
                          "bg-sky/70",
                          "bg-sky/80",
                          "bg-emerald/70",
                          "bg-emerald/85",
                          "bg-brand/70",
                          "bg-brand/85",
                          "bg-gold/70",
                          "bg-gold/85",
                          "bg-amber",
                          "bg-rose",
                        ];
                        return (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ duration: 0.7, delay: 0.4 + i * 0.04 }}
                            className={`flex-1 rounded-t-md ${colors[i]}`}
                          />
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Activity */}
                <div className="rounded-xl bg-background/80 border border-border p-3">
                  <div className="text-xs font-medium text-ink mb-2">
                    النشاط الأخير
                  </div>
                  <div className="space-y-2">
                    {[
                      { c: "bg-brand", t: "تم اعتماد طلب صرف رقم #2048" },
                      { c: "bg-gold", t: "تقرير KPI الجديد متاح" },
                      { c: "bg-rose", t: "تسجيل دخول موظف جديد" },
                      { c: "bg-teal", t: "إضافة مستفيد جديد للكفالة" },
                    ].map((row, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px]">
                        <div className={`h-2 w-2 rounded-full ${row.c}`} />
                        <div className="text-foreground/80">{row.t}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -bottom-6 -right-6 glass-card rounded-2xl border border-border shadow-gold px-4 py-3 flex items-center gap-3"
              >
                <div className="h-10 w-10 rounded-xl bg-gold/20 flex items-center justify-center">
                  <Gauge className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    تحسن الإنتاجية
                  </div>
                  <div className="font-display text-lg font-bold text-ink">
                    +83% خلال 60 يوماً
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 80"
          className="w-full h-12 fill-background"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,40 C360,80 720,0 1080,32 C1260,48 1380,40 1440,32 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
