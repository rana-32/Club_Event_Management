"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import LogoMark from "@/components/LogoMark";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/clubs", label: "Clubs" },
  { href: "/events", label: "Events" },
];

export default function Header({ variant = "brand" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname === "/login" || pathname === "/signup") {
    return null;
  }

  const textBrand = variant === "text";

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFECF7] bg-white/95 backdrop-blur dark:border-white/10 dark:bg-[#17152b]/95">
      <div className="mx-auto flex h-[58px] w-full max-w-[1180px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          {textBrand ? (
            <span className="text-[15px] font-extrabold tracking-tight text-ink dark:text-white">
              ClubSphere
            </span>
          ) : (
            <LogoMark className="h-9 w-9" />
          )}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1.5 text-[13px] font-medium transition ${
                  active
                    ? "bg-primary-soft text-primary dark:bg-primary/25 dark:text-[#b9a8ff]"
                    : "text-ink/80 hover:text-primary dark:text-white/75 dark:hover:text-[#b9a8ff]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden h-9 items-center rounded-lg bg-primary px-5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-primary-hover sm:flex"
          >
            Sign in
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ECE8F6] text-ink dark:border-white/15 dark:text-white md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#EFECF7] bg-white px-4 pb-4 pt-3 dark:border-white/10 dark:bg-[#17152b] md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-primary-soft text-primary dark:bg-primary/25 dark:text-[#b9a8ff]"
                      : "text-ink/80 hover:bg-surface dark:text-white/75 dark:hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="mt-2 flex h-10 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white"
            >
              Sign in
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}