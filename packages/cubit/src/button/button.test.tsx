import type { ComponentProps } from "react";
import { renderToString } from "react-dom/server";
import { expect, expectTypeOf, test } from "vitest";
import { ButtonLink, type ButtonLinkProps } from "../button-link/button-link.tsx";
import { Button } from "./button.tsx";

test("a busy or disabled button can't send its form", () => {
  const busy = renderToString(
    <Button type="submit" formAction="/save" pending pendingText="Saving…">
      Save
    </Button>,
  );
  expect(busy).toContain('type="button"');
  expect(busy).not.toContain("/save");
  expect(
    renderToString(
      <Button type="submit" disabled>
        Save
      </Button>,
    ),
  ).toContain('type="button"');
  expect(renderToString(<Button type="submit">Save</Button>)).toContain('type="submit"');

  // @ts-expect-error a pending button has to say what it's doing
  renderToString(<Button pending>Save</Button>);
});

function RouterLink({
  prefetch,
  children,
  ...props
}: ComponentProps<"a"> & { prefetch?: boolean }) {
  return (
    <a data-prefetch={prefetch} {...props}>
      {children}
    </a>
  );
}

test("ButtonLink renders the router's own link, with its props checked", () => {
  const html = renderToString(
    <ButtonLink as={RouterLink} href="/log" prefetch={false}>
      Log a Book
    </ButtonLink>,
  );
  expect(html).toContain('href="/log"');
  expect(html).toContain('data-prefetch="false"');
});

test("React blocks a link that would run code", () => {
  const fromUser = "javascript:alert(1)";
  const html = renderToString(<ButtonLink href={fromUser}>Log a Book</ButtonLink>);
  expect(html).not.toContain("alert");
});

test("ButtonLink only takes the props of the link it renders", () => {
  expectTypeOf<ButtonLinkProps<typeof RouterLink>>().toHaveProperty("prefetch");
  expectTypeOf<ButtonLinkProps>().not.toHaveProperty("prefetch");
  expectTypeOf<ButtonLinkProps>().not.toHaveProperty("className");
});
