import Dock from "@/components/Dock";
import Header from "@/components/Header";
import { WeightsProvider } from "@/context/WeightsContext";
import { Outlet } from "react-router";

const SidebarLayout = () => {
  return (
    <main className="h-dvh scrollbar-hide">
      <WeightsProvider>
        <Header />
        <div className="h-[calc(100dvh-128px)]">
          <Outlet />
        </div>
        <Dock />
      </WeightsProvider>
    </main>
  );
};

export default SidebarLayout;
