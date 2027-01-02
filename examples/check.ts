import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { chromium, type Locator } from "playwright";

/**
 * Opens both built example apps in a browser, to catch what a passing build can hide: missing
 * styles, a dark mode that doesn't switch, a focus ring that got lost, or something that a strict
 * content security policy blocks. `pnpm check:examples`
 * builds them first.
 */
const apps = [
  {
    name: "next",
    port: 4310,
    text: "16px",
    page: ["rgb(255, 255, 255)", "rgb(12, 10, 9)"],
    primary: ["44px", "13px", "19.5px", "500", "0.598px"],
    textButton: ["44px", "13px", "19.5px", "500", "0.598px"],
  },
  // This one brings its own theme.
  {
    name: "vite",
    port: 4311,
    text: "18px",
    page: ["rgb(251, 248, 255)", "rgb(26, 18, 38)"],
    primary: ["56px", "17px", "20.4px", "700", "0.34px"],
    // Only its text size is its own. The height is the theme's for all controls.
    textButton: ["48px", "15px", "22.5px", "500", "0.69px"],
  },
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

async function checkApp({
  name,
  port,
  text,
  page: [light, dark],
  primary,
  textButton,
}: (typeof apps)[number]) {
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
    const buttonLook = (button: Locator) =>
      button.evaluate((element) => {
        const style = getComputedStyle(element);
        const { minHeight, fontSize: size, lineHeight, fontWeight, letterSpacing } = style;
        return [minHeight, size, lineHeight, fontWeight, letterSpacing];
      });
    const logBook = page.getByRole("link", { name: "Log a Book" });
    assert.deepEqual(await buttonLook(logBook), primary, `${name}: primary button`);
    const clearBooks = page.getByRole("button", { name: "Clear Books" });
    assert.deepEqual(await buttonLook(clearBooks), textButton, `${name}: text button`);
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
    // High contrast mode drops the color behind the tick.
    await page.emulateMedia({ forcedColors: "active" });
    const tick = await page.getByLabel("Show it to friends").evaluate((box) => ({
      color: getComputedStyle(box.nextElementSibling!).stroke,
      behind: getComputedStyle(box).backgroundColor,
    }));
    assert.notEqual(tick.color, tick.behind, `${name}: the tick shows in high contrast mode`);
    await page.emulateMedia({ forcedColors: "none" });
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
