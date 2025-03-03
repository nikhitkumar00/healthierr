import { Suspense } from "react";
import { lazy } from "react";

const Cards = lazy(() => import("./Cards"));
const Chart = lazy(() => import("./Chart"));
const BMIGauge = lazy(() => import("./BMIGauge"));

function Dashboard() {
  return (
    <div className="flex-1 flex flex-col gap-4 p-4">
      <Suspense fallback={<div className="skeleton h-[calc(60svh)] w-full" />}>
        <Cards />
      </Suspense>
      <Suspense fallback={<div className="skeleton h-50 w-full" />}>
        <BMIGauge />
      </Suspense>
      <Suspense fallback={<div className="skeleton h-[calc(60svh)] w-full" />}>
        <Chart />
      </Suspense>
    </div>
  );
}

export default Dashboard;
