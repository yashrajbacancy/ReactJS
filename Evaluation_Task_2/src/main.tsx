import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { router } from "./router.tsx";
import { RouterProvider } from "react-router-dom";
createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router}></RouterProvider>,
);
