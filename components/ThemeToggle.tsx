"use client";

import { useEffect, useState } from "react";

type Mode = "dark" | "light";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [mode, setMode] = useState<Mode>("dark");

  useEffect(() => {
    setMode(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Mode = mode === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme-mode", next);
    } catch {
      // armazenamento indisponível: a escolha vale só nesta visita
    }
    setMode(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={className}
      aria-label={mode === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro"}
    >
      {mode === "dark" ? "Tema claro" : "Tema escuro"}
    </button>
  );
}
