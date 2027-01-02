import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { Progress } from "./progress.tsx";

const meta = preview.meta({ title: "Progress", component: Progress });

export const Default = meta.story({
  args: { label: "Importing books", value: 199, max: 200 },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole("progressbar", { name: "Importing books" });
    // Not 100% until it gets there.
    await expect(bar).toHaveAttribute("aria-valuetext", "99%");
  },
});

/** Compares the amount with a point that is named in words. */
export const WithMarker = meta.story({
  args: {
    label: "Books read this year",
    value: 12,
    max: 40,
    valueText: "12 of 40 books",
    marker: { value: 18, label: "Steady pace: 18 books" },
  },
  play: async ({ canvas, canvasElement }) => {
    const bar = canvas.getByRole("progressbar");
    await expect(bar).toHaveAttribute("aria-valuetext", "12 of 40 books");
    await expect(bar).toHaveAccessibleDescription("Steady pace: 18 books");

    const line = canvasElement.querySelector("rect")?.getBoundingClientRect();
    const { left, width } = bar.getBoundingClientRect();
    const center = ((line?.left ?? 0) + (line?.width ?? 0) / 2 - left) / width;
    await expect(center).toBeCloseTo(18 / 40, 2);
  },
});

/** For when a heading nearby already shows both. */
export const HiddenLabel = meta.story({
  args: { label: "Books read this year", value: 12, max: 40, hideLabel: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("progressbar", { name: "Books read this year" }),
    ).toBeInTheDocument();
  },
});

export const Empty = meta.story({ args: { label: "Books read", value: 0, max: 0 } });
export const Full = meta.story({ args: { label: "Books read", value: 45, max: 40 } });

/** For when text nearby already says how far from the marker it is. */
export const HiddenMarkerLabel = meta.story({
  args: {
    label: "Books read this year",
    value: 24,
    max: 40,
    valueText: "24 of 40 books",
    marker: { value: 18, label: "Steady pace: 18 books", hideLabel: true },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar")).toHaveAccessibleDescription(
      "Steady pace: 18 books",
    );
  },
});
