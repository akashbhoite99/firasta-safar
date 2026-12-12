import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "brand" | "outline" | "outline-light" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 whitespace-nowrap";

const variants: Record<Variant, string> = {
  // Adventure Red: primary actions (e.g. Enquire Now)
  primary: "bg-adventure text-white shadow-sm hover:bg-adventure-dark hover:shadow-md focus-visible:outline-adventure",
  // Nature Green: secondary actions
  secondary: "bg-nature text-white shadow-sm hover:bg-nature-dark focus-visible:outline-nature",
  // Ocean Blue: brand actions
  brand: "bg-ocean text-white shadow-sm hover:bg-ocean-dark focus-visible:outline-ocean",
  outline: "border border-ocean/30 text-ocean hover:border-ocean hover:bg-ocean/5",
  "outline-light": "border border-white/60 text-white hover:border-white hover:bg-white/10 focus-visible:outline-white",
  ghost: "text-ocean hover:bg-ocean/8",
  light: "bg-white text-ocean-deep shadow-sm hover:bg-surface focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

type ButtonAsLink = Common & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type ButtonAsButton = Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button(props: ButtonAsLink | ButtonAsButton) {
  if (props.href !== undefined) {
    const { variant, size, className, children, href, ...rest } = props;
    return (
      <Link href={href} className={buttonClasses(variant, size, className)} {...rest}>
        {children}
      </Link>
    );
  }
  const { variant, size, className, children, type = "button", ...rest } = props;
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
