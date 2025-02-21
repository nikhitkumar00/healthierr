import { use } from "react";
import { NavLink, useNavigate } from "react-router";

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { SidebarMenuButton } from "./ui/sidebar";
import { LogOutIcon } from "lucide-react";

import { logout, userAvatar, userName } from "@/database/db";

const UserInfo = () => {
  const user = use(userName);
  const avatarURL = use(userAvatar);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <SidebarMenuButton size={"lg"} className="flex items-center justify-between" asChild>
      <NavLink to={"/profile"}>
        <Avatar>
          <AvatarImage src={avatarURL || ""} alt={user || "User Avatar"} className="size-8" />
          <AvatarFallback>{user.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <span className="ml-2 text-sm">{user}</span>
        <Button size="icon" variant="outline" onClick={handleLogout}>
          <LogOutIcon />
        </Button>
      </NavLink>
    </SidebarMenuButton>
  );
};

export default UserInfo;
