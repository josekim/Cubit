import cubit from "cubit/lint";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [cubit], settings: cubit.settings });
