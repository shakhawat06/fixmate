"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Wrench,
  CalendarCheck,
  Layers,
  ListCheck,
  Settings,
  DollarSign,
  LayersPlus,
  StrokeWidth,
  LogOut,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

import Logo from "@/components/shared/Logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useSession } from "@/lib/auth-client";

const sidebarMenusByRole = {
  customer: [
    { id: 'dashboard', name: "Dashboard", url: "/dashboard/customer", icon: LayoutDashboard },
    { id: 'bookings', name: "Bookings",
      url: "/dashboard/customer/bookings",
      icon: CalendarCheck,
    },
    {
      id: 'payments', name: "Payments",
      url: "/dashboard/customer/payments",
      icon: DollarSign,
    },
  ],
  technician: [
    { id: 'dashboard', name: "Dashboard", url: "/dashboard/technician", icon: LayoutDashboard },
    {
      id: 'add-services', name: "Add Service",
      url: "/dashboard/technician/add-service",
      icon: LayersPlus,
    },
    {
      id: 'my-services', name: "My Service",
      url: "/dashboard/technician/my-services",
      icon: Layers,
    },
    {
      id: 'requests', name: "Requests",
      url: " /dashboard/technician/requests",
      icon: StrokeWidth,
    },
  ],
  admin: [
    { id: 'admin', name: "Dashboard", url: "/dashboard/admin", icon: LayoutDashboard },
    { id: 'users', name: "Users", url: "/dashboard/admin/users", icon: Users },
    {
      id: 'services', name: "Services",
      url: "/dashboard/admin/services",
      icon: Layers,
    },
    {
      id: 'bookings', name: "Bookings",
      url: "/dashboard/admin/bookings",
      icon: ListCheck,
    },
    {
      id: 'transactions', name: "Transactions",
      url: "/dashboard/admin/transactions",
      icon: DollarSign,
    },
  ],
};


const managementMenu = [
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {

  const {
      data: session,
    } = useSession();
  
    const role = session?.user.role || 'customer';
    console.log(role);
    
    // const role = user?.role

  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="h-16 justify-center border-b border-sidebar-border px-4">
        <div className="group-data-[collapsible=icon]:hidden">
          <Logo />
        </div>

        <div className="hidden group-data-[collapsible=icon]:flex justify-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white">
            <Wrench size={21} />
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenu>
                {sidebarMenusByRole[role].map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton render={<Link href={project.url} />}>
                      <project.icon />
                      <span>{project.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Administration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {managementMenu.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={pathname === item.url}
                    tooltip={item.title}
                    className="h-10 data-[active=true]:bg-orange-500 data-[active=true]:text-white"
                  >
                    <Link href={item.url} className="flex items-center gap-2">
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-lg p-2 group-data-[collapsible=icon]:justify-center">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-orange-500 font-semibold text-white">
              AD
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-semibold">{session?.user.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {session?.user.email}
            </p>
          </div>

          <Link
            href="/signin"
            aria-label="Logout"
            title="Logout"
            className="text-muted-foreground transition-colors hover:text-red-500 group-data-[collapsible=icon]:hidden"
          >
            <LogOut size={18} />
          </Link>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
