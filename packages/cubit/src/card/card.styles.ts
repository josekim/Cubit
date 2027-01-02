import { css } from "../../styled-system/css/index.js";

const base = css({
  display: "flex",
  flexDirection: "column",
  gap: "4",
  p: "6",
  borderRadius: "lg",
  color: "text",
});

const plain = css({ bg: "surface", border: "subtle" });
const tones = {
  plain,
  quiet: css({ bg: "surface.sunken" }),
  accent: css({ bg: "accent.subtle" }),
  // The same colors, which are dark inside data-theme="dark".
  dark: plain,
};

export type CardTone = keyof typeof tones;

export function cardStyles(tone: CardTone) {
  return `${base} ${tones[tone]}`;
}
