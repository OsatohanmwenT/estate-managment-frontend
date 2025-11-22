"use client";

import {
  ChartBar,
  FileBadge,
  HomeIcon,
  Inbox,
  LayoutDashboard,
  Settings,
  User2Icon,
  UserCheck2,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";
import { cn } from "~/lib/utils";

const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Properties",
    url: "/properties",
    icon: HomeIcon,
  },
  {
    title: "Tenants",
    url: "/tenants",
    icon: UserCheck2,
  },
  {
    title: "Leases",
    url: "/leases",
    icon: FileBadge,
  },
  {
    title: "Invoices",
    url: "/invoices",
    icon: Inbox,
  },
];

const secondaryItems = [
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="font-sans *:bg-white">
      <SidebarHeader className="font-mono text-base font-medium border-b py-4 px-5">
        PropEstate
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  className={cn(
                    "text-base h-auto py-1.5 pl-3 rounded-xs",
                    pathname === item.url && "bg-neutral-200 transition-all"
                  )}
                  asChild
                >
                  <Link href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter>
        {secondaryItems.map((item) => (
          <SidebarMenuItem
            className={cn(pathname === item.url && "bg-neutral-200")}
            key={item.title}
          >
            <SidebarMenuButton
              className="text-base h-auto py-1.5 pl-3 rounded-xs"
              asChild
            >
              <Link href={item.url}>
                <item.icon />
                <span>{item.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarFooter>
    </Sidebar>
  );
}
