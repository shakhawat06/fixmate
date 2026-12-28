"use client";

import { useMemo, useState } from "react";
import {
  Users,
  UserRound,
  UserRoundCheck,
  ShieldCheck,
  Search,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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

type User = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: "customer" | "technician" | "admin";
  phone?: string;
  area?: string;
  createdAt?: string;
};

export default function UsersTable({ users }: { users: User[] }) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        (user.name || "").toLowerCase().includes(keyword) ||
        (user.email || "").toLowerCase().includes(keyword) ||
        (user.phone || "").toLowerCase().includes(keyword) ||
        (user.area || "").toLowerCase().includes(keyword);

      const matchesRole = roleFilter === "all" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const stats = [
    {
      title: "Total Users",
      count: users.length,
      icon: Users,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      title: "Customers",
      count: users.filter((u) => u.role === "customer").length,
      icon: UserRound,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Technicians",
      count: users.filter((u) => u.role === "technician").length,
      icon: UserRoundCheck,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
    {
      title: "Admins",
      count: users.filter((u) => u.role === "admin").length,
      icon: ShieldCheck,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
  ];

  const roleStyles = {
    customer: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    technician: "border-blue-500/20 bg-blue-500/10 text-blue-400",
    admin: "border-purple-500/20 bg-purple-500/10 text-purple-400",
  };

  return (
    <div className="min-h-screen space-y-7 bg-[#09090b] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <p className="mb-2 text-sm text-zinc-500">Dashboard / Users</p>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          User Management
        </h1>

        <p className="mt-1 text-sm text-zinc-500">
          View all registered customers, technicians and administrators.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className="border-zinc-800 bg-zinc-900/60 shadow-none"
            >
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-zinc-500">{stat.title}</p>

                  <h2 className="mt-2 text-3xl font-bold">{stat.count}</h2>

                  <p className="mt-1 text-xs text-zinc-600">
                    Registered accounts
                  </p>
                </div>

                <div className={`rounded-xl p-3 ${stat.bg}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Users Table */}
      <Card className="overflow-hidden border-zinc-800 bg-zinc-900/60 shadow-none">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 p-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-semibold">All Users</h2>

            <p className="mt-1 text-sm text-zinc-500">
              Showing {filteredUsers.length} of {users.length} users
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

              <Input
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border-zinc-800 bg-zinc-950 pl-9 text-white placeholder:text-zinc-600 sm:w-[250px]"
              />
            </div>

            <Select value={roleFilter} onValueChange={(value) => setRoleFilter(value ?? "all")}>
              <SelectTrigger className="w-full border-zinc-800 bg-zinc-950 text-zinc-300 sm:w-[160px]">
                <SelectValue placeholder="Filter role" />
              </SelectTrigger>

              <SelectContent className="border-zinc-800 bg-zinc-900 text-white">
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="customer">Customer</SelectItem>
                <SelectItem value="technician">Technician</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="pl-5 text-zinc-500">User</TableHead>

                <TableHead className="text-zinc-500">Contact</TableHead>

                <TableHead className="text-zinc-500">Role</TableHead>

                <TableHead className="text-zinc-500">Location</TableHead>

                <TableHead className="text-zinc-500">Joined Date</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <TableRow
                    key={user._id}
                    className="border-zinc-800 transition hover:bg-zinc-800/40"
                  >
                    {/* User */}
                    <TableCell className="min-w-[220px] pl-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-700 bg-zinc-800 text-sm font-semibold text-zinc-300">
                          {user.image ? (
                            <img
                              src={user.image}
                              alt={user.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            (user.name || "U")
                              .split(" ")
                              .map((word) => word[0])
                              .slice(0, 2)
                              .join("")
                              .toUpperCase()
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-medium text-zinc-200">
                            {user.name || "Unnamed User"}
                          </p>

                          <p className="mt-1 truncate text-xs text-zinc-500">
                            ID: {user._id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Contact */}
                    <TableCell className="min-w-[200px]">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-sm text-zinc-300">
                          <Mail className="h-3.5 w-3.5 text-zinc-500" />
                          {user.email}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <Phone className="h-3.5 w-3.5" />
                          {user.phone || "Not provided"}
                        </div>
                      </div>
                    </TableCell>

                    {/* Role */}
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`capitalize ${roleStyles[user.role] || "border-zinc-700 bg-zinc-800 text-zinc-400"}`}
                      >
                        {user.role}
                      </Badge>
                    </TableCell>

                    {/* Location */}
                    <TableCell className="min-w-[150px]">
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <MapPin className="h-3.5 w-3.5 text-zinc-600" />
                        {user.area || "Not provided"}
                      </div>
                    </TableCell>

                    {/* Joined Date */}
                    <TableCell className="whitespace-nowrap text-sm text-zinc-400">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "—"}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow className="border-zinc-800">
                  <TableCell
                    colSpan={5}
                    className="h-40 text-center text-zinc-500"
                  >
                    No users found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
