import Link from "next/link"
import {
  Briefcase,
  Camera,
  Mail,
  MapPin,
  Phone,
  ThumbsUp,
  Wrench,
} from "lucide-react"

const FOOTER_LINKS = [
  {
    title: "Services",
    links: [
      { href: "/services", label: "All services" },
      { href: "/services/phone-repair", label: "Phone repair" },
      { href: "/services/laptop-repair", label: "Laptop repair" },
      { href: "/services/ac-repair", label: "AC repair" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/signup", label: "Become a technician" },
      { href: "/dashboard", label: "Dashboard" },
      { href: "/settings", label: "Settings" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/signin", label: "Sign in" },
      { href: "/signup", label: "Create account" },
      { href: "/about", label: "Contact us" },
      { href: "/about", label: "FAQ" },
    ],
  },
] as const

const SOCIAL_LINKS = [
  { href: "https://facebook.com", label: "Facebook", icon: ThumbsUp },
  { href: "https://instagram.com", label: "Instagram", icon: Camera },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Briefcase },
] as const

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-[#1e3a8a]/40 bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-[#2f6bff]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/30 ring-1 ring-[#6ea8ff]/40">
                <Wrench className="size-5" />
              </span>
              FixMate
            </Link>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Trusted local technicians for your phone, laptop, AC, fridge, TV
              and electrical needs — booked in minutes.
            </p>

            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-[#6ea8ff]" />
                Dhaka, Bangladesh
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-[#6ea8ff]" />
                +880 1700-000000
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-[#6ea8ff]" />
                support@fixmate.app
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-sm font-semibold tracking-wide text-foreground">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition hover:text-[#6ea8ff]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} FixMate. All rights reserved.
          </p>

          <ul className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:border-[#2f6bff]/40 hover:bg-[#2f6bff]/10 hover:text-[#6ea8ff]"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
