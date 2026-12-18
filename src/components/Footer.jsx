import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import LogoMark from "@/components/LogoMark";

const brandColumns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Clubs", href: "/clubs" },
      { label: "Events", href: "/events" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

const catalogColumns = [
  {
    title: "Platform",
    links: [
      { label: "Browse Clubs", href: "/clubs" },
      { label: "Upcoming Events", href: "/events" },
      { label: "Pricing", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

const socials = [
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "Twitter" },
  { icon: Instagram, label: "Instagram" },
  { icon: Linkedin, label: "LinkedIn" },
];

export default function Footer({ variant = "brand" }) {
  if (variant === "catalog") {
    return (
      <footer className="bg-navy text-white dark:bg-[#0f0d1c] dark:ring-1 dark:ring-white/10">
        <div className="mx-auto w-full max-w-[1180px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div>
              <h3 className="text-lg font-bold">ClubSphere</h3>
              <p className="mt-3 max-w-[230px] text-xs leading-relaxed text-white/60">
                Connect, collaborate, and grow with local communities. The best
                platform to manage your clubs and events.
              </p>
            </div>

            {catalogColumns.map((col) => (
              <div key={col.title}>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs text-white/60 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white/90">
                Connect
              </h4>
              <div className="mt-4 flex items-center gap-3">
                {socials.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy transition hover:bg-primary hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-navy text-white dark:bg-[#0f0d1c] dark:ring-1 dark:ring-white/10">
      <div className="mx-auto w-full max-w-[1180px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <span className="text-base font-bold">Comptron</span>
            </Link>
            <p className="mt-3 max-w-[260px] text-xs leading-relaxed text-white/60">
              Connecting students with clubs, events and opportunities.
            </p>
          </div>

          {brandColumns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold">{col.title}</h4>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-white/60 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold">Connect</h4>
            <div className="mt-3 flex items-center gap-2.5">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-primary hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-[11px] text-white/50 sm:flex-row">
          <p>© 2025 Comptron. All rights reserved.</p>
          <p>Made with care</p>
        </div>
      </div>
    </footer>
  );
}