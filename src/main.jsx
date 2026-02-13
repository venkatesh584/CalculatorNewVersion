import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ScoreCount } from "./ScoreCount.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <h1 style={{ textAlign: "center" }}>Calculator</h1>
    <ScoreCount />
  </StrictMode>,
);
