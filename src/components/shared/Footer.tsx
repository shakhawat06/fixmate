import Link from "next/link";
import {
  Wrench,
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";


import { LuFacebook, LuInstagram, LuLinkedin } from "react-icons/lu";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

const popularCategories = [
  { label: "Smartphone Repair", href: "/services?search=Smartphone" },
  { label: "Laptop & PC Repair", href: "/services?search=Laptop" },
  { label: "AC Servicing", href: "/services?search=AC" },
  { label: "Refrigerator Repair", href: "/services?search=Refrigerator" },
  { label: "TV Repair", href: "/services?search=TV" },
  { label: "Electrical Services", href: "/services?search=Electrical" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: LuFacebook,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: LuInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: LuLinkedin,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/20">
                <Wrench className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">
                <span className="text-orange-500">Fix</span>
                <span className="text-foreground">Mate</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-muted-foreground">
              Your trusted partner for reliable home and electronic repairs.
              Find skilled technicians and get things fixed with confidence.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:border-orange-500 hover:bg-orange-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              ))}

              {/* New X logo */}
              <Link
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:border-orange-500 hover:bg-orange-500 hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-8.06L5 22H1.87l7.25-8.29L1.4 2h6.4l4.43 7.37L18.9 2Zm-1.1 18h1.73L6.88 3.9H5.02L17.8 20Z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-bold text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-orange-500"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="mb-5 text-base font-bold text-foreground">
              Popular Categories
            </h3>
            <ul className="space-y-3">
              {popularCategories.map((category) => (
                <li key={category.label}>
                  <Link
                    href={category.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-orange-500"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-base font-bold text-foreground">
              Contact Us
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a
                    href="mailto:support@fixmate.com"
                    className="mt-1 text-sm text-foreground transition-colors hover:text-orange-500"
                  >
                    support@fixmate.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <a
                    href="tel:+8801700000000"
                    className="mt-1 text-sm text-foreground transition-colors hover:text-orange-500"
                  >
                    +880 1700-000000
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Address</p>
                  <p className="mt-1 text-sm leading-6 text-foreground">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} FixMate. All rights reserved.
          </p>

          <p className="text-sm text-muted-foreground">
            Made with <span className="text-orange-500">♥</span> for better
            service experiences.
          </p>
        </div>
      </div>
    </footer>
  );
}
