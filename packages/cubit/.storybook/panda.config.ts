import { defineConfig } from "@pandacss/dev";
import config from "../panda.config.ts";

// Cubit's own config, plus the styles that only stories use.
export default defineConfig({ ...config, exclude: [] });
