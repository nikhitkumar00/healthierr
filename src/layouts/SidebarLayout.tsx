import Header from "@/components/Header";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { Separator } from "@/components/ui/separator";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "react-router";

const SidebarLayout = () => {

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full p-2 flex flex-col">
        <Header />
        <Separator />
        <Outlet />
      </main>
    </SidebarProvider>
  );
};

export default SidebarLayout;
