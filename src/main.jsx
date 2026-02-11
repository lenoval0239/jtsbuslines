import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "./styles/index.css";
import App from "./App.jsx";

import Navbar from "./components/Navbar.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="topPage">
      <Navbar />
      <LandingPage />
    </div>
    <About />
    <Services />
    {/* <App /> */}
  </StrictMode>,
);
