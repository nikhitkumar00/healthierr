import { Suspense } from "react";
import { lazy } from "react";

const Cards = lazy(() => import("./Cards"));
const Chart = lazy(() => import("./Chart"));
const BMIGauge = lazy(() => import("./BMIGauge"));
const Water = lazy(() => import("./Water"));

const LoadingSkeleton = ({ height = "60svh" }: { height?: string }) => <div className={`skeleton h-[calc(${height})] w-full`} />;

function Dashboard() {
  return (
    <div className="flex-1 flex flex-col gap-4 p-4">
      <Suspense fallback={<LoadingSkeleton />}>
        <Cards />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton />}>
        <Water />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton height="50px" />}>
        <BMIGauge />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton />}>
        <Chart />
      </Suspense>
    </div>
  );
}

export default Dashboard;
