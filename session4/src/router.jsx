import { createBrowserRouter } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AdminPage from "./pages/AdminPage";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";

import RootLayout from "./layout/RootLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [

      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "products", element: <Products /> },
      { path: "contact", element: <Contact /> },

      { path: "login", element: <Login /> },

      {
        element: <ProtectedRoute />,
        children: [
          { path: "dashboard", element: <Dashboard /> },
          { path: "profile", element: <Profile /> },
        ],
      },

      {
        element: <RoleRoute allowedRoles={["admin"]} />,
        children: [
          { path: "admin", element: <AdminPage /> },
        ],
      },

      { path: "unauthorized", element: <Unauthorized /> },

      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;