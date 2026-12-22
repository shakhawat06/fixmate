
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  Wrench,
  BriefcaseBusiness,
  Clock,
  CheckCircle2,
  XCircle,
  Plus,
  ArrowRight,
  MapPin,
  CalendarDays,
  TrendingUp,
  Eye,
  Settings,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface Service {
  _id: string;
  title: string;
  category: string;
  image: string;
  basePrice: number;
  serviceArea: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
  createdAt: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function TechnicianOverviewPage() {
  const { data: session, isPending } = useSession();

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending) return;

    const email = session?.user?.email;

    if (!email) {
      setLoading(false);
      return;
    }

    const fetchServices = async () => {
      try {
        if (!API_URL) {
          throw new Error("API URL is not configured.");
        }

        const res = await fetch(
          `${API_URL}/services?technicianEmail=${encodeURIComponent(email)}`
        );

        if (!res.ok) {
          throw new Error("Failed to load your services.");
        }

        const data = await res.json();
        setServices(Array.isArray(data) ? data : data.services ?? []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [session, isPending]);

  const totalServices = services.length;
  const approvedServices = services.filter(
    (service) => service.approvalStatus === "approved"
  ).length;
  const pendingServices = services.filter(
    (service) => service.approvalStatus === "pending"
  ).length;
  const rejectedServices = services.filter(
    (service) => service.approvalStatus === "rejected"
  ).length;
  const availableServices = services.filter(
    (service) => service.isAvailable
  ).length;

  const recentServices = [...services]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  const stats = [
    {
      title: "Total Services",
      value: totalServices,
      description: "Services created",
      icon: BriefcaseBusiness,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Approved",
      value: approvedServices,
      description: "Approved services",
      icon: CheckCircle2,
      iconColor: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Pending",
      value: pendingServices,
      description: "Waiting for review",
      icon: Clock,
      iconColor: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      title: "Rejected",
      value: rejectedServices,
      description: "Need attention",
      icon: XCircle,
      iconColor: "text-red-500",
      bgColor: "bg-red-500/10",
    },
  ];

  const getStatusStyle = (status: Service["approvalStatus"]) => {
    switch (status) {
      case "approved":
        return "border-green-500/20 bg-green-500/10 text-green-500";
      case "pending":
        return "border-yellow-500/20 bg-yellow-500/10 text-yellow-500";
      case "rejected":
        return "border-red-500/20 bg-red-500/10 text-red-500";
      default:
        return "";
    }
  };

  if (isPending || loading) {
    return (
      <div className="space-y-6 p-4 md:p-6">
        <Skeleton className="h-20 w-full" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <Skeleton key={item} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (!session?.user?.email) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-muted-foreground">
          Please sign in to view your dashboard.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-4 md:p-6">
      {/* Welcome Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-muted-foreground">
            Welcome back,
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">
            {session.user.name || "Technician"} 👋
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Here's an overview of your repair services and activity.
          </p>
        </div>

        <Button >
          <Link href="/dashboard/technician/add-service">
            <Plus className="mr-2 h-4 w-4" />
            Add New Service
          </Link>
        </Button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Service Overview</h2>
          <p className="text-sm text-muted-foreground">
            Your current service statistics.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card key={stat.title} className="border-border bg-card">
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="mt-2 text-3xl font-bold">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {stat.description}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Availability and Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border bg-card lg:col-span-2">
          <CardHeader>
            <CardTitle>Service Availability</CardTitle>
            <CardDescription>
              Check how many of your services are currently available.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-500/10 p-4">
                  <TrendingUp className="h-7 w-7 text-green-500" />
                </div>
                <div>
                  <p className="text-3xl font-bold">
                    {availableServices}
                    <span className="text-lg font-normal text-muted-foreground">
                      {" "}/ {totalServices}
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Available services
                  </p>
                </div>
              </div>

              <Button variant="outline" >
                <Link href="/dashboard/technician/services">
                  Manage Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-green-500 transition-all"
                style={{
                  width: `${
                    totalServices
                      ? (availableServices / totalServices) * 100
                      : 0
                  }%`,
                }}
              />
            </div>

            <div className="mt-3 flex justify-between text-xs text-muted-foreground">
              <span>Available: {availableServices}</span>
              <span>
                Unavailable: {totalServices - availableServices}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Manage your technician account.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">
            <Button
              
              variant="outline"
              className="h-11 w-full justify-start"
            >
              <Link href="/dashboard/technician/add-service">
                <Plus className="mr-2 h-4 w-4" />
                Add New Service
              </Link>
            </Button>

            <Button
              
              variant="outline"
              className="h-11 w-full justify-start"
            >
              <Link href="/dashboard/technician/services">
                <Wrench className="mr-2 h-4 w-4" />
                My Services
              </Link>
            </Button>

            <Button
              
              variant="outline"
              className="h-11 w-full justify-start"
            >
              <Link href="/dashboard/technician/profile">
                <Settings className="mr-2 h-4 w-4" />
                My Profile
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Services */}
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Services</CardTitle>
            <CardDescription>
              Your latest added repair services.
            </CardDescription>
          </div>

          <Button variant="outline" size="sm" >
            <Link href="/dashboard/technician/services">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>

        <CardContent>
          {recentServices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-4">
                <Wrench className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mt-4 font-semibold">No services yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Add your first repair service to get started.
              </p>
              <Button className="mt-4" >
                <Link href="/dashboard/technician/add-service">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Service
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {recentServices.map((service) => (
                <div
                  key={service._id}
                  className="flex flex-col gap-4 rounded-xl border border-border p-3 sm:flex-row sm:items-center"
                >
                  <div className="h-16 w-full overflow-hidden rounded-lg bg-muted sm:w-20">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold">
                      {service.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span>{service.category}</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {service.serviceArea}
                      </span>
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-3 w-3" />
                        {new Date(service.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                    <div className="text-sm font-semibold">
                      ${service.basePrice}
                    </div>

                    <Badge
                      variant="outline"
                      className={getStatusStyle(service.approvalStatus)}
                    >
                      {service.approvalStatus}
                    </Badge>

                    <Button size="icon" variant="ghost">
                      <Link
                        href={`/dashboard/technician/services/view/${service._id}`}
                        aria-label={`View ${service.title}`}
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
