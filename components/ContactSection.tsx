import type { PortfolioData } from "@/lib/types";

const linkClass = "text-sm text-brand-ink-soft hover:text-brand-ink transition-colors";

export default function ContactSection({ data }: { data: PortfolioData }) {
  const p = data.photographer;
  const phoneDigits = (p.phone || "").replace(/\D/g, "");
  const instagramHandle = (p.instagram || "").replace("@", "");

  return (
    <section id="contato" className="px-6 md:px-10 py-16 scroll-mt-4">
      <h2 className="text-[11px] uppercase tracking-[0.14em] mb-8">Contato</h2>
      <ul className="flex flex-col gap-3">
        {p.email && (
          <li><a className={linkClass} href={`mailto:${p.email}`}>{p.email}</a></li>
        )}
        {p.phone && (
          <li><a className={linkClass} href={`tel:${phoneDigits}`}>{p.phone}</a></li>
        )}
        {p.whatsapp && (
          <li>
            <a className={linkClass} href={`https://wa.me/${p.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </li>
        )}
        {instagramHandle && (
          <li>
            <a className={linkClass} href={`https://instagram.com/${instagramHandle}`} target="_blank" rel="noopener noreferrer">
              {p.instagram}
            </a>
          </li>
        )}
      </ul>
    </section>
  );
}
