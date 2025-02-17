import { ModeToggle } from "./ui/mode-toggle";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";
import { useLocation } from "react-router";

const Header = () => {
  const location = useLocation();
  const currentPath = location.pathname.replace("/", "");
  const pageTitle = currentPath === "" ? "Dashboard" : currentPath.charAt(0).toUpperCase() + currentPath.slice(1);

  return (
    <div className="flex items-center justify-between w-full py-2">
      <div className="flex h-full items-center gap-2 pl-2">
        <SidebarTrigger size={"lg"} />
        <Separator orientation="vertical" />
        <h1 className="font-semibold text-xl">{pageTitle}</h1>
      </div>
      <ModeToggle />
    </div>
  );
};

export default Header;
