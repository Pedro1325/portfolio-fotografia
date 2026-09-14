import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";

export const metadata: Metadata = {
  title: {
    default: "Sabrina Trindade — Fotografia de Afeto",
    template: "%s | Sabrina Trindade Fotografia",
  },
  description: "Portfólio de fotografia autoral e afetiva — casamentos, retratos, ensaios e editorial por Sabrina Trindade.",
  keywords: ["fotografia", "ensaios", "casamentos", "retratos", "editorial", "fotógrafa profissional"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <SessionProviderWrapper>{children}</SessionProviderWrapper>
      </body>
    </html>
  );
}
