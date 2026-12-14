"use client";

import { useState } from "react";
import { Menu, Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { ThemeProvider } from "@/components/theme-provider";
import "../globals.css";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${roboto.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-background">
            <AdminSidebar
              open={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />

            <div className="min-h-screen lg:pl-64">
              <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="rounded-lg p-2 hover:bg-muted lg:hidden"
                    aria-label="Open sidebar"
                  >
                    <Menu size={22} />
                  </button>

                  <div className="relative hidden w-64 sm:block">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Search anything..." className="pl-9" />
                  </div>

                  <h1 className="text-lg font-bold sm:hidden">Admin Panel</h1>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    className="relative rounded-xl border border-border p-2.5 text-muted-foreground hover:bg-muted"
                    aria-label="Notifications"
                  >
                    <Bell size={19} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500" />
                  </button>

                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-orange-500 font-bold text-white">
                        AD
                      </AvatarFallback>
                    </Avatar>

                    <div className="hidden sm:block">
                      <p className="text-sm font-semibold">Admin User</p>
                      <p className="text-xs text-muted-foreground">
                        Administrator
                      </p>
                    </div>
                  </div>
                </div>
              </header>

              <main className="p-4 sm:p-6 lg:p-8">{children}</main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
