
import Link from "next/link";
import {
  Smartphone,
  Laptop,
  AirVent,
  Refrigerator,
  Tv,
  WashingMachine,
  Zap,
  ArrowUpRight,
  ShieldCheck,
  BadgeCheck,
  Wallet,
  Clock,
  CheckCircle2,
  Headset,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const categories = [
  {
    title: "Smartphone",
    description: "Screen replacement, battery & mobile repair.",
    search: "Smartphone",
    icon: Smartphone,
  },
  {
    title: "Laptop & PC",
    description: "Hardware, software & computer servicing.",
    search: "Laptop",
    icon: Laptop,
  },
  {
    title: "AC Servicing",
    description: "Installation, cleaning & AC repair.",
    search: "AC",
    icon: AirVent,
  },
  {
    title: "Refrigerator",
    description: "Cooling issues and refrigerator repair.",
    search: "Refrigerator",
    icon: Refrigerator,
  },
  {
    title: "Television",
    description: "Display, sound & TV troubleshooting.",
    search: "TV",
    icon: Tv,
  },
  {
    title: "Washing Machine",
    description: "Cleaning, maintenance & machine repair.",
    search: "Washing Machine",
    icon: WashingMachine,
  },
  {
    title: "Electrical",
    description: "Wiring, installation & electrical repair.",
    search: "Electrical",
    icon: Zap,
  },
];

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Verified Technicians",
    description:
      "Find technicians whose profiles and credentials can be verified.",
  },
  {
    icon: Wallet,
    title: "Transparent Pricing",
    description:
      "Understand service charges before confirming your repair request.",
  },
  {
    icon: BadgeCheck,
    title: "Pay After Service",
    description:
      "Complete the repair and confirm the work before making payment.",
  },
  {
    icon: Clock,
    title: "Convenient Booking",
    description:
      "Request a repair service without unnecessary hassle.",
  },
];

export default function PopularCategories() {
  return (
    <section className="relative overflow-hidden bg-background px-4 py-20 text-foreground transition-colors duration-300 sm:px-6 lg:px-8 lg:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-500">
              <WrenchIcon />
              What Do You Need Fixed?
            </div>

            <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Explore Popular{" "}
              <span className="text-orange-500">Categories</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
              From smartphones to home appliances, find the right repair
              service and connect with a technician.
            </p>
          </div>

          <Button
            variant="outline"
            className="h-12 w-fit rounded-full border-orange-500/40 hover:border-orange-500 hover:bg-orange-500 hover:text-white"
          >
            <Link href="/services" className="flex items-center">
              View All Services
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Category cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                href={`/services?search=${encodeURIComponent(category.search)}`}
                className="group relative flex min-h-210px flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/50 hover:shadow-xl hover:shadow-orange-500/5"
              >
                {/* Hover decoration */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/0 transition-colors duration-300 group-hover:bg-orange-500/10" />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 transition-all duration-300 group-hover:bg-orange-500">
                    <Icon className="h-7 w-7 text-orange-500 transition-colors group-hover:text-white" />
                  </div>

                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange-500" />
                </div>

                <div className="relative mt-7">
                  <h3 className="text-lg font-bold transition-colors group-hover:text-orange-500">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Why Choose Us */}
        <div className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-500">
              <CheckCircle2 className="h-4 w-4" />
              The FixMate Advantage
            </div>

            <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Why Choose <span className="text-orange-500">FixMate?</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
              We make finding and booking repair services easier, more
              convenient, and more transparent.
            </p>
          </div>

          {/* Trust cards */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((point) => {
              const Icon = point.icon;

              return (
                <div
                  key={point.title}
                  className="group rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 transition-colors duration-300 group-hover:bg-orange-500">
                    <Icon className="h-7 w-7 text-orange-500 transition-colors group-hover:text-white" />
                  </div>

                  <h3 className="mt-6 text-lg font-bold">
                    {point.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-orange-500/20 bg-orange-500/0.06 p-8 sm:flex-row sm:p-10">
          <div className="flex items-center gap-4">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10 sm:flex">
              <Headset className="h-7 w-7 text-orange-500" />
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold sm:text-2xl">
                Can`&apos;`t find what you need?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Explore all available services and find your solution.
              </p>
            </div>
          </div>

          <Button
            className="h-12 shrink-0 rounded-full bg-orange-500 px-7 font-semibold text-white hover:bg-orange-600"
          >
            <Link href="/services" className="flex items-center">
              Find a Service
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function WrenchIcon() {
  return <Wrench className="h-4 w-4" />;
}