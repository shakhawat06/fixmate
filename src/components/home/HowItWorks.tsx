
import Link from "next/link";
import {
  Search,
  ClipboardList,
  Wrench,
  Wallet,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    title: "Find a Service",
    description:
      "Explore available repair services and choose what you need. From smartphones to home appliances.",
    icon: Search,
  },
  {
    number: "02",
    title: "Send a Request",
    description:
      "Describe your problem, provide the necessary details, and submit your repair request.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Technician Fixes It",
    description:
      "A qualified technician accepts your request, visits you, and gets your problem fixed.",
    icon: Wrench,
  },
  {
    number: "04",
    title: "Pay After Completion",
    description:
      "Check the completed repair, confirm everything works, and pay for the service.",
    icon: Wallet,
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-background px-4 py-20 text-foreground transition-colors duration-300 sm:px-6 lg:px-8 lg:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-500">
            <CheckCircle2 className="h-4 w-4" />
            Simple & Hassle-Free
          </div>

          <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            How <span className="text-orange-500">FixMate</span> Works
          </h2>

          <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
            Getting your devices and home appliances fixed has never been
            easier. Follow four simple steps and let our professionals do
            the rest.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting line */}
          <div className="absolute left-[12%] right-[12%] top-54px hidden border-t-2 border-dashed border-orange-500/30 lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="group relative z-10">
                <div className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <div className="relative flex h-108px w-108px items-center justify-center rounded-3xl border border-border bg-card shadow-lg shadow-black/[0.03] transition-all duration-300 group-hover:-translate-y-2 group-hover:border-orange-500 group-hover:shadow-orange-500/10">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-orange-500/10 transition-colors duration-300 group-hover:bg-orange-500">
                      <Icon className="h-9 w-9 text-orange-500 transition-colors group-hover:text-white" />
                    </div>

                    {/* Number */}
                    <span className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border-4 border-background bg-orange-500 text-xs font-bold text-white">
                      {step.number}
                    </span>
                  </div>

                  {/* Arrow */}
                  {index !== steps.length - 1 && (
                    <ArrowRight className="absolute -right-5 top-10 hidden h-6 w-6 text-orange-500/70 lg:block" />
                  )}

                  {/* Content */}
                  <div className="mt-8">
                    <h3 className="text-xl font-bold transition-colors group-hover:text-orange-500">
                      {step.title}
                    </h3>

                    <p className="mx-auto mt-3 max-w-260px text-sm leading-7 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-3xl border border-border bg-card p-7 shadow-sm sm:flex-row sm:p-10">
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-bold sm:text-2xl">
              Ready to get it fixed?
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Find a trusted technician and book your repair today.
            </p>
          </div>

          <Button
            className="h-12 rounded-full bg-orange-500 px-7 font-semibold text-white hover:bg-orange-600"
          >
            <Link href="/services" className="flex items-center">
              Explore Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}