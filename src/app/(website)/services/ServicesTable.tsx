"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  Clock,
  MapPin,
  ArrowUpRight,
  Wrench,
  X,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

type Service = {
  _id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice: number;
  estimatedDuration: string;
  serviceMode: "Home Visit" | "Shop Drop-off";
  serviceArea: string;
  technicianName: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
};

const categories = [
  "All",
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
];

export default function ServicesPage({ services }: { services: Service[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [serviceMode, setServiceMode] = useState("All");


  // Only show approved and available services publicly.
  const availableServices = useMemo(
    () =>
      services.filter(
        (service) =>
          service.approvalStatus === "approved" && service.isAvailable,
      ),
    [services],
  );

  const filteredServices = useMemo(() => {
    return availableServices.filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(search.toLowerCase()) ||
        service.category.toLowerCase().includes(search.toLowerCase()) ||
        service.technicianName.toLowerCase().includes(search.toLowerCase()) ||
        service.serviceArea.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || service.category === category;

      const matchesMode =
        serviceMode === "All" || service.serviceMode === serviceMode;

      return matchesSearch && matchesCategory && matchesMode;
    });
  }, [availableServices, search, category, serviceMode]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setServiceMode("All");
  };

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),transparent_60%)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:py-24">
          <Badge className="mb-5 border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-blue-400 hover:bg-blue-500/10">
            <Wrench className="mr-2 h-3.5 w-3.5" />
            Professional Repair Services
          </Badge>

          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Find the Right
            <span className="text-blue-500"> Repair Service</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            From smartphones to home appliances, find trusted technicians and
            get your devices fixed without the hassle.
          </p>

          <div className="mx-auto mt-9 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services, categories, or locations..."
                className="h-14 rounded-xl border-zinc-700 bg-zinc-900/90 pl-12 pr-4 text-white placeholder:text-zinc-500 focus-visible:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-blue-500">
              Explore our services
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Available Repair Services
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Browse services from our verified technicians.
            </p>
          </div>

          <p className="text-sm text-zinc-400">
            Showing{" "}
            <span className="font-semibold text-white">
              {filteredServices.length}
            </span>{" "}
            of {availableServices.length} services
          </p>
        </div>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((item) => (
            <Button
              key={item}
              onClick={() => setCategory(item)}
              variant={category === item ? "default" : "outline"}
              className={
                category === item
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
              }
            >
              {item}
            </Button>
          ))}
        </div>

        {/* Additional filters */}
        <div className="mb-8 flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
            <SlidersHorizontal className="h-4 w-4 text-blue-500" />
            Filter by service mode
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Home Visit", "Shop Drop-off"].map((mode) => (
              <Button
                key={mode}
                size="sm"
                variant={serviceMode === mode ? "secondary" : "ghost"}
                onClick={() => setServiceMode(mode)}
                className={
                  serviceMode === mode
                    ? "bg-blue-500/15 text-blue-400 hover:bg-blue-500/20"
                    : "text-zinc-400 hover:text-white"
                }
              >
                {mode}
              </Button>
            ))}
          </div>

          {(search || category !== "All" || serviceMode !== "All") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="ml-auto text-zinc-400 hover:text-white"
            >
              <X className="mr-1 h-4 w-4" />
              Clear filters
            </Button>
          )}
        </div>

        {/* Service cards */}
        {filteredServices.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <div
                key={service._id}
                className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div className="relative h-52 overflow-hidden bg-zinc-800">
                  <Image
                    width={200}
                    height={200}
                    src={service.image || "/placeholder-service.jpg"}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <Badge className="absolute left-4 top-4 border-0 bg-blue-600 text-white">
                    {service.category}
                  </Badge>

                  <Badge className="absolute right-4 top-4 border border-zinc-700 bg-black/70 text-zinc-200">
                    {service.serviceMode}
                  </Badge>
                </div>

                <div className="p-5">
                  <h3 className="line-clamp-1 text-lg font-semibold text-white transition group-hover:text-blue-400">
                    {service.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-zinc-400">
                    {service.description}
                  </p>

                  <div className="mt-4 space-y-3 border-t border-zinc-800 pt-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-zinc-500">Technician</span>
                      <span className="font-medium text-zinc-200">
                        {service.technicianName}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-zinc-500">
                        <MapPin className="h-4 w-4" />
                        Service area
                      </span>
                      <span className="max-w-[55%] truncate text-zinc-300">
                        {service.serviceArea}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-zinc-500">
                        <Clock className="h-4 w-4" />
                        Estimated time
                      </span>
                      <span className="text-zinc-300">
                        {service.estimatedDuration}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
                    <div>
                      <p className="text-xs text-zinc-500">Starting from</p>
                      <p className="text-2xl font-bold text-blue-400">
                        ${service.basePrice}
                      </p>
                    </div>

                    <Button className="bg-blue-600 text-white hover:bg-blue-700">
                      <Link href={`/services/${service._id}`} className="flex items-center">
                        View Details
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/40 px-5 py-16 text-center">
            <Search className="mx-auto h-10 w-10 text-zinc-600" />
            <h3 className="mt-4 text-lg font-semibold text-white">
              No services found
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Try another search term or change your filters.
            </p>
            <Button
              onClick={clearFilters}
              variant="outline"
              className="mt-5 border-zinc-700 hover:bg-zinc-800"
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}
