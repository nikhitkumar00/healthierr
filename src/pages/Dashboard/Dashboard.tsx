import { Suspense } from "react";
import { lazy } from "react";

const Cards = lazy(() => import("./Cards"));
const Chart = lazy(() => import("./Chart"));
const BMIGauge = lazy(() => import("./BMIGauge"));
const Water = lazy(() => import("./Water"));

interface LoadingSkeletonProps {
  height?: string;
  ariaLabel?: string;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ height = "60svh", ariaLabel = "Loading content" }) => (
  <div className={`skeleton h-[calc(${height})] w-full`} role="progressbar" aria-label={ariaLabel} aria-busy="true" />
);

const Dashboard: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col gap-4 p-4" role="main" aria-label="Dashboard">
      <Suspense fallback={<LoadingSkeleton ariaLabel="Loading health cards" />}>
        <Cards />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton ariaLabel="Loading water tracking" />}>
        <Water />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton height="50px" ariaLabel="Loading BMI gauge" />}>
        <BMIGauge />
      </Suspense>
      <Suspense fallback={<LoadingSkeleton ariaLabel="Loading weight chart" />}>
        <Chart />
      </Suspense>
    </div>
  );
};

export default Dashboard;
