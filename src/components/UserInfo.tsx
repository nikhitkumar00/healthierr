import { useEffect, useState } from "react";
import { LogOutIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

import { getUserInfo, logout, pb } from "@/database/db";
import { useNavigate } from "react-router";

import { User } from "@/types/dbtypes";
import { SidebarMenuButton } from "./ui/sidebar";

const UserInfo = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserInfo = async () => {
      const userData = await getUserInfo();
      setUser(userData);
      if (userData.avatar) {
        const avatar = pb.files.getUrl(userData, userData.avatar);
        setAvatarUrl(avatar);
      }
    };

    fetchUserInfo();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return null;
  }

  return (
    <SidebarMenuButton size={"lg"} className="flex items-center justify-between">
      <Avatar>
        <AvatarImage src={avatarUrl || ""} alt={user?.name || "User Avatar"} className="size-8" />
        <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <span className="ml-2 text-sm">{user?.name}</span>
      <Button size="icon" variant="outline" onClick={handleLogout}>
        <LogOutIcon />
      </Button>
    </SidebarMenuButton>
  );
};

export default UserInfo;
