import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { portfolioInclude, toPortfolioData } from "@/lib/portfolioMapper";
import PortfolioSite from "@/components/PortfolioSite";
import { PORTFOLIO_DATA } from "@/lib/portfolioData";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sabrina Trindade — Fotografia de Afeto",
  description: "Portfólio de fotografia autoral e afetiva — casamentos, retratos, ensaios e editorial por Sabrina Trindade.",
  openGraph: {
    title: "Sabrina Trindade — Fotografia de Afeto",
    description: "Portfólio de fotografia autoral e afetiva — casamentos, retratos, ensaios e editorial.",
    type: "website",
    locale: "pt_BR",
  },
};

export default async function HomePage() {
  let portfolioData = PORTFOLIO_DATA;

  try {
    const portfolio = await prisma.portfolio.findFirst({ include: portfolioInclude });
    if (portfolio) {
      portfolioData = toPortfolioData(portfolio);
    }
  } catch (error) {
    console.warn("Aviso: Não foi possível conectar ao banco de dados no momento. Usando dados de fallback:", error);
  }

  return <PortfolioSite initialData={portfolioData} />;
}


