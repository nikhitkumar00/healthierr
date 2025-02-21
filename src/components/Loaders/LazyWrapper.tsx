import { Suspense } from "react";

const LazyWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<div className="h-full flex justify-center items-center animate-pulse">Loading...</div>}>{children}</Suspense>
);

export default LazyWrapper;
