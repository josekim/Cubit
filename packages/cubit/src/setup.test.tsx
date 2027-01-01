import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";

// Placeholder that proves unit tests work. Delete it with the first real component.
test("renders React in Node", () => {
  expect(renderToString(<p>Hello</p>)).toBe("<p>Hello</p>");
});
