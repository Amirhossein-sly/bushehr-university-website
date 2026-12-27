import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router/dom";

import "@fontsource-variable/vazirmatn";
import "./assets/fonts/amiri.css";

import "./styles/variables.css";
import "./styles/globals.css";

import { store } from "./app/store";
import { router } from "./app/router/router";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
