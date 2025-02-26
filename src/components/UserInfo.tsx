import { pb } from "@/database/db";
import { useWeightsContext } from "@/context/WeightsContext";
import { cn } from "@/lib/utils";
import { Link } from "react-router";

const UserInfo = () => {
  const { user } = useWeightsContext();
  const userAvatar = user.avatar ? pb.files.getURL(user, user.avatar) : "";

  return (
    <Link
      to="/profile"
      className={cn("avatar", {
        "avatar-placeholder": !userAvatar,
      })}
    >
      <div
        className={cn("rounded-full w-10 ", {
          "bg-neutral text-neutral-content": !userAvatar,
        })}
      >
        {userAvatar ? <img src={userAvatar} alt="User avatar" /> : <span className="text-xl">{user.name?.[0]?.toUpperCase() || "N"}</span>}
      </div>
    </Link>
  );
};

export default UserInfo;
