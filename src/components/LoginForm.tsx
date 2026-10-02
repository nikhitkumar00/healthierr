import { useActionState } from "react";
import { Link, useNavigate } from "react-router";
import { pb } from "@/database/db";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"form">) {
  const navigate = useNavigate();

  const loginAction = async (_prevState: any, formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      toast.promise(
        async () => {
          const authData = await pb.collection("users").authWithPassword(email, password);
          if (!authData) throw new Error("Authentication failed");
          navigate("/");
        },
        {
          loading: "Logging in...",
          success: "Login successful!",
          error: "Invalid email or password",
        }
      );
      return { success: true };
    } catch {
      return { success: false };
    }
  };

  const [, formAction, isPending] = useActionState(loginAction, { success: false });

  return (
    <form action={formAction} className={cn("w-full", className)} {...props}>
      <fieldset className="fieldset w-full bg-base-200 border border-base-300 p-4 rounded-box">
        <legend className="fieldset-legend text-lg font-medium">Login</legend>

        <div className="space-y-4">
          <div>
            <label className="fieldset-label block mb-1" htmlFor="email">
              Email
            </label>
            <input name="email" type="email" placeholder="m@example.com" className="input w-full" required />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="fieldset-label" htmlFor="password">
                Password
              </label>
              <Link to={"/forgot-password"} className="text-sm link link-hover">
                Forgot password?
              </Link>
            </div>
            <input name="password" type="password" placeholder="Password" className="input w-full" required />
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={isPending}>
            {isPending ? "Logging in..." : "Login"}
          </button>

          <div className="text-center text-sm">
            Don't have an account?{" "}
            <Link to={"/signup"} className="link link-hover">
              Sign up
            </Link>
          </div>
        </div>
      </fieldset>
    </form>
  );
}
