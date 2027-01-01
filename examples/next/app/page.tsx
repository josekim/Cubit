import { SkipLink } from "cubit";
import { Stack, styled } from "cubit/jsx";

export default function Page() {
  return (
    <>
      <SkipLink />
      <styled.main id="main" css={{ p: "4" }}>
        <Stack gap="4">
          <styled.h1 css={{ textStyle: "xl", fontWeight: "strong" }}>Cubit in Next.js</styled.h1>
          <styled.a
            href="#main"
            css={{ bg: "accent", color: "onAccent", p: "3", minH: "control", borderRadius: "md" }}
          >
            A link in the accent color
          </styled.a>
        </Stack>
      </styled.main>
    </>
  );
}
