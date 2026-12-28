"use client";

import { useState } from "react";
import {
  ArrowRight,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  TriangleAlert,
  UserRound,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export type Booking = {
  _id: string | { $oid: string };
  serviceId: string;
  title: string;
  price: number;
  imgae?: string;
  image?: string;
  userName: string;
  userEmail: string;
  technicianEmail: string;
  status: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getId = (id: Booking["_id"]) => (typeof id === "string" ? id : id.$oid);

// Card details are collected by Stripe's hosted Checkout page — no card
// fields live here. This component only asks the server for a Checkout
// Session (priced from the booking server-side) and redirects to it.
export default function PaymentCheckout({
  booking,
  canceled = false,
}: {
  booking: Booking;
  canceled?: boolean;
}) {
  const bookingId = getId(booking._id);
  const imageUrl = booking.imgae || booking.image;
  const amount = Number(booking.price) || 0;

  const [apiError, setApiError] = useState("");
  const [redirecting, setRedirecting] = useState(false);

  const handlePay = async () => {
    setApiError("");
    setRedirecting(true);

    try {
      if (!API_URL) {
        throw new Error("API URL is not configured.");
      }

      const res = await fetch(`${API_URL}/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId }),
      });

      const result = await res.json().catch(() => null);

      if (!res.ok || !result?.url) {
        throw new Error(result?.message || "Could not start payment. Please try again.");
      }

      window.location.assign(result.url);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Something went wrong.");
      setRedirecting(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* Order summary */}
      <div className="space-y-4 lg:col-span-2">
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70">
          <div className="relative h-40 bg-zinc-800">
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- remote booking banner
              <img
                src={imageUrl}
                alt={booking.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Wrench className="h-10 w-10 text-zinc-600" />
              </div>
            )}

            <Badge className="absolute left-4 top-4 border-0 bg-black/70 text-white">
              <Wrench className="mr-1 h-3 w-3" />
              Repair Service
            </Badge>
          </div>

          <div className="p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Booking #{bookingId.slice(-6)}
            </p>

            <h2 className="mt-2 text-lg font-bold text-white">
              {booking.title}
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-zinc-800 p-2">
                  <UserRound className="h-4 w-4 text-blue-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Customer</p>
                  <p className="mt-0.5 truncate font-medium text-zinc-200">
                    {booking.userName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-zinc-800 p-2">
                  <Mail className="h-4 w-4 text-blue-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Technician</p>
                  <p className="mt-0.5 break-all text-zinc-200">
                    {booking.technicianEmail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500">Amount due</span>
            <Badge className="border border-yellow-500/20 bg-yellow-500/10 capitalize text-yellow-400">
              {booking.status}
            </Badge>
          </div>
          <p className="mt-2 text-3xl font-bold text-blue-400">
            ${amount.toLocaleString("en-US")}
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            Paying marks this booking as completed.
          </p>
        </div>
      </div>

      {/* Stripe checkout */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:p-6 lg:col-span-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Pay with Stripe</h2>
            <p className="mt-1 text-sm text-zinc-500">
              You&apos;ll be redirected to Stripe&apos;s secure checkout to
              pay by card.
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-green-400">
            <ShieldCheck className="h-4 w-4" />
            Secure
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {canceled && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-3 text-sm text-yellow-400"
            >
              <TriangleAlert className="size-4 shrink-0" />
              Payment was canceled on Stripe. Nothing was charged — you can
              try again whenever you&apos;re ready.
            </div>
          )}

          {apiError && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
            >
              {apiError}
            </div>
          )}

          <Button
            type="button"
            onClick={handlePay}
            disabled={redirecting}
            className="h-12 w-full bg-blue-600 text-base text-white hover:bg-blue-700 disabled:bg-blue-600/60"
          >
            {redirecting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Redirecting to Stripe...
              </>
            ) : (
              <>
                Pay ${amount.toLocaleString("en-US")} with Stripe
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-zinc-500">
            <Lock className="h-3.5 w-3.5" />
            Card details are entered on Stripe, never on this site. Test
            card: 4242 4242 4242 4242, any future date &amp; CVC.
          </p>
        </div>
      </div>
    </div>
  );
}
