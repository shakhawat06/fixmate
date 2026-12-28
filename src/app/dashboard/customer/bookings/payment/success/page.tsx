"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type State =
  | { phase: "verifying" }
  | { phase: "paid"; paymentId: string; amount: number }
  | { phase: "error"; message: string };

// Stripe redirects here after payment (no webhook is used): we take the
// session_id from the URL and ask the server to verify it with Stripe,
// which records the payment and completes the booking.
export default function PaymentSuccessPage() {
  const [sessionId] = useState(() =>
    typeof window === "undefined"
      ? null
      : new URLSearchParams(window.location.search).get("session_id"),
  );
  const [state, setState] = useState<State>(() =>
    sessionId
      ? { phase: "verifying" }
      : { phase: "error", message: "No Stripe session found in this link." },
  );

  useEffect(() => {
    if (!sessionId) return;

    (async () => {
      try {
        if (!API_URL) throw new Error("API URL is not configured.");

        const res = await fetch(`${API_URL}/verify-payment`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        });
        const result = await res.json().catch(() => null);

        if (!res.ok || !result?.acknowledged) {
          throw new Error(
            result?.message || "Could not verify your payment.",
          );
        }

        setState({
          phase: "paid",
          paymentId: String(result.paymentId),
          amount: Number(result.amount) || 0,
        });
      } catch (err) {
        setState({
          phase: "error",
          message:
            err instanceof Error ? err.message : "Something went wrong.",
        });
      }
    })();
  }, [sessionId]);

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-center">
      {state.phase === "verifying" && (
        <>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/10">
            <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Verifying payment...</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
            Confirming your payment with Stripe. Please don&apos;t close this
            page.
          </p>
        </>
      )}

      {state.phase === "paid" && (
        <>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
            <CheckCircle2 className="h-8 w-8 text-green-400" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">Payment successful</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
            You paid{" "}
            <span className="font-semibold text-green-400">
              ${state.amount.toLocaleString("en-US")}
            </span>
            . Your booking is now completed.
          </p>
          <p className="mt-3 text-xs text-zinc-500">
            Transaction ID: {state.paymentId.slice(-6).toUpperCase()}
          </p>
        </>
      )}

      {state.phase === "error" && (
        <>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10">
            <XCircle className="h-8 w-8 text-red-400" />
          </div>
          <h2 className="mt-5 text-2xl font-bold">We couldn&apos;t verify that payment</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
            {state.message} If you were charged, keep your Stripe receipt —
            your booking may still complete, or contact support.
          </p>
        </>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button
          render={<Link href="/dashboard/customer/bookings" />}
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          View My Bookings
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        <Button
          render={<Link href="/" />}
          variant="outline"
          className="border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800 hover:text-white"
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}
