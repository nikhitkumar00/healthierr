import { ModeToggle } from "./ui/mode-toggle";
// import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";
import { useLocation } from "react-router";

const Header = () => {
  const location = useLocation();
  const currentPath = location.pathname.replace("/", "");
  const pageTitle = currentPath.charAt(0).toUpperCase() + currentPath.slice(1);

  return (
    <div className="flex items-center justify-between w-full py-1">
      <div className="flex items-center gap-4">
        <SidebarTrigger />
        {/* <Separator orientation="vertical" className="h-6" /> */}
        <h1 className="text-xl font-semibold">{pageTitle}</h1>
      </div>
      <ModeToggle />
    </div>
  );
};

export default Header;
