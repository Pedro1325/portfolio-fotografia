"use client";

import type { PortfolioData } from "@/lib/types";
import Sidebar from "./Sidebar";
import PhotoStrip from "./PhotoStrip";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import ThemeToggle from "./ThemeToggle";
import { selectedInCategory } from "@/lib/portfolioHelpers";

export default function PortfolioSite({ initialData }: { initialData: PortfolioData }) {
  const data = initialData;
  const allPhotos = data.categories.flatMap((c) => selectedInCategory(data, c.id));

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-ink focus:text-brand-bg focus:text-sm"
        href="#conteudo"
      >
        Pular para o conteúdo
      </a>

      <ThemeToggle className="fixed top-4 right-4 z-50 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] bg-brand-bg text-brand-ink border border-brand-line hover:border-brand-ink transition-colors" />

      <Sidebar data={data} />

      <noscript>
        <p className="text-center py-2.5 px-4 text-sm text-brand-ink-soft">
          Ative o JavaScript para ver o portfólio completo.
        </p>
      </noscript>

      <main id="conteudo" className="md:pl-52">
        <section id="topo" className="pt-6 md:pt-8 pb-16 flex flex-col gap-6">
          <p className="px-6 md:px-10 text-sm text-brand-ink-soft">
            {data.photographer.role || "Retratando vivências."}
          </p>
          <PhotoStrip photos={allPhotos} />
        </section>

        {data.categories.map((category) => (
          <section key={category.id} id={category.id} className="py-16 flex flex-col gap-6 scroll-mt-4">
            <div className="px-6 md:px-10">
              <h2 className="text-[11px] uppercase tracking-[0.14em] text-brand-ink">{category.label}</h2>
              {category.note && <p className="text-sm text-brand-ink-soft mt-2">{category.note}</p>}
            </div>
            <PhotoStrip photos={selectedInCategory(data, category.id)} />
          </section>
        ))}

        <AboutSection data={data} />
        <ContactSection data={data} />
        <Footer data={data} />
      </main>
    </div>
  );
}
