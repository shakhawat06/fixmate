"use client"

import { useState } from "react"
import Link from "next/link"
import {
  AirVent,
  ArrowRight,
  Laptop,
  Refrigerator,
  ShieldCheck,
  Smartphone,
  Star,
  Tv,
  Wallet,
  WashingMachine,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react"

import type { ServiceCategory } from "@/lib/service-options"
import { cn } from "@/lib/utils"

type Category = {
  name: ServiceCategory
  icon: LucideIcon
  description: string
  issues: string[]
  testimonial: {
    quote: string
    name: string
    role: string
  }
}

const CATEGORIES: Category[] = [
  {
    name: "Smartphone",
    icon: Smartphone,
    description:
      "Cracked screens, worn batteries, charging ports and water damage.",
    issues: ["Screen replacement", "Battery replacement", "Charging port", "Water damage"],
    testimonial: {
      quote:
        "My phone screen was replaced at home in under an hour. I paid only after checking that everything worked.",
      name: "Nusrat J.",
      role: "Smartphone repair · Dhaka",
    },
  },
  {
    name: "Laptop & PC",
    icon: Laptop,
    description:
      "Slow performance, upgrades, keyboard replacement and data recovery.",
    issues: ["SSD & RAM upgrades", "Keyboard replacement", "Virus removal", "Data recovery"],
    testimonial: {
      quote:
        "The technician explained the problem, upgraded my SSD and recovered my files. Payment came after the final check.",
      name: "Tanvir H.",
      role: "Laptop repair · Dhaka",
    },
  },
  {
    name: "AC",
    icon: AirVent,
    description:
      "Seasonal servicing, gas refills, deep cleaning and installation.",
    issues: ["Deep cleaning", "Gas refill", "Installation", "Cooling faults"],
    testimonial: {
      quote:
        "My AC was serviced the same day, and I only paid once it was cooling properly again.",
      name: "Farhan A.",
      role: "AC repair · Dhaka",
    },
  },
  {
    name: "Refrigerator",
    icon: Refrigerator,
    description:
      "Cooling issues, leaks, compressor faults and thermostat repairs.",
    issues: ["Cooling issues", "Water leaks", "Compressor faults", "Thermostat repair"],
    testimonial: {
      quote:
        "The fridge started cooling again after the compressor fix. No advance payment was needed.",
      name: "Shila R.",
      role: "Refrigerator repair · Dhaka",
    },
  },
  {
    name: "TV",
    icon: Tv,
    description:
      "No picture, sound problems, panel repairs and wall mounting.",
    issues: ["No picture", "Sound problems", "Panel repair", "Wall mounting"],
    testimonial: {
      quote:
        "Mounted and tuned in one visit. I paid after the picture was perfect.",
      name: "Imran K.",
      role: "TV repair · Dhaka",
    },
  },
  {
    name: "Washing Machine",
    icon: WashingMachine,
    description:
      "Drainage errors, spin problems, drum noise and leak fixes.",
    issues: ["Drainage errors", "Spin problems", "Drum noise", "Leak fixes"],
    testimonial: {
      quote:
        "A nasty leak and the spin issue were fixed in one visit. Fair price, paid at the end.",
      name: "Ayesha M.",
      role: "Washing machine repair · Dhaka",
    },
  },
  {
    name: "Electrical",
    icon: Zap,
    description:
      "Wiring, switches, sockets, lighting and breaker troubleshooting.",
    issues: ["Wiring", "Switch & sockets", "Lighting", "Breaker troubleshooting"],
    testimonial: {
      quote:
        "Sorted a tripping breaker and checked every socket before leaving. Great, careful work.",
      name: "Rafiq S.",
      role: "Electrical repair · Dhaka",
    },
  },
]

const TRUST_POINTS = [
  {
    icon: ShieldCheck,
    value: "350+",
    title: "Verified technicians",
    description:
      "ID-checked and admin-approved before they can take on jobs.",
  },
  {
    icon: Wrench,
    value: "2,400+",
    title: "Jobs completed",
    description:
      "Repairs finished for homes and businesses across the city.",
  },
  {
    icon: Wallet,
    value: "0 upfront",
    title: "Pay after service",
    description:
      "No advance payment. Pay once the repair is done and confirmed.",
  },
]

export function PopularCategories() {
  const [selected, setSelected] = useState<ServiceCategory>(
    CATEGORIES[0].name
  )

  const active =
    CATEGORIES.find((category) => category.name === selected) ??
    CATEGORIES[0]
  const ActiveIcon = active.icon

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#6ea8ff] uppercase">
            What we repair
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Popular categories &amp; why choose us
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            Pick a category to see what&apos;s covered, what customers say and
            how booking works.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Category cards */}
          <div className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              const isActive = category.name === active.name

              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => setSelected(category.name)}
                  aria-pressed={isActive}
                  aria-controls="category-detail"
                  className={cn(
                    "group flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition",
                    isActive
                      ? "border-[#2f6bff]/60 bg-[#2f6bff]/10 shadow-lg shadow-[#2f6bff]/10"
                      : "border-border bg-card hover:border-[#2f6bff]/40 hover:bg-muted/40"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-10 items-center justify-center rounded-lg transition",
                      isActive
                        ? "bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white ring-1 ring-[#6ea8ff]/40"
                        : "bg-muted text-[#6ea8ff] group-hover:bg-[#2f6bff]/10"
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="text-sm font-medium">
                    {category.name}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Selected category details */}
          <div
            id="category-detail"
            aria-live="polite"
            className="flex flex-col rounded-2xl border border-[#1e3a8a]/60 bg-card/70 p-5 shadow-xl shadow-black/10 sm:p-6"
          >
            <div
              key={active.name}
              className="animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/25 ring-1 ring-[#6ea8ff]/40">
                  <ActiveIcon className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{active.name}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {active.description}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                  What we fix
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {active.issues.map((issue) => (
                    <li
                      key={issue}
                      className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/services?category=${encodeURIComponent(active.name)}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#6ea8ff] transition hover:text-[#a5c8ff] hover:underline"
              >
                Book {active.name} repair
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <figure className="mt-6 border-t border-border pt-5">
              <div
                className="flex items-center gap-0.5 text-amber-400"
                aria-label="Rated 5 out of 5"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-2 text-sm leading-6 text-muted-foreground">
                &ldquo;{active.testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">
                  {active.testimonial.name}
                </span>{" "}
                · {active.testimonial.role}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Why choose us */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {TRUST_POINTS.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-border bg-card/60 p-5 transition hover:border-[#2f6bff]/40 hover:bg-card"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-[#2f6bff]/10 text-[#6ea8ff]">
                  <point.icon className="size-5" />
                </span>
                <span className="text-sm font-semibold text-[#6ea8ff]">
                  {point.value}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-semibold">{point.title}</h3>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
