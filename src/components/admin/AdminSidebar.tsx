
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Wrench,
  CalendarCheck,
  ClipboardList,
  Star,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import Logo from "@/components/shared/Logo";

const menuItemsByRole = {
  customer: [
    { title: 'Dashboard', href: '/dashboard/customer' },
    { title: 'Bookings', href: '/dashboard/customer/bookings' },
    { title: 'Payments', href: '/dashboard/customer/payments' },
  ],
  technician: [
    { title: 'Dashboard', href: '/dashboard/technician' },
    { title: 'Add Service', href: '/dashboard/technician/add-service' },
    { title: 'My Service', href: '/dashboard/technician/my-service' },
    { title: 'Requests', href: '/dashboard/technician/requests' },
  ],
  admin: [
    { title: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
    { title: 'Users', href: '/dashboard/admin/users', icon: Users },
    { title: "Services", href: "/dashboard/admin/services", icon: ClipboardList },
    { title: "Bookings", href: "/dashboard/admin/bookings", icon: CalendarCheck },
    { title: "Transactions", href: "/dashboard/admin/transactions", icon: CalendarCheck },

  ],
}

interface AdminSidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({
  open = true,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-border px-6">
          <Logo />
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-7">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Main Menu
          </p>

          <nav className="space-y-1.5">
            {menuItemsByRole.map(({ title, href, icon: Icon }) => {
              const active =
                href === "/admin"
                  ? pathname === href
                  : pathname === href || pathname.startsWith(`${href}/`);

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    active
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon size={19} />
                  {title}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-5">
          <Link
            href="/admin/settings"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Settings size={19} />
            Settings
          </Link>

          <div className="my-4 border-t border-border" />

          <Link
            href="/signin"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-500/10"
          >
            <LogOut size={19} />
            Logout
          </Link>
        </div>
      </aside>
    </>
  );
}