import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { SkipLink } from "./skip-link.tsx";

test("points at the main element, and styling can't be passed in", () => {
  // @ts-expect-error className isn't a prop
  const html = renderToString(<SkipLink target="content" className="mine" />);

  expect(html).toContain('href="#content"');
  expect(html).toContain("Skip to content");
  expect(html).not.toContain("mine");
});
