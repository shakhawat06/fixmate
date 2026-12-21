"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Wrench, X } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import { cn } from "@/lib/utils"
import { UserMenu } from "@/components/layout/user-menu"

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
] as const

const authLinkClass = "inline-flex h-9 items-center justify-center rounded-lg px-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"

const signUpClass =
  "inline-flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#0a1f44] via-[#1e4d91] to-[#2f6bff] px-4 text-sm font-medium text-white shadow-md shadow-[#2f6bff]/25 transition hover:brightness-110"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { data: session, isPending } = useSession()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#1e3a8a]/40 bg-background/80 backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-white shadow-lg shadow-[#2f6bff]/30 ring-1 ring-[#6ea8ff]/40">
            <Wrench className="size-5" />
          </span>
          FixMate
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                    active && "bg-[#2f6bff]/10 text-[#6ea8ff]",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Desktop auth */}
        <div className="hidden items-center gap-2 md:flex">
          {isPending ? (
            <span
              aria-hidden
              className="size-9 animate-pulse rounded-full bg-muted"
            />
          ) : session ? (
            <UserMenu user={session.user} />
          ) : (
            <>
              <Link href="/signin" className={authLinkClass}>
                Sign in
              </Link>
              <Link href="/signup" className={signUpClass}>
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex size-9 items-center justify-center rounded-lg text-foreground transition hover:bg-muted md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background/95 px-4 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                      active && "bg-[#2f6bff]/10 text-[#6ea8ff]",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <div className="mt-3 border-t border-border pt-3">
            {isPending ? (
              <span
                aria-hidden
                className="block h-10 animate-pulse rounded-lg bg-muted"
              />
            ) : session ? (
              <UserMenu user={session.user} className="w-full" />
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/signin"
                  onClick={() => setOpen(false)}
                  className={cn(authLinkClass, "border border-input")}
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className={signUpClass}
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
