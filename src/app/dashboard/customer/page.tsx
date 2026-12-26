"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  Settings,
  Wallet,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type Booking = {
  _id: string | { $oid: string };
  serviceId: string;
  title: string;
  price: number;
  imgae: string;
  userName: string;
  userEmail: string;
  technicianEmail: string;
  status: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getId = (id: Booking["_id"]) => (typeof id === "string" ? id : id.$oid);

const normalizeStatus = (status?: string): string =>
  (status || "pending").toLowerCase().replaceAll("-", " ").trim();

// Mongo ObjectIds embed their creation time in the first 8 hex characters.
const getCreatedAt = (id: Booking["_id"]): Date => {
  const hex = getId(id).slice(0, 8);

  if (!/^[0-9a-f]{8}$/i.test(hex)) return new Date(0);

  return new Date(parseInt(hex, 16) * 1000);
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case "completed":
      return "border-green-500/20 bg-green-500/10 text-green-400";
    case "cancelled":
      return "border-red-500/20 bg-red-500/10 text-red-400";
    case "in progress":
      return "border-blue-500/20 bg-blue-500/10 text-blue-400";
    default:
      return "border-yellow-500/20 bg-yellow-500/10 text-yellow-400";
  }
};

const formatDate = (date: Date) =>
  Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

export default function CustomerOverviewPage() {
  const { data: session, isPending } = useSession();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  const email = session?.user?.email;

  useEffect(() => {
    if (!email) return;

    const fetchBookings = async () => {
      try {
        if (!API_URL) {
          throw new Error("API URL is not configured.");
        }

        const res = await fetch(
          `${API_URL}/my-bookings/${encodeURIComponent(email)}`,
          { cache: "no-store" },
        );

        if (!res.ok) {
          throw new Error("Failed to load your bookings.");
        }

        const data = await res.json();
        setBookings(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setFetching(false);
      }
    };

    fetchBookings();
  }, [email]);

  const loading = isPending || (Boolean(email) && fetching);

  const stats = useMemo(() => {
    const count = (status: string) =>
      bookings.filter((booking) => normalizeStatus(booking.status) === status)
        .length;

    return [
      {
        title: "Total Bookings",
        value: bookings.length,
        description: "Repair requests made",
        icon: CalendarDays,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
      },
      {
        title: "Pending",
        value: count("pending"),
        description: "Waiting for technician",
        icon: Clock,
        color: "text-yellow-400",
        bg: "bg-yellow-500/10",
      },
      {
        title: "In Progress",
        value: count("in progress"),
        description: "Repairs underway",
        icon: Wrench,
        color: "text-sky-400",
        bg: "bg-sky-500/10",
      },
      {
        title: "Completed",
        value: count("completed"),
        description: "Jobs finished",
        icon: CheckCircle2,
        color: "text-green-400",
        bg: "bg-green-500/10",
      },
    ];
  }, [bookings]);

  const statusBreakdown = useMemo(() => {
    const total = bookings.length || 1;

    return [
      {
        label: "Pending",
        count: bookings.filter(
          (booking) => normalizeStatus(booking.status) === "pending",
        ).length,
        color: "bg-yellow-500",
        text: "text-yellow-400",
      },
      {
        label: "In Progress",
        count: bookings.filter(
          (booking) => normalizeStatus(booking.status) === "in progress",
        ).length,
        color: "bg-blue-500",
        text: "text-blue-400",
      },
      {
        label: "Completed",
        count: bookings.filter(
          (booking) => normalizeStatus(booking.status) === "completed",
        ).length,
        color: "bg-green-500",
        text: "text-green-400",
      },
      {
        label: "Cancelled",
        count: bookings.filter(
          (booking) => normalizeStatus(booking.status) === "cancelled",
        ).length,
        color: "bg-red-500",
        text: "text-red-400",
      },
    ].map((item) => ({
      ...item,
      percentage: Math.round((item.count / total) * 100),
    }));
  }, [bookings]);

  const totalSpent = useMemo(
    () =>
      bookings
        .filter(
          (booking) => normalizeStatus(booking.status) === "completed",
        )
        .reduce((sum, booking) => sum + (Number(booking.price) || 0), 0),
    [bookings],
  );

  const recentBookings = useMemo(
    () =>
      [...bookings]
        .sort(
          (a, b) =>
            getCreatedAt(b._id).getTime() - getCreatedAt(a._id).getTime(),
        )
        .slice(0, 5),
    [bookings],
  );

  const quickActions = [
    {
      title: "Browse Services",
      description: "Find a technician for your next repair.",
      href: "/services",
      icon: Wrench,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "My Bookings",
      description: "Track and manage your repair requests.",
      href: "/dashboard/customer/bookings",
      icon: CalendarDays,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      title: "Settings",
      description: "Update your profile and account.",
      href: "/dashboard/settings",
      icon: Settings,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  if (isPending || loading) {
    return (
      <div className="space-y-6">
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
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-zinc-500">
            <LayoutDashboard className="h-4 w-4" />
            <span>Customer</span>
            <span>/</span>
            <span className="text-zinc-300">Overview</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Welcome back, {session.user.name || "there"} 👋
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Here&apos;s an overview of your repair bookings and activity.
          </p>
        </div>

        <Button
          render={<Link href="/services" />}
          className="w-fit bg-blue-600 text-white hover:bg-blue-700"
        >
          Browse Services
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Statistics */}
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
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Status overview + quick actions */}
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="border-zinc-800 bg-zinc-900/60 shadow-none xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Booking Status</CardTitle>
            <p className="mt-1 text-sm text-zinc-500">
              How your repair requests are progressing.
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-zinc-500">Total bookings</p>
                <p className="mt-1 text-4xl font-bold">
                  {bookings.length.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3">
                <Wallet className="h-5 w-5 text-blue-400" />
                <div>
                  <p className="text-xs text-zinc-500">Total spent</p>
                  <p className="text-lg font-bold text-blue-400">
                    ৳{totalSpent.toLocaleString("en-BD")}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-800">
              {statusBreakdown.map((item) => (
                <div
                  key={item.label}
                  className={`${item.color} transition-all`}
                  style={{ width: `${item.percentage}%` }}
                />
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {statusBreakdown.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${item.color}`}
                    />
                    <span className="text-sm text-zinc-400">{item.label}</span>
                  </div>
                  <p className={`mt-3 text-2xl font-bold ${item.text}`}>
                    {item.count}
                  </p>
                  <p className="mt-1 text-xs text-zinc-600">
                    {item.percentage}% of bookings
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-zinc-800 bg-zinc-900/60 shadow-none">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <p className="mt-1 text-sm text-zinc-500">
              Jump straight to what you need.
            </p>
          </CardHeader>

          <CardContent className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link key={action.title} href={action.href}>
                  <div className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 transition hover:border-blue-500/40 hover:bg-zinc-900">
                    <div className={`rounded-xl p-3 ${action.bg}`}>
                      <Icon className={`h-5 w-5 ${action.color}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium transition group-hover:text-blue-400">
                        {action.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                        {action.description}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition group-hover:text-blue-400" />
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Recent bookings */}
      <Card className="border-zinc-800 bg-zinc-900/60 shadow-none">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg">Recent Bookings</CardTitle>
            <p className="mt-1 text-sm text-zinc-500">
              Your latest repair requests.
            </p>
          </div>

          <Button
            render={<Link href="/dashboard/customer/bookings" />}
            variant="ghost"
            size="sm"
            className="text-blue-400 hover:bg-blue-500/10 hover:text-blue-300"
          >
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardHeader>

        <CardContent>
          {recentBookings.length > 0 ? (
            <div className="space-y-1">
              {recentBookings.map((booking) => {
                const bookingId = getId(booking._id);
                const status = normalizeStatus(booking.status);

                return (
                  <div
                    key={bookingId}
                    className="flex items-center justify-between gap-3 rounded-lg p-3 transition hover:bg-zinc-800/60"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-lg bg-blue-500/10 p-2.5">
                        <Wrench className="h-4 w-4 text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {booking.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-zinc-500">
                          #{bookingId.slice(-6)} ·{" "}
                          {formatDate(getCreatedAt(booking._id))}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden text-sm font-semibold text-blue-400 sm:block">
                        ৳{Number(booking.price || 0).toLocaleString("en-BD")}
                      </span>

                      <Badge
                        className={`border capitalize ${getStatusStyle(status)}`}
                      >
                        {status}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 py-12 text-center">
              <div className="rounded-full bg-zinc-800 p-4">
                <CalendarDays className="h-8 w-8 text-zinc-500" />
              </div>
              <h3 className="mt-4 font-semibold">No bookings yet</h3>
              <p className="mt-1 text-sm text-zinc-500">
                Browse services and request your first repair to get started.
              </p>
              <Button
                render={<Link href="/services" />}
                className="mt-4 bg-blue-600 text-white hover:bg-blue-700"
              >
                <Wrench className="mr-2 h-4 w-4" />
                Browse Services
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
