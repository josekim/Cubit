import panda from "@pandacss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// transform turns the app's own css() calls into plain class names, for less JavaScript.
export default defineConfig({ plugins: [react(), panda({ transform: true })] });
