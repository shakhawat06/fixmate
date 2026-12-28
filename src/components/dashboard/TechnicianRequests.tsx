"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  UserRound,
  Mail,
  Wrench,
  Inbox,
  Check,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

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

type FilterStatus =
  | "all"
  | "pending"
  | "in progress"
  | "completed"
  | "cancelled";



const getId = (id: Booking["_id"]) => (typeof id === "string" ? id : id.$oid);

const normalizeStatus = (status?: string): string =>
  (status || "pending").toLowerCase().replaceAll("-", " ").trim();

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

const TechnicianRequests = ({ requests }: { requests: Booking[] }) => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("all");

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const status = normalizeStatus(request.status);

      const matchesSearch = [
        request.title,
        request.userName,
        request.userEmail,
        request._id,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus = activeFilter === "all" || status === activeFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, search, activeFilter]);

  const stats = [
    {
      label: "Total Requests",
      value: requests.length,
      icon: ClipboardList,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Pending",
      value: requests.filter(
        (item) => normalizeStatus(item.status) === "pending",
      ).length,
      icon: Clock3,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      label: "In Progress",
      value: requests.filter(
        (item) => normalizeStatus(item.status) === "in progress",
      ).length,
      icon: Wrench,
      color: "text-sky-400",
      bg: "bg-sky-500/10",
    },
    {
      label: "Completed",
      value: requests.filter(
        (item) => normalizeStatus(item.status) === "completed",
      ).length,
      icon: CheckCircle2,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
  ];

  const router = useRouter()

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const hangleAcceptButton = async (id: string) => {
    // alert(id)
    const res = await fetch(`${API_URL}/request/${id}`, {
        method: 'PATCH',
    })
    const result = await res.json()
    console.log(result);
    
    if(result.acknowledged) {
        router.refresh()
    }
  }

  const handleCancleService = async (id: string) => {
    const res  = await fetch(`${API_URL}/request/cancleRequest/${id}`, {
      method: 'PATCH'
    })
    const result = await res.json()
    console.log(result);
    if(result.acknowledged) {
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen space-y-8 bg-[#09090b] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-blue-400">
            <ClipboardList className="h-4 w-4" />
            Technician Dashboard
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Booking Requests
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Manage customer requests and keep track of your repair jobs.
          </p>
        </div>

        <Badge className="w-fit border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-300">
          {requests.length} Total Requests
        </Badge>
      </div>

      {/* Request List */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Requests</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Showing {filteredRequests.length} of {requests.length} requests
            </p>
          </div>
        </div>

        {filteredRequests.length > 0 ? (
          <div className="grid gap-5">
            {filteredRequests.map((request) => {
              const status = normalizeStatus(request.status);
              const bookingId = getId(request._id);

              return (
                <div
                  key={bookingId}
                  className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition hover:border-blue-500/40"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Service Image */}
                    <div className="relative h-52 shrink-0 overflow-hidden bg-zinc-800 md:h-auto md:w-64">
                      {request.imgae ? (
                        <Image
                          src={request.imgae}
                          alt={request.title}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, 256px"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full min-h-52 items-center justify-center">
                          <Wrench className="h-10 w-10 text-zinc-600" />
                        </div>
                      )}

                      <Badge className="absolute left-4 top-4 border-0 bg-black/70 text-white">
                        <Wrench className="mr-1 h-3 w-3" />
                        Repair Request
                      </Badge>
                    </div>

                    {/* Request Details */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                            Request #{bookingId.slice(-6)}
                          </p>

                          <Badge
                            className={`border capitalize ${getStatusStyle(status)}`}
                          >
                            {status}
                          </Badge>
                        </div>

                        <h3 className="mt-4 text-xl font-bold text-white">
                          {request.title}
                        </h3>

                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                          <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-zinc-800 p-2.5">
                              <UserRound className="h-4 w-4 text-blue-400" />
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs text-zinc-500">Customer</p>
                              <p className="mt-1 truncate text-sm font-medium text-zinc-200">
                                {request.userName}
                              </p>
                              <p className="mt-1 break-all text-xs text-zinc-500">
                                {request.userEmail}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-zinc-800 p-2.5">
                              <Mail className="h-4 w-4 text-blue-400" />
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs text-zinc-500">
                                Customer Email
                              </p>
                              <a
                                href={`mailto:${request.userEmail}`}
                                className="mt-1 block break-all text-sm font-medium text-zinc-200 transition hover:text-blue-400"
                              >
                                {request.userEmail}
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-zinc-800 pt-5 sm:flex-row sm:items-center">
                        <div>
                          <p className="text-xs text-zinc-500">Service Price</p>
                          <p className="mt-1 text-2xl font-bold text-blue-400">
                            ৳{request.price?.toLocaleString("en-BD")}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <Button
                            onClick={() => handleCancleService(bookingId)}
                            variant="destructive"
                            className="border-zinc-700 bg-transparent text-zinc-300 hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400"
                          >
                            <X className="ml-2 h-4 w-4" />
                            Cancle Service
                          </Button>

                          {request.status == "pending" && (
                            <Button onClick={() => hangleAcceptButton(bookingId)} className="bg-blue-600 text-white hover:bg-blue-700">
                              <Check className="ml-2 h-4 w-4" />
                              Accept
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/40 px-5 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-800">
              <Inbox className="h-7 w-7 text-zinc-500" />
            </div>

            <h3 className="mt-5 text-lg font-semibold">No requests found</h3>

            <p className="mx-auto mt-2 max-w-sm text-sm text-zinc-500">
              {search || activeFilter !== "all"
                ? "Try changing your search or selected status filter."
                : "You don't have any booking requests yet. New customer requests will appear here."}
            </p>

            {(search || activeFilter !== "all") && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  setActiveFilter("all");
                }}
                className="mt-5 border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800 hover:text-white"
              >
                Clear Filters
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TechnicianRequests;
