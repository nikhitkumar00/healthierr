import { Suspense } from "react";

const LazyWrapper = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<div className="skeleton h-full w-full" />}>{children}</Suspense>
);

export default LazyWrapper;
