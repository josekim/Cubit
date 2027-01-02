import type { Rule } from "oxlint/plugins-dev";

declare const plugin: {
  meta: { name: string };
  rules: Record<"no-focus-removal" | "no-raw-color", Rule>;
};
export default plugin;
