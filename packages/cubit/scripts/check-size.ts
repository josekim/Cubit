import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { build } from "vite";

/**
 * Measures the JavaScript each Cubit component adds to an app, and fails if one is over budget.
 * It counts gzipped bytes after minifying, without React, which the app already has. Most of a
 * component's first kilobyte is shared with the next one. Run `pnpm build` first.
 */
const DEFAULT_BUDGET = 3000;

/** For components that need more, such as a dialog, which brings its focus handling along. */
const budgets: Record<string, number> = {};

/** For all of Cubit's CSS. An app that turns on Panda's `optimize` gets less than this. */
const CSS_BUDGET = 5000;

const ENTRY = "virtual:size-check";

async function bundle(code: string) {
  const result = await build({
    configFile: false,
    logLevel: "error",
    plugins: [
      {
        name: "size-check",
        enforce: "pre",
        resolveId: (id) => (id === ENTRY ? `\0${ENTRY}` : undefined),
        load: (id) => (id === `\0${ENTRY}` ? code : undefined),
      },
    ],
    build: {
      write: false,
      rolldownOptions: {
        input: ENTRY,
        preserveEntrySignatures: "strict",
        external: [/^react/],
      },
    },
  });
  const output = [result].flat().flatMap((item) => ("output" in item ? item.output : []));
  return output.map((file) => (file.type === "chunk" ? file.code : "")).join("\n");
}

// By path, because this script is type checked before the package is built.
const components = Object.keys(await import(new URL("../dist/index.js", import.meta.url).href));
let failed = false;

const unused = await bundle(`import { ${components.join(", ")} } from "cubit";`);
if (unused.trim() !== "") {
  console.error("Importing Cubit without using it should add nothing, but it added:\n", unused);
  failed = true;
}

for (const name of components) {
  const size = gzipSync(await bundle(`export { ${name} } from "cubit";`)).length;
  const budget = budgets[name] ?? DEFAULT_BUDGET;
  const over = size > budget;
  failed ||= over;
  process.stdout.write(`${over ? "✗" : "✓"} ${name}: ${size} of ${budget} bytes\n`);
}

const cssFile = join(mkdtempSync(join(tmpdir(), "cubit-")), "cubit.css");
execFileSync("panda", ["cssgen", "--minify", "--outfile", cssFile]);
const cssSize = gzipSync(readFileSync(cssFile)).length;
failed ||= cssSize > CSS_BUDGET;
process.stdout.write(
  `${cssSize > CSS_BUDGET ? "✗" : "✓"} CSS: ${cssSize} of ${CSS_BUDGET} bytes\n`,
);

process.exitCode = failed ? 1 : 0;
