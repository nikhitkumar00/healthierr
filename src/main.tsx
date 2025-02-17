import { StrictMode, lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeProvider } from "./components/ui/theme-provider.tsx";
import AuthRoute from "./components/AuthRoute.tsx";

const Dashboard = lazy(() => import("./pages/Dashboard.tsx"));
const SidebarLayout = lazy(() => import("./layouts/SidebarLayout.tsx"));
const Login = lazy(() => import("./components/Login.tsx"));
const Signup = lazy(() => import("./components/Signup.tsx"));
const Log = lazy(() => import("./pages/Log.tsx"));
const Add = lazy(() => import("./pages/Add.tsx"));

const LoadingFallback = () => <div className="loader">Loading...</div>;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <BrowserRouter>
        <Routes>
          {/**
           * Routes for authenticated users
           */}
          <Route
            path="/"
            element={
              <AuthRoute>
                <Suspense fallback={LoadingFallback()}>
                  <SidebarLayout />
                </Suspense>
              </AuthRoute>
            }
          >
            <Route
              index
              path="/"
              element={
                <AuthRoute>
                  <Suspense fallback={LoadingFallback()}>
                    <Dashboard />
                  </Suspense>
                </AuthRoute>
              }
            />
            <Route
              path="/log"
              element={
                <AuthRoute>
                  <Suspense fallback={LoadingFallback()}>
                    <Log />
                  </Suspense>
                </AuthRoute>
              }
            />
            <Route
              path="/add"
              element={
                <AuthRoute>
                  <Suspense fallback={LoadingFallback()}>
                    <Add />
                  </Suspense>
                </AuthRoute>
              }
            />
          </Route>

          {/**
           * Routes for authentication
           */}
          <Route>
            <Route
              path="/login"
              element={
                <Suspense fallback={LoadingFallback()}>
                  <Login />
                </Suspense>
              }
            />
            <Route
              path="/signup"
              element={
                <Suspense fallback={LoadingFallback()}>
                  <Signup />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);
