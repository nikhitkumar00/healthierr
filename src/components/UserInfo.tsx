import { useDataContext } from "@/context/Context";
import { cn } from "@/lib/utils";
import { Link } from "react-router";

/**
 * UserInfo component that displays the user's avatar or initial
 * Links to the user's profile page
 * Handles cases where avatar URL might not be available
 */
const UserInfo: React.FC = () => {
  const { user } = useDataContext();

  return (
    <Link
      to="/profile"
      className={cn("avatar", {
        "avatar-placeholder": !user.avatarURL,
      })}
      aria-label="View profile"
    >
      <div
        className={cn("rounded-full w-8", {
          "bg-neutral text-neutral-content": !user.avatarURL,
        })}
        role="img"
        aria-label={user.avatarURL ? "Profile picture" : `Profile initial: ${user.name?.[0]?.toUpperCase() || "N"}`}
      >
        {user.avatarURL ? (
          <img src={user.avatarURL} alt="User avatar" />
        ) : (
          <span className="text-xl" aria-hidden="true">
            {user.name?.[0]?.toUpperCase() || "N"}
          </span>
        )}
      </div>
    </Link>
  );
};

export default UserInfo;
