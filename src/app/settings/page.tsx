import type { Metadata } from "next"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { Navbar } from "@/components/layout/navbar"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Settings | FixMate",
}

export default async function SettingsPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/signin")

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Settings
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Account settings
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
            Signed in as {session.user.email}. Profile, password and
            notification settings will live here.
          </p>
        </section>
      </main>
    </>
  )
}
