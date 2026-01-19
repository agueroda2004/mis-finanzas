import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import { Toaster } from "react-hot-toast";
import App from "./App.jsx";
import Header from "./layout/Header.jsx";
import Footer from "./layout/Footer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/*" element={<App />} />
      </Routes>
      <Footer />
      <Toaster position="top-right" />
    </BrowserRouter>
  </StrictMode>,
);
