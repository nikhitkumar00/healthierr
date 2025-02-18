import { ModeToggle } from "./ui/mode-toggle";
import { Separator } from "./ui/separator";
import { SidebarTrigger } from "./ui/sidebar";
import { useLocation } from "react-router";

const Header = () => {
  const { pathname } = useLocation();
  const getPageTitle = (path: string) => (path === "/" ? "Dashboard" : path.replace("/", "").replace(/^./, (match) => match.toUpperCase()));

  return (
    <div className="flex items-center justify-between w-full py-2">
      <div className="flex h-full items-center gap-2 pl-2">
        <SidebarTrigger size="lg" />
        <Separator orientation="vertical" />
        <h1 className="font-semibold text-xl">{getPageTitle(pathname)}</h1>
      </div>
      <ModeToggle />
    </div>
  );
};

export default Header;
