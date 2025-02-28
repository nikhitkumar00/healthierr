import { StrictMode, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { createRoot } from "react-dom/client";
import "./index.css";
import LazyWrapper from "./components/Loaders/LazyWrapper.tsx";
import Profile from "./pages/Profile.tsx";
import { Toaster } from "sonner";

// Lazy-loaded components
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard.tsx"));
const Layout = lazy(() => import("./layouts/Layout.tsx"));
const Login = lazy(() => import("./pages/Login.tsx"));
const Log = lazy(() => import("./pages/Log.tsx"));
const Add = lazy(() => import("./pages/Add.tsx"));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Protected Routes (Requires Authentication) */}
        <Route
          path="/"
          element={
            <LazyWrapper>
              <Layout />
            </LazyWrapper>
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
          <Route
            path="profile"
            element={
              <LazyWrapper>
                <Profile />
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
      </Routes>
    </BrowserRouter>
    <Toaster />
  </StrictMode>
);
