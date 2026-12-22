import Link from "next/link"
import { ArrowRight, Clock, MapPin, ShieldCheck, Star } from "lucide-react"

import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { CategorySlider } from "@/components/home/category-slider"
import { HowItWorks } from "@/components/home/how-it-works"
import { PopularCategories } from "@/components/home/popular-categories"

const STATS = [
  { value: "2,400+", label: "Repairs completed" },
  { value: "350+", label: "Verified technicians" },
  { value: "4.9/5", label: "Average rating" },
]

const HIGHLIGHTS = [
  { icon: ShieldCheck, text: "Vetted professionals" },
  { icon: Clock, text: "Same-day availability" },
  { icon: MapPin, text: "Local to your area" },
]

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          {/* Background */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a2148]/70 via-background to-background"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[#2f6bff]/15 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#2f6bff]/30 bg-[#2f6bff]/10 px-3 py-1 text-xs font-medium text-[#6ea8ff]">
                <Star className="size-3.5 fill-current" />
                Trusted local repair technicians
              </p>

              <h1 className="max-w-xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Broken something?{" "}
                <span className="bg-gradient-to-r from-[#6ea8ff] via-[#2f6bff] to-[#a5c8ff] bg-clip-text text-transparent">
                  FixMate it.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
                Book trusted technicians for your phone, laptop, AC, fridge, TV, washing machine
                and electrical needs — all in one place.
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

              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                {HIGHLIGHTS.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-1.5">
                    <Icon className="size-4 text-[#6ea8ff]" />
                    {text}
                  </li>
                ))}
              </ul>

              <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-xl font-semibold tracking-tight">{stat.value}</dd>
                    <dd className="mt-0.5 text-xs text-muted-foreground">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <CategorySlider />
          </div>
        </section>

        <HowItWorks />
        <PopularCategories />
      </main>

      <Footer />
    </>
  )
}
