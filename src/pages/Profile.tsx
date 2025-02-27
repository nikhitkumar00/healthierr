import { pb } from "@/database/db";
import { useNavigate } from "react-router";
import { useWeightsContext } from "@/context/WeightsContext";

const Profile = () => {
  const { user } = useWeightsContext();
  const navigate = useNavigate();

  const logout = () => {
    pb.authStore.clear();
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center h-full">
      <fieldset className="fieldset w-96 bg-base-200 border border-base-300 p-4 rounded-box">
        <legend className="text-xl font-semibold">Profile</legend>
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className={`avatar ${!user.avatarURL ? "avatar-placeholder" : ""}`}>
              <div className={`w-24 rounded-full ${!user.avatarURL ? "bg-neutral text-neutral-content" : ""}}`}>
                {user.avatarURL ? (
                  <img src={user.avatarURL} alt="User avatar" />
                ) : (
                  <span className="text-3xl">{user.name?.[0]?.toUpperCase() || "N"}</span>
                )}
              </div>
            </div>
          </div>

          <div className="divider"></div>

          <div className="space-y-2">
            <div>
              <label className="text-sm font-medium">Name</label>
              <p className="text-lg">{user.name || "Not set"}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <p className="text-lg">{user.email}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Height</label>
              <p className="text-lg">{user.height ? `${user.height} cm` : "Not set"}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Age</label>
              <p className="text-lg">{user.age}</p>
            </div>
            <div>
              <label className="text-sm font-medium">Gender</label>
              <p className="text-lg">{user.gender}</p>
            </div>
          </div>

          <div className="pt-4">
            <button onClick={logout} className="btn btn-error w-full">
              Log out
            </button>
          </div>
        </div>
      </fieldset>
    </div>
  );
};

export default Profile;
