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
    <div className="bg-base-200 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-xl font-semibold mb-2">Profile</h1>

        <form action={formAction} className="bg-base-100 p-4 rounded-lg">
          <div className="flex justify-center items-center pb-4">
            <div
              className={cn("avatar", {
                "avatar-placeholder": !user.avatarURL && !tempAvatarURL,
                "cursor-pointer": true,
              })}
              onClick={handleAvatarClick}
            >
              <div
                className={cn("w-20 rounded-full ring ring-base-300", {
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <label className="input">
              <span className="label">Name</span>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full" placeholder="Your name" />
            </label>

            <label className="input">
              <span className="label">Email</span>
              <input type="email" value={user.email} disabled className="w-full" placeholder="your.email@example.com" />
            </label>

            <label className="input">
              <span className="label">Height (cm)</span>
              <input
                type="number"
                name="height"
                value={formData.height}
                onChange={handleChange}
                className="w-full"
                placeholder="Height in centimeters"
              />
            </label>

            <label className="input">
              <span className="label">Age</span>
              <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full" placeholder="Your age" />
            </label>

            <label className="select">
              <span className="label">Gender</span>
              <select name="gender" value={formData.gender} onChange={handleChange} className="w-full">
                <option value="" disabled>
                  Select gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </label>

            <label className="input">
              <span className="label">Target Weight (kg)</span>
              <input
                type="number"
                name="target"
                value={formData.target}
                onChange={handleChange}
                className="w-full"
                placeholder="Your target weight"
                step="1"
              />
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="submit" className="btn btn-success flex-1" disabled={!hasChanges || isPending}>
              Save Changes
            </button>
            <button type="button" onClick={logout} className="btn btn-error btn-outline flex-1">
              Log out
            </button>
          </div>
          <div className="dropdown mb-72">
            <div tabIndex={0} role="button" className="btn m-1">
              Theme
              <svg
                width="12px"
                height="12px"
                className="inline-block h-2 w-2 fill-current opacity-60"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 2048 2048"
              >
                <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z"></path>
              </svg>
            </div>
            <ul tabIndex={0} className="dropdown-content bg-base-300 rounded-box z-1 w-52 p-2 shadow-2xl">
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Light"
                  value="light"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Dark"
                  value="dark"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Cupcake"
                  value="cupcake"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Bumblebee"
                  value="bumblebee"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Emerald"
                  value="emerald"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Corporate"
                  value="corporate"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Synthwave"
                  value="synthwave"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Retro"
                  value="retro"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Cyberpunk"
                  value="cyberpunk"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Valentine"
                  value="valentine"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Halloween"
                  value="halloween"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Garden"
                  value="garden"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Forest"
                  value="forest"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Aqua"
                  value="aqua"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Lofi"
                  value="lofi"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Pastel"
                  value="pastel"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Fantasy"
                  value="fantasy"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Wireframe"
                  value="wireframe"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Black"
                  value="black"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Luxury"
                  value="luxury"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Dracula"
                  value="dracula"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="CMYK"
                  value="cmyk"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Autumn"
                  value="autumn"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Business"
                  value="business"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Acid"
                  value="acid"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Lemonade"
                  value="lemonade"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Night"
                  value="night"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Coffee"
                  value="coffee"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Winter"
                  value="winter"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Dim"
                  value="dim"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Nord"
                  value="nord"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Sunset"
                  value="sunset"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Caramellatte"
                  value="caramellatte"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Abyss"
                  value="abyss"
                />
              </li>
              <li>
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller btn btn-sm btn-block btn-ghost justify-start"
                  aria-label="Silk"
                  value="silk"
                />
              </li>
            </ul>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
