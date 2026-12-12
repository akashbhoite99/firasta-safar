import Image from "next/image";
import Link from "next/link";
import { Flame, Footprints, Gift, Flower2, Mountain, Sprout, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { Experience } from "@/data/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const icons: Record<Experience["icon"], LucideIcon> = {
  dining: UtensilsCrossed,
  bonfire: Flame,
  trail: Footprints,
  adventure: Mountain,
  spa: Flower2,
  local: Sprout,
  celebration: Gift,
};

export function ExperiencesSection({ experiences }: { experiences: Experience[] }) {
  return (
    <section aria-labelledby="experiences-heading" className="bg-surface py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="experiences-heading"
          eyebrow="Experiences"
          title="More than a place to stay"
          description="Add moments to your trip, arranged by hosts who know their corner of India best."
          action={{ label: "All experiences", href: "/experiences" }}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experiences.map((exp, index) => {
            const Icon = icons[exp.icon];
            const large = index === 0;
            return (
              <li key={exp.slug} className={cn(large && "sm:col-span-2")}>
                <Link
                  href={`/experiences#${exp.slug}`}
                  className="group relative flex h-64 overflow-hidden rounded-card shadow-card sm:h-72"
                >
                  <Image
                    src={exp.image.src}
                    alt={exp.image.alt}
                    fill
                    sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/35 to-transparent" aria-hidden />
                  <div className="relative mt-auto p-5 text-white">
                    <span className="mb-3 flex size-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="text-xl font-bold">{exp.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/85">{exp.description}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
