import { useActionState } from "react";
import { Link, useNavigate } from "react-router";
import { pb } from "@/database/db";
import { cn } from "@/lib/utils";

const LOGIN_URL = "/";
const FORGOT_PASSWORD_URL = "/forgot-password";
const SIGNUP_URL = "/signup";

export default function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"form">) {
  const navigate = useNavigate();

  // Login action handling
  const loginAction = async (_prevState: any, formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const authData = await pb.collection("users").authWithPassword(email, password);
    if (!authData) {
      return { success: false, error: "Invalid email or password" };
    }
    navigate(LOGIN_URL);
    return { success: true };
  };

  const [state, formAction, isPending] = useActionState(loginAction, { success: false, error: "" });

  return (
    <form action={formAction} className={cn("w-full", className)} {...props}>
      <fieldset className="fieldset w-xs bg-base-200 border border-base-300 p-4 rounded-box">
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
              <Link to={FORGOT_PASSWORD_URL} className="text-sm link link-hover">
                Forgot password?
              </Link>
            </div>
            <input name="password" type="password" placeholder="Password" className="input w-full" required />
          </div>

          {state.error && <div className="text-error text-sm">{state.error}</div>}

          <button type="submit" className="btn btn-neutral w-full" disabled={isPending}>
            {isPending ? "Logging in..." : "Login"}
          </button>

          <div className="text-center text-sm">
            Don't have an account?{" "}
            <Link to={SIGNUP_URL} className="link link-hover">
              Sign up
            </Link>
          </div>
        </div>
      </fieldset>
    </form>
  );
}
