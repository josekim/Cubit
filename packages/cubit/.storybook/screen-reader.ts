import { afterEach, expect } from "vitest";
import { commands, server } from "vitest/browser";

// Compares the names and roles every story gives screen readers with the saved ones, as they are
// after its `play` function.
afterEach(async ({ task }) => {
  const { filepath, name } = task.file;
  const root = filepath.slice(0, -name.length);
  const component = name.replace(/^.*\/|\.stories\.tsx$/g, "");
  // Playwright only lists the grouped options of a closed dropdown in WebKit, so that has a file of its own.
  const own = server.browser === "webkit" && document.querySelector("optgroup") ? "-webkit" : "";
  const saved = `${root}screen-reader/${component}/${task.name.replaceAll(" ", "-")}${own}.yml`;
  await expect(`${await commands.readAloud()}\n`).toMatchFileSnapshot(saved);
});
