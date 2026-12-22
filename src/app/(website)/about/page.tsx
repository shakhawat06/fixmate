import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  Users,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export const metadata: Metadata = {
  title: "About | FixMate",
  description:
    "FixMate connects you with verified local technicians for phone, laptop, appliance and electrical repairs — with clear prices and payment after service.",
}

const STATS = [
  { value: "2,400+", label: "Repairs completed" },
  { value: "350+", label: "Verified technicians" },
  { value: "4.9/5", label: "Average rating" },
  { value: "7", label: "Repair categories" },
]

const VALUES: {
  icon: LucideIcon
  title: string
  description: string
}[] = [
  {
    icon: ShieldCheck,
    title: "Verified professionals",
    description:
      "Every technician is ID-checked and approved by our team before they can take on jobs.",
  },
  {
    icon: Wallet,
    title: "Pay after service",
    description:
      "No advance payment. You pay once the repair is complete and you've confirmed you're happy with it.",
  },
  {
    icon: Star,
    title: "Transparent pricing",
    description:
      "Starting prices are shown upfront on every service, so there are no surprise charges.",
  },
  {
    icon: MapPin,
    title: "Local by design",
    description:
      "Requests are matched to technicians in your area, so help arrives quickly and stays accountable.",
  },
]

const AUDIENCES = [
  {
    title: "For customers",
    description:
      "Find a repair, send a request and get it fixed at home or at a shop near you.",
    points: [
      "Browse services by category",
      "See starting prices before booking",
      "Pay only after the repair is done",
      "Track your request from your dashboard",
    ],
    href: "/services",
    cta: "Browse services",
  },
  {
    title: "For technicians",
    description:
      "Turn your repair skills into a steady stream of local work on your own schedule.",
    points: [
      "List your services and set availability",
      "Get matched with local repair requests",
      "Manage jobs from one dashboard",
      "Build trust with verified approvals",
    ],
    href: "/signup",
    cta: "Join as a technician",
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a2148]/70 via-background to-background"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[#2f6bff]/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#2f6bff]/30 bg-[#2f6bff]/10 px-3 py-1 text-xs font-medium text-[#6ea8ff]">
                <Wrench className="size-3.5" />
                About FixMate
              </p>

              <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Repair help that feels{" "}
                <span className="bg-gradient-to-r from-[#6ea8ff] via-[#2f6bff] to-[#a5c8ff] bg-clip-text text-transparent">
                  local and honest.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                FixMate connects you with verified local technicians for
                phones, laptops, appliances and electrical work — with clear
                prices and payment only after the job is done.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0a1f44] via-[#1e4d91] to-[#2f6bff] px-6 text-sm font-medium text-white shadow-lg shadow-[#2f6bff]/25 transition hover:brightness-110"
                >
                  Book a repair
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-input bg-background/60 px-6 text-sm font-medium text-foreground transition hover:bg-muted"
                >
                  Become a technician
                </Link>
              </div>
            </div>

            <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-xs text-muted-foreground">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Mission */}
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#6ea8ff] uppercase">
                Our mission
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Make getting something fixed feel easy.
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Finding a trustworthy technician shouldn&apos;t mean guesswork,
                unclear quotes or paying before you see the result. FixMate
                brings local repair pros into one place, shows you what a job
                starts from, and keeps the money in your pocket until the work
                is finished.
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                We work with technicians across the city and approve each
                account before it goes live. That means fewer surprises for
                you, and a fairer way for skilled repair people to find work.
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {VALUES.map((value) => (
                <li
                  key={value.title}
                  className="rounded-2xl border border-border bg-card/60 p-5 transition hover:border-[#2f6bff]/40 hover:bg-card"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-[#2f6bff]/10 text-[#6ea8ff]">
                    <value.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                    {value.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Two sides */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest text-[#6ea8ff] uppercase">
                Two sides, one platform
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Built for customers and technicians alike.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {AUDIENCES.map((audience) => (
                <div
                  key={audience.title}
                  className="flex flex-col rounded-2xl border border-[#1e3a8a]/60 bg-card/70 p-6 shadow-xl shadow-black/10 sm:p-8"
                >
                  <h3 className="text-xl font-semibold tracking-tight">
                    {audience.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {audience.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {audience.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#6ea8ff]" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={audience.href}
                    className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#6ea8ff] transition hover:text-[#a5c8ff] hover:underline"
                  >
                    {audience.cta}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-[#1e3a8a]/60 bg-gradient-to-br from-[#0a1f44] via-[#123a73] to-[#2f6bff] p-8 text-center sm:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 size-[24rem] -translate-x-1/2 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative">
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Ready to get something fixed?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100/80">
                Find a service, send a request, and pay only when the repair is
                done. Or join FixMate as a technician and grow your local
                business.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/services"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-medium text-[#0a1f44] shadow-lg shadow-black/20 transition hover:bg-blue-50"
                >
                  Book a repair
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-white/30 px-6 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Become a technician
                </Link>
              </div>

              <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-blue-100/80">
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="size-4" />
                  Verified technicians
                </li>
                <li className="flex items-center gap-1.5">
                  <Wallet className="size-4" />
                  Pay after service
                </li>
                <li className="flex items-center gap-1.5">
                  <Clock className="size-4" />
                  Same-day availability
                </li>
                <li className="flex items-center gap-1.5">
                  <Users className="size-4" />
                  Local to your area
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
