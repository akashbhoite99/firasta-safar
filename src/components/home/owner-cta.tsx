import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { photos } from "@/data/images";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const benefits = [
  "Reach travellers looking for exactly your kind of stay",
  "Professional photography and listing support",
  "A dedicated partner manager and simple payouts",
];

export function OwnerCta() {
  return (
    <section aria-labelledby="owner-cta-heading" className="pb-16 sm:pb-20">
      <Container>
        <div className="grid overflow-hidden rounded-[2rem] bg-nature lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sunshine">For property owners</p>
            <h2 id="owner-cta-heading" className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Own a Beautiful Stay? Let Us Help You Grow.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              Partner with us and showcase your property to travellers looking for extraordinary experiences.
            </p>
            <ul className="mt-6 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3 text-white">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-sunshine" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/list-your-property" variant="primary" size="lg">
                List Your Property
              </Button>
              <Button href="/list-your-property#how-it-works" variant="outline-light" size="lg">
                How it works
              </Button>
            </div>
          </div>
          <div className="relative min-h-64 lg:min-h-full">
            <Image
              src={photos.infinityPoolView}
              alt="Villa infinity pool overlooking green hills"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
