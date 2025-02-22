import { Suspense, lazy } from "react";

const Cards = lazy(() => import("./Cards"));
const Chart = lazy(() => import("./Chart"));

function Dashboard() {
  return (
    <div className="flex-1 flex flex-col">
      <Suspense fallback={<div>Loading cards...</div>}>
        <Cards />
      </Suspense>
      <div className="flex-1 flex">
        <Suspense fallback={<div>Loading chart...</div>}>
          <Chart />
        </Suspense>
      </div>
    </div>
  );
}

export default Dashboard;
