import type { Metadata } from "next";
import "../globals.css";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "My App",
  description: "My Next.js Application",
};


import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { Separator } from "@/components/ui/separator";

import { Bell, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import AdminSidebar from "@/components/admin/AdminSidebar";
import { ThemeProvider } from "@/components/theme-provider";
import BreadcrumbComponent from "@/components/admin/BreadcrumbComponent";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${roboto.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SidebarProvider>
            <AdminSidebar />

            <SidebarInset className="min-w-0 bg-background">
              <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur-xl sm:px-6">
                <SidebarTrigger className="-ml-1" />

                <Separator orientation="vertical" className="h-5" />

                <BreadcrumbComponent />

                <div className="ml-auto flex items-center gap-2 sm:gap-4">
                  <div className="relative hidden w-52 md:block lg:w-64">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder="Search..." className="h-9 pl-9" />
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative"
                    aria-label="Notifications"
                  >
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-500" />
                  </Button>

                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-orange-500 font-semibold text-white">
                      AD
                    </AvatarFallback>
                  </Avatar>
                </div>
              </header>

              <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
            </SidebarInset>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
