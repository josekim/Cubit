import { createRoot } from "react-dom/client";
import { Page } from "./page.tsx";
import "./index.css";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(<Page />);
}
