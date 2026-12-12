import { BadgeCheck, Headphones, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

const pillars = [
  {
    Icon: BadgeCheck,
    title: "Handpicked stays",
    text: "Every villa and resort is visited and reviewed by our team before it joins the collection.",
    tone: "text-ocean bg-ocean/10",
  },
  {
    Icon: ShieldCheck,
    title: "Clear, honest pricing",
    text: "Starting prices are shown upfront, and we confirm your full quote with you when you enquire.",
    tone: "text-nature bg-nature/10",
  },
  {
    Icon: Headphones,
    title: "Help when you need it",
    text: "A real person to plan with you before the trip and support you while you're there.",
    tone: "text-adventure bg-adventure/10",
  },
  {
    Icon: Sparkles,
    title: "Experiences included",
    text: "Private chefs, bonfires, treks and celebrations, arranged with your stay.",
    tone: "text-sunshine-dark bg-sunshine/15",
  },
];

export function BrandIntro() {
  return (
    <section aria-labelledby="brand-intro-heading" className="py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nature">Why Firasta Safar</p>
            <h2 id="brand-intro-heading" className="mt-2 text-3xl font-bold leading-tight text-ocean-deep sm:text-4xl">
              {siteConfig.tagline}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/75">
              Firasta Safar brings together India&apos;s most memorable holiday homes, from monsoon villas in the
              Sahyadris to heritage havelis on Lake Pichola, so every trip starts with a stay you&apos;ll talk about
              long after you&apos;re home.
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {pillars.map(({ Icon, title, text, tone }) => (
              <li key={title} className="rounded-card bg-surface p-6">
                <span className={`flex size-12 items-center justify-center rounded-2xl ${tone}`}>
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold text-charcoal">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
