import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ChampionshipApp } from "./ChampionshipApp.js";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChampionshipApp />
  </StrictMode>
);
