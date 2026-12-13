
import Link from "next/link";
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Zap,
  Star,
  Headset,
  House,
  Laptop,
  WashingMachine,
  Wrench,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const popularServices = [
  "AC Repair",
  "Plumbing",
  "Electrical",
  "Appliance Repair",
];

const features = [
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
    description: "4.8+ customer rating",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description: "Always here to help",
  },
];

const categories = [
  { icon: House, label: "Home Repair", search: "Home Repair" },
  { icon: Laptop, label: "Electronics", search: "Electronics Repair" },
  { icon: WashingMachine, label: "Appliances", search: "Appliance Repair" },
  { icon: Wrench, label: "Other Repairs", search: "Repair Services" },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#101112] text-white">
      <section className="relative isolate min-h-[calc(100vh-96px)]">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_85%_50%,rgba(249,115,22,0.13),transparent_35%)]" />

        <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 pb-32 pt-14 sm:px-8 lg:min-h-[680px] lg:grid-cols-2 lg:gap-0 lg:px-12 lg:pb-36 lg:pt-12">
          {/* Left content */}
          <div className="relative z-10 max-w-3xl">
            {/* Trust badge */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-500/50 bg-orange-500/5 px-5 py-3 shadow-lg shadow-orange-500/5">
              <ShieldCheck className="h-6 w-6 fill-orange-500 text-orange-500" />
              <span className="text-sm font-semibold sm:text-base">
                Trusted · Reliable · Professional
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl md:text-6xl xl:text-[76px]">
              Broken Device?
              <span className="block text-orange-500">
                Get It Fixed by
              </span>
              <span className="block">Verified Technicians</span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
              From home appliances to electronics — FixMate connects you with
              skilled professionals for fast and reliable service.
            </p>

            {/* Functional search form */}
            <form
              action="/services"
              method="GET"
              className="mt-9 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 sm:flex-row sm:items-center sm:rounded-full"
            >
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-gray-900" />

                <Input
                  type="search"
                  name="search"
                  placeholder="Search for a service..."
                  aria-label="Search for a service"
                  className="h-14 border-0 bg-transparent pl-12 text-base text-gray-900 shadow-none placeholder:text-gray-500 focus-visible:ring-0"
                />
              </div>

              <Button
                type="submit"
                className="h-14 rounded-xl bg-orange-500 px-8 text-base font-bold text-white hover:bg-orange-600 sm:rounded-full"
              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>

            {/* Popular services */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="font-bold text-white/75">Popular:</span>

              {popularServices.map((service, index) => (
                <span key={service} className="flex items-center gap-3">
                  <Link
                    href={`/services?search=${encodeURIComponent(service)}`}
                    className="text-white/65 transition-colors hover:text-orange-500"
                  >
                    {service}
                  </Link>

                  {index !== popularServices.length - 1 && (
                    <span className="text-orange-500">•</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right image */}
          <div className="relative mx-auto h-[420px] w-full max-w-2xl lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[54%] lg:max-w-none">
            {/* Image */}
            <div
              role="img"
              aria-label="Professional technician repairing an electronic device"
              className="absolute inset-0 rounded-3xl bg-cover bg-center lg:rounded-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #101112 0%, rgba(16,17,18,0.2) 35%, transparent 65%), linear-gradient(to top, #101112 0%, transparent 30%), url('https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1600&q=90')",
              }}
            />

            {/* Orange decorative shape */}
            <div className="absolute -right-10 -top-10 -z-10 hidden h-72 w-72 rounded-full bg-orange-500/20 blur-3xl lg:block" />

            {/* Category shortcuts */}
            <div className="absolute right-4 top-1/2 flex -translate-y-1/2 flex-col gap-3 sm:right-6 lg:right-8">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <Link
                    key={category.label}
                    href={`/services?search=${encodeURIComponent(category.search)}`}
                    aria-label={`Explore ${category.label}`}
                    title={category.label}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-black/50 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-orange-500 hover:bg-orange-500 hover:text-white sm:h-16 sm:w-16"
                  >
                    <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
                  </Link>
                );
              })}
            </div>

            {/* Floating verified badge */}
            <div className="absolute bottom-8 left-5 flex items-center gap-3 rounded-xl border border-white/15 bg-black/65 p-4 shadow-xl backdrop-blur-lg sm:left-8">
              <CheckCircle2 className="h-7 w-7 text-orange-500" />
              <div>
                <p className="text-sm font-bold text-white">
                  Professional Technicians
                </p>
                <p className="text-xs text-white/60">
                  Quality repair services
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature bar */}
        <div className="absolute inset-x-0 bottom-5 z-20 mx-auto hidden max-w-[1440px] px-5 lg:block">
          <div className="grid grid-cols-4 divide-x divide-white/20 rounded-[28px] border border-white/15 bg-[#191919]/90 px-5 py-5 shadow-2xl backdrop-blur-xl xl:px-8">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="flex items-center justify-center gap-4 px-4 xl:gap-6"
                >
                  <Icon className="h-11 w-11 shrink-0 fill-orange-500 text-orange-500" />

                  <div>
                    <h3 className="whitespace-nowrap text-base font-bold text-white xl:text-lg">
                      {feature.title}
                    </h3>
                    <p className="mt-1 whitespace-nowrap text-sm text-white/55">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile feature bar */}
      <section className="grid grid-cols-2 gap-5 border-t border-white/10 bg-[#191919] px-5 py-8 lg:hidden sm:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div key={feature.title} className="flex items-center gap-3">
              <Icon className="h-7 w-7 shrink-0 text-orange-500" />
              <div>
                <h3 className="text-xs font-bold text-white sm:text-sm">
                  {feature.title}
                </h3>
                <p className="mt-1 text-[11px] text-white/50">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}
