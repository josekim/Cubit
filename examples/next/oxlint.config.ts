import cubit from "@josekim/cubit/lint";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [cubit], settings: cubit.settings });
