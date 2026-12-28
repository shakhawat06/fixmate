"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu } from "@base-ui/react/menu";
import {
  ChevronDown,
  LayoutDashboard,
  Loader2,
  LogOut,
  Settings,
} from "lucide-react";

import { signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type SessionUser = {
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
};

const ROLE_LABELS: Record<string, string> = {
  customer: "Customer",
  technician: "Technician",
  admin: "Admin",
};

const itemClass =
  "flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm text-foreground outline-none select-none data-highlighted:bg-muted data-highlighted:text-foreground";

const destructiveItemClass =
  "flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm text-destructive outline-none select-none data-highlighted:bg-destructive/10 data-highlighted:text-destructive data-disabled:pointer-events-none data-disabled:opacity-60";

const avatarClass =
  "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#2f6bff] to-[#0a1f44] text-sm font-semibold text-white ring-1 ring-[#6ea8ff]/40";

export function UserMenu({
  user,
  className,
}: {
  user: SessionUser;
  className?: string;
}) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const initial = user.name?.charAt(0).toUpperCase() || "?";
  const roleLabel = user.role
    ? (ROLE_LABELS[user.role] ?? user.role)
    : "Member";

  const dashboardLink =
    user.role === "admin"
      ? "/dashboard/admin"
      : user.role === "customer"
        ? "/dashboard/customer"
        : "/dashboard/technician";

  async function handleSignOut() {
    setSigningOut(true);
    const { error } = await signOut();

    if (error) {
      setSigningOut(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label="Account menu"
        className={cn(
          "group flex items-center gap-2 rounded-full border border-[#1e3a8a]/60 bg-card/60 py-1 pr-2.5 pl-1 text-sm transition hover:bg-muted data-popup-open:bg-muted",
          className,
        )}
      >
        <span className={avatarClass}>
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element -- remote avatar URL
            <img src={user.image} alt="" className="size-full object-cover" />
          ) : (
            initial
          )}
        </span>
        <span className="max-w-40 truncate font-medium">{user.name}</span>
        <ChevronDown className="size-4 text-muted-foreground transition group-data-popup-open:rotate-180" />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner sideOffset={8} align="end" className="z-[60]">
          <Menu.Popup className="min-w-64 rounded-xl border border-[#1e3a8a]/60 bg-card p-1.5 shadow-2xl shadow-black/40 outline-none">
            <div className="flex items-center gap-3 px-2 py-2.5">
              <span className={cn(avatarClass, "size-10 text-base")}>
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- remote avatar URL
                  <img
                    src={user.image}
                    alt=""
                    className="size-full object-cover"
                  />
                ) : (
                  initial
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{user.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
                <p className="mt-1 inline-flex rounded-full bg-[#2f6bff]/15 px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#6ea8ff] uppercase ring-1 ring-[#2f6bff]/30">
                  {roleLabel}
                </p>
              </div>
            </div>

            <Menu.Separator className="my-1 h-px bg-border" />

            <Menu.Item
              render={<Link href={dashboardLink} />}
              className={itemClass}
            >
              <LayoutDashboard className="size-4 text-muted-foreground" />
              Dashboard
            </Menu.Item>
            <Menu.Item render={<Link href="/dashboard/settings" />} className={itemClass}>
              <Settings className="size-4 text-muted-foreground" />
              Settings
            </Menu.Item>

            <Menu.Separator className="my-1 h-px bg-border" />

            <Menu.Item
              onClick={handleSignOut}
              disabled={signingOut}
              className={destructiveItemClass}
            >
              {signingOut ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <LogOut className="size-4" />
              )}
              {signingOut ? "Signing out…" : "Log out"}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
