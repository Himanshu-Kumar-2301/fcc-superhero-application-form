import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import SuperheroForm from "./components/SuperheroForm";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SuperheroForm />
  </StrictMode>,
);
