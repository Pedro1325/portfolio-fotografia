"use client";

import { useState } from "react";
import { InstagramIcon, WhatsappIcon, MailIcon } from "./icons";
import ThemeToggle from "./ThemeToggle";
import type { PortfolioData } from "@/lib/types";

const linkClass =
  "block text-[11px] uppercase tracking-[0.14em] text-brand-ink-faint hover:text-brand-ink transition-colors";

export default function Sidebar({ data }: { data: PortfolioData }) {
  const [open, setOpen] = useState(false);
  const p = data.photographer;
  const instagramHandle = (p.instagram || "").replace("@", "");
  const close = () => setOpen(false);

  return (
    <header className="md:fixed md:inset-y-0 md:left-0 md:w-52 z-40 bg-brand-bg">
      <div className="flex md:h-full flex-col px-6 py-5 md:py-8">
        <div className="flex items-center justify-between">
          <a href="#topo" onClick={close} className="text-sm leading-tight text-brand-ink">
            {p.name}
          </a>
          <button
            type="button"
            className="md:hidden text-[11px] uppercase tracking-[0.14em] text-brand-ink-soft"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            Menu
          </button>
        </div>

        <nav id="main-nav" className={`${open ? "flex" : "hidden"} md:flex flex-col gap-2.5 mt-8 md:mt-10`}>
          <a href="#topo" className={linkClass} onClick={close}>Início</a>
          {data.categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className={linkClass} onClick={close}>
              {c.label}
            </a>
          ))}
          <a href="#sobre" className={linkClass} onClick={close}>Sobre mim</a>
          <a href="#contato" className={linkClass} onClick={close}>Contato</a>
          <ThemeToggle className={`${linkClass} text-left md:hidden`} />
        </nav>

        <div className="hidden md:flex mt-auto flex-col gap-4 text-brand-ink-faint">
          <ThemeToggle className={`${linkClass} text-left`} />
          <div className="flex gap-3">
          {instagramHandle && (
            <a href={`https://instagram.com/${instagramHandle}`} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-brand-ink transition-colors">
              <InstagramIcon className="w-4 h-4" />
            </a>
          )}
          {p.whatsapp && (
            <a href={`https://wa.me/${p.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-brand-ink transition-colors">
              <WhatsappIcon className="w-4 h-4" />
            </a>
          )}
          {p.email && (
            <a href={`mailto:${p.email}`} aria-label="E-mail" className="hover:text-brand-ink transition-colors">
              <MailIcon className="w-4 h-4" />
            </a>
          )}
          </div>
        </div>
      </div>
    </header>
  );
}
