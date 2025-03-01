import Dock from "@/components/Dock";
import Header from "@/components/Header";
import { WeightsProvider } from "@/context/WeightsContext";
import { Outlet } from "react-router";

const SidebarLayout = () => {
  return (
    <main className="h-dvh flex flex-col">
      <WeightsProvider>
        <Header />
        <section className="flex-1 h-1 overflow-auto">
          <Outlet />
        </section>
        <div className="h-12" />
        <Dock />
      </WeightsProvider>
    </main>
  );
};

export default SidebarLayout;
