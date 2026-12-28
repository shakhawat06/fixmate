"use client"

import { Suspense, useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  TriangleAlert,
  Wrench,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { signIn } from "@/lib/auth-client"

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-background/60 px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#2f6bff] focus:ring-3 focus:ring-[#2f6bff]/25 disabled:cursor-not-allowed disabled:opacity-60"

const labelClass = "mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground"

function SigninForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchParam = useSearchParams()
  const redirectTo = searchParam.get('redirectTo') ?? '/'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "")
    const password = String(formData.get("password") ?? "")
    const rememberMe = formData.get("remember") === "on"

    setSubmitting(true)
    const { error } = await signIn.email({ email, password, rememberMe })
    setSubmitting(false)

    if (error) {
      setError(error.message ?? "Invalid email or password.")
      return
    }

    router.push(redirectTo)
    router.refresh()
  }

  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-background p-4 sm:p-6">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,#2f6bff,transparent_55%)] opacity-20"
      />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#1e3a8a]/60 bg-card shadow-2xl md:grid-cols-[2fr_3fr]">
        {/* Brand panel */}
        <aside className="hidden flex-col justify-between gap-10 bg-linear-to-br from-[#0a2148] via-[#061530] to-card p-8 md:flex">
          <div className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="flex size-9 items-center justify-center rounded-lg bg-linear-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/30 ring-1 ring-[#6ea8ff]/40">
              <Wrench className="size-5" />
            </span>
            FixMate
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight">
              Welcome back to your{" "}
              <span className="bg-linear-to-r from-[#6ea8ff] via-[#2f6bff] to-[#a5c8ff] bg-clip-text text-transparent">
                fix-it hub.
              </span>
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              Sign in to book repairs, chat with your technician and keep track of every job.
            </p>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {["Pick up where you left off", "Message your pro", "Manage your bookings"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="flex size-5 items-center justify-center rounded-full bg-[#2f6bff]/15 text-[#6ea8ff] ring-1 ring-[#2f6bff]/30">
                      <Check className="size-3" />
                    </span>
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} FixMate</p>
        </aside>

        {/* Form panel */}
        <section className="p-6 sm:p-8">
          <header className="mb-6 space-y-1">
            <div className="mb-4 flex items-center gap-2 text-base font-semibold md:hidden">
              <span className="flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-[#2f6bff] to-[#0a1f44] text-white ring-1 ring-[#6ea8ff]/40">
                <Wrench className="size-4" />
              </span>
              FixMate
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Welcome{" "}
              <span className="bg-linear-to-r from-[#6ea8ff] to-[#2f6bff] bg-clip-text text-transparent">
                back
              </span>
            </h2>
            <p className="text-sm text-muted-foreground">
              Sign in with your email and password to continue.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                <Mail className="size-3.5 text-muted-foreground" /> Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jane@example.com"
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className={labelClass}>
                  <Lock className="size-3.5 text-muted-foreground" /> Password
                </label>
                <Link
                  href="/forgot-password"
                  className="mb-1.5 text-xs font-medium text-[#6ea8ff] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-muted-foreground">
              <input
                type="checkbox"
                name="remember"
                className="size-4 rounded border-input accent-[#2f6bff]"
              />
              Remember me on this device
            </label>

            {error && (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                {error}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="h-11 w-full bg-linear-to-r from-[#0a1f44] via-[#1e4d91] to-[#2f6bff] text-sm text-white shadow-lg shadow-[#2f6bff]/25 transition hover:brightness-110"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Signing in…
                </>
              ) : (
                <>
                  Sign in <ArrowRight className="size-4" />
                </>
              )}
            </Button>

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              <span className="flex items-center gap-1">
                <ShieldCheck className="size-3.5" /> Secure sign in
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-medium text-[#6ea8ff] hover:underline">
                Sign up
              </Link>
            </p>
          </form>
        </section>
      </div>
    </div>
  )
}

export default function SigninPage() {
  return (
    <Suspense>
      <SigninForm />
    </Suspense>
  )
}
