"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  BadgeDollarSign,
  CheckCircle2,
  Clock3,
  ImageIcon,
  MapPin,
  PlusCircle,
  ShieldCheck,
  Store,
  TriangleAlert,
  UserRound,
  Wrench,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  SERVICE_CATEGORIES,
  SERVICE_MODES,
  type ServiceField,
} from "@/lib/service-options"

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background/60 px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#2f6bff] focus:ring-3 focus:ring-[#2f6bff]/25 disabled:cursor-not-allowed disabled:opacity-60"

const labelClass =
  "mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground"

type FormErrors = Partial<Record<ServiceField, string>>

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1 text-xs text-destructive">
      <TriangleAlert className="size-3.5 shrink-0" />
      {message}
    </p>
  )
}

function errorProps(field: ServiceField, errors: FormErrors) {
  const message = errors[field]
  return {
    "aria-invalid": Boolean(message),
    "aria-describedby": message ? `${field}-error` : undefined,
  }
}

function validate(formData: FormData): FormErrors {
  const value = (key: string) => String(formData.get(key) ?? "").trim()
  const errors: FormErrors = {}

  const title = value("title")
  const category = value("category")
  const description = value("description")
  const image = value("image")
  const rawBasePrice = value("basePrice")
  const estimatedDuration = value("estimatedDuration")
  const serviceMode = value("serviceMode")
  const serviceArea = value("serviceArea")

  if (!title) errors.title = "Title is required."
  else if (title.length < 5) errors.title = "Use at least 5 characters."
  else if (title.length > 120) errors.title = "Keep the title under 120 characters."

  if (!(SERVICE_CATEGORIES as readonly string[]).includes(category)) {
    errors.category = "Choose a category."
  }

  if (!description) errors.description = "Description is required."
  else if (description.length < 20) {
    errors.description = "Describe the service in at least 20 characters."
  } else if (description.length > 2000) {
    errors.description = "Keep the description under 2000 characters."
  }

  if (!image) {
    errors.image = "Banner image URL is required."
  } else {
    try {
      const url = new URL(image)
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.image = "Use an http(s) image URL."
      }
    } catch {
      errors.image = "Enter a valid image URL."
    }
  }

  const basePrice = Number(rawBasePrice)
  if (!rawBasePrice) errors.basePrice = "Starting price is required."
  else if (!Number.isFinite(basePrice) || basePrice <= 0) {
    errors.basePrice = "Enter a price greater than 0."
  }

  if (!estimatedDuration) {
    errors.estimatedDuration = "Estimated duration is required."
  } else if (estimatedDuration.length > 60) {
    errors.estimatedDuration = "Keep the duration under 60 characters."
  }

  if (!(SERVICE_MODES as readonly string[]).includes(serviceMode)) {
    errors.serviceMode = "Choose how you deliver the service."
  }

  if (!serviceArea) errors.serviceArea = "Service area is required."
  else if (serviceArea.length > 160) {
    errors.serviceArea = "Keep the service area under 160 characters."
  }

  return errors
}

