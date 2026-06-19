"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV = [
  { label: "لماذا روزان", href: "#why" },
  { label: "مكونات النظام", href: "#modules" },
  { label: "المميزات", href: "#features" },
  { label: "شركاؤنا", href: "#partners" },
  { label: "آراء العملاء", href: "#testimonials" },
  { label: "الدعم", href: "#support" },
];

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/70 shadow-[0_6px_24px_-18px_rgba(11,92,83,0.45)]"
          : "bg-transparent"
      }`}
    >
      {/* Colorful top accent line */}
      <div className="h-0.5 bg-gradient-to-l from-brand via-gold via-rose to-violet" />
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="#" className="flex items-center gap-3 group">
            <div className="relative h-11 w-11 rounded-2xl bg-gradient-to-br from-brand to-brand-deep overflow-hidden shadow-brand transition-transform group-hover:scale-105">
              <Image
                src="/raqn/RAQN-White.png"
                alt="RAQN"
                fill
                className="object-contain p-2"
                sizes="44px"
                priority
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-xl font-bold text-ink">
                روزان
              </span>
              <span className="text-[10px] tracking-widest text-gold font-bold">
                ROZAN · BY TEAM RAQN
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-foreground/75 hover:text-brand transition-colors rounded-lg hover:bg-brand-soft/50"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              className="text-foreground hover:text-brand hover:bg-brand-soft/40"
            >
              <Link href="#contact">تواصل معنا</Link>
            </Button>
            <Button
              asChild
              className="bg-brand hover:bg-brand-deep text-white shadow-brand rounded-xl px-5"
            >
              <Link href="#contact">
                اطلب عرضاً تعريفياً
                <ArrowLeft className="mr-2 h-4 w-4 rotate-180" />
              </Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            aria-label="القائمة"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background/70 text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-border/70 bg-background/95 backdrop-blur-xl"
          >
            <div className="container mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-lg text-base font-medium text-foreground/80 hover:bg-brand-soft/40 hover:text-brand"
                >
                  {item.label}
                </Link>
              ))}
              <Button
                asChild
                className="mt-2 bg-brand hover:bg-brand-deep text-white rounded-xl"
              >
                <Link href="#contact" onClick={() => setOpen(false)}>
                  اطلب عرضاً تعريفياً
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
