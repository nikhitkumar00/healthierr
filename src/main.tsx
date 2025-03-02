import { StrictMode, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { createRoot } from "react-dom/client";
import "./index.css";
import LazyWrapper from "./components/Loaders/LazyWrapper.tsx";

// Lazy-loaded components
const Layout = lazy(() => import("./layouts/Layout.tsx"));
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard.tsx"));
const Log = lazy(() => import("./pages/Log.tsx"));
const Add = lazy(() => import("./pages/Add.tsx"));
const Profile = lazy(() => import("./pages/Profile.tsx"));
const Login = lazy(() => import("./pages/Login.tsx"));
const Signup = lazy(() => import("./pages/Signup.tsx"));
const Toaster = lazy(() => import("sonner").then((module) => ({ default: module.Toaster })));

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
  </StrictMode>
);
