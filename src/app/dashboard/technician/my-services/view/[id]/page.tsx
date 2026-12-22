"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  ArrowLeft,
  Clock,
  MapPin,
  User,
  Mail,
  DollarSign,
  CalendarDays,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";

interface Service {
  _id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice: number;
  estimatedDuration: string;
  serviceMode: string;
  serviceArea: string;
  technicianName: string;
  technicianEmail: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
  createdAt: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ViewServicePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session?.user?.email) {
      router.push("/signin");
      return;
    }

    const fetchService = async () => {
      try {
        const res = await fetch(`${API_URL}/services/${id}`);

        if (!res.ok) {
          throw new Error("Failed to load service");
        }

        const data = await res.json();
        const result = data.service ?? data;

        if (result.technicianEmail !== session.user.email) {
          throw new Error("You are not authorized to view this service.");
        }

        setService(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id, session, isPending, router]);

  if (loading || isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-muted-foreground">
        Loading service...
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-red-400">{error || "Service not found."}</p>
        <Button variant="outline">
          <Link href="/dashboard/technician/my-services" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Link>
        </Button>
      </div>
    );
  }

  const statusClass = {
    approved: "bg-green-500/10 text-green-400 border-green-500/20",
    pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  }[service.approvalStatus];

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Service Details</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View your service information.
          </p>
        </div>

        <Button variant="outline">
          <Link href="/dashboard/technician/my-services" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Link>
        </Button>
      </div>

      {/* Service Image */}
      <Card className="overflow-hidden border-border bg-card">
        <div className="h-64 w-full bg-muted">
          <Image
            width={1920}
            height={1280}
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover"
          />
        </div>

        <CardContent className="space-y-4 p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{service.category}</Badge>
            <Badge className={statusClass}>{service.approvalStatus}</Badge>
            <Badge variant={service.isAvailable ? "default" : "outline"}>
              {service.isAvailable ? "Available" : "Unavailable"}
            </Badge>
          </div>

          <h2 className="text-2xl font-bold">{service.title}</h2>

          <p className="leading-7 text-muted-foreground">
            {service.description}
          </p>
        </CardContent>
      </Card>

      {/* Service Information */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <DollarSign className="h-6 w-6 text-blue-400" />
            <div>
              <p className="text-sm text-muted-foreground">Starting Price</p>
              <p className="text-xl font-bold">${service.basePrice}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <Clock className="h-6 w-6 text-blue-400" />
            <div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-semibold">{service.estimatedDuration}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <Wrench className="h-6 w-6 text-blue-400" />
            <div>
              <p className="text-sm text-muted-foreground">Service Mode</p>
              <p className="font-semibold">{service.serviceMode}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Information</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Service Area</p>
              <p className="font-medium">{service.serviceArea}</p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Technician</p>
              <p className="font-medium">{service.technicianName}</p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Technician Email</p>
              <p className="font-medium">{service.technicianEmail}</p>
            </div>
          </div>

          <Separator />

          <div className="flex items-center gap-3">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm text-muted-foreground">Created At</p>
              <p className="font-medium">
                {new Date(service.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
