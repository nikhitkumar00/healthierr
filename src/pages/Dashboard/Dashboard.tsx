import { Suspense, lazy } from "react";
import Chart from "./Chart";

const Cards = lazy(() => import("./Cards"));

function Dashboard() {
  return (
    <div className="flex-1 flex flex-col">
      <Suspense fallback={<div className="skeleton h-full w-full" />}>
        <Cards />
      </Suspense>
      <Suspense fallback={<div className="skeleton h-full w-full" />}>
        <Chart />
      </Suspense>
    </div>
  );
}

export default Dashboard;
