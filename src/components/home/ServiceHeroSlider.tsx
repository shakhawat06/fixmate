"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Laptop,
  AirVent,
  Refrigerator,
  Tv,
  WashingMachine,
  PlugZap,
  ShieldCheck,
  Pause,
  Play,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const slides = [
  {
    id: 1,
    title: "Smartphone Screen Replacement",
    highlight: "Bring Your Phone Back to Life.",
    description:
      "Cracked screen or display issues? Get professional smartphone screen replacement with reliable technicians.",
    category: "Smartphone Repair",
    image: "/images/services/smartphone-repair.jpg",
    icon: Smartphone,
  },
  {
    id: 2,
    title: "Laptop Servicing",
    highlight: "Power Up Your Productivity.",
    description:
      "From hardware problems to software issues, get expert laptop servicing and repair.",
    category: "Laptop Repair",
    image: "/images/services/laptop-repair.jpg",
    icon: Laptop,
  },
  {
    id: 3,
    title: "AC Servicing & Repair",
    highlight: "Stay Cool. Stay Comfortable.",
    description:
      "Get professional AC installation, cleaning, gas refilling, and maintenance services.",
    category: "AC Repair",
    image: "/images/services/ac-repair.jpg",
    icon: AirVent,
  },
  {
    id: 4,
    title: "Refrigerator Repair",
    highlight: "Keep Your Food Fresh.",
    description:
      "Cooling problems, unusual noises, or refrigerator breakdowns? Our technicians can help.",
    category: "Refrigerator Repair",
    image: "/images/services/refrigerator-repair.jpg",
    icon: Refrigerator,
  },
  {
    id: 5,
    title: "TV Repair & Servicing",
    highlight: "Enjoy Every Moment Again.",
    description:
      "Get help with display problems, sound issues, connectivity, and television servicing.",
    category: "TV Repair",
    image: "/images/services/tv-repair.jpg",
    icon: Tv,
  },
  {
    id: 6,
    title: "Washing Machine Repair",
    highlight: "Laundry Made Easy Again.",
    description:
      "From drainage issues to spinning problems, find technicians for washing machine repairs.",
    category: "Washing Machine Repair",
    image: "/images/services/washing-machine.jpg",
    icon: WashingMachine,
  },
  {
    id: 7,
    title: "Electrical Wiring Services",
    highlight: "Safe Connections. Reliable Power.",
    description:
      "Find professional electricians for wiring, installations, electrical faults, and maintenance.",
    category: "Electrical Wiring",
    image: "/images/services/electrical-wiring.jpg",
    icon: PlugZap,
  },
];

const AUTO_PLAY_DELAY = 5000;

export default function ServiceHeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = slides[activeIndex];

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(goToNext, AUTO_PLAY_DELAY);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      className="relative overflow-hidden bg-[#101112] text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slider */}
      <div className="relative min-h-650px sm:min-h-700px lg:min-h-[690px]">
        <div
          className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${activeIndex * (100 / slides.length)}%)`,
          }}
        >
          {slides.map((slide) => {
            const Icon = slide.icon;

            return (
              <div
                key={slide.id}
                className="relative h-full shrink-0"
                style={{ width: `${100 / slides.length}%` }}
              >
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
                  style={{
                    backgroundImage: `
                      linear-gradient(
                        90deg,
                        rgba(16,17,18,0.98) 0%,
                        rgba(16,17,18,0.88) 38%,
                        rgba(16,17,18,0.25) 100%
                      ),
                      linear-gradient(
                        0deg,
                        rgba(16,17,18,0.65),
                        transparent 55%
                      ),
                      url('${slide.image}')
                    `,
                  }}
                />

                {/* Orange glow */}
                <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[120px]" />

                {/* Slide content */}
                <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-5 py-20 sm:min-h-[700px] sm:px-8 lg:min-h-[690px] lg:px-12">
                  <div className="max-w-3xl">
                    {/* Badge */}
                    <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-500/40 bg-orange-500/10 px-5 py-3 backdrop-blur-md">
                      <ShieldCheck className="h-5 w-5 text-orange-500" />
                      <span className="text-sm font-semibold text-white">
                        Trusted · Reliable · Professional
                      </span>
                    </div>

                    {/* Service icon */}
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-orange-500">
                      <Icon className="h-9 w-9" />
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                      {slide.title}
                      <span className="mt-3 block text-orange-500">
                        {slide.highlight}
                      </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
                      {slide.description}
                    </p>

                    {/* CTA */}
                    <div className="mt-9 flex flex-wrap items-center gap-4">
                      <Button
                        size="lg"
                        className="h-14 rounded-full bg-orange-500 px-8 text-base font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600"
                      >
                        <Link
                          href={`/services?search=${encodeURIComponent(
                            slide.category,
                          )}`}
                        >
                          Book a Service
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>

                      <Button
                        size="lg"
                        variant="outline"
                        className="h-14 rounded-full border-white/30 bg-white/5 px-8 text-white backdrop-blur-md hover:bg-white/10 hover:text-white"
                      >
                        <Link href="/services">Explore All Services</Link>
                      </Button>
                    </div>

                    {/* Service label */}
                    <div className="mt-9 flex items-center gap-2 text-sm text-white/50">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      Professional {slide.category} services
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Side navigation */}
        <div className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 sm:flex lg:right-10">
          <Button
            variant="outline"
            size="icon"
            onClick={goToPrevious}
            aria-label="Previous slide"
            className="h-12 w-12 rounded-xl border-white/20 bg-black/40 text-white backdrop-blur-md hover:border-orange-500 hover:bg-orange-500 hover:text-white"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={goToNext}
            aria-label="Next slide"
            className="h-12 w-12 rounded-xl border-white/20 bg-black/40 text-white backdrop-blur-md hover:border-orange-500 hover:bg-orange-500 hover:text-white"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </div>

      {/* Bottom slider controls */}
      <div className="relative z-20 border-t border-white/10 bg-[#191919]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          {/* Service pagination */}
          <div className="flex flex-wrap items-center gap-2">
            {slides.map((slide, index) => {
            //   const Icon = slide.icon;

              return (
                <button
                  key={slide.id}
                //   type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${slide.title}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`flex h-1 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-all ${
                    activeIndex === index
                      ? "bg-orange-500 text-white"
                      : "border border-white/10 bg-white/5 text-white/60 hover:border-orange-500/50 hover:text-white"
                  }`}
                >
                  {/* <Icon className="h-4 w-4 shrink-0" /> */}
                  {/* <span className="hidden xl:inline">{slide.category}</span> */}
                  {/* <span className="xl:hidden">{index + 1}</span> */}
                </button>
              );
            })}
          </div>

          {/* Slide counter and play/pause */}
          <div className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-orange-500">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>

              <div className="h-1 w-24 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-orange-500 transition-all duration-500"
                  style={{
                    width: `${((activeIndex + 1) / slides.length) * 100}%`,
                  }}
                />
              </div>

              <span className="text-sm text-white/40">
                {String(slides.length).padStart(2, "0")}
              </span>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsPaused((current) => !current)}
              aria-label={isPaused ? "Play slider" : "Pause slider"}
              className="text-white/70 hover:bg-white/10 hover:text-orange-500"
            >
              {isPaused ? (
                <Play className="h-5 w-5" />
              ) : (
                <Pause className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
