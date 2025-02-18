import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { SidebarMenuButton } from "./ui/sidebar";
import { LogOutIcon } from "lucide-react";

import { logout, pb } from "@/database/db";
import { User } from "@/types/dbtypes";

const UserInfo = () => {
  const userData = pb.authStore.record as User;
  const navigate = useNavigate();
  const [avatarURL, setAvatarURL] = useState<string>("");

  useEffect(() => {
    if (userData.avatar) {
      setAvatarURL(pb.files.getURL(userData, userData.avatar));
    }
  }, [userData]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <SidebarMenuButton size={"lg"} className="flex items-center justify-between" asChild>
      <div>
        <Avatar>
          <AvatarImage src={avatarURL || ""} alt={userData.name || "User Avatar"} className="size-8" />
          <AvatarFallback>{userData.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <span className="ml-2 text-sm">{userData.name}</span>
        <Button size="icon" variant="outline" onClick={handleLogout}>
          <LogOutIcon />
        </Button>
      </div>
    </SidebarMenuButton>
  );
};

export default UserInfo;
