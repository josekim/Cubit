import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { chromium } from "playwright";

/**
 * Opens both built example apps in a browser, to catch what a passing build can hide: missing
 * styles, a dark mode that doesn't switch, or a focus ring that got lost. `pnpm check:examples`
 * builds them first.
 */
const apps = [
  { name: "next", port: 4310, page: ["rgb(255, 255, 255)", "rgb(21, 23, 28)"] },
  // This one brings its own theme.
  { name: "vite", port: 4311, page: ["rgb(251, 248, 255)", "rgb(26, 18, 38)"] },
];

async function waitUntilUp(url: string) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => {
        setTimeout(resolve, 100);
      });
    }
  }
  throw new Error(`${url} didn't start`);
}

const browser = await chromium.launch();

async function checkApp({ name, port, page: [light, dark] }: (typeof apps)[number]) {
  const bin = name === "next" ? ["next", "start", "-p"] : ["vite", "preview", "--port"];
  const server = spawn(`node_modules/.bin/${bin[0]}`, [...bin.slice(1), String(port)], {
    cwd: new URL(name, import.meta.url),
    stdio: ["ignore", "ignore", "inherit"],
  });

  const page = await browser.newPage({ colorScheme: "light", reducedMotion: "reduce" });
  try {
    const url = `http://localhost:${port}`;
    await waitUntilUp(url);
    await page.goto(url);
    await page.getByRole("heading").waitFor();
    const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

    assert.equal(await background(), light, `${name}: light page color`);
    await page.emulateMedia({ colorScheme: "dark" });
    assert.equal(await background(), dark, `${name}: dark page color follows the device`);
    await page.evaluate(() => {
      document.documentElement.dataset.theme = "light";
    });
    assert.equal(await background(), light, `${name}: data-theme wins over the device`);

    await page.keyboard.press("Tab");
    const skipLink = await page.evaluate(() => {
      const element = document.activeElement;
      if (!element) {
        return undefined;
      }
      const { outlineStyle, outlineWidth, transitionDuration } = getComputedStyle(element);
      const visible = element.getBoundingClientRect().top >= 0;
      return { text: element.textContent, outlineStyle, outlineWidth, transitionDuration, visible };
    });
    assert.deepEqual(
      skipLink,
      {
        text: "Skip to content",
        outlineStyle: "solid",
        outlineWidth: "2px",
        transitionDuration: "0s",
        visible: true,
      },
      `${name}: the skip link shows, with a focus ring and reduced motion`,
    );
    process.stdout.write(`✓ ${name}\n`);
  } finally {
    // Next.js waits for open connections before it stops.
    await page.close();
    server.kill();
    await once(server, "exit");
  }
}

try {
  await Promise.all(apps.map(checkApp));
} finally {
  await browser.close();
}
