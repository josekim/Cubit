import preview from "../../.storybook/preview";
import { styled } from "../../styled-system/jsx/index.js";
import { Badge } from "./badge.tsx";

const meta = preview.meta({ title: "Badge", component: Badge });

const Row = styled("div", { base: { display: "flex", flexWrap: "wrap", gap: "6" } });

export const Tones = meta.story({
  render: () => (
    <Row>
      <Badge>Draft</Badge>
      <Badge tone="done">Returned</Badge>
      <Badge tone="attention">Overdue</Badge>
      <Badge tone="pending">On hold</Badge>
      <Badge tone="info">New</Badge>
    </Row>
  ),
});

export const Categories = meta.story({
  render: () => (
    <Row>
      <Badge category={1}>Fiction</Badge>
      <Badge category={2}>History</Badge>
      <Badge category={3}>Cooking</Badge>
      <Badge category={4}>Science</Badge>
    </Row>
  ),
});

export const Pills = meta.story({
  render: () => (
    <Row>
      <Badge category={1} variant="pill">
        Fiction
      </Badge>
      <Badge category={2} variant="pill">
        History
      </Badge>
      <Badge category={3} variant="pill">
        Cooking
      </Badge>
      <Badge category={4} variant="pill">
        Science
      </Badge>
    </Row>
  ),
});

const Panel = styled("div", { base: { p: "4", bg: "accent.subtle" } });

/** On a colored background, where a tinted pill could fade away. */
export const PlainPills = meta.story({
  render: () => (
    <Panel>
      <Row>
        <Badge category={1} variant="plainPill">
          Fiction
        </Badge>
        <Badge category={2} variant="plainPill">
          History
        </Badge>
        <Badge category={3} variant="plainPill">
          Cooking
        </Badge>
        <Badge category={4} variant="plainPill">
          Science
        </Badge>
      </Row>
    </Panel>
  ),
});
