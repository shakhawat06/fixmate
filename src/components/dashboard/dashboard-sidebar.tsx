"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BriefcaseBusiness,
  CalendarDays,
  CreditCard,
  HelpCircle,
  Home,
  Inbox,
  LayoutDashboard,
  ListChecks,
  PlusCircle,
  Receipt,
  Settings,
  ShieldCheck,
  UserRound,
  Users,
  Wrench,
} from "lucide-react"

import { cn } from "@/lib/utils"

type RoleKey = "customer" | "technician" | "admin"

type DashboardLink = {
  href: string
  label: string
  icon: typeof UserRound
}

type RoleMenu = {
  label: string
  icon: typeof UserRound
  links: DashboardLink[]
}

const ROLE_MENUS: Record<RoleKey, RoleMenu> = {
  customer: {
    label: "Customer",
    icon: UserRound,
    links: [
      {
        href: "/dashboard/customer",
        label: "Overview",
        icon: LayoutDashboard,
      },
      {
        href: "/dashboard/customer/bookings",
        label: "My bookings",
        icon: CalendarDays,
      },
      {
        href: "/dashboard/customer/payments",
        label: "Payments",
        icon: CreditCard,
      },
    ],
  },
  technician: {
    label: "Technician",
    icon: Wrench,
    links: [
      {
        href: "/dashboard/technician",
        label: "Overview",
        icon: LayoutDashboard,
      },
      {
        href: "/dashboard/technician/add-service",
        label: "Add service",
        icon: PlusCircle,
      },
      {
        href: "/dashboard/technician/my-services",
        label: "My services",
        icon: ListChecks,
      },
      {
        href: "/dashboard/technician/requests",
        label: "Requests",
        icon: Inbox,
      },
      {
        href: "/dashboard/technician/in-progress",
        label: "In Progress",
        icon: BriefcaseBusiness,
      },
    ],
  },
  admin: {
    label: "Admin",
    icon: ShieldCheck,
    links: [
      {
        href: "/dashboard/admin",
        label: "Overview",
        icon: LayoutDashboard,
      },
      {
        href: "/dashboard/admin/users",
        label: "Users",
        icon: Users,
      },
      {
        href: "/dashboard/admin/services",
        label: "Services",
        icon: Wrench,
      },
      {
        href: "/dashboard/admin/bookings",
        label: "Bookings",
        icon: CalendarDays,
      },
      {
        href: "/dashboard/admin/transactions",
        label: "Transactions",
        icon: Receipt,
      },
    ],
  },
}

const ACCOUNT_LINKS: DashboardLink[] = [
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
  { href: "/", label: "Back to site", icon: Home },
]

export type DashboardUser = {
  name: string
  email: string
  image?: string | null
  role?: string | null
}

const avatarClass =
  "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-sm font-semibold text-white ring-1 ring-[#6ea8ff]/40"

function isRoleKey(role: string | null | undefined): role is RoleKey {
  return role === "customer" || role === "technician" || role === "admin"
}

export function DashboardSidebar({ user }: { user: DashboardUser }) {
  const pathname = usePathname()

  const initial = user.name?.charAt(0).toUpperCase() || "?"
  const roleKey: RoleKey = isRoleKey(user.role) ? user.role : "customer"
  const menu = ROLE_MENUS[roleKey]
  const RoleIcon = menu.icon
  const [rootLink] = menu.links

  function isActive(href: string) {
    // The overview route only matches exactly, otherwise it would stay
    // highlighted on every child route.
    if (href === rootLink.href) return pathname === href
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <div className="space-y-4 lg:sticky lg:top-24">
      {/* Profile */}
      <div className="hidden items-center gap-3 rounded-xl border border-[#1e3a8a]/60 bg-card/60 p-3 lg:flex">
        <span className={avatarClass}>
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element -- remote avatar URL
            <img src={user.image} alt="" className="size-full object-cover" />
          ) : (
            initial
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#2f6bff]/15 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#6ea8ff] uppercase ring-1 ring-[#2f6bff]/30">
            <RoleIcon className="size-3" />
            {menu.label}
          </p>
        </div>
      </div>

      {/* Role navigation */}
      <nav aria-label={`${menu.label} dashboard`}>
        <ul className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {menu.links.map(({ href, label, icon: Icon }) => {
            const active = isActive(href)
            return (
              <li key={href} className="shrink-0 lg:shrink">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition hover:bg-muted hover:text-foreground",
                    active && "bg-[#2f6bff]/10 text-[#6ea8ff]",
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Account */}
      <nav
        aria-label="Account"
        className="border-t border-border pt-3 lg:border-t-0 lg:pt-0"
      >
        <ul className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {ACCOUNT_LINKS.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname === href
            return (
              <li key={href} className="shrink-0 lg:shrink">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition hover:bg-muted hover:text-foreground",
                    active && "bg-[#2f6bff]/10 text-[#6ea8ff]",
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Help */}
      <div className="hidden rounded-xl border border-border bg-card/40 p-4 lg:block">
        <p className="flex items-center gap-2 text-sm font-medium">
          <HelpCircle className="size-4 text-[#6ea8ff]" />
          Need a hand?
        </p>
        <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
          Questions about a booking? Our support team is here to help.
        </p>
        <Link
          href="/about"
          className="mt-3 inline-flex text-xs font-medium text-[#6ea8ff] transition hover:text-foreground"
        >
          Contact support →
        </Link>
      </div>
    </div>
  )
}
