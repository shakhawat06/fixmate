"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  AirVent,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Laptop,
  Refrigerator,
  Smartphone,
  Tv,
  WashingMachine,
  Zap,
  type LucideIcon,
} from "lucide-react"

type Category = {
  name: string
  icon: LucideIcon
  description: string
}

const CATEGORIES: Category[] = [
  {
    name: "Smartphone",
    icon: Smartphone,
    description: "Cracked screens, worn batteries, charging ports and water damage.",
  },
  {
    name: "Laptop & PC",
    icon: Laptop,
    description: "Slow performance, upgrades, keyboard replacement and data recovery.",
  },
  {
    name: "AC",
    icon: AirVent,
    description: "Seasonal servicing, gas refills, deep cleaning and installation.",
  },
  {
    name: "Refrigerator",
    icon: Refrigerator,
    description: "Cooling issues, leaks, compressor faults and thermostat repairs.",
  },
  {
    name: "TV",
    icon: Tv,
    description: "No picture, sound problems, panel repairs and wall mounting.",
  },
  {
    name: "Washing Machine",
    icon: WashingMachine,
    description: "Drainage errors, spin problems, drum noise and leak fixes.",
  },
  {
    name: "Electrical",
    icon: Zap,
    description: "Wiring, switches, sockets, lighting and breaker troubleshooting.",
  },
]

const AUTOPLAY_MS = 4500

export function CategorySlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % CATEGORIES.length)
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused])

  const category = CATEGORIES[index]
  const Icon = category.icon

  function goTo(next: number) {
    setIndex((next + CATEGORIES.length) % CATEGORIES.length)
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[#1e3a8a]/60 bg-card/80 p-6 shadow-2xl shadow-[#0a1f44]/40 backdrop-blur"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Repair categories"
    >
      {/* Decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-[#2f6bff]/20 blur-3xl"
      />

      <div className="relative mb-6 flex items-center justify-between">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Popular categories
        </p>
        <p className="text-xs tabular-nums text-muted-foreground">
          {String(index + 1).padStart(2, "0")} / {String(CATEGORIES.length).padStart(2, "0")}
        </p>
      </div>

      <div
        key={category.name}
        aria-live="polite"
        className="relative animate-in fade-in slide-in-from-right-4 duration-500"
      >
        <span className="mb-5 flex size-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/30 ring-1 ring-[#6ea8ff]/40">
          <Icon className="size-7" />
        </span>
        <h3 className="text-2xl font-semibold tracking-tight">{category.name}</h3>
        <p className="mt-2 min-h-12 max-w-sm text-sm leading-6 text-muted-foreground">
          {category.description}
        </p>
        <Link
          href="/services"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#6ea8ff] transition hover:text-[#a5c8ff] hover:underline"
        >
          Book {category.name} repair
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Controls */}
      <div className="relative mt-6 flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-1.5">
          {CATEGORIES.map((item, dotIndex) => (
            <button
              key={item.name}
              type="button"
              onClick={() => goTo(dotIndex)}
              aria-label={`Show ${item.name}`}
              aria-current={dotIndex === index}
              className={`h-1.5 rounded-full transition-all ${
                dotIndex === index
                  ? "w-6 bg-[#2f6bff]"
                  : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous category"
            className="flex size-8 items-center justify-center rounded-lg border border-input text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next category"
            className="flex size-8 items-center justify-center rounded-lg border border-input text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
