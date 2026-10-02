import { HeartPulse } from "lucide-react";
import { Link } from "react-router";

const AuthShell = ({ children }: { children: React.ReactNode }) => (
  <div className="grid h-screen lg:grid-cols-2">
    <div className="flex flex-col gap-4 p-6 md:p-10">
      <div className="flex justify-center gap-2 md:justify-start">
        <Link to="/" className="flex items-center gap-2 font-medium">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-content">
            <HeartPulse className="size-4" />
          </div>
          Healthierr
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-xs">{children}</div>
      </div>
    </div>
    <div className="relative hidden bg-base-200 lg:block" />
  </div>
);

export default AuthShell;
