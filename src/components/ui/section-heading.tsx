import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, action, align = "left", tone = "dark", id }: Props) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 sm:mb-10",
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto")}>
        {eyebrow && (
          <p
            className={cn(
              "mb-2 text-xs font-semibold uppercase tracking-[0.2em]",
              tone === "light" ? "text-sunshine" : "text-nature",
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className={cn(
            "text-3xl font-bold leading-tight sm:text-4xl",
            tone === "light" ? "text-white" : "text-ocean-deep",
          )}
        >
          {title}
        </h2>
        {description && (
          <p className={cn("mt-3 text-base leading-relaxed", tone === "light" ? "text-white/80" : "text-charcoal/70")}>
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className={cn(
            "group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold",
            tone === "light" ? "text-white hover:text-sunshine" : "text-ocean hover:text-ocean-dark",
          )}
        >
          {action.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </div>
  );
}
