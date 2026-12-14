import type { PortfolioData } from "@/lib/types";

export default function AboutSection({ data }: { data: PortfolioData }) {
  const p = data.photographer;
  const avatar = p.avatar || "/fotos/editorial/foto_perfil.jpeg";

  return (
    <section id="sobre" className="px-6 md:px-10 py-16 scroll-mt-4">
      <h2 className="text-[11px] uppercase tracking-[0.14em] mb-8">Sobre mim</h2>
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] gap-8 md:gap-12 max-w-4xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatar} alt={p.name} loading="lazy" className="w-full aspect-[4/5] object-cover" />
        <div className="flex flex-col gap-3">
          <p className="text-lg">{p.name}</p>
          {p.role && <p className="text-[11px] uppercase tracking-[0.14em] text-brand-ink-faint">{p.role}</p>}
          <p className="text-sm leading-relaxed text-brand-ink-soft whitespace-pre-line mt-2">{p.bio}</p>
        </div>
      </div>
    </section>
  );
}
