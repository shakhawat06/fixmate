import { Fragment } from "react"
import {
  ArrowRight,
  Search,
  Send,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react"

type Step = {
  title: string
  description: string
  icon: LucideIcon
}

const STEPS: Step[] = [
  {
    title: "Find a Service",
    description:
      "Browse a category or search for the exact repair you need, with clear starting prices.",
    icon: Search,
  },
  {
    title: "Send a Request",
    description:
      "Describe the problem, share your area and pick a time that works for you.",
    icon: Send,
  },
  {
    title: "Technician Fixes It",
    description:
      "A verified technician diagnoses the issue and completes the repair on the spot.",
    icon: Wrench,
  },
  {
    title: "Pay After Completion",
    description:
      "Inspect the finished work first. You only pay once the repair is done and confirmed.",
    icon: Wallet,
  },
]

export function HowItWorks() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#6ea8ff] uppercase">
            Simple from start to finish
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            How FixMate works
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            Four steps between a broken device and a working one again.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {STEPS.map((step, index) => (
            <Fragment key={step.title}>
              <div className="rounded-2xl border border-border bg-card/60 p-5 transition hover:border-[#2f6bff]/40 hover:bg-card">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/25 ring-1 ring-[#6ea8ff]/40">
                    <step.icon className="size-5" />
                  </span>
                  <span className="text-3xl font-bold text-muted-foreground/20 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="hidden items-center justify-center lg:flex"
                >
                  <ArrowRight className="size-5 text-[#2f6bff]/60" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
