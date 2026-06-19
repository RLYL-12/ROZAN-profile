"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

const TESTIMONIALS = [
  {
    quote:
      "نظام روزان أحدث نقلة نوعية في إدارتنا للموارد والمشاريع، وسرّع من وتيرة اتخاذ القرارات بفضل تقاريره الدقيقة.",
    name: "د. خالد العتيبي",
    role: "مدير تنفيذي · جمعية تنموية",
    avatar: "/raqn/RAQN-Black.png",
    rating: 5,
  },
  {
    quote:
      "تجربة المستخدم في النظام استثنائية، وسهولة الوصول للمعلومة وفرت علينا ساعات من العمل اليومي لكل أعضاء الفريق.",
    name: "أ. مها القحطاني",
    role: "مديرة موارد بشرية · مؤسسة وقفية",
    avatar: "/raqn/RAQN-Black.png",
    rating: 5,
  },
  {
    quote:
      "أخيراً أصبح لدينا صورة موحدة لكل إدارات المؤسسة في شاشة واحدة — الحوكمة لم تعد هدفاً بعيداً بل واقعاً يومياً.",
    name: "أ. عبدالله الشهري",
    role: "مدير مالي · جمعية خيرية",
    avatar: "/raqn/RAQN-Black.png",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-20 lg:py-28 bg-ink text-white overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute -top-32 left-1/4 h-80 w-80 rounded-full bg-brand/25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-gold/15 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[13px] font-medium"
          >
            <span className="text-base">💬</span> قالوا عنا
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-balance"
          >
            آراء من يعيشون التجربة يومياً
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed text-pretty"
          >
            لا نَعِدُكم بالنجاح — بل نترك عملاءنا يحكون قصتهم بأنفسهم.
          </motion.p>
        </div>

        {/* Testimonial cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur p-7 hover:bg-white/[0.08] transition-colors ${
                i === 1 ? "lg:-translate-y-4" : ""
              }`}
            >
              <Quote className="absolute top-6 left-6 h-10 w-10 text-gold/30" />

              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star
                    key={k}
                    className="h-4 w-4 fill-gold text-gold"
                  />
                ))}
              </div>

              <blockquote className="font-serif-text text-lg leading-relaxed text-white/90 text-pretty relative z-10">
                «{t.quote}»
              </blockquote>

              <figcaption className="mt-7 pt-6 border-t border-white/10 flex items-center gap-3">
                <div className="relative h-12 w-12 rounded-2xl bg-brand overflow-hidden shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-contain p-1.5"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-display text-base font-bold">
                    {t.name}
                  </div>
                  <div className="text-xs text-white/65">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
