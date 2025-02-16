import { ModeToggle } from "./ui/mode-toggle";
import { SidebarTrigger } from "./ui/sidebar";
import { useLocation } from "react-router";

const Header = () => {
  const location = useLocation();
  return (
    <div className="flex items-center justify-between w-full py-2">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        <h1 className="text-xl font-semibold">{location.pathname.replace("/", "").charAt(0).toUpperCase() + location.pathname.slice(2)}</h1>
      </div>
      <ModeToggle />
    </div>
  );
};
export default Header;
