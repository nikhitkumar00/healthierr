import { pb } from "@/database/db";
import { useNavigate } from "react-router";
import { useWeightsContext } from "@/context/WeightsContext";
import { useState, useRef } from "react";
import { useActionState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ProfileFormData {
  name: string;
  height: string;
  age: string;
  gender: string;
  target?: string;
  avatar?: File;
}

const Profile = () => {
  const { user } = useWeightsContext();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [tempAvatarURL, setTempAvatarURL] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProfileFormData>({
    name: user.name || "",
    height: user.height || "",
    age: user.age || "",
    gender: user.gender || "",
    target: user.target || "",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "file") {
      const fileInput = e.target as HTMLInputElement;
      const file = fileInput.files?.[0];
      if (file) {
        setFormData((prev) => ({ ...prev, avatar: file }));
        setTempAvatarURL(URL.createObjectURL(file));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const updateProfileAction = async (_prevState: any, formData: FormData) => {
    if (!formData.get("name") || !formData.get("height") || !formData.get("age") || !formData.get("gender")) {
      toast.error("Please fill in all required fields");
      return { success: false };
    }

    try {
      toast.promise(
        async () => {
          await pb.collection("users").update(user.id, formData);
          setIsEditing(false);
          navigate("/");
          window.location.reload();
        },
        {
          loading: "Updating profile...",
          success: "Profile updated successfully",
          error: "Failed to update profile",
        }
      );
      return { success: true };
    } catch (error) {
      console.error("Failed to update profile:", error);
      return { success: false };
    }
  };

  const [, formAction, isPending] = useActionState(updateProfileAction, { success: false });

  const logout = () => {
    pb.authStore.clear();
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center bg-base-200 p-5">
      <div className="card w-full max-w-2xl bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex justify-between items-center">
            <h2 className="card-title text-2xl">Profile</h2>
          </div>

          <form action={formAction} className="space-y-6">
            <div className="flex justify-center items-center py-4">
              <div
                className={cn("avatar", !user.avatarURL && "placeholder", isEditing && "cursor-pointer relative group")}
                onClick={isEditing ? handleAvatarClick : undefined}
              >
                <div className={cn("w-24 rounded-full", !user.avatarURL && !tempAvatarURL && "bg-neutral-focus text-neutral-content")}>
                  {isEditing && tempAvatarURL ? (
                    <img src={tempAvatarURL} alt="Temporary avatar preview" />
                  ) : user.avatarURL ? (
                    <img src={user.avatarURL} alt="User avatar" />
                  ) : (
                    <span className="text-3xl">{user.name?.[0]?.toUpperCase() || "N"}</span>
                  )}
                </div>
                <input type="file" ref={fileInputRef} onChange={handleChange} accept="image/*" className="hidden" disabled={!isEditing} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label>
                <div className="label">
                  <span className="label-text">Name</span>
                </div>
                <input
                  type="text"
                  name="name"
                  value={isEditing ? formData.name : user.name || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="input input-bordered w-full"
                  placeholder="Your name"
                />
              </label>

              <label>
                <div className="label">
                  <span className="label-text">Email</span>
                </div>
                <input type="email" value={user.email} disabled className="input input-bordered w-full" placeholder="your.email@example.com" />
              </label>

              <label>
                <div className="label">
                  <span className="label-text">Height (cm)</span>
                </div>
                <input
                  type="number"
                  name="height"
                  value={isEditing ? formData.height : user.height || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="input input-bordered w-full"
                  placeholder="Height in centimeters"
                />
              </label>

              <label>
                <div className="label">
                  <span className="label-text">Age</span>
                </div>
                <input
                  type="number"
                  name="age"
                  value={isEditing ? formData.age : user.age || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="input input-bordered w-full"
                  placeholder="Your age"
                />
              </label>

              <label>
                <div className="label">
                  <span className="label-text">Gender</span>
                </div>
                <select
                  name="gender"
                  value={isEditing ? formData.gender : user.gender || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="select select-bordered w-full"
                >
                  <option value="" disabled>
                    Select gender
                  </option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label>
                <div className="label">
                  <span className="label-text">Target Weight (kg)</span>
                </div>
                <input
                  type="number"
                  name="target"
                  value={isEditing ? formData.target : user.target || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="input input-bordered w-full"
                  placeholder="Your target weight"
                  step="0.1"
                />
              </label>
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => (isEditing ? document.querySelector("form")?.requestSubmit() : setIsEditing(true))}
                className={cn("btn flex-1", isEditing ? "btn-success" : "btn-primary")}
                disabled={isPending}
              >
                {isEditing ? "Save Changes" : "Edit Profile"}
              </button>
              <button type="button" onClick={logout} className="btn btn-error btn-outline flex-1">
                Log out
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
