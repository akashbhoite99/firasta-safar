import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/data/types";
import { Container } from "@/components/ui/container";

type Crumb = { label: string; href?: string };

/** Intro banner for listing pages: a photo banner when an image is given, otherwise a light header. */
export function PageBanner({
  eyebrow,
  title,
  description,
  image,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: ImageAsset;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  const onPhoto = Boolean(image);
  return (
    <section className={onPhoto ? "relative isolate overflow-hidden" : "bg-surface"}>
      {image && (
        <>
          <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-deep/90 via-ocean-deep/65 to-ocean-deep/30" aria-hidden />
        </>
      )}
      <Container className={onPhoto ? "py-16 sm:py-24" : "py-10 sm:py-14"}>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className={`flex flex-wrap items-center gap-1 text-sm ${onPhoto ? "text-white/80" : "text-charcoal/60"}`}>
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                  {c.href ? (
                    <Link href={c.href} className={onPhoto ? "hover:text-white" : "hover:text-ocean"}>
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className={onPhoto ? "text-white" : "text-charcoal"}>
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="max-w-2xl">
          {eyebrow && (
            <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${onPhoto ? "text-sunshine" : "text-nature"}`}>
              {eyebrow}
            </p>
          )}
          <h1 className={`mt-2 text-3xl font-extrabold leading-tight sm:text-5xl ${onPhoto ? "text-white" : "text-ocean-deep"}`}>
            {title}
          </h1>
          {description && (
            <p className={`mt-4 text-lg leading-relaxed ${onPhoto ? "text-white/90" : "text-charcoal/75"}`}>{description}</p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
