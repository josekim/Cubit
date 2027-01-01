import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { styled } from "../../styled-system/jsx/index.js";

const meta = preview.meta({ title: "Theme" });

const Sample = styled("p", {
  base: { p: "3", borderRadius: "md", border: "subtle" },
  variants: {
    color: {
      page: { bg: "page", color: "text" },
      surface: { bg: "surface", color: "text.muted" },
      sunken: { bg: "surface.sunken", color: "text.muted" },
      accent: { bg: "accent", color: "onAccent" },
      accentSubtle: { bg: "accent.subtle", color: "accent.text" },
      danger: { bg: "danger", color: "onDanger" },
      dangerSubtle: { bg: "danger.subtle", color: "danger.text" },
      successSubtle: { bg: "success.subtle", color: "success.text" },
      warningSubtle: { bg: "warning.subtle", color: "warning.text" },
    },
  },
});

/** Every background with a text color meant for it. */
export const Colors = meta.story({
  render: () => (
    <styled.div css={{ display: "grid", gap: "2" }}>
      <Sample color="page">text on page</Sample>
      <Sample color="surface">text.muted on surface</Sample>
      <Sample color="sunken">text.muted on surface.sunken</Sample>
      <Sample color="accent">onAccent on accent</Sample>
      <Sample color="accentSubtle">accent.text on accent.subtle</Sample>
      <Sample color="danger">onDanger on danger</Sample>
      <Sample color="dangerSubtle">danger.text on danger.subtle</Sample>
      <Sample color="successSubtle">success.text on success.subtle</Sample>
      <Sample color="warningSubtle">warning.text on warning.subtle</Sample>
    </styled.div>
  ),
});

/** Elements that aren't Cubit components still get a visible focus ring. */
export const FocusRing = meta.story({
  render: () => (
    <styled.button type="button" css={{ h: "control", px: "4" }}>
      A plain button
    </styled.button>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const button = canvas.getByRole("button");
    await expect(button).toHaveFocus();
    await expect(button).toHaveStyle({ outlineStyle: "solid", outlineWidth: "2px" });
  },
});
