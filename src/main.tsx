import { StrictMode } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { createRoot } from "react-dom/client";
import "./index.css";
import Dashboard from "./pages/Dashboard.tsx";
import { ThemeProvider } from "./components/ui/theme-provider.tsx";
import SidebarLayout from "./layouts/SidebarLayout.tsx";
import Login from "./components/Login.tsx";
import Signup from "./components/Signup.tsx";
import Log from "./pages/Log.tsx";
import Add from "./pages/Add.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <BrowserRouter>
        <Routes>
          {/**
           * Routes for authenticated users
           */}
          <Route path="/" element={<SidebarLayout />}>
            <Route index path="/dashboard" element={<Dashboard />} />
            <Route path="/log" element={<Log />} />
            <Route path="/add" element={<Add />} />
          </Route>

          {/**
           * Routes for authentication
           */}
          <Route>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);
