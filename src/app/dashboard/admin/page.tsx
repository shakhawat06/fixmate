
"use client";

import {
  Users,
  Wrench,
  CalendarCheck,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Clock,
  CheckCircle2,
  XCircle,
  Download,
  Plus,
} from "lucide-react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Total Users",
    value: "2,450",
    change: "+12.5%",
    positive: true,
    icon: Users,
    description: "Compared to last month",
  },
  {
    title: "Technicians",
    value: "186",
    change: "+8.2%",
    positive: true,
    icon: Wrench,
    description: "Compared to last month",
  },
  {
    title: "Total Bookings",
    value: "1,284",
    change: "+18.7%",
    positive: true,
    icon: CalendarCheck,
    description: "Compared to last month",
  },
  {
    title: "Total Revenue",
    value: "৳4,85,200",
    change: "-2.4%",
    positive: false,
    icon: DollarSign,
    description: "Compared to last month",
  },
];

const chartData = [
  { month: "Jan", bookings: 120 },
  { month: "Feb", bookings: 180 },
  { month: "Mar", bookings: 150 },
  { month: "Apr", bookings: 250 },
  { month: "May", bookings: 210 },
  { month: "Jun", bookings: 320 },
  { month: "Jul", bookings: 280 },
  { month: "Aug", bookings: 390 },
  { month: "Sep", bookings: 350 },
  { month: "Oct", bookings: 420 },
  { month: "Nov", bookings: 380 },
  { month: "Dec", bookings: 480 },
];

const bookings = [
  {
    id: "#FM-1024",
    customer: "Rahim Ahmed",
    service: "AC Repair",
    technician: "Karim Hasan",
    date: "Dec 15, 2026",
    amount: "৳1,500",
    status: "Completed",
  },
  {
    id: "#FM-1025",
    customer: "Nusrat Jahan",
    service: "Laptop Repair",
    technician: "Sabbir Hossain",
    date: "Dec 15, 2026",
    amount: "৳2,000",
    status: "Pending",
  },
  {
    id: "#FM-1026",
    customer: "Tanvir Islam",
    service: "Refrigerator Repair",
    technician: "Hasan Ali",
    date: "Dec 14, 2026",
    amount: "৳1,200",
    status: "In Progress",
  },
  {
    id: "#FM-1027",
    customer: "Mim Akter",
    service: "Smartphone Repair",
    technician: "Rafi Ahmed",
    date: "Dec 14, 2026",
    amount: "৳800",
    status: "Cancelled",
  },
  {
    id: "#FM-1028",
    customer: "Sakib Rahman",
    service: "TV Repair",
    technician: "Nayeem Khan",
    date: "Dec 13, 2026",
    amount: "৳1,800",
    status: "Completed",
  },
];

const activities = [
  {
    title: "New technician registered",
    description: "Karim Hasan submitted a verification request.",
    time: "10 minutes ago",
    icon: Wrench,
  },
  {
    title: "New booking received",
    description: "A customer booked an AC repair service.",
    time: "35 minutes ago",
    icon: CalendarCheck,
  },
  {
    title: "Booking completed",
    description: "Booking #FM-1023 was completed successfully.",
    time: "1 hour ago",
    icon: CheckCircle2,
  },
  {
    title: "New customer registered",
    description: "A new customer joined FixMate.",
    time: "2 hours ago",
    icon: Users,
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Completed: "bg-green-500/10 text-green-600 border-green-500/20",
    Pending: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    "In Progress": "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Cancelled: "bg-red-500/10 text-red-600 border-red-500/20",
  };

  return (
    <Badge variant="outline" className={styles[status] || ""}>
      {status}
    </Badge>
  );
}

export default function AdminDashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Welcome back! Here&apos;s what&apos;s happening with FixMate.
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download size={16} />
            <span className="hidden sm:inline">Export Report</span>
            <span className="sm:hidden">Export</span>
          </Button>

          <Button className="gap-2 bg-orange-500 text-white hover:bg-orange-600">
            <Plus size={17} />
            Add Service
          </Button>
        </div>
      </div>

      {/* Statistics cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title} className="border-border shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                    <Icon size={22} />
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground"
                    aria-label={`More options for ${stat.title}`}
                  >
                    <MoreHorizontal size={19} />
                  </Button>
                </div>

                <p className="mt-5 text-sm font-medium text-muted-foreground">
                  {stat.title}
                </p>

                <h2 className="mt-1 text-2xl font-extrabold tracking-tight">
                  {stat.value}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`flex items-center text-xs font-semibold ${
                      stat.positive ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {stat.positive ? (
                      <ArrowUpRight size={15} />
                    ) : (
                      <ArrowDownRight size={15} />
                    )}
                    {stat.change}
                  </span>

                  <span className="text-xs text-muted-foreground">
                    {stat.description}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Analytics and activity */}
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="border-border xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Booking Analytics</CardTitle>
              <CardDescription className="mt-1">
                Monthly booking performance
              </CardDescription>
            </div>

            <Badge variant="outline">2026</Badge>
          </CardHeader>

          <CardContent>
            <div className="h-300px w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="bookingGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#f97316"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="#f97316"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="var(--border)"
                  />

                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: "var(--muted-foreground)",
                      fontSize: 12,
                    }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: "var(--muted-foreground)",
                      fontSize: 12,
                    }}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                      color: "var(--foreground)",
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="bookings"
                    name="Bookings"
                    stroke="#f97316"
                    strokeWidth={3}
                    fill="url(#bookingGradient)"
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent activities */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>
              Latest platform updates
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              {activities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <div key={activity.title} className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        {activity.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {activity.description}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent bookings */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Bookings</CardTitle>
            <CardDescription className="mt-1">
              Manage the latest customer service requests.
            </CardDescription>
          </div>

          <Button variant="outline" size="sm">
            <a href="/admin/bookings">View All</a>
          </Button>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {bookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-semibold text-orange-500">
                      {booking.id}
                    </TableCell>

                    <TableCell className="font-medium">
                      {booking.customer}
                    </TableCell>

                    <TableCell>{booking.service}</TableCell>
                    <TableCell>{booking.technician}</TableCell>

                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {booking.date}
                    </TableCell>

                    <TableCell className="font-semibold">
                      {booking.amount}
                    </TableCell>

                    <TableCell>
                      <StatusBadge status={booking.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Booking summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-yellow-500/10 p-3 text-yellow-500">
              <Clock size={22} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Pending Bookings
              </p>
              <p className="text-2xl font-bold">48</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-green-500/10 p-3 text-green-500">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Completed Jobs
              </p>
              <p className="text-2xl font-bold">986</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-xl bg-red-500/10 p-3 text-red-500">
              <XCircle size={22} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Cancelled Jobs
              </p>
              <p className="text-2xl font-bold">32</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
