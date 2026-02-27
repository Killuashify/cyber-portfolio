import { createBrowserRouter, Navigate } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import { HolographicLayout } from "../layout/HolographicLayout";
import { Nexus } from "../pages/Nexus";
import { Archives } from "../pages/Archives";
import { Uplink } from "../pages/Uplink";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Nexus />,
      },
      {
        path: "contact",
        element: <Uplink />,
      },
    ],
  },
  {
    path: "/archives",
    element: <HolographicLayout />,
    children: [
      {
        index: true,
        element: <Archives />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
