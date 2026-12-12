import Link from "next/link";
import { Quote } from "lucide-react";
import { reviewsConfig, SAMPLE_REVIEWS_LABEL } from "@/config/reviews";
import type { Property, Testimonial } from "@/data/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRow } from "@/components/ui/rating";
import { cn, initials } from "@/lib/utils";

const avatarTones = ["bg-ocean text-white", "bg-nature text-white", "bg-sunshine text-charcoal", "bg-adventure text-white"];

export function Testimonials({ testimonials }: { testimonials: (Testimonial & { property: Property | null })[] }) {
  if (!reviewsConfig.show || testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-heading" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="testimonials-heading"
          align="center"
          eyebrow="Guest stories"
          title="Loved by travellers across India"
          description="What our guests say after they come home."
        />
        {reviewsConfig.isSample && (
          <p className="-mt-4 mb-8 text-center">
            <span className="inline-flex rounded-full bg-sunshine/15 px-3 py-1 text-xs font-semibold text-charcoal">
              {SAMPLE_REVIEWS_LABEL}
            </span>
          </p>
        )}
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={t.id} className="min-w-0">
              <figure className="flex h-full flex-col rounded-card bg-surface p-6">
                <div className="flex items-center justify-between">
                  <StarRow value={t.rating} />
                  <Quote className="size-7 text-ocean/25" aria-hidden />
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-charcoal/85">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold",
                      avatarTones[i % avatarTones.length],
                    )}
                    aria-hidden
                  >
                    {initials(t.name)}
                  </span>
                  <span className="min-w-0 text-sm">
                    <span className="block font-semibold text-charcoal">
                      {t.name}, {t.city}
                    </span>
                    {t.property && (
                      <span className="block truncate text-charcoal/70">
                        Stayed at{" "}
                        <Link href={`/stays/${t.property.slug}`} className="font-medium text-ocean hover:underline">
                          {t.property.name}
                        </Link>
                        {" · "}
                        {t.stayMonth}
                      </span>
                    )}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
