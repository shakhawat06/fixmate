
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Users,
  UserRoundCheck,
  Wrench,
  ClipboardList,
  ArrowUpRight,
  ArrowRight,
  Clock,
  CheckCircle2,
  Plus,
  Activity,
  RefreshCw,
  Loader2,
  LayoutDashboard,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type Service = {
  _id: string;
  title: string;
  category: string;
  technicianName?: string;
  technicianEmail?: string;
  approvalStatus: "pending" | "approved" | "rejected";
  isAvailable: boolean;
  basePrice: number;
  serviceArea?: string;
  createdAt?: string;
};

type User = {
  _id: string;
  name?: string;
  email?: string;
  role?: "admin" | "technician" | "customer";
  createdAt?: string;
};

type Booking = {
  _id: string;
  serviceTitle?: string;
  customerName?: string;
  technicianName?: string;
  status?: string;
  createdAt?: string;
};

function getList<T>(data: any): T[] {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.users)) return data.users;
  if (Array.isArray(data?.services)) return data.services;
  if (Array.isArray(data?.bookings)) return data.bookings;
  return [];
}

function formatDate(date?: string) {
  if (!date) return "—";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status?: string }) {
  const value = (status || "pending").toLowerCase();

  if (["approved", "completed", "confirmed"].includes(value)) {
    return (
      <Badge className="border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/10">
        {value}
      </Badge>
    );
  }

  if (["rejected", "cancelled", "canceled"].includes(value)) {
    return (
      <Badge className="border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/10">
        {value}
      </Badge>
    );
  }

  return (
    <Badge className="border border-amber-500/20 bg-amber-500/10 text-amber-400 hover:bg-amber-500/10">
      {value}
    </Badge>
  );
}

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboardData = async (isRefresh = false) => {
    if (!API_URL) {
      setLoading(false);
      return;
    }

    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    const requests = await Promise.allSettled([
      fetch(`${API_URL}/users`, { cache: "no-store" }),
      fetch(`${API_URL}/services`, { cache: "no-store" }),
      fetch(`${API_URL}/bookings`, { cache: "no-store" }),
    ]);

    const results = await Promise.all(
      requests.map(async (request) => {
        if (request.status !== "fulfilled" || !request.value.ok) return [];

        try {
          return await request.value.json();
        } catch {
          return [];
        }
      })
    );

    setUsers(getList<User>(results[0]));
    setServices(getList<Service>(results[1]));
    setBookings(getList<Booking>(results[2]));

    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const stats = useMemo(() => {
    const technicians = users.filter((user) => user.role === "technician");
    const customers = users.filter((user) => user.role === "customer");

    return [
      {
        title: "Total Users",
        value: users.length,
        description: `${customers.length} customers`,
        icon: Users,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
      },
      {
        title: "Technicians",
        value: technicians.length,
        description: "Registered technicians",
        icon: UserRoundCheck,
        color: "text-violet-400",
        bg: "bg-violet-500/10",
      },
      {
        title: "Total Services",
        value: services.length,
        description: `${services.filter((s) => s.isAvailable).length} available`,
        icon: Wrench,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
      },
      {
        title: "Total Bookings",
        value: bookings.length,
        description: "All booking requests",
        icon: ClipboardList,
        color: "text-orange-400",
        bg: "bg-orange-500/10",
      },
    ];
  }, [users, services, bookings]);

  const approvalStats = useMemo(() => {
    const total = services.length || 1;

    return [
      {
        label: "Approved",
        count: services.filter((s) => s.approvalStatus === "approved").length,
        color: "bg-emerald-500",
        text: "text-emerald-400",
      },
      {
        label: "Pending",
        count: services.filter((s) => s.approvalStatus === "pending").length,
        color: "bg-amber-500",
        text: "text-amber-400",
      },
      {
        label: "Rejected",
        count: services.filter((s) => s.approvalStatus === "rejected").length,
        color: "bg-red-500",
        text: "text-red-400",
      },
    ].map((item) => ({
      ...item,
      percentage: Math.round((item.count / total) * 100),
    }));
  }, [services]);

  const pendingServices = services.filter(
    (service) => service.approvalStatus === "pending"
  );

  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    )
    .slice(0, 5);

  const recentServices = [...services]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    )
    .slice(0, 5);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#09090b]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          <p className="text-sm text-zinc-500">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-8 bg-[#09090b] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-zinc-500">
            <LayoutDashboard className="h-4 w-4" />
            <span>Admin</span>
            <span>/</span>
            <span className="text-zinc-300">Overview</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Monitor your FixMate platform and manage everything in one place.
          </p>
        </div>

        <Button
          onClick={() => fetchDashboardData(true)}
          disabled={refreshing}
          variant="outline"
          className="w-fit border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          Refresh Data
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className="border-zinc-800 bg-zinc-900/60 shadow-none"
            >
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-zinc-500">{stat.title}</p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight">
                      {stat.value.toLocaleString()}
                    </h2>
                    <p className="mt-2 text-xs text-zinc-500">
                      {stat.description}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.bg}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs text-zinc-500">
                  <Activity className="h-3.5 w-3.5" />
                  <span>Current platform total</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main dashboard grid */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Service approval overview */}
        <Card className="border-zinc-800 bg-zinc-900/60 shadow-none xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Service Overview</CardTitle>
              <p className="mt-1 text-sm text-zinc-500">
                Service approval and moderation status
              </p>
            </div>

            <Link href="/dashboard/admin/services">
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-400 hover:bg-blue-500/10 hover:text-blue-300"
              >
                View Services <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-zinc-500">Total services</p>
                <p className="mt-1 text-4xl font-bold">
                  {services.length.toLocaleString()}
                </p>
              </div>
              <div className="text-sm text-zinc-500">
                {services.filter((s) => s.isAvailable).length} currently
                available
              </div>
            </div>

            <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-800">
              {approvalStats.map((item) => (
                <div
                  key={item.label}
                  className={`${item.color} transition-all`}
                  style={{ width: `${item.percentage}%` }}
                />
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {approvalStats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                    <span className="text-sm text-zinc-400">{item.label}</span>
                  </div>
                  <p className={`mt-3 text-2xl font-bold ${item.text}`}>
                    {item.count}
                  </p>
                  <p className="mt-1 text-xs text-zinc-600">
                    {item.percentage}% of services
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending approvals */}
        <Card className="border-zinc-800 bg-zinc-900/60 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Pending Approvals</CardTitle>
              <p className="mt-1 text-sm text-zinc-500">
                Services waiting for review
              </p>
            </div>
            <div className="rounded-lg bg-amber-500/10 p-2">
              <Clock className="h-5 w-5 text-amber-400" />
            </div>
          </CardHeader>

          <CardContent>
            <div className="mb-5 flex items-center gap-3">
              <p className="text-4xl font-bold">{pendingServices.length}</p>
              <Badge className="border border-amber-500/20 bg-amber-500/10 text-amber-400">
                Needs attention
              </Badge>
            </div>

            {pendingServices.length > 0 ? (
              <div className="space-y-4">
                {pendingServices.slice(0, 4).map((service) => (
                  <div
                    key={service._id}
                    className="flex items-center justify-between gap-3 border-b border-zinc-800 pb-3 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {service.title}
                      </p>
                      <p className="mt-1 truncate text-xs text-zinc-500">
                        {service.technicianName || "Unknown technician"}
                      </p>
                    </div>
                    <StatusBadge status={service.approvalStatus} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-zinc-800 py-8 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
                <p className="mt-2 text-sm text-zinc-400">
                  All caught up!
                </p>
                <p className="mt-1 text-xs text-zinc-600">
                  No pending approvals.
                </p>
              </div>
            )}

            <Link href="/dashboard/admin/services">
              <Button className="mt-5 w-full bg-blue-600 text-white hover:bg-blue-700">
                Review Services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent activity */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* Recent services */}
        <Card className="border-zinc-800 bg-zinc-900/60 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Services</CardTitle>
              <p className="mt-1 text-sm text-zinc-500">
                Latest services submitted by technicians
              </p>
            </div>
            <Link href="/dashboard/admin/services">
              <Button
                variant="ghost"
                size="icon"
                className="text-zinc-400 hover:text-white"
              >
                <ArrowUpRight className="h-5 w-5" />
              </Button>
            </Link>
          </CardHeader>

          <CardContent>
            {recentServices.length > 0 ? (
              <div className="space-y-1">
                {recentServices.map((service) => (
                  <div
                    key={service._id}
                    className="flex items-center justify-between gap-3 rounded-lg p-3 transition hover:bg-zinc-800/60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-lg bg-blue-500/10 p-2.5">
                        <Wrench className="h-4 w-4 text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {service.title}
                        </p>
                        <p className="mt-1 text-xs text-zinc-500">
                          {service.category} · {formatDate(service.createdAt)}
                        </p>
                      </div>
                    </div>

                    <StatusBadge status={service.approvalStatus} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-sm text-zinc-500">
                No services found.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent bookings */}
        <Card className="border-zinc-800 bg-zinc-900/60 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Recent Bookings</CardTitle>
              <p className="mt-1 text-sm text-zinc-500">
                Latest customer booking requests
              </p>
            </div>
            <Link href="/dashboard/admin/bookings">
              <Button
                variant="ghost"
                size="icon"
                className="text-zinc-400 hover:text-white"
              >
                <ArrowUpRight className="h-5 w-5" />
              </Button>
            </Link>
          </CardHeader>

          <CardContent>
            {recentBookings.length > 0 ? (
              <div className="space-y-1">
                {recentBookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="flex items-center justify-between gap-3 rounded-lg p-3 transition hover:bg-zinc-800/60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-lg bg-orange-500/10 p-2.5">
                        <ClipboardList className="h-4 w-4 text-orange-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {booking.serviceTitle || "Service booking"}
                        </p>
                        <p className="mt-1 truncate text-xs text-zinc-500">
                          {booking.customerName || "Customer"} ·{" "}
                          {formatDate(booking.createdAt)}
                        </p>
                      </div>
                    </div>

                    <StatusBadge status={booking.status} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-sm text-zinc-500">
                No bookings found.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-semibold">Quick Actions</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Quickly access your admin tools.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Manage Services",
              description: "Review, approve or reject services.",
              href: "/dashboard/admin/services",
              icon: Wrench,
              color: "text-blue-400",
              bg: "bg-blue-500/10",
            },
            {
              title: "Manage Users",
              description: "View customers and technicians.",
              href: "/dashboard/admin/users",
              icon: Users,
              color: "text-violet-400",
              bg: "bg-violet-500/10",
            },
            {
              title: "Manage Bookings",
              description: "Track all customer bookings.",
              href: "/dashboard/admin/bookings",
              icon: ClipboardList,
              color: "text-orange-400",
              bg: "bg-orange-500/10",
            },
            {
              title: "Add Service",
              description: "Create a new platform service.",
              href: "/dashboard/admin/services",
              icon: Plus,
              color: "text-emerald-400",
              bg: "bg-emerald-500/10",
            },
          ].map((action) => {
            const Icon = action.icon;

            return (
              <Link key={action.title} href={action.href}>
                <Card className="group h-full border-zinc-800 bg-zinc-900/60 shadow-none transition hover:border-blue-500/40 hover:bg-zinc-900">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className={`rounded-xl p-3 ${action.bg}`}>
                      <Icon className={`h-5 w-5 ${action.color}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium transition group-hover:text-blue-400">
                        {action.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                        {action.description}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition group-hover:text-blue-400" />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
