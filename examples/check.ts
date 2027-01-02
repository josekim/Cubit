import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { chromium } from "playwright";

/**
 * Opens both built example apps in a browser, to catch what a passing build can hide: missing
 * styles, a dark mode that doesn't switch, a focus ring that got lost, or something that a strict
 * content security policy blocks. `pnpm check:examples`
 * builds them first.
 */
const apps = [
  { name: "next", port: 4310, text: "16px", page: ["rgb(255, 255, 255)", "rgb(12, 10, 9)"] },
  // This one brings its own theme.
  { name: "vite", port: 4311, text: "18px", page: ["rgb(251, 248, 255)", "rgb(26, 18, 38)"] },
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

// No inline styles and no eval. Next.js adds inline scripts of its own, which a real app gives a nonce.
const CSP = "default-src 'self'; style-src 'self'; script-src 'self' 'unsafe-inline'";

const browser = await chromium.launch();

async function checkApp({ name, port, text, page: [light, dark] }: (typeof apps)[number]) {
  const bin = name === "next" ? ["next", "start", "-p"] : ["vite", "preview", "--port"];
  const server = spawn(`node_modules/.bin/${bin[0]}`, [...bin.slice(1), String(port)], {
    cwd: new URL(name, import.meta.url),
    stdio: ["ignore", "ignore", "inherit"],
  });

  const page = await browser.newPage({ colorScheme: "light", reducedMotion: "reduce" });
  try {
    const url = `http://localhost:${port}`;
    await waitUntilUp(url);
    const violations: string[] = [];
    page.on("console", (message) => {
      if (message.text().includes("Content Security Policy")) {
        violations.push(message.text());
      }
    });
    await page.route(`${url}/`, async (route) => {
      const response = await route.fetch();
      const headers = { ...response.headers(), "content-security-policy": CSP };
      await route.fulfill({ response, headers });
    });
    await page.goto(url);
    await page.getByRole("heading", { level: 1 }).waitFor();
    const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

    assert.equal(await background(), light, `${name}: light page color`);
    const fontSize = await page.evaluate(() => getComputedStyle(document.body).fontSize);
    assert.equal(fontSize, text, `${name}: text size`);
    if (name === "next") {
      // This one has global styles of its own, in a layer. They override Cubit's reset, not its components.
      const { margin, color } = await page.evaluate(() => {
        const style = (selector: string) => getComputedStyle(document.querySelector(selector)!);
        return { margin: style("h1").marginBottom, color: style("a[href='/#main']").color };
      });
      assert.equal(margin, "8px", "next: the app's own styles override the reset");
      assert.notEqual(color, "rgb(255, 0, 0)", "next: the app's own styles don't restyle Cubit");
    }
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

    // Real key presses, because only those close a dialog with Escape.
    const opener = page.getByRole("button", { name: "Clear Books" });
    await opener.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Clear all 12 books?" });
    const focused = page.locator(":focus");
    // Fails here if a dialog doesn't start on the safe choice.
    await dialog.getByRole("button", { name: "Cancel" }).and(focused).waitFor();
    for (const key of ["Tab", "Tab", "Tab", "Shift+Tab", "Shift+Tab"]) {
      await page.keyboard.press(key);
      assert.equal(await dialog.locator(":focus").count(), 1, `${name}: ${key} stays inside`);
    }
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "detached" });
    // Fails here if closing a dialog doesn't return focus.
    await opener.and(focused).waitFor();

    // The fields keep Cubit's look and can be found by their labels.
    await page.getByLabel("Title").fill("Emma");
    await page.getByLabel("Shelf").selectOption("Mystery");
    await page.getByText("Show it to friends").click();
    assert.ok(await page.getByLabel("Show it to friends").isChecked(), `${name}: checks the box`);
    const { appearance, height } = await page.getByLabel("Title").evaluate((field) => ({
      appearance: getComputedStyle(field).appearance,
      height: field.getBoundingClientRect().height,
    }));
    assert.equal(appearance, "none", `${name}: fields are styled`);
    assert.ok(height >= 44, `${name}: fields are tall enough to tap`);

    assert.deepEqual(violations, [], `${name}: works with a strict content security policy`);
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
