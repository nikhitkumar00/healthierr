import { Home, PlusCircle, List, UserPlus, Users, Download, Upload, HeartPulse } from "lucide-react";
import { NavLink, useLocation } from "react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarFooter,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import UserInfo from "../UserInfo";

export function AppSidebar() {
  const location = useLocation();
  const sidebar = useSidebar();
  const navData = [
    {
      title: "Measurements",
      items: [
        { title: "Dashboard", url: "/", icon: Home },
        { title: "View Measurements", url: "/log", icon: List },
        { title: "Add Measurements", url: "/add", icon: PlusCircle },
      ],
    },
    {
      title: "Social",
      items: [
        { title: "Add Friends", url: "/friends/add", icon: UserPlus },
        { title: "Friends Details", url: "/friends/details", icon: Users },
      ],
    },
    {
      title: "Backup",
      items: [
        { title: "Export", url: "/backup/export", icon: Download },
        { title: "Import", url: "/backup/import", icon: Upload },
      ],
    },
  ];

  return (
    <Sidebar>
      <SidebarContent>
        {/* Header Section */}
        <SidebarHeader>
          <SidebarMenuButton size={"lg"} asChild>
            <div className="flex items-center gap-2">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <HeartPulse className="size-4" />
              </div>
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-semibold">Healthierr</span>
                <span className="text-xs">v1.0.0</span>
              </div>
            </div>
          </SidebarMenuButton>
        </SidebarHeader>

        {/* Menu with Parent Items & Sub Items */}
        <SidebarMenu>
          {navData.map((menu) => (
            <SidebarMenuItem key={menu.title}>
              <SidebarMenuButton asChild>
                {/* The parent menu item (category name) */}
                <div className="flex items-center gap-2">
                  <span>{menu.title}</span>
                </div>
              </SidebarMenuButton>
              {menu.items && menu.items.length > 0 && (
                <SidebarMenuSub>
                  {menu.items.map((item) => (
                    <SidebarMenuSubItem key={item.title}>
                      <SidebarMenuSubButton asChild isActive={location.pathname === item.url} onClick={() => sidebar.setOpenMobile(false)}>
                        <NavLink to={item.url} className="flex items-center gap-2 p-2">
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      {/* Footer Section with User Info */}
      <SidebarFooter>
        <UserInfo />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
