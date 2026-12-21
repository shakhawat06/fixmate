import type { Metadata } from "next"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { Navbar } from "@/components/layout/navbar"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Dashboard | FixMate",
}

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/signin")

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Welcome back, {session.user.name}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            This is where your bookings, jobs and activity will live. We&apos;re
            still building it out.
          </p>
        </section>
      </main>
    </>
  )
}
