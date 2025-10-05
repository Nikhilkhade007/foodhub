"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/common/logo";
import {
  LayoutDashboard,
  UtensilsCrossed,
  ListOrdered,
  Armchair,
  LogOut,
} from "lucide-react";
import Link from "next/link";

const menuItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/admin/orders", label: "Orders", icon: ListOrdered },
  { href: "/admin/tables", label: "Tables", icon: Armchair },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const router = useRouter();

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <>
      <SidebarHeader className="border-b">
        <Logo inAdmin={true} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map(({ href, label, icon: Icon }) => (
            <SidebarMenuItem key={href}>
              <SidebarMenuButton
                asChild
                isActive={
                  pathname.startsWith(href) &&
                  (href !== "/admin" || pathname === "/admin")
                }
                tooltip={label}
              >
                <Link href={href}>
                  <Icon />
                  <span>{label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
