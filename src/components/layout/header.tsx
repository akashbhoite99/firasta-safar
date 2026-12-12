"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CircleUser, Menu, MessageCircle, X } from "lucide-react";
import { accountNav, mainNav, whatsappHref, type NavItem } from "@/config/site";
import { GENERAL_WHATSAPP_MESSAGE } from "@/lib/enquiry";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const LIST_PROPERTY: NavItem = { label: "List Your Property", href: "/list-your-property" };

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Fixed white header with Charcoal links; Ocean Blue marks hover and the current section. */
export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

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

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white shadow-[0_1px_12px_rgb(0_0_0/0.08)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <NavLink item={item} active={isActive(pathname, item.href)} className="inline-flex" />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <NavLink item={LIST_PROPERTY} active={isActive(pathname, LIST_PROPERTY.href)} className="hidden xl:inline-flex" />
          <Link href="/contact" className={buttonClasses("primary", "sm", "whitespace-nowrap max-sm:hidden")}>
            Enquire Now
          </Link>
          <div className="hidden lg:block">
            <ProfileMenu />
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-charcoal hover:bg-surface hover:text-ocean lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
}

function NavLink({ item, active, className }: { item: NavItem; active: boolean; className?: string }) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors hover:text-ocean",
        "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-ocean after:transition-transform hover:after:scale-x-100",
        active ? "text-ocean after:scale-x-100" : "text-charcoal after:scale-x-0",
        className,
      )}
    >
      {item.label}
    </Link>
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
        className="flex h-10 items-center gap-2 rounded-full border border-line bg-white pl-3 pr-1.5 text-charcoal transition-colors hover:border-ocean hover:text-ocean"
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
          <Link role="menuitem" href={LIST_PROPERTY.href} onClick={close} className="block px-4 py-2.5 hover:bg-surface">
            List your property
          </Link>
        </div>
      )}
    </div>
  );
}

function MobileMenu({ open, pathname, onNavigate }: { open: boolean; pathname: string; onNavigate: () => void }) {
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto border-t border-line bg-white sm:top-18 lg:hidden"
    >
      <nav aria-label="Mobile" className="flex min-h-full flex-col px-4 pb-8 pt-2 sm:px-6">
        <ul className="divide-y divide-line">
          {[...mainNav, LIST_PROPERTY].map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 whitespace-nowrap py-4 font-heading text-lg font-semibold transition-colors hover:text-ocean",
                    active ? "text-ocean" : "text-charcoal",
                  )}
                >
                  {active && <span className="h-5 w-1 rounded-full bg-ocean" aria-hidden />}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 rounded-2xl bg-surface p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-nature">Your account</p>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/login" onClick={onNavigate} className={buttonClasses("outline", "md")}>
              Log in
            </Link>
            <Link href="/signup" onClick={onNavigate} className={buttonClasses("brand", "md")}>
              Sign up
            </Link>
          </div>
          <ul className="mt-4 space-y-1">
            {accountNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={onNavigate} className="block py-2 text-charcoal/80 hover:text-ocean">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={whatsappHref(GENERAL_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("secondary", "md", "mt-6 w-full")}
        >
          <MessageCircle className="size-4" aria-hidden />
          WhatsApp us
        </a>
        <Link href="/contact" onClick={onNavigate} className={buttonClasses("primary", "lg", "mt-3 w-full")}>
          Enquire Now
        </Link>
      </nav>
    </div>
  );
}
