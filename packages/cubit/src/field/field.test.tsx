import { renderToString } from "react-dom/server";
import { expect, expectTypeOf, test } from "vitest";
import { CheckboxGroup } from "../checkbox-group/checkbox-group.tsx";
import { TextField, type TextFieldProps } from "../text-field/text-field.tsx";

test("a field always has a label, and its look and state can't be passed in", () => {
  // @ts-expect-error a field without a label
  renderToString(<TextField name="title" />);
  expectTypeOf<TextFieldProps>().not.toHaveProperty("className");
  expectTypeOf<TextFieldProps>().not.toHaveProperty("aria-invalid");
  // These have a component of their own, or none.
  expectTypeOf<"checkbox">().not.toExtend<NonNullable<TextFieldProps["type"]>>();
});

test("the label belongs to the field, also with an id of the app's own", () => {
  const html = renderToString(<TextField id="title" label="Title" error="Enter a title." />);
  expect(html).toContain('for="title"');
  expect(html).toContain('id="title"');
  expect(html).toContain('aria-describedby="title-error"');
});

test("no error means no message and no invalid state", () => {
  for (const error of [undefined, null, ""]) {
    const html = renderToString(<TextField label="Title" error={error} />);
    expect(html).not.toContain("alert");
    expect(html).not.toMatch(/ aria-\w+=/);
  }
});

test("a group starts with its default values checked", () => {
  const html = renderToString(
    <CheckboxGroup
      label="Days"
      name="day"
      options={[
        { value: "1", label: "Monday" },
        { value: "2", label: "Tuesday" },
      ]}
      defaultValue={["2"]}
    />,
  );
  expect(html.match(/checked=""/g)).toHaveLength(1);
  expect(html).toMatch(/checked=""[^>]*value="2"|value="2"[^>]*checked=""/);
});
