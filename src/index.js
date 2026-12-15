import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import router from "./router";
import "./styles.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <ShopProvider>
      <RouterProvider router={router} />
    </ShopProvider>
  </React.StrictMode>
);