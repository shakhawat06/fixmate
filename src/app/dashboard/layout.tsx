import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { auth } from "@/lib/auth";
import "@/app/globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import SignOut from "@/components/layout/SignOut";
import { Toaster } from "@/components/ui/toast";


export const metadata: Metadata = {
  title: "Dashboard | FixMate",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default async function DashboardLayout({ children }: LayoutProps<"/">) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/signin");

  const firstName = session.user.name?.split(" ")[0] || "there";

  return (
    <>
      <html lang="en" className="dark">
        <body
          className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col antialiased`}
        >
          <div className="flex-1 pt-16">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:gap-8 lg:px-8">
              <aside className="lg:w-64 lg:shrink-0">
                <DashboardSidebar user={session.user} />
              </aside>

              <main className="min-w-0 flex-1">
                <header className="mb-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                      Dashboard
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                      Welcome back, {firstName}
                    </h1>
                  </div>
                  
                  <SignOut />
                </header>

                {children}
                <Toaster />
              </main>
            </div>
          </div>
        </body>
      </html>
    </>
  );
}
