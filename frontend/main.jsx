import React from "react";
import ReactDOM from "react-dom/client";
import AppRoutes from "./src/routes/AppRoutes";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import { AuthProvider } from "./src/context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    <ToastContainer position="top-right" autoClose={2000} />
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </>
);
