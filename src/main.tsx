import { StrictMode, lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./components/ui/theme-provider.tsx";
import AuthRoute from "./components/AuthRoute.tsx";
import "./index.css";
import { Toaster } from "./components/ui/sonner.tsx";
import { WeightsProvider } from "./context/WeightsContext.tsx";

// Lazy-loaded components
const Dashboard = lazy(() => import("./pages/Dashboard.tsx"));
const SidebarLayout = lazy(() => import("./layouts/SidebarLayout.tsx"));
const Login = lazy(() => import("./pages/Login.tsx"));
const Signup = lazy(() => import("./components/Signup.tsx"));
const Log = lazy(() => import("./pages/Log.tsx"));
const Add = lazy(() => import("./pages/Add.tsx"));

// Suspense wrapper to avoid repeating fallback
const LazyWrapper = ({ children }: { children: React.ReactNode }) => <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <WeightsProvider>
        <BrowserRouter>
          <Routes>
            {/* Protected Routes (Requires Authentication) */}
            <Route
              path="/"
              element={
                <AuthRoute>
                  <LazyWrapper>
                    <SidebarLayout />
                  </LazyWrapper>
                </AuthRoute>
              }
            >
              <Route
                index
                element={
                  <LazyWrapper>
                    <Dashboard />
                  </LazyWrapper>
                }
              />
              <Route
                path="log"
                element={
                  <LazyWrapper>
                    <Log />
                  </LazyWrapper>
                }
              />
              <Route
                path="add"
                element={
                  <LazyWrapper>
                    <Add />
                  </LazyWrapper>
                }
              />
            </Route>

            {/* Public Routes (No Authentication Required) */}
            <Route
              path="/login"
              element={
                <LazyWrapper>
                  <Login />
                </LazyWrapper>
              }
            />
            <Route
              path="/signup"
              element={
                <LazyWrapper>
                  <Signup />
                </LazyWrapper>
              }
            />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </WeightsProvider>
    </ThemeProvider>
  </StrictMode>
);
