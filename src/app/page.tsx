import { Header } from "@/components/raqn/header";
import { Hero } from "@/components/raqn/hero";
import { WhyRozan } from "@/components/raqn/why";
import { Achievements } from "@/components/raqn/achievements";
import { Modules } from "@/components/raqn/modules";
import { Features } from "@/components/raqn/features";
import { Future } from "@/components/raqn/future";
import { Partners } from "@/components/raqn/partners";
import { Testimonials } from "@/components/raqn/testimonials";
import { Support } from "@/components/raqn/support";
import { Newsletter } from "@/components/raqn/newsletter";
import { Footer } from "@/components/raqn/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <WhyRozan />
        <Achievements />
        <Modules />
        <Features />
        <Future />
        <Partners />
        <Testimonials />
        <Support />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
