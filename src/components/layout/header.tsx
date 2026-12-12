"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CircleUser, Menu, MessageCircle, Phone, X } from "lucide-react";
import { accountNav, mainNav, siteConfig, whatsappHref } from "@/config/site";
import { GENERAL_WHATSAPP_MESSAGE } from "@/lib/enquiry";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

type HeaderProps = {
  /** "transparent" floats over a hero image until the page scrolls; "solid" is always Ocean Blue. */
  variant?: "transparent" | "solid";
};

export function Header({ variant = "solid" }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (variant !== "transparent") return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const solid = variant === "solid" || scrolled || mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        solid ? "bg-ocean shadow-lg shadow-ocean-deep/20" : "bg-gradient-to-b from-charcoal/60 to-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex size-10 items-center justify-center gap-2 rounded-full text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white 2xl:w-auto 2xl:px-3.5"
          >
            <Phone className="size-4.5" aria-hidden />
            <span className="sr-only 2xl:not-sr-only">{siteConfig.contact.phone}</span>
            <span className="sr-only 2xl:hidden">Call us</span>
          </a>
          <Link
            href="/list-your-property"
            className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white xl:inline-flex"
          >
            List Your Property
          </Link>
          <Link href="/contact" className={buttonClasses("primary", "sm", "max-sm:hidden")}>
            Enquire Now
          </Link>
          <div className="hidden lg:block">
            <ProfileMenu />
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
}

function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex h-10 items-center gap-2 rounded-full border border-white/40 bg-white/10 pl-3 pr-1.5 text-white transition-colors hover:bg-white/20"
      >
        <Menu className="size-4" aria-hidden />
        <CircleUser className="size-7" strokeWidth={1.5} aria-hidden />
        <span className="sr-only">Account menu</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-2xl bg-white py-2 text-sm text-charcoal shadow-card-hover ring-1 ring-line"
        >
          <Link role="menuitem" href="/login" onClick={close} className="block px-4 py-2.5 font-semibold hover:bg-surface">
            Log in
          </Link>
          <Link role="menuitem" href="/signup" onClick={close} className="block px-4 py-2.5 hover:bg-surface">
            Sign up
          </Link>
          <div className="my-2 border-t border-line" />
          {accountNav.map((item) => (
            <Link key={item.href} role="menuitem" href={item.href} onClick={close} className="block px-4 py-2.5 hover:bg-surface">
              {item.label}
            </Link>
          ))}
          <div className="my-2 border-t border-line" />
          <Link role="menuitem" href="/list-your-property" onClick={close} className="block px-4 py-2.5 hover:bg-surface">
            List your property
          </Link>
        </div>
      )}
    </div>
  );
}

function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="fixed inset-x-0 bottom-0 top-18 overflow-y-auto bg-ocean-deep sm:top-20 lg:hidden"
    >
      <nav aria-label="Mobile" className="flex min-h-full flex-col px-4 pb-8 pt-4 sm:px-6">
        <ul className="divide-y divide-white/10">
          {[...mainNav, { label: "List Your Property", href: "/list-your-property" }].map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={onNavigate} className="block py-4 font-heading text-lg font-semibold text-white">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-2xl bg-white/5 p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sunshine">Your account</p>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/login" onClick={onNavigate} className={buttonClasses("outline-light", "md")}>
              Log in
            </Link>
            <Link href="/signup" onClick={onNavigate} className={buttonClasses("light", "md")}>
              Sign up
            </Link>
          </div>
          <ul className="mt-4 space-y-1">
            {accountNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={onNavigate} className="block py-2 text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a href={siteConfig.contact.phoneHref} className={buttonClasses("outline-light", "md")}>
            <Phone className="size-4" aria-hidden />
            Call us
          </a>
          <a
            href={whatsappHref(GENERAL_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("secondary", "md")}
          >
            <MessageCircle className="size-4" aria-hidden />
            WhatsApp
          </a>
        </div>
        <Link href="/contact" onClick={onNavigate} className={buttonClasses("primary", "lg", "mt-3 w-full")}>
          Enquire Now
        </Link>
      </nav>
    </div>
  );
}
