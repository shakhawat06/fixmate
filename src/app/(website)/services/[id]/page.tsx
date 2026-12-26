
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  UserRound,
  Mail,
  Wrench,
  CheckCircle2,
  Home,
  Store,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import RequestThisServiceButton from "@/components/services/RequestThisServiceButton";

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
  technicianEmail: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
};

const ServiceDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${API_URL}/services/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Failed to fetch service details");
  }

  const service: Service = await res.json();

  if (
    service.approvalStatus !== "approved" ||
    !service.isAvailable
  ) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">

        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-blue-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">

          {/* Main content */}
          <div className="space-y-8 lg:col-span-2">

            {/* Service image */}
            <div className="relative h-70 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 sm:h-105">
              {service.image ? (
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Wrench className="h-16 w-16 text-zinc-700" />
                </div>
              )}

              <Badge className="absolute left-5 top-5 border-0 bg-blue-600 px-4 py-2 text-white">
                {service.category}
              </Badge>
            </div>

            {/* Title and description */}
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <Badge className="border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/10">
                  <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                  Available
                </Badge>

                <span className="text-sm text-zinc-500">
                  Professional Repair Service
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {service.title}
              </h1>

              <p className="mt-5 whitespace-pre-line text-base leading-8 text-zinc-400">
                {service.description}
              </p>
            </div>

            <Separator className="bg-zinc-800" />

            {/* Service information */}
            <div>
              <h2 className="mb-6 text-xl font-semibold">
                Service Information
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
                  <Clock className="mb-3 h-6 w-6 text-blue-400" />
                  <p className="text-sm text-zinc-500">
                    Estimated Duration
                  </p>
                  <p className="mt-1 font-semibold">
                    {service.estimatedDuration}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
                  {service.serviceMode === "Home Visit" ? (
                    <Home className="mb-3 h-6 w-6 text-blue-400" />
                  ) : (
                    <Store className="mb-3 h-6 w-6 text-blue-400" />
                  )}
                  <p className="text-sm text-zinc-500">
                    Service Mode
                  </p>
                  <p className="mt-1 font-semibold">
                    {service.serviceMode}
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 sm:col-span-2">
                  <MapPin className="mb-3 h-6 w-6 text-blue-400" />
                  <p className="text-sm text-zinc-500">
                    Service Area
                  </p>
                  <p className="mt-1 font-semibold">
                    {service.serviceArea}
                  </p>
                </div>

              </div>
            </div>

            <Separator className="bg-zinc-800" />

            {/* Technician information */}
            <div>
              <h2 className="mb-5 text-xl font-semibold">
                Your Technician
              </h2>

              <div className="flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 sm:flex-row sm:items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-500/10">
                  <UserRound className="h-7 w-7 text-blue-400" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">
                    {service.technicianName}
                  </h3>

                  <p className="mt-1 flex items-center gap-2 break-all text-sm text-zinc-400">
                    <Mail className="h-4 w-4 shrink-0" />
                    {service.technicianEmail}
                  </p>
                </div>

                <Button
                  variant="outline"
                  className="border-zinc-700 bg-transparent hover:bg-zinc-800"
                >
                  <a href={`mailto:${service.technicianEmail}`}>
                    Contact Technician
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">

              <div>
                <p className="text-sm text-zinc-500">
                  Starting Price
                </p>

                <div className="mt-2 flex items-end gap-2">
                  <span className="text-4xl font-bold text-blue-400">
                    ${service.basePrice}
                  </span>
                  <span className="pb-1 text-sm text-zinc-500">
                    / service
                  </span>
                </div>

                <p className="mt-2 text-xs text-zinc-500">
                  Final cost may vary depending on the repair requirements.
                </p>
              </div>

              <Separator className="bg-zinc-800" />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-zinc-500">Category</span>
                  <span className="font-medium">{service.category}</span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-zinc-500">Duration</span>
                  <span className="font-medium">
                    {service.estimatedDuration}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-zinc-500">Service Mode</span>
                  <span className="font-medium">
                    {service.serviceMode}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-zinc-500">Availability</span>
                  <span className="font-medium text-green-400">
                    Available
                  </span>
                </div>
              </div>

              <Separator className="bg-zinc-800" />

              <div className="rounded-xl bg-blue-500/10 p-4">
                <div className="flex items-center gap-2 text-blue-400">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-sm font-semibold">
                    Trusted Repair Service
                  </span>
                </div>

                <p className="mt-2 text-xs leading-5 text-zinc-400">
                  This service has been approved and is currently
                  available on FixMate.
                </p>
              </div>

              {/* request this service button */}
              <RequestThisServiceButton service={service} />

              <Button
                variant="outline"
                className="h-11 w-full border-zinc-700 bg-transparent hover:bg-zinc-800"
              >
                <Link href="/services">
                  Browse More Services
                </Link>
              </Button>

              <p className="text-center text-xs text-zinc-500">
                Contact the technician to discuss your repair requirements.
              </p>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
};

export default ServiceDetailsPage;
