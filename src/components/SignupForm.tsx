import { pb } from "@/database/db";
import { useNavigate } from "react-router";
import { useActionState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Link } from "react-router";

export default function SignupForm({ className, ...props }: React.ComponentPropsWithoutRef<"form">) {
  const navigate = useNavigate();

  const signupAction = async (_prevState: any, formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;
    const name = formData.get("name") as string;
    const height = formData.get("height") as string;
    const age = formData.get("age") as string;
    const gender = formData.get("gender") as string;
    const target = formData.get("target") as string;

    if (password.length < 8 || password.length > 20 || !/[0-9]/.test(password)) {
      toast.error("Password must be between 8 and 20 characters and contain at least one number");
      return { success: false };
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return { success: false };
    }

    if (!email || !password || !name || !height || !age || !gender) {
      toast.error("Please fill in all required fields");
      return { success: false };
    }

    try {
      toast.promise(
        async () => {
          const data = {
            email,
            password,
            passwordConfirm: confirmPassword,
            name,
            height: parseInt(height),
            age: parseInt(age),
            gender,
            target: target ? parseInt(target) : null,
          };

          await pb.collection("users").create(data);
          await pb.collection("users").requestVerification(email);
          await pb.collection("users").authWithPassword(email, password);
          navigate("/");
        },
        {
          loading: "Creating account...",
          success: "Account created successfully! Please check your email for verification.",
          error: "Failed to create account",
        }
      );
      return { success: true };
    } catch (error: any) {
      console.error("Signup error:", error.data.id.message);
      return { success: false };
    }
  };

  const [, formAction, isPending] = useActionState(signupAction, { success: false });

  return (
    <form action={formAction} className={cn("w-full", className)} {...props}>
      <fieldset className="fieldset w-full bg-base-200 border border-base-300 p-4 rounded-box">
        <legend className="fieldset-legend text-lg font-medium">Sign Up</legend>

        <div className="space-y-4">
          <div>
            <label className="fieldset-label block mb-1" htmlFor="name">
              Name
            </label>
            <input name="name" type="text" placeholder="John Doe" className="input w-full" required />
          </div>

          <div>
            <label className="fieldset-label block mb-1" htmlFor="email">
              Email
            </label>
            <input name="email" type="email" placeholder="m@example.com" className="input w-full" required />
          </div>

          <div>
            <label className="fieldset-label block mb-1" htmlFor="password">
              Password
            </label>
            <input name="password" type="password" placeholder="Password" className="input w-full" required />
          </div>

          <div>
            <label className="fieldset-label block mb-1" htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input name="confirmPassword" type="password" placeholder="Confirm Password" className="input w-full" required />
          </div>

          <div>
            <label className="fieldset-label block mb-1" htmlFor="height">
              Height (cm)
            </label>
            <input name="height" type="number" placeholder="Height in centimeters" className="input w-full" required />
          </div>

          <div>
            <label className="fieldset-label block mb-1" htmlFor="age">
              Age
            </label>
            <input name="age" type="number" placeholder="Your age" className="input w-full" required />
          </div>

          <div>
            <label className="fieldset-label block mb-1" htmlFor="gender">
              Gender
            </label>
            <select name="gender" className="select w-full" defaultValue={"male"} required>
              <option value="" disabled>
                Select gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label className="fieldset-label block mb-1" htmlFor="target">
              Target Weight (kg)
            </label>
            <input name="target" type="number" placeholder="Your target weight" className="input w-full" />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={isPending}>
            {isPending ? "Creating account..." : "Sign Up"}
          </button>

          <div className="text-center text-sm">
            Already have an account?{" "}
            <Link to={"/login"} className="link link-hover">
              Log in
            </Link>
          </div>
        </div>
      </fieldset>
    </form>
  );
}
