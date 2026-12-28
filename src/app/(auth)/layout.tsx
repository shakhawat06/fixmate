
import type { Metadata } from "next";
import {  Geist_Mono, Roboto } from "next/font/google";
import "./../globals.css";
import { Toaster } from "@/components/ui/toast";

const robotoRegular = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"]
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FixMate | Repair Service Marketplace",
  description: "Find trusted technicians with FixMate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${robotoRegular.variable} ${geistMono.variable} min-h-screen flex flex-col antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
