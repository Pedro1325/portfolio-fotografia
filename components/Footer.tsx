import type { PortfolioData } from "@/lib/types";

export default function Footer({ data }: { data: PortfolioData }) {
  return (
    <footer className="px-6 md:px-10 py-10 text-xs text-brand-ink-faint">
      © {new Date().getFullYear()} {data.photographer.name}. Todos os direitos reservados.
    </footer>
  );
}
