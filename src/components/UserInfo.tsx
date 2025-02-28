import { useWeightsContext } from "@/context/WeightsContext";
import { cn } from "@/lib/utils";
import { Link } from "react-router";

const UserInfo = () => {
  const { user } = useWeightsContext();

  return (
    <Link
      to="/profile"
      className={cn("avatar", {
        "avatar-placeholder": !user.avatarURL,
      })}
    >
      <div
        className={cn("rounded-full w-8 ", {
          "bg-neutral text-neutral-content": !user.avatarURL,
        })}
      >
        {user.avatarURL ? <img src={user.avatarURL} alt="User avatar" /> : <span className="text-xl">{user.name?.[0]?.toUpperCase() || "N"}</span>}
      </div>
    </Link>
  );
};

export default UserInfo;
