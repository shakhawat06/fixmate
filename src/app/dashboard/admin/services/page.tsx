
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Wrench,
  Filter,
  MoreHorizontal,
  RefreshCw,
  MapPin,
  DollarSign,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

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

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [action, setAction] = useState<"approved" | "rejected" | null>(null);
  const [updating, setUpdating] = useState(false);

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      if (!API_URL) {
        throw new Error("API URL is not configured.");
      }

      const res = await fetch(`${API_URL}/services`);

      if (!res.ok) {
        throw new Error("Failed to fetch services.");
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
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  // Statistics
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

  // Search and filters
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        service.title.toLowerCase().includes(keyword) ||
        service.technicianName.toLowerCase().includes(keyword) ||
        service.technicianEmail.toLowerCase().includes(keyword) ||
        service.serviceArea.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "all" ||
        service.approvalStatus === statusFilter;

      const matchesCategory =
        categoryFilter === "all" ||
        service.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [services, search, statusFilter, categoryFilter]);

  const updateApproval = async () => {
    if (!selectedService || !action || !API_URL) return;

    try {
      setUpdating(true);
      setError("");

      const res = await fetch(
        `${API_URL}/services/${selectedService._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            approvalStatus: action,
          }),
        }
      );

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to update service.");
      }

      setServices((prev) =>
        prev.map((service) =>
          service._id === selectedService._id
            ? { ...service, approvalStatus: action }
            : service
        )
      );

      setSelectedService(null);
      setAction(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Update failed."
      );
    } finally {
      setUpdating(false);
    }
  };

  const toggleAvailability = async (service: Service) => {
    if (!API_URL) return;

    try {
      const nextValue = !service.isAvailable;

      const res = await fetch(`${API_URL}/services/${service._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isAvailable: nextValue,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update availability.");
      }

      setServices((prev) =>
        prev.map((item) =>
          item._id === service._id
            ? { ...item, isAvailable: nextValue }
            : item
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Update failed."
      );
    }
  };

  const getStatusStyle = (status: Service["approvalStatus"]) => {
    switch (status) {
      case "approved":
        return "border-green-500/20 bg-green-500/10 text-green-400";
      case "pending":
        return "border-yellow-500/20 bg-yellow-500/10 text-yellow-400";
      case "rejected":
        return "border-red-500/20 bg-red-500/10 text-red-400";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Services Management
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage, review, and monitor all technician services.
          </p>
        </div>

        <Button variant="outline" onClick={fetchServices} disabled={loading}>
          <RefreshCw
            className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
            color: "text-green-400",
            bg: "bg-green-500/10",
          },
          {
            label: "Pending Review",
            value: pendingServices,
            icon: Clock,
            color: "text-yellow-400",
            bg: "bg-yellow-500/10",
          },
          {
            label: "Rejected",
            value: rejectedServices,
            icon: XCircle,
            color: "text-red-400",
            bg: "bg-red-500/10",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.label} className="border-border bg-card">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold">{stat.value}</p>
                </div>

                <div className={`rounded-xl p-3 ${stat.bg}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="border-border bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search service, technician, email or area..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Approval status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full lg:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Smartphone">Smartphone</SelectItem>
                <SelectItem value="Laptop & PC">Laptop & PC</SelectItem>
                <SelectItem value="AC">AC</SelectItem>
                <SelectItem value="Refrigerator">Refrigerator</SelectItem>
                <SelectItem value="TV">TV</SelectItem>
                <SelectItem value="Washing Machine">
                  Washing Machine
                </SelectItem>
                <SelectItem value="Electrical">Electrical</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Services Table */}
      <Card className="overflow-hidden border-border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
          <div>
            <h2 className="font-semibold">All Services</h2>
            <p className="text-sm text-muted-foreground">
              Showing {filteredServices.length} of {totalServices} services
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Approval</TableHead>
                <TableHead>Availability</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-32 text-center">
                    <Loader2 className="mx-auto h-5 w-5 animate-spin text-muted-foreground" />
                    <span className="mt-2 block text-sm text-muted-foreground">
                      Loading services...
                    </span>
                  </TableCell>
                </TableRow>
              ) : filteredServices.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-32 text-center text-muted-foreground"
                  >
                    No services found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredServices.map((service) => (
                  <TableRow key={service._id}>
                    {/* Service */}
                    <TableCell>
                      <div className="flex min-w-[220px] items-center gap-3">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <p className="max-w-[180px] truncate font-medium">
                            {service.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {service.category}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Technician */}
                    <TableCell>
                      <div className="min-w-[150px]">
                        <p className="font-medium">{service.technicianName}</p>
                        <p className="text-xs text-muted-foreground">
                          {service.technicianEmail}
                        </p>
                      </div>
                    </TableCell>

                    {/* Price */}
                    <TableCell>
                      <span className="flex items-center font-semibold">
                        <DollarSign className="h-3.5 w-3.5" />
                        {service.basePrice}
                      </span>
                      <span className="mt-1 flex items-center text-xs text-muted-foreground">
                        <MapPin className="mr-1 h-3 w-3" />
                        {service.serviceArea}
                      </span>
                    </TableCell>

                    {/* Approval */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusStyle(service.approvalStatus)}
                      >
                        {service.approvalStatus}
                      </Badge>
                    </TableCell>

                    {/* Availability */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          service.isAvailable
                            ? "border-green-500/20 bg-green-500/10 text-green-400"
                            : "border-muted text-muted-foreground"
                        }
                      >
                        {service.isAvailable ? "Available" : "Unavailable"}
                      </Badge>
                    </TableCell>

                    {/* Date */}
                    <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                      {new Date(service.createdAt).toLocaleDateString()}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link
                              href={`/dashboard/admin/services/view/${service._id}`}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Link>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          {service.approvalStatus !== "approved" && (
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedService(service);
                                setAction("approved");
                              }}
                              className="text-green-500 focus:text-green-500"
                            >
                              <CheckCircle2 className="mr-2 h-4 w-4" />
                              Approve Service
                            </DropdownMenuItem>
                          )}

                          {service.approvalStatus !== "rejected" && (
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedService(service);
                                setAction("rejected");
                              }}
                              className="text-red-500 focus:text-red-500"
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              Reject Service
                            </DropdownMenuItem>
                          )}

                          <DropdownMenuItem
                            onClick={() => toggleAvailability(service)}
                          >
                            <RefreshCw className="mr-2 h-4 w-4" />
                            {service.isAvailable
                              ? "Make Unavailable"
                              : "Make Available"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Approval Confirmation */}
      <AlertDialog
        open={!!selectedService && !!action}
        onOpenChange={(open) => {
          if (!open && !updating) {
            setSelectedService(null);
            setAction(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {action === "approved" ? "Approve Service?" : "Reject Service?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {action === "approved"
                ? `Are you sure you want to approve "${selectedService?.title}"?`
                : `Are you sure you want to reject "${selectedService?.title}"?`}
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={updating}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                updateApproval();
              }}
              disabled={updating}
              className={
                action === "rejected"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : ""
              }
            >
              {updating && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {action === "approved" ? "Approve" : "Reject"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
