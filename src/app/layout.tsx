import type { Metadata } from "next";
import "./globals.css";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "نظام روزان | الإدارة المتكاملة لمؤسستك في مكان واحد",
  description:
    "روزان هو نظام التخطيط الشامل (ERP) المصمم خصيصاً للارتقاء بحوكمة وإنتاجية القطاع غير الربحي عبر أتمتة كافة العمليات الإدارية، المالية، والميدانية.",
  keywords: [
    "روزان",
    "Rozan",
    "ERP",
    "نظام تخطيط موارد المؤسسات",
    "القطاع غير الربحي",
    "الجمعيات",
    "الحوكمة",
    "الموارد البشرية",
    "الإدارة المالية",
  ],
  authors: [{ name: "TEAM RAQN" }],
  icons: {
    icon: "/raqn/RAQN-Black.png",
    apple: "/raqn/RAQN-Black.png",
  },
  openGraph: {
    title: "نظام روزان | الإدارة المتكاملة لمؤسستك في مكان واحد",
    description:
      "نظام ERP شامل مصمم للقطاع غير الربحي — أتمتة العمليات الإدارية والمالية والميدانية في بيئة عمل رقمية مترابطة.",
    siteName: "نظام روزان",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "نظام روزان | الإدارة المتكاملة لمؤسستك",
    description: "نظام ERP شامل للقطاع غير الربحي.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        {children}
        <Toaster />
        <SonnerToaster position="top-center" dir="rtl" richColors />
      </body>
    </html>
  );
}
