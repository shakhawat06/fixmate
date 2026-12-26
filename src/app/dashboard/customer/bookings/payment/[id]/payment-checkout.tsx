"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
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

type CardField = "cardName" | "cardNumber" | "expiry" | "cvc";

type FieldErrors = Partial<Record<CardField, string>>;

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const inputClass =
  "h-11 w-full rounded-lg border border-zinc-700 bg-zinc-950/60 px-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/25 disabled:cursor-not-allowed disabled:opacity-60";

const labelClass =
  "mb-1.5 flex items-center gap-1.5 text-sm font-medium text-zinc-300";

const getId = (id: Booking["_id"]) => (typeof id === "string" ? id : id.$oid);

const onlyDigits = (value: string) => value.replace(/\D/g, "");

const formatCardNumber = (value: string) =>
  onlyDigits(value)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();

const formatExpiry = (value: string) => {
  const digits = onlyDigits(value).slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

function validate(fields: Record<CardField, string>): FieldErrors {
  const errors: FieldErrors = {};

  const name = fields.cardName.trim();
  if (!name) errors.cardName = "Cardholder name is required.";
  else if (name.length < 3) errors.cardName = "Enter the full name on the card.";

  if (onlyDigits(fields.cardNumber).length !== 16) {
    errors.cardNumber = "Enter a 16-digit card number.";
  }

  const [monthPart, yearPart] = fields.expiry.split("/");
  const month = Number(monthPart);
  const year = Number(yearPart);

  if (
    !monthPart ||
    !yearPart ||
    monthPart.length !== 2 ||
    yearPart.length !== 2 ||
    Number.isNaN(month) ||
    Number.isNaN(year)
  ) {
    errors.expiry = "Use the MM/YY format.";
  } else if (month < 1 || month > 12) {
    errors.expiry = "Month must be between 01 and 12.";
  } else {
    const now = new Date();
    // The card is valid through the last day of the printed month.
    const expiryEnd = new Date(2000 + year, month, 0, 23, 59, 59);
    if (expiryEnd < now) errors.expiry = "This card has expired.";
  }

  if (onlyDigits(fields.cvc).length !== 3) {
    errors.cvc = "Enter the 3-digit CVC.";
  }

  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1 text-xs text-red-400">
      <TriangleAlert className="size-3.5 shrink-0" />
      {message}
    </p>
  );
}

function errorProps(field: CardField, errors: FieldErrors) {
  const message = errors[field];
  return {
    "aria-invalid": Boolean(message),
    "aria-describedby": message ? `${field}-error` : undefined,
  };
}

export default function PaymentCheckout({ booking }: { booking: Booking }) {
  const bookingId = getId(booking._id);
  const imageUrl = booking.imgae || booking.image;
  const amount = Number(booking.price) || 0;

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [apiError, setApiError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState<{ paymentId: string; amount: number } | null>(
    null,
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fields = { cardName, cardNumber, expiry, cvc };
    const validationErrors = validate(fields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setApiError("");
    setProcessing(true);

    try {
      if (!API_URL) {
        throw new Error("API URL is not configured.");
      }

      // Simulate the payment gateway confirming the charge.
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const res = await fetch(`${API_URL}/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId,
          amount,
          method: "card",
          cardLast4: onlyDigits(cardNumber).slice(-4),
        }),
      });

      const result = await res.json().catch(() => null);

      if (!res.ok || !result?.acknowledged) {
        throw new Error(result?.message || "Payment failed. Please try again.");
      }

      setPaid({ paymentId: result.paymentId, amount: result.amount });
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setProcessing(false);
    }
  };

  if (paid) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
          <CheckCircle2 className="h-8 w-8 text-green-400" />
        </div>

        <h2 className="mt-5 text-2xl font-bold">Payment successful</h2>

        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
          You paid{" "}
          <span className="font-semibold text-green-400">
            ${paid.amount.toLocaleString("en-US")}
          </span>{" "}
          for &quot;{booking.title}&quot;. Your booking is now completed.
        </p>

        <p className="mt-3 text-xs text-zinc-500">
          Transaction ID: {paid.paymentId.slice(-6).toUpperCase()}
        </p>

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

      {/* Payment form */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 sm:p-6 lg:col-span-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Payment details</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Enter your card information to pay.
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-green-400">
            <ShieldCheck className="h-4 w-4" />
            Secure
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label htmlFor="cardName" className={labelClass}>
              <UserRound className="size-4 text-zinc-500" />
              Name on card
            </label>
            <input
              id="cardName"
              type="text"
              autoComplete="cc-name"
              placeholder="John Doe"
              value={cardName}
              onChange={(event) => setCardName(event.target.value)}
              className={inputClass}
              {...errorProps("cardName", errors)}
            />
            <FieldError id="cardName-error" message={errors.cardName} />
          </div>

          <div>
            <label htmlFor="cardNumber" className={labelClass}>
              <CreditCard className="size-4 text-zinc-500" />
              Card number
            </label>
            <input
              id="cardNumber"
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(event) => setCardNumber(formatCardNumber(event.target.value))}
              className={inputClass}
              {...errorProps("cardNumber", errors)}
            />
            <FieldError id="cardNumber-error" message={errors.cardNumber} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="expiry" className={labelClass}>
                Expiry (MM/YY)
              </label>
              <input
                id="expiry"
                type="text"
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="MM/YY"
                value={expiry}
                onChange={(event) => setExpiry(formatExpiry(event.target.value))}
                className={inputClass}
                {...errorProps("expiry", errors)}
              />
              <FieldError id="expiry-error" message={errors.expiry} />
            </div>

            <div>
              <label htmlFor="cvc" className={labelClass}>
                CVC
              </label>
              <input
                id="cvc"
                type="text"
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="123"
                value={cvc}
                onChange={(event) =>
                  setCvc(onlyDigits(event.target.value).slice(0, 3))
                }
                className={inputClass}
                {...errorProps("cvc", errors)}
              />
              <FieldError id="cvc-error" message={errors.cvc} />
            </div>
          </div>

          {apiError && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
            >
              {apiError}
            </div>
          )}

          <Button
            type="submit"
            disabled={processing}
            className="h-12 w-full bg-blue-600 text-base text-white hover:bg-blue-700 disabled:bg-blue-600/60"
          >
            {processing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing payment...
              </>
            ) : (
              <>
                Pay ${amount.toLocaleString("en-US")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-zinc-500">
            <Lock className="h-3.5 w-3.5" />
            Demo checkout — any 16-digit test card works. No real money is
            charged.
          </p>
        </form>
      </div>
    </div>
  );
}
