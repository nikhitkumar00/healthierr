import { pb } from "@/database/db";
import { useNavigate } from "react-router";
import { useDataContext } from "@/context/WeightsContext";
import { useState, useRef } from "react";
import { useActionState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { lazy, Suspense } from "react";
const ThemeSelector = lazy(() => import("@/components/ThemeSelector"));

interface ProfileFormData {
  name: string;
  height: string;
  age: string;
  gender: string;
  target?: string;
  avatar?: File;
}

const Profile = () => {
  const { user } = useDataContext();
  const navigate = useNavigate();
  const [tempAvatarURL, setTempAvatarURL] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProfileFormData>({
    name: user.name || "",
    height: user.height || "",
    age: user.age || "",
    gender: user.gender || "",
    target: user.target || "",
  });

  const [hasChanges, setHasChanges] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "file") {
      const fileInput = e.target as HTMLInputElement;
      const file = fileInput.files?.[0];
      if (file) {
        setFormData((prev) => ({ ...prev, avatar: file }));
        setTempAvatarURL(URL.createObjectURL(file));
        setHasChanges(true);
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      setHasChanges(true);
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
          const data = new FormData();
          data.append("name", formData.get("name") as string);
          data.append("height", formData.get("height") as string);
          data.append("age", formData.get("age") as string);
          data.append("gender", formData.get("gender") as string);
          if (formData.get("target")) {
            data.append("target", formData.get("target") as string);
          }
          const avatarFile = formData.get("avatar") as File;
          if (avatarFile && avatarFile.size > 0) {
            data.append("avatar", avatarFile);
          }

          await pb.collection("users").update(user.id, data);
          setHasChanges(false);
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
    <div className="min-h-screen bg-base-200 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold mb-4">Profile Settings</h1>

        <form action={formAction} className="bg-base-100 rounded-box shadow-lg p-6 space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div
              className={cn("avatar cursor-pointer transition-transform hover:scale-105", {
                "avatar-placeholder": !user.avatarURL && !tempAvatarURL,
              })}
              onClick={handleAvatarClick}
            >
              <div
                className={cn("w-24 h-24 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100", {
                  "bg-neutral text-neutral-content": !user.avatarURL && !tempAvatarURL,
                })}
              >
                {tempAvatarURL ? (
                  <img src={tempAvatarURL} alt="Temporary avatar preview" className="object-cover w-full h-full" />
                ) : user.avatarURL ? (
                  <img src={user.avatarURL} alt="User avatar" className="object-cover w-full h-full" />
                ) : (
                  <span className="text-4xl font-semibold">{(user.name?.[0] || "N").toUpperCase()}</span>
                )}
              </div>
              <input type="file" ref={fileInputRef} onChange={handleChange} accept="image/*" className="hidden" name="avatar" />
            </div>
            <p className="text-sm text-base-content/70">Click to change avatar</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Name</span>
                <span className="label-text-alt text-error">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <input
                type="email"
                value={user.email}
                disabled
                className="input input-bordered w-full opacity-70"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Height (cm)</span>
                <span className="label-text-alt text-error">*</span>
              </label>
              <input
                type="number"
                name="height"
                value={formData.height}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Height in centimeters"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Age</span>
                <span className="label-text-alt text-error">*</span>
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Your age"
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Gender</span>
                <span className="label-text-alt text-error">*</span>
              </label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="select select-bordered w-full" required>
                <option value="" disabled>
                  Select gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Target Weight (kg)</span>
              </label>
              <input
                type="number"
                name="target"
                value={formData.target}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Your target weight"
                step="0.1"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              className={cn("btn btn-primary", {
                "btn-disabled": !hasChanges || isPending,
              })}
            >
              {isPending ? <span className="loading loading-spinner loading-sm"></span> : "Save Changes"}
            </button>
            <button type="button" onClick={logout} className="btn btn-error btn-outline">
              Log out
            </button>
          </div>
        </form>

        <div className="divider">Theme</div>

        <Suspense
          fallback={
            <div className="flex justify-center">
              <span className="loading loading-spinner loading-md"></span>
            </div>
          }
        >
          <ThemeSelector />
        </Suspense>
      </div>
    </div>
  );
};

export default Profile;
