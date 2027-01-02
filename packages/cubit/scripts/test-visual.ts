// Runs the tests, with screenshots, in the same container as CI. Needs Docker.
//   pnpm test:visual            compares with what is saved
//   pnpm test:visual --update   saves new screenshots and screen reader text
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const repo = new URL("../../../", import.meta.url).pathname;
const workflow = readFileSync(`${repo}.github/workflows/checks.yml`, "utf8");
const image = /mcr\.microsoft\.com\/playwright:\S+/.exec(workflow)?.[0];
if (!image) {
  throw new Error("Can't find the Playwright image in checks.yml");
}
const update = process.argv.includes("--update");

// Works on a copy, because node_modules from a Mac doesn't run in the container. Removing what was
// saved first also drops those of stories that are gone.
const script = `
  set -e
  mkdir /work && cd /repo
  tar --exclude=node_modules --exclude=.git --exclude=.next --exclude=dist --exclude=.vitest -cf - . | tar -xf - -C /work
  cd /work
  corepack enable
  pnpm install --frozen-lockfile --store-dir /store
  ${update ? "rm -rf packages/cubit/screenshots packages/cubit/screen-reader" : ""}
  status=0
  pnpm --filter ./packages/cubit exec vitest run ${update ? "--update" : ""} || status=$?
  save() {
    rm -rf "/repo/packages/cubit/$1"
    if [ -d "packages/cubit/$1" ]; then
      cp -r "packages/cubit/$1" "/repo/packages/cubit/$1"
      chown -R --reference=/repo "/repo/packages/cubit/$1"
    fi
  }
  save .vitest
  ${update ? 'if [ "$status" = 0 ]; then save screenshots; save screen-reader; fi' : ""}
  exit $status
`;

const { status, error } = spawnSync(
  "docker",
  [
    "run",
    "--rm",
    "--ipc=host",
    "--platform=linux/amd64",
    "-e",
    "CI=true",
    "-e",
    "VISUAL=true",
    "-e",
    "COREPACK_ENABLE_DOWNLOAD_PROMPT=0",
    "-v",
    `${repo}:/repo`,
    "-v",
    "cubit-pnpm-store:/store",
    image,
    "bash",
    "-c",
    script,
  ],
  { stdio: "inherit" },
);
if (error) {
  throw error;
}
process.exitCode = status ?? 1;
