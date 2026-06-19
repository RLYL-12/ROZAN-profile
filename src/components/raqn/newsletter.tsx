"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Bell, Send, MapPin, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast as sonnerToast } from "sonner";

export function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      sonnerToast.error("تحقّق من البريد", {
        description: "الرجاء إدخال بريد إلكتروني صحيح.",
      });
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      sonnerToast.success("تم الاشتراك بنجاح", {
        description: "ستصلك أحدث تحديثات روزان على بريدك قريباً.",
      });
      setEmail("");
    }, 900);
  };

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-cream/60 to-background overflow-hidden"
    >
      {/* Decorative shapes */}
      <div className="absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 h-72 w-72 rounded-full bg-rose/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Newsletter card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-brand via-brand-deep to-teal text-white p-8 lg:p-12 shadow-brand"
          >
            <div className="absolute inset-0 bg-grain opacity-20" />
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-rose/20 blur-3xl" />
            <div className="absolute top-1/2 left-1/3 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

            {/* Floating dots */}
            <div className="absolute top-12 right-12 h-2 w-2 rounded-full bg-gold opacity-70" />
            <div className="absolute top-20 right-20 h-1.5 w-1.5 rounded-full bg-white opacity-60" />
            <div className="absolute bottom-32 left-20 h-2 w-2 rounded-full bg-rose opacity-50" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-xs font-medium border border-white/15">
                <Bell className="h-4 w-4" /> كن على بيّنة
              </div>

              <h2 className="mt-5 font-display text-3xl lg:text-4xl font-bold leading-tight text-balance">
                ابقَ على إطلاع دائم بأحدث{" "}
                <span className="text-gold">تحديثات روزان</span>
              </h2>

              <p className="mt-4 text-white/85 leading-relaxed text-pretty">
                اشترك في نشرتنا البريدية لتكون أول من يعرف عن الميزات الجديدة،
                تحديثات الأنظمة، والقصص الملهمة من مجتمع روزان.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl"
              >
                <div className="relative flex-1">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="بريدك الإلكتروني..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-13 pr-12 rounded-xl bg-white text-ink border-0 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-gold"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="h-13 px-6 rounded-xl bg-gradient-to-l from-gold to-amber hover:from-amber hover:to-gold text-ink font-bold shadow-gold"
                >
                  {submitting ? (
                    "جارٍ الاشتراك..."
                  ) : (
                    <>
                      اشترك الآن
                      <Send className="mr-2 h-4 w-4 rotate-180" />
                    </>
                  )}
                </Button>
              </form>

              <p className="mt-4 text-xs text-white/65">
                نحترم خصوصيتك — لا رسائل مزعجة، ويمكنك إلغاء الاشتراك في أي وقت.
              </p>
            </div>
          </motion.div>

          {/* Contact card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 rounded-[2rem] border-2 border-border bg-card p-8 lg:p-10 shadow-brand relative overflow-hidden"
          >
            <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-brand/10 blur-2xl" />
            <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-gold/10 blur-2xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-soft border border-brand/30 text-xs font-medium text-brand-deep">
                <Mail className="h-4 w-4" /> تواصل معنا مباشرة
              </div>

              <h3 className="mt-5 font-display text-2xl lg:text-3xl font-bold text-ink leading-tight">
                فريقنا جاهز للرد على استفساراتك
              </h3>

              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                سواء كنت تريد عرضاً تعريفياً، تجربة مجانية، أو لديك سؤال تقني —
                نحن هنا.
              </p>

              <div className="mt-7 space-y-3">
                <a
                  href="mailto:info@rozan.com"
                  className="group flex items-center gap-4 rounded-2xl border-2 border-border bg-gradient-to-l from-brand-soft/40 to-transparent p-4 hover:border-brand/40 hover:from-brand-soft/60 transition-all"
                >
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-brand to-emerald text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">
                      البريد الإلكتروني
                    </div>
                    <div
                      dir="ltr"
                      className="font-display text-base font-bold text-ink text-right"
                    >
                      info@rozan.com
                    </div>
                  </div>
                </a>

                <a
                  href="tel:00966000000000"
                  className="group flex items-center gap-4 rounded-2xl border-2 border-border bg-gradient-to-l from-gold-soft/40 to-transparent p-4 hover:border-gold/40 hover:from-gold-soft/60 transition-all"
                >
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-gold to-amber text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground">
                      رقم التواصل
                    </div>
                    <div
                      dir="ltr"
                      className="font-display text-base font-bold text-ink text-right"
                    >
                      +966 5X XXX XXXX
                    </div>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded-2xl border-2 border-border bg-rose-soft/30 p-4">
                    <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-rose to-violet text-white flex items-center justify-center shrink-0">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="text-xs">
                      <div className="text-muted-foreground">المقر</div>
                      <div className="font-bold text-ink">الرياض · السعودية</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border-2 border-border bg-teal-soft/30 p-4">
                    <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-teal to-sky text-white flex items-center justify-center shrink-0">
                      <Clock3 className="h-4 w-4" />
                    </div>
                    <div className="text-xs">
                      <div className="text-muted-foreground">ساعات العمل</div>
                      <div className="font-bold text-ink">الأحد - الخميس</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
