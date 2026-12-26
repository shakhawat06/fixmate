import Link from "next/link";
import { UserRound, Mail, Wrench, X,  CircleDollarSignIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

export default function CustomerBookings({ booking }: { booking: Booking }) {
  const bookingId =
    typeof booking._id === "string" ? booking._id : booking._id.$oid;

  const status = booking.status?.toLowerCase() || "pending";

  const statusStyle =
    status === "completed"
      ? "bg-green-500/10 text-green-400 border-green-500/20"
      : status === "cancelled"
        ? "bg-red-500/10 text-red-400 border-red-500/20"
        : status === "in progress"
          ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
          : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";

  return (
    <div className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 transition hover:border-blue-500/40">
      <div className="flex flex-col sm:flex-row">
        {/* Service Image */}
        <div className="relative h-52 shrink-0 overflow-hidden bg-zinc-800 sm:h-auto sm:w-64">
          <img
            src={booking.imgae}
            alt={booking.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <Badge className="absolute left-4 top-4 border-0 bg-black/70 text-white">
            <Wrench className="mr-1 h-3 w-3" />
            Repair Service
          </Badge>
        </div>

        {/* Booking Information */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Booking #{bookingId.slice(-6)}
              </p>

              <Badge className={`border ${statusStyle} capitalize`}>
                {status}
              </Badge>
            </div>

            {/* Title */}
            <h3 className="mt-4 text-xl font-bold text-white">
              {booking.title}
            </h3>

            {/* Customer and Technician */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-zinc-800 p-2">
                  <UserRound className="h-4 w-4 text-blue-400" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Customer</p>
                  <p className="mt-1 truncate text-sm font-medium text-zinc-200">
                    {booking.userName}
                  </p>
                  <p className="truncate text-xs text-zinc-500">
                    {booking.userEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-zinc-800 p-2">
                  <Mail className="h-4 w-4 text-blue-400" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Technician Email</p>
                  <p className="mt-1 break-all text-sm font-medium text-zinc-200">
                    {booking.technicianEmail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-zinc-800 pt-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs text-zinc-500">Booking Price</p>
              <p className="mt-1 text-2xl font-bold text-blue-400">
                ${booking.price}
              </p>
            </div>

            

            <div className="flex flex-wrap gap-2">
              {status === "pending" && (
                <Button
                  variant="outline"
                  className="border-red-500/30 bg-red-500/5 text-red-400 hover:bg-red-500/10 hover:text-red-300 flex items-center"
                >
                  <X />
                  Cancel Booking
                </Button>
              )}

              {status === "in progress" && (
                <Button
                  render={
                    <Link
                      href={`/dashboard/customer/bookings/payment/${bookingId}`}
                    />
                  }
                  className="border-green-500/30 bg-green-500/5 text-green-400 hover:bg-green-500/10 hover:text-green-300 flex items-center"
                >
                  <CircleDollarSignIcon />
                  Make Complete
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
