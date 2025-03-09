import Dock from "@/components/Dock";
import Header from "@/components/Header";
import { WeightsProvider } from "@/context/Context";
import { Outlet } from "react-router";

/**
 * MainLayout component that provides the base structure for the application
 * Includes header, content area with routing outlet, and navigation dock
 * Wrapped with WeightsProvider for global state management
 */
const MainLayout = () => {
  return (
    <main className="h-dvh flex flex-col">
      <WeightsProvider>
        <Header />
        <div className="h-16" aria-hidden="true" />
        <section className="flex-1 h-1 overflow-auto" role="main">
          <Outlet />
        </section>
        <div className="h-12" aria-hidden="true" />
        <Dock />
      </WeightsProvider>
    </main>
  );
};

export default MainLayout;
