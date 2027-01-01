import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Dialog } from "./dialog.tsx";

test("a dialog that starts open waits for the browser", () => {
  expect(renderToString(<Dialog open onClose={() => {}} title="Welcome back." />)).toBe("");
});
