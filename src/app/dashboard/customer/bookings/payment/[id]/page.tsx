import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  LayoutDashboard,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import PaymentCheckout, { type Booking } from "./payment-checkout";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const BackLink = () => (
  <Button
    render={<Link href="/dashboard/customer/bookings" />}
    variant="ghost"
    size="sm"
    className="text-zinc-400 hover:bg-zinc-800 hover:text-white"
  >
    <ArrowLeft className="mr-2 h-4 w-4" />
    Back to My Bookings
  </Button>
);

const PaymentPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ canceled?: string | string[] | undefined }>;
}) => {
  const { id } = await params;
  const { canceled } = await searchParams;

  const res = await fetch(`${API_URL}/request/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404 || res.status === 400) notFound();
  if (!res.ok) throw new Error("Failed to load booking details");

  const booking: Booking = await res.json();

  const header = (
    <div>
      <div className="mb-2 flex items-center gap-2 text-sm text-zinc-500">
        <LayoutDashboard className="h-4 w-4" />
        <span>Customer</span>
        <span>/</span>
        <Link
          href="/dashboard/customer/bookings"
          className="transition hover:text-zinc-300"
        >
          Bookings
        </Link>
        <span>/</span>
        <span className="text-zinc-300">Payment</span>
      </div>

      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Complete Payment
      </h1>
      <p className="mt-1 text-sm text-zinc-500">
        Pay the service price to mark this booking as completed.
      </p>

      <div className="mt-4">
        <BackLink />
      </div>
    </div>
  );

  if (booking.status === "completed") {
    return (
      <div className="space-y-6">
        {header}

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
            <CheckCircle2 className="h-8 w-8 text-green-400" />
          </div>
          <h2 className="mt-5 text-xl font-bold">Already paid</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
            This booking has already been paid for and completed. Nothing else
            is due.
          </p>
          <Button
            render={<Link href="/dashboard/customer/bookings" />}
            className="mt-6 bg-blue-600 text-white hover:bg-blue-700"
          >
            View My Bookings
            <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
          </Button>
        </div>
      </div>
    );
  }

  if (booking.status === "cancelled") {
    return (
      <div className="space-y-6">
        {header}

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
            <XCircle className="h-8 w-8 text-red-400" />
          </div>
          <h2 className="mt-5 text-xl font-bold">Booking cancelled</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
            This booking was cancelled, so there&apos;s nothing to pay. Request
            the service again if you still need it.
          </p>
          <Button
            render={<Link href="/services" />}
            className="mt-6 bg-blue-600 text-white hover:bg-blue-700"
          >
            Browse Services
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {header}
      <PaymentCheckout booking={booking} canceled={canceled === "1"} />
    </div>
  );
};

export default PaymentPage;
