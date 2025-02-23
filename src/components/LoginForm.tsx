import { useActionState } from "react";
import { Link, useNavigate } from "react-router";
import { pb } from "@/database/db";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useWeightsContext } from "@/context/WeightsContext";

const LOGIN_URL = "/";
const FORGOT_PASSWORD_URL = "/forgot-password";
const SIGNUP_URL = "/signup";

export default function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"form">) {
  const navigate = useNavigate();
  const { refreshWeights } = useWeightsContext();

  // Login action handling
  const loginAction = async (_prevState: any, formData: FormData) => {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const authData = await pb.collection("users").authWithPassword(email, password);
    if (!authData) {
      return { success: false, error: "Invalid email or password" };
    }
    navigate(LOGIN_URL);
    refreshWeights();
    return { success: true };
  };

  const [state, formAction, isPending] = useActionState(loginAction, { success: false, error: "" });

  return (
    <form action={formAction} className={cn("flex flex-col gap-6", className)} {...props}>
      {/* Header Section */}
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Login to your account</h1>
        <p className="text-sm text-muted-foreground">Enter your email below to login to your account</p>
      </div>

      {/* Form Fields */}
      <div className="grid gap-6">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input name="email" type="email" placeholder="m@example.com" required />
        </div>

        <div className="grid gap-2">
          <div className="flex items-center">
            <Label htmlFor="password">Password</Label>
            <Link to={FORGOT_PASSWORD_URL} className="ml-auto text-sm underline-offset-4 hover:underline">
              Forgot your password?
            </Link>
          </div>
          <Input name="password" type="password" required />
        </div>

        {/* Error Message */}
        {state.error && <p className="text-sm text-red-500">{state.error}</p>}

        {/* Submit Button */}
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Logging in..." : "Login"}
        </Button>
      </div>

      {/* Signup Link */}
      <div className="text-center text-sm">
        Don't have an account?{" "}
        <Link to={SIGNUP_URL} className="underline underline-offset-4">
          Sign up
        </Link>
      </div>
    </form>
  );
}
