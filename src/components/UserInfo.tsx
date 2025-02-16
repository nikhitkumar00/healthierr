import { useEffect, useState } from "react";
import { LogOutIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";

import { getUserInfo, logout, pb } from "@/database/db";
import { useNavigate } from "react-router";

import { User } from "@/types/dbtypes";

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

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="flex items-center justify-between p-2 rounded bg-muted">
      <Avatar>
        <AvatarImage src={avatarUrl || ""} alt={user?.name || "User Avatar"} className="size-8" />
        <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <span className="ml-2 text-sm">{user?.name}</span>
      <Button size="icon" variant="link" onClick={handleLogout}>
        <LogOutIcon />
      </Button>
    </div>
  );
};

export default UserInfo;
