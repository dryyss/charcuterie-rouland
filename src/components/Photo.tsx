import Image from "next/image";

/** Photo en remplissage de son conteneur, ou cadre vide si l'image n'est pas encore disponible. */
export function Photo({ src, alt, className = "", sizes = "100vw", priority }: { src: string | null; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${src ? "bg-marine" : "photo-vide"} ${className}`} role={src ? undefined : "img"} aria-label={src ? undefined : alt}>
      {src && <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />}
    </div>
  );
}
