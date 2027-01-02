import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { styled } from "../../styled-system/jsx/index.js";
import { Badge } from "../badge/badge.tsx";
import { ButtonLink } from "../button-link/button-link.tsx";
import { Button } from "../button/button.tsx";
import { Card } from "./card.tsx";
import { Progress } from "../progress/progress.tsx";

const meta = preview.meta({ title: "Card", component: Card });

const Heading = styled("h2", { base: { textStyle: "lg" } });

/** Everything that may go in a card, so the checks cover it on each background. */
const contents = (
  <>
    <Heading>12 books read.</Heading>
    <styled.p css={{ color: "text.muted" }}>28 to go by December.</styled.p>
    <Progress
      label="Books read this year"
      value={12}
      max={40}
      marker={{ value: 18, label: "Steady pace: 18 books" }}
    />
    <Badge tone="attention">Behind</Badge>
    <styled.div css={{ display: "flex", flexWrap: "wrap", gap: "4" }}>
      <ButtonLink href="#log">Log a Book</ButtonLink>
      <Button variant="text">Change Goal</Button>
    </styled.div>
  </>
);

export const Plain = meta.story({ args: { children: contents } });
export const Quiet = meta.story({ args: { tone: "quiet", children: contents } });
export const Accent = meta.story({ args: { tone: "accent", children: contents } });

/** The red part of an rgb() color, from 0 to 255. */
const brightness = (color: string) => Number(/\d+/.exec(color)?.[0]);

/** Dark on a light page too, with everything inside it following. */
export const Dark = meta.story({
  args: { tone: "dark", children: contents },
  play: async ({ canvas, canvasElement }) => {
    const card = canvasElement.querySelector("[data-theme=dark]");
    await expect(card).toHaveStyle({ colorScheme: "dark" });

    const button = canvas.getByRole("button");
    await expect(brightness(getComputedStyle(button).color)).toBeGreaterThan(200);
    const bar = canvas.getByRole("progressbar");
    await expect(brightness(getComputedStyle(bar).borderColor)).toBeGreaterThan(120);
  },
});
