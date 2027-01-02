import cubit from "@cubit-design/react/lint";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [cubit], settings: cubit.settings });
