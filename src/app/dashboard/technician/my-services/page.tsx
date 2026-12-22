
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Clock,
  MapPin,
  Wrench,
  Loader2,
  PackageOpen,
  RefreshCw,
  Eye,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from "lucide-react";

import { useSession } from "@/lib/auth-client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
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
  technicianEmail: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
  createdAt: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const statusConfig = {
  approved: {
    label: "Approved",
    icon: CheckCircle2,
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  },
  pending: {
    label: "Pending",
    icon: AlertCircle,
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-400",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    className:
      "border-red-500/20 bg-red-500/10 text-red-400",
  },
};

export default function MyServicesPage() {
  const { data: session, isPending: sessionLoading } = useSession();

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const technicianEmail = session?.user?.email;

  // Fetch technician services
  const fetchServices = useCallback(async () => {
    if (!technicianEmail || !API_URL) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/services?technicianEmail=${encodeURIComponent(
          technicianEmail
        )}`
      );

      if (!response.ok) {
        throw new Error("Failed to load services.");
      }

      const result = await response.json();

      // Supports either an array or { services: [...] }
      setServices(
        Array.isArray(result) ? result : result.services ?? []
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [technicianEmail]);

  useEffect(() => {
    if (!sessionLoading && technicianEmail) {
      fetchServices();
    } else if (!sessionLoading && !technicianEmail) {
      setLoading(false);
    }
  }, [sessionLoading, technicianEmail, fetchServices]);

  // Search and filter
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(search.toLowerCase()) ||
        service.category.toLowerCase().includes(search.toLowerCase()) ||
        service.serviceArea.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "available" && service.isAvailable) ||
        (filter === "unavailable" && !service.isAvailable) ||
        service.approvalStatus === filter;

      return matchesSearch && matchesFilter;
    });
  }, [services, search, filter]);

  // Toggle availability
  const handleAvailability = async (
    service: Service,
    checked: boolean
  ) => {
    if (!API_URL) return;

    try {
      setUpdatingId(service._id);

      const response = await fetch(
        `${API_URL}/services/${service._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            isAvailable: checked,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update availability.");
      }

      setServices((prev) =>
        prev.map((item) =>
          item._id === service._id
            ? { ...item, isAvailable: checked }
            : item
        )
      );
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Update failed."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete service
  const handleDelete = async (id: string) => {
    if (!API_URL) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this service? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const response = await fetch(`${API_URL}/services/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete service.");
      }

      setServices((prev) =>
        prev.filter((service) => service._id !== id)
      );
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Delete failed."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Statistics
  const totalServices = services.length;
  const approvedServices = services.filter(
    (s) => s.approvalStatus === "approved"
  ).length;
  const pendingServices = services.filter(
    (s) => s.approvalStatus === "pending"
  ).length;
  const availableServices = services.filter(
    (s) => s.isAvailable
  ).length;

  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!technicianEmail) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <AlertCircle className="size-10 text-muted-foreground" />
        <p className="text-muted-foreground">
          Please sign in to view your services.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7 pb-12">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Wrench className="size-4 text-blue-500" />
            Technician Dashboard
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            My Services
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage your repair services, pricing, and availability.
          </p>
        </div>

        <Button className="bg-blue-600 text-white hover:bg-blue-700">
          <Link href="/dashboard/technician/add-service" className="flex items-center">
            <Plus className="mr-2 size-4" />
            Add New Service
          </Link>
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Total Services",
            value: totalServices,
            icon: Wrench,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
          {
            label: "Approved",
            value: approvedServices,
            icon: CheckCircle2,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
          },
          {
            label: "Pending Review",
            value: pendingServices,
            icon: AlertCircle,
            color: "text-amber-400",
            bg: "bg-amber-500/10",
          },
          {
            label: "Available",
            value: availableServices,
            icon: PackageOpen,
            color: "text-purple-400",
            bg: "bg-purple-500/10",
          },
        ].map((stat) => (
          <Card key={stat.label} className="border-border bg-card">
            <CardContent className="flex items-center gap-3 p-4 sm:p-5">
              <div className={`rounded-xl p-3 ${stat.bg}`}>
                <stat.icon className={`size-5 ${stat.color}`} />
              </div>

              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <Card className="border-border bg-card">
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-background pl-9"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: "All", value: "all" },
              { label: "Approved", value: "approved" },
              { label: "Pending", value: "pending" },
              { label: "Rejected", value: "rejected" },
              { label: "Available", value: "available" },
              { label: "Unavailable", value: "unavailable" },
            ].map((item) => (
              <Button
                key={item.value}
                size="sm"
                variant={filter === item.value ? "default" : "outline"}
                onClick={() => setFilter(item.value)}
                className={
                  filter === item.value
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : ""
                }
              >
                {item.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Error */}
      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <span>{error}</span>
          <Button
            size="sm"
            variant="outline"
            onClick={fetchServices}
          >
            <RefreshCw className="mr-2 size-4" />
            Retry
          </Button>
        </div>
      )}

      {/* Service Cards */}
      {!error && filteredServices.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredServices.map((service) => {
            const status =
              statusConfig[service.approvalStatus] ??
              statusConfig.pending;

            const StatusIcon = status.icon;

            return (
              <Card
                key={service._id}
                className="group overflow-hidden border-border bg-card transition hover:border-blue-500/40"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-muted">
                  <Image
                    src={service.image?.trim()}
                    alt={service.title}
                    width={200}
                    height={200}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <Badge
                    className={`absolute top-3 left-3 border ${status.className}`}
                  >
                    <StatusIcon className="mr-1 size-3" />
                    {status.label}
                  </Badge>

                  <Badge
                    variant="secondary"
                    className="absolute top-3 right-3 bg-black/60 text-white backdrop-blur"
                  >
                    {service.category}
                  </Badge>
                </div>

                <CardContent className="space-y-4 p-5">
                  <div>
                    <h3 className="line-clamp-1 text-lg font-semibold">
                      {service.title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {service.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-y border-border py-4">
                    <div className="flex items-center gap-2">
                      <Clock className="size-4 shrink-0 text-blue-400" />
                      <span className="truncate text-xs text-muted-foreground">
                        {service.estimatedDuration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="size-4 shrink-0 text-blue-400" />
                      <span className="truncate text-xs text-muted-foreground">
                        {service.serviceArea}
                      </span>
                    </div>

                    <div className="col-span-2 text-xs text-muted-foreground">
                      {service.serviceMode}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Starting price
                      </p>
                      <p className="text-2xl font-bold text-blue-400">
                        ${Number(service.basePrice).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {service.isAvailable ? "Available" : "Offline"}
                      </span>

                      <Switch
                        checked={service.isAvailable}
                        disabled={
                          updatingId === service._id ||
                          service.approvalStatus !== "approved"
                        }
                        onCheckedChange={(checked) =>
                          handleAvailability(service, checked)
                        }
                      />
                    </div>
                  </div>

                  {service.approvalStatus === "rejected" && (
                    <p className="rounded-lg bg-red-500/10 p-2 text-xs text-red-400">
                      This service was rejected. Please contact the admin
                      for more information.
                    </p>
                  )}

                  {service.approvalStatus === "pending" && (
                    <p className="rounded-lg bg-amber-500/10 p-2 text-xs text-amber-400">
                      Waiting for admin approval. Availability cannot
                      be changed yet.
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 border-t border-border pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                    >
                      <Link href={`/dashboard/technician/my-services/view/${service._id}`} className="flex items-center cursor-pointer">
                        <Eye className="mr-2 size-4" />
                        View
                      </Link>
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                    >
                      <Link className="flex items-center cursor-pointer"
                        href={`/dashboard/technician/my-services/edit-service/${service._id}`}
                      >
                        <Pencil className="mr-2 size-4" />
                        Edit
                      </Link>
                    </Button>

                    <Button
                      variant="outline"
                      size="icon"
                      className="size-9 shrink-0 border-red-500/20 text-red-400 hover:bg-red-500/10 hover:text-red-400 cursor-pointer"
                      disabled={deletingId === service._id}
                      onClick={() => handleDelete(service._id)}
                    >
                      {deletingId === service._id ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        !error && (
          <Card className="border-dashed border-border bg-card">
            <CardContent className="flex flex-col items-center justify-center px-5 py-16 text-center">
              <div className="mb-4 rounded-full bg-muted p-4">
                <PackageOpen className="size-8 text-muted-foreground" />
              </div>

              <h3 className="text-lg font-semibold">
                {services.length === 0
                  ? "No services added yet"
                  : "No matching services found"}
              </h3>

              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                {services.length === 0
                  ? "Start offering your repair services by creating your first service."
                  : "Try changing your search keyword or selected filter."}
              </p>

              {services.length === 0 && (
                <Button className="mt-5 bg-blue-600 hover:bg-blue-700">
                  <Link href="/dashboard/technician/add-service" className="flex items-center">
                    <Plus className="mr-2 size-4" />
                    Add Your First Service
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        )
      )}

      {/* Footer info */}
      <p className="text-center text-xs text-muted-foreground">
        Manage your service listings and keep your availability up to date.
      </p>
    </div>
  );
}
