import { Check, ChevronDown, CircleHelp, Hotel, Info, X } from "lucide-react";
import type { ReactNode } from "react";
import type { ItineraryDay } from "@/data/types";
import { cn } from "@/lib/utils";

export function DetailSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 id={id} className="mb-4 text-xl font-bold text-ocean-deep sm:text-2xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

const listIcons = {
  check: { Icon: Check, className: "bg-nature/10 text-nature" },
  cross: { Icon: X, className: "bg-adventure/10 text-adventure" },
  ask: { Icon: CircleHelp, className: "bg-sunshine/15 text-sunshine-dark" },
  hotel: { Icon: Hotel, className: "bg-ocean/10 text-ocean" },
  info: { Icon: Info, className: "bg-ocean/10 text-ocean" },
};

export function IconList({ items, icon }: { items: string[]; icon: keyof typeof listIcons }) {
  const { Icon, className } = listIcons[icon];
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-charcoal/85">
          <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full", className)}>
            <Icon className="size-3.5" strokeWidth={2.5} aria-hidden />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Day-by-day plan. Native <details> elements, so it works without JavaScript. */
export function Itinerary({ days }: { days: ItineraryDay[] }) {
  return (
    <ol className="space-y-3">
      {days.map((day) => (
        <li key={day.day}>
          <details className="group rounded-2xl bg-white ring-1 ring-line open:shadow-card" open={day.day === 1}>
            <summary className="flex cursor-pointer list-none items-center gap-4 p-4 [&::-webkit-details-marker]:hidden">
              <span className="flex size-10 shrink-0 flex-col items-center justify-center rounded-full bg-ocean text-white">
                <span className="text-[10px] font-semibold uppercase leading-none">Day</span>
                <span className="text-sm font-bold leading-none">{day.day}</span>
              </span>
              <span className="flex-1 font-semibold text-charcoal">{day.title}</span>
              <ChevronDown className="size-5 shrink-0 text-ocean transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="px-4 pb-4 pl-18 text-charcoal/80">
              <p>{day.description}</p>
              {day.stay && (
                <p className="mt-2 flex items-center gap-2 text-sm font-medium text-ocean-deep">
                  <Hotel className="size-4 text-ocean" aria-hidden />
                  Stay: {day.stay}
                </p>
              )}
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl ring-1 ring-line">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-semibold text-charcoal [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown className="size-5 shrink-0 text-ocean transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="px-4 pb-4 text-charcoal/80">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
