import { expectTypeOf, test } from "vitest";
import type { RootProps } from "./props.ts";

test("leaves out the props that could restyle a component or inject HTML", () => {
  expectTypeOf<RootProps<"a">>().toHaveProperty("href");
  expectTypeOf<RootProps<"a">>().not.toHaveProperty("className");
  expectTypeOf<RootProps<"a">>().not.toHaveProperty("style");
  expectTypeOf<RootProps<"a">>().not.toHaveProperty("dangerouslySetInnerHTML");
});
