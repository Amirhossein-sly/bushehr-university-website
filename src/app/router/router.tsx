
import { createBrowserRouter } from "react-router";

import App from "../../App";
import MainLayout from "../../layouts/MainLayout";
import HomePage from "../../features/home/pages/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
        ],
      },
    ],
  },
]);
