import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { landmarks, type LandmarkKey } from "@/data/landmarks";

interface BackdropProps {
  landmark: LandmarkKey;
  /** Tailwind opacity class for the photo, e.g. "opacity-25". */
  opacityClass?: string;
  /** Overlay that fades the photo into the section colour. */
  fadeClass?: string;
  showPlace?: boolean;
  onDark?: boolean;
}

/** Semi-transparent Swiss landmark photo behind a section. The parent needs `relative overflow-hidden`. */
export const Backdrop = ({ landmark, opacityClass = "opacity-30", fadeClass, showPlace = true, onDark = false }: BackdropProps) => {
  const photo = landmarks[landmark];
  return (
    <>
      <img src={photo.src} alt="" aria-hidden="true" loading="lazy" decoding="async" className={cn("absolute inset-0 h-full w-full object-cover pointer-events-none select-none", opacityClass)} />
      {fadeClass && <div className={cn("absolute inset-0 pointer-events-none", fadeClass)} aria-hidden="true" />}
      {showPlace && (
        <a
          href={photo.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("absolute bottom-3 right-4 z-10 text-[0.65rem] tracking-wide", onDark ? "text-snow/50 hover:text-snow" : "text-foreground/40 hover:text-foreground")}
        >
          {photo.place} · Pexels
        </a>
      )}
    </>
  );
};

type Tone = "plain" | "sky" | "ocean" | "muted";

const tones: Record<Tone, string> = {
  plain: "bg-background",
  sky: "bg-gradient-sky",
  ocean: "bg-gradient-ocean text-snow",
  muted: "bg-muted",
};

interface SectionProps {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

/** Page section with the shared vertical rhythm and container width. */
export const Section = ({ id, tone = "plain", className, children, ariaLabel }: SectionProps) => (
  <section id={id} aria-label={ariaLabel} className={cn("py-16 sm:py-24 lg:py-28 scroll-mt-20", tones[tone], className)}>
    <div className="container mx-auto px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">{children}</div>
    </div>
  </section>
);

interface HeadingProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  onDark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}

/** Eyebrow + headline + optional lead paragraph. */
export const SectionHeading = ({ eyebrow, title, lead, onDark = false, as: Tag = "h2", className }: HeadingProps) => (
  <div className={cn("max-w-3xl mb-10 sm:mb-16", className)}>
    <p className={cn("label-caps mb-4", onDark ? "text-sky" : "text-primary")}>{eyebrow}</p>
    <Tag className="text-3xl sm:text-4xl md:text-5xl font-light heading-tight">{title}</Tag>
    {lead && (
      <p className={cn("mt-6 text-base sm:text-lg leading-relaxed", onDark ? "text-snow/80" : "text-muted-foreground")}>
        {lead}
      </p>
    )}
  </div>
);

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
  /** Swiss landmark shown semi-transparently behind the heading. */
  backdrop?: LandmarkKey;
}

/** Opening block of every inner page. */
export const PageHero = ({ eyebrow, title, lead, children, backdrop = "matterhorn" }: PageHeroProps) => (
  <section className="relative overflow-hidden bg-gradient-sky pt-28 sm:pt-40 pb-14 sm:pb-20">
    <Backdrop landmark={backdrop} opacityClass="opacity-40" fadeClass="bg-gradient-to-r from-sky via-sky/85 to-sky/30" />
    <div className="relative container mx-auto px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <p className="label-caps text-primary mb-4">{eyebrow}</p>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-light heading-tight max-w-5xl">{title}</h1>
        <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-muted-foreground max-w-3xl leading-relaxed">{lead}</p>
        {children && <div className="mt-8 sm:mt-10">{children}</div>}
      </div>
    </div>
  </section>
);

interface CardProps {
  className?: string;
  children: ReactNode;
}

export const SurfaceCard = ({ className, children }: CardProps) => (
  <div className={cn("rounded-lg bg-card border border-border p-6 sm:p-8 shadow-elegant", className)}>{children}</div>
);
