/**
 * Lint rules for the gaps that jsx-a11y and Panda's own rules leave open.
 * Plain JavaScript, because Node doesn't strip types from files in node_modules.
 */

const RAW_COLOR =
  /#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/i;
// "#add" and "#face" are also links.
const LINK_KEYS = new Set(["href", "hash", "id", "to", "url"]);
const COLOR_ATTRIBUTES = new Set(["color", "fill", "stroke", "stopColor", "floodColor"]);

const OUTLINE_KEYS = new Set([
  "outline",
  "outlineStyle",
  "outlineWidth",
  "outlineColor",
  "focusRing",
  "focusVisibleRing",
]);
const NO_OUTLINE =
  /^\[?(?:none|hidden|0(?:px|rem|em)?|transparent)\]?!?(?:\s+none)?(?:\s*!important)?$/;

// `styled.button` is left alone, for the one-off that no component fits.
const REPLACEMENTS = new Map([
  ["button", "Button"],
  ["dialog", "Dialog"],
  ["progress", "Progress"],
  ["select", "Select"],
  ["textarea", "TextArea"],
]);

// By type. The ones left out, such as `hidden`, `radio` and `range`, have no component.
const INPUT_REPLACEMENTS = new Map([
  ["checkbox", "Checkbox"],
  ...["date", "email", "number", "password", "search", "tel", "text", "time", "url"].map(
    (type) => /** @type {const} */ ([type, "TextField"]),
  ),
]);

/**
 * Nothing when the type is only known while the app runs.
 * @param {any} node
 */
function replacementForInput(node) {
  if (node.attributes.some((/** @type {any} */ { type }) => type === "JSXSpreadAttribute")) {
    return undefined;
  }
  const type = node.attributes.find((/** @type {any} */ { name }) => name.name === "type");
  const types = type ? valuesIn(type.value).map(({ text }) => text) : ["text"];
  return types.length === 1 ? INPUT_REPLACEMENTS.get(types[0] ?? "") : undefined;
}

/** @param {any} node */
function keyName(node) {
  if (node.computed) {
    return undefined;
  }
  return node.key.type === "Identifier" ? node.key.name : String(node.key.value);
}

/**
 * Every string and number in a style value, including the ones per condition or behind a `? :`.
 * @param {any} node
 * @returns {{ node: any, text: string }[]}
 */
function valuesIn(node) {
  switch (node?.type) {
    case "Literal":
      return [{ node, text: String(node.value) }];
    case "TemplateLiteral":
      return node.quasis.map((/** @type {any} */ part) => ({ node, text: part.value.raw }));
    case "ObjectExpression":
      return node.properties.flatMap((/** @type {any} */ property) => valuesIn(property.value));
    case "ArrayExpression":
      return node.elements.flatMap(valuesIn);
    case "ConditionalExpression":
      return [...valuesIn(node.consequent), ...valuesIn(node.alternate)];
    case "LogicalExpression":
      return [...valuesIn(node.left), ...valuesIn(node.right)];
    case "TSAsExpression":
    case "TSSatisfiesExpression":
    case "JSXExpressionContainer":
      return valuesIn(node.expression);
    default:
      return [];
  }
}

export default {
  meta: { name: "cubit" },
  rules: {
    "prefer-component": {
      meta: {
        type: "suggestion",
        messages: {
          replace:
            "Use `{{component}}` from Cubit, which handles accessibility and the theme. If it really doesn't fit, write a one-off with `styled.{{element}}`.",
        },
      },
      /** @param {any} context */
      create(context) {
        return {
          /** @param {any} node */
          JSXOpeningElement(node) {
            const element = node.name.type === "JSXIdentifier" ? node.name.name : "";
            const component =
              element === "input" ? replacementForInput(node) : REPLACEMENTS.get(element);
            if (component) {
              context.report({
                node: node.name,
                messageId: "replace",
                data: { component, element },
              });
            }
          },
        };
      },
    },
    "no-raw-color": {
      meta: {
        type: "problem",
        messages: {
          raw: "Use a Cubit color such as `text` or `surface`. A raw color skips the contrast check and doesn't change in dark mode.",
        },
      },
      /** @param {any} context */
      create(context) {
        /** @param {any} value */
        const check = (value) => {
          // A nested object's own properties are visited separately.
          if (value?.type === "ObjectExpression") {
            return;
          }
          const raw = valuesIn(value).find(({ text }) => RAW_COLOR.test(text));
          if (raw) {
            context.report({ node: raw.node, messageId: "raw" });
          }
        };
        return {
          /** @param {any} node */
          Property(node) {
            if (!LINK_KEYS.has(keyName(node) ?? "")) {
              check(node.value);
            }
          },
          /** @param {any} node */
          JSXAttribute(node) {
            if (COLOR_ATTRIBUTES.has(node.name.name)) {
              check(node.value);
            }
          },
        };
      },
    },
    "no-focus-removal": {
      meta: {
        type: "problem",
        messages: {
          removed:
            "Keep the focus ring. Without it, people using a keyboard can't see where they are. Cubit already hides it for mouse clicks.",
        },
      },
      /** @param {any} context */
      create(context) {
        return {
          /** @param {any} node */
          Property(node) {
            if (!OUTLINE_KEYS.has(keyName(node) ?? "")) {
              return;
            }
            const removed = valuesIn(node.value).find(({ text }) => NO_OUTLINE.test(text));
            if (removed) {
              context.report({ node: removed.node, messageId: "removed" });
            }
          },
        };
      },
    },
  },
};
