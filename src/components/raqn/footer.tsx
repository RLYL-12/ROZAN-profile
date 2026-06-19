"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Youtube,
  Instagram,
} from "lucide-react";

const LINKS = {
  النظام: [
    { label: "الموارد البشرية", href: "#modules" },
    { label: "الإدارة المالية", href: "#modules" },
    { label: "المشاريع والبرامج", href: "#modules" },
    { label: "الرعاية المجتمعية", href: "#modules" },
  ],
  المؤسسة: [
    { label: "لماذا روزان", href: "#why" },
    { label: "شركاؤنا", href: "#partners" },
    { label: "آراء العملاء", href: "#testimonials" },
    { label: "خارطة الطريق", href: "#future" },
  ],
  الدعم: [
    { label: "الأسئلة الشائعة", href: "#support" },
    { label: "التواصل الفني", href: "#contact" },
    { label: "تدريب الموظفين", href: "#support" },
    { label: "سياسة الخصوصية", href: "#" },
  ],
};

const SOCIAL = [
  { icon: Linkedin, href: "#", label: "LinkedIn", c: "from-brand to-emerald" },
  { icon: Twitter, href: "#", label: "X", c: "from-teal to-sky" },
  { icon: Instagram, href: "#", label: "Instagram", c: "from-rose to-violet" },
  { icon: Youtube, href: "#", label: "YouTube", c: "from-gold to-amber" },
];

export function Footer() {
  return (
    <footer className="relative bg-ink text-white pt-20 pb-10 mt-auto overflow-hidden">
      {/* Colorful top stripe */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-l from-brand via-gold via-rose to-violet" />

      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>
      <div className="absolute -top-40 right-1/3 h-72 w-72 rounded-full bg-brand/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-gold/15 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="#" className="flex items-center gap-3">
              <div className="relative h-12 w-12 rounded-2xl bg-gradient-to-br from-brand to-brand-deep overflow-hidden shadow-brand">
                <Image
                  src="/raqn/RAQN-White.png"
                  alt="RAQN"
                  fill
                  className="object-contain p-2"
                  sizes="48px"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-2xl font-bold">روزان</span>
                <span className="text-[10px] tracking-widest text-gold font-medium">
                  ROZAN · BY TEAM RAQN
                </span>
              </div>
            </Link>

            <p className="mt-6 text-sm text-white/70 leading-relaxed max-w-sm text-pretty">
              نظام التخطيط الشامل (ERP) المصمم للارتقاء بحوكمة وإنتاجية القطاع
              غير الربحي عبر أتمتة كافة العمليات الإدارية، المالية، والميدانية.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-white/75 rounded-xl bg-white/[0.04] border border-white/8 px-4 py-2.5">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand to-emerald flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4 text-white" />
                </div>
                <span dir="ltr" className="font-medium">info@rozan.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/75 rounded-xl bg-white/[0.04] border border-white/8 px-4 py-2.5">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-gold to-amber flex items-center justify-center shrink-0">
                  <Phone className="h-4 w-4 text-white" />
                </div>
                <span dir="ltr" className="font-medium">+966 5X XXX XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/75 rounded-xl bg-white/[0.04] border border-white/8 px-4 py-2.5">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-rose to-violet flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium">الرياض · المملكة العربية السعودية</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className={`h-10 w-10 rounded-xl bg-gradient-to-br ${s.c} hover:scale-110 transition-transform flex items-center justify-center shadow-md`}
                >
                  <s.icon className="h-4 w-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title} className="lg:col-span-2">
              <h4 className="font-display text-base font-bold mb-4 text-gold">
                {title}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/65 hover:text-white hover:translate-x-1 inline-block transition-all"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA column */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-base font-bold mb-4 text-gold">
              ابدأ الآن
            </h4>
            <p className="text-sm text-white/65 leading-relaxed mb-4">
              احصل على عرض تعريفي مخصص لمؤسستك خلال 24 ساعة.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-gradient-to-l from-gold to-amber text-ink font-bold text-sm hover:scale-105 transition-transform shadow-gold"
            >
              اطلب عرضاً
            </Link>

            {/* Mini badges */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-xs text-white/65">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                موثّق von الهيئة العامة للأوقاف
              </div>
              <div className="flex items-center gap-2 text-xs text-white/65">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                معتمد von وزارة الموارد البشرية
              </div>
              <div className="flex items-center gap-2 text-xs text-white/65">
                <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                ISO 27001 — أمان المعلومات
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/55 text-center sm:text-right">
            © {new Date().getFullYear()} نظام روزان — جميع الحقوق محفوظة. صُمّم
            بكل اعتزاز بواسطة{" "}
            <span className="bg-gradient-to-l from-gold to-rose bg-clip-text text-transparent font-bold">
              TEAM RAQN
            </span>
            .
          </p>
          <div className="flex items-center gap-5 text-xs text-white/55">
            <Link href="#" className="hover:text-white transition-colors">
              سياسة الخصوصية
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              الشروط والأحكام
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              ملفات الارتباط
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
