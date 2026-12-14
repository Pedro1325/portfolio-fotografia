import type { Photo } from "@/lib/types";

export default function PhotoStrip({ photos }: { photos: Photo[] }) {
  const visible = photos.filter((p) => p.src);

  if (visible.length === 0) {
    return <p className="px-6 md:px-10 text-xs text-brand-ink-faint">Nenhuma foto selecionada ainda.</p>;
  }

  return (
    <div className="flex gap-1 overflow-x-auto snap-x snap-proximity px-6 md:px-10 pb-2 [scrollbar-width:thin] [scrollbar-color:var(--brand-line)_transparent]">
      {visible.map((photo) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={photo.id}
          src={photo.src as string}
          alt={photo.caption || ""}
          loading="lazy"
          className="h-[55vh] md:h-[68vh] w-auto max-w-none shrink-0 snap-start object-cover"
        />
      ))}
    </div>
  );
}