export function AddServiceForm({
  technician,
  action,
}: {
  technician: { name: string; email: string }
  /** Optional save handler, e.g. a server action. */
  action?: (formData: FormData) => void | Promise<void>
}) {
  const [errors, setErrors] = useState<FormErrors>({})
  const [validated, setValidated] = useState(false)
  const [imageUrl, setImageUrl] = useState("")
  const [imageFailed, setImageFailed] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // When an action is supplied, let the browser submit the form normally.
    if (action) return

    event.preventDefault()
    const nextErrors = validate(new FormData(event.currentTarget))
    setErrors(nextErrors)
    setValidated(Object.keys(nextErrors).length === 0)
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Technician
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Add a new service
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            List what you repair, how much it starts from and where you work.
            New services go live after an admin approves them.
          </p>
        </div>
        <Link
          href="/dashboard/technician"
          className="inline-flex h-9 w-fit items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>
      </header>

      <form
        action={action}
        onSubmit={handleSubmit}
        onChange={() => setValidated(false)}
        noValidate
        className="rounded-2xl border border-[#1e3a8a]/60 bg-card/60 p-5 shadow-xl shadow-black/10 sm:p-6"
      >
        {validated && (
          <p
            role="status"
            className="mb-6 flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-sm text-emerald-400"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
            Looks good! All required details are filled in.
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Title */}
          <div className="sm:col-span-2">
            <label htmlFor="title" className={labelClass}>
              <Wrench className="size-3.5 text-muted-foreground" />
              Service title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              maxLength={120}
              placeholder='e.g. "iPhone Screen Replacement"'
              className={inputClass}
              {...errorProps("title", errors)}
            />
            <FieldError id="title-error" message={errors.title} />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className={labelClass}>
              <Store className="size-3.5 text-muted-foreground" />
              Category
            </label>
            <select
              id="category"
              name="category"
              required
              defaultValue=""
              className={cn(inputClass, "appearance-none")}
              {...errorProps("category", errors)}
            >
              <option value="" disabled>
                Select a category
              </option>
              {SERVICE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <FieldError id="category-error" message={errors.category} />
          </div>

          {/* Base price */}
          <div>
            <label htmlFor="basePrice" className={labelClass}>
              <BadgeDollarSign className="size-3.5 text-muted-foreground" />
              Starting price (USD)
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground">
                $
              </span>
              <input
                id="basePrice"
                name="basePrice"
                type="number"
                inputMode="decimal"
                min="1"
                step="0.01"
                required
                placeholder="49.99"
                className={cn(inputClass, "pl-7")}
                {...errorProps("basePrice", errors)}
              />
            </div>
            <FieldError id="basePrice-error" message={errors.basePrice} />
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="estimatedDuration" className={labelClass}>
              <Clock3 className="size-3.5 text-muted-foreground" />
              Estimated duration
            </label>
            <input
              id="estimatedDuration"
              name="estimatedDuration"
              type="text"
              required
              maxLength={60}
              placeholder='e.g. "2-3 hours" or "1 day"'
              className={inputClass}
              {...errorProps("estimatedDuration", errors)}
            />
            <FieldError
              id="estimatedDuration-error"
              message={errors.estimatedDuration}
            />
          </div>

          {/* Mode */}
          <div>
            <label htmlFor="serviceMode" className={labelClass}>
              <MapPin className="size-3.5 text-muted-foreground" />
              Service mode
            </label>
            <select
              id="serviceMode"
              name="serviceMode"
              required
              defaultValue=""
              className={cn(inputClass, "appearance-none")}
              {...errorProps("serviceMode", errors)}
            >
              <option value="" disabled>
                Select a mode
              </option>
              {SERVICE_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
            <FieldError id="serviceMode-error" message={errors.serviceMode} />
          </div>

          {/* Area */}
          <div className="sm:col-span-2">
            <label htmlFor="serviceArea" className={labelClass}>
              <MapPin className="size-3.5 text-muted-foreground" />
              Service area
            </label>
            <input
              id="serviceArea"
              name="serviceArea"
              type="text"
              required
              maxLength={160}
              placeholder='e.g. "Dhanmondi, Dhaka"'
              className={inputClass}
              {...errorProps("serviceArea", errors)}
            />
            <FieldError id="serviceArea-error" message={errors.serviceArea} />
          </div>

          {/* Image */}
          <div className="sm:col-span-2">
            <label htmlFor="image" className={labelClass}>
              <ImageIcon className="size-3.5 text-muted-foreground" />
              Service banner URL
            </label>
            <input
              id="image"
              name="image"
              type="url"
              required
              placeholder="https://i.ibb.co/…/banner.jpg"
              value={imageUrl}
              onChange={(event) => {
                setImageUrl(event.target.value)
                setImageFailed(false)
              }}
              className={inputClass}
              {...errorProps("image", errors)}
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Upload the banner to ImgBB and paste the direct image link here.
            </p>
            <FieldError id="image-error" message={errors.image} />

            {imageUrl && !imageFailed && (
              <div className="mt-3 overflow-hidden rounded-xl border border-border bg-muted/30">
                {/* eslint-disable-next-line @next/next/no-img-element -- user-provided remote URL */}
                <img
                  src={imageUrl}
                  alt="Service banner preview"
                  className="h-40 w-full object-cover"
                  onError={() => setImageFailed(true)}
                />
              </div>
            )}
            {imageUrl && imageFailed && (
              <p className="mt-2 text-xs text-muted-foreground">
                Preview unavailable for this URL.
              </p>
            )}
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <label htmlFor="description" className={labelClass}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={5}
              maxLength={2000}
              placeholder="What does the service include? Parts, warranty, diagnostics…"
              className={cn(inputClass, "h-auto resize-y py-2.5 leading-6")}
              {...errorProps("description", errors)}
            />
            <FieldError id="description-error" message={errors.description} />
          </div>
        </div>

        {/* Owner */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-border bg-background/40 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white ring-1 ring-[#6ea8ff]/40">
              <UserRound className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{technician.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {technician.email}
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Attached automatically as the service owner.
          </p>
        </div>

        {/* Availability */}
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-background/40 p-4 transition hover:bg-muted/30">
          <input
            type="checkbox"
            name="isAvailable"
            defaultChecked
            className="mt-0.5 size-4 accent-[#2f6bff]"
          />
          <span>
            <span className="block text-sm font-medium">
              Available for booking
            </span>
            <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
              You can turn this off later. Unavailable services stay in your
              list but can&apos;t be booked.
            </span>
          </span>
        </label>

        <p className="mt-4 flex items-start gap-2 rounded-xl border border-[#2f6bff]/25 bg-[#2f6bff]/10 px-4 py-3 text-xs leading-5 text-[#9cc2ff]">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" />
          New services start as <strong>pending</strong> and become visible to
          customers once an admin approves them.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:justify-end">
          <Link
            href="/dashboard/technician"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            Cancel
          </Link>
          <Button
            type="submit"
            size="lg"
            className="h-10 gap-2 bg-gradient-to-r from-[#0a1f44] via-[#1e4d91] to-[#2f6bff] px-5 text-white shadow-lg shadow-[#2f6bff]/25 transition hover:brightness-110"
          >
            <PlusCircle className="size-4" />
            Submit service
          </Button>
        </div>
      </form>
    </div>
  )
}
