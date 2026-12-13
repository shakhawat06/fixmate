
import Link from "next/link";
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Zap,
  Headset,
  Star,
  CheckCircle2,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const benefits = [
  {
    icon: Zap,
    title: "Fast Service",
    description: "Quick response & repair",
  },
  {
    icon: ShieldCheck,
    title: "Verified Technicians",
    description: "Skilled & trustworthy experts",
  },
  {
    icon: Star,
    title: "Top Rated",
    description: "Quality service you can trust",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description: "Always here to help",
  },
];

const popularServices = [
  "AC Repair",
  "Plumbing",
  "Electrical",
  "Appliance Repair",
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-background">
      <section className="relative">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />

        <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
          {/* Hero content */}
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-medium text-orange-500">
              <CheckCircle2 className="h-4 w-4" />
              Trusted · Reliable · Professional
            </div>

            <h1 className="text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Broken Device?
              <span className="mt-2 block text-orange-500">
                Get It Fixed by
              </span>
              <span className="block">Verified Technicians</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              From home appliances to electronics, FixMate connects you with
              skilled professionals for fast, affordable, and reliable repair
              services.
            </p>

            {/* Functional search */}
            <form
              action="/services"
              method="GET"
              className="mt-9 flex max-w-2xl flex-col gap-2 rounded-2xl border border-border bg-card p-2 shadow-xl sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

                <Input
                  name="search"
                  type="search"
                  placeholder="Search for a service..."
                  aria-label="Search services"
                  className="h-12 border-0 bg-transparent pl-11 shadow-none focus-visible:ring-0"
                />
              </div>

              <Button
                type="submit"
                className="h-12 rounded-xl bg-orange-500 px-6 font-semibold text-white hover:bg-orange-600"
              >
                Explore Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            {/* Popular search links */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-muted-foreground">
                Popular:
              </span>

              {popularServices.map((service, index) => (
                <span key={service} className="inline-flex items-center gap-2">
                  <Link
                    href={`/services?search=${encodeURIComponent(service)}`}
                    className="text-muted-foreground transition-colors hover:text-orange-500"
                  >
                    {service}
                  </Link>

                  {index !== popularServices.length - 1 && (
                    <span className="text-orange-500">·</span>
                  )}
                </span>
              ))}
            </div>

            {/* Trust features */}
            <div className="mt-12 grid grid-cols-1 gap-5 border-t border-border pt-7 sm:grid-cols-2 xl:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div key={benefit.title} className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
                      <Icon className="h-5 w-5 text-orange-500" />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">{benefit.title}</h3>
                      <p className="text-xs text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -right-8 top-10 h-[85%] w-[85%] rounded-[3rem] bg-orange-500/20 blur-2xl" />

            <div
              role="img"
              aria-label="Technician repairing an electronic device"
              className="relative min-h-380px overflow-hidden rounded-[2rem] border border-border bg-cover bg-center shadow-2xl sm:min-h-500px lg:min-h-580px"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(0,0,0,0.75), transparent 60%), url('https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85')",
              }}
            >
              <div className="absolute right-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-black/40 text-orange-500 backdrop-blur-md">
                <Wrench className="h-7 w-7" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Professional repair service
                </div>

                <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                  Repairs you can trust.
                </h2>

                <p className="mt-2 max-w-sm text-sm text-white/75">
                  Skilled technicians. Quality service. Complete peace of mind.
                </p>
              </div>
            </div>

            {/* Rating card */}
            <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-xl sm:-left-8 sm:p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10">
                <Star className="h-6 w-6 fill-orange-500 text-orange-500" />
              </div>

              <div>
                <p className="text-lg font-bold">4.9/5</p>
                <p className="text-xs text-muted-foreground">
                  Customer satisfaction
                </p>
              </div>
            </div>

            {/* Verified card */}
            <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-xl border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur-md sm:flex">
              <ShieldCheck className="h-6 w-6 text-orange-500" />
              <div>
                <p className="text-sm font-bold">Verified Experts</p>
                <p className="text-xs text-muted-foreground">
                  Reliable professionals
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-border bg-card/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Need a repair? We`&apos;`ve got you covered.
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Find the right technician and get your problem solved.
            </p>
          </div>

          <Button
            className="bg-orange-500 px-6 text-white hover:bg-orange-600"
          >
            <Link href="/services">
              Find a Technician
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
