import { useForm as useTanStackForm } from "@tanstack/react-form";
import { type ReactNode, useActionState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { useForm } from "react-hook-form";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import "../../.storybook/preview.css";
import { Button } from "../button/button.tsx";
import { Checkbox } from "../checkbox/checkbox.tsx";
import { CheckboxGroup } from "../checkbox-group/checkbox-group.tsx";
import { ErrorMessage } from "../error-message/error-message.tsx";
import { Select } from "../select/select.tsx";
import { TextArea } from "../text-area/text-area.tsx";
import { TextField } from "../text-field/text-field.tsx";

// The same form three times: in React Hook Form, in TanStack Form, and with only React.

interface Book {
  title: string;
  pages: string;
  shelf: string;
  review: string;
  days: string[];
  shared: boolean;
}

const empty: Book = { title: "", pages: "", shelf: "", review: "", days: [], shared: false };
const save = vi.fn<(book: Book) => void>();

const days = [
  { value: "1", label: "Monday" },
  { value: "2", label: "Tuesday" },
];
const shelves = (
  <>
    <option value="">Pick one</option>
    <option value="history">History</option>
    <option value="poetry">Poetry</option>
  </>
);

function HookForm() {
  const { register, handleSubmit, formState } = useForm<Book>({ defaultValues: empty });
  const { errors } = formState;
  return (
    <form noValidate onSubmit={(event) => void handleSubmit((book) => save(book))(event)}>
      <TextField
        label="Title"
        error={errors.title?.message}
        {...register("title", { required: "Enter a title." })}
      />
      <TextField label="Pages" type="number" {...register("pages")} />
      <Select label="Shelf" {...register("shelf")}>
        {shelves}
      </Select>
      <TextArea label="Review" {...register("review")} />
      <CheckboxGroup
        label="Days"
        options={days}
        error={errors.days?.message}
        {...register("days", { validate: (picked) => picked.length > 0 || "Pick a day." })}
      />
      <Checkbox label="Share it" {...register("shared")} />
      <Button type="submit">Save Book</Button>
    </form>
  );
}

function TanStackForm() {
  const form = useTanStackForm({
    defaultValues: empty,
    onSubmit: ({ value }) => save(value),
    // TanStack Form leaves moving focus to the app.
    onSubmitInvalid: () => {
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      });
    },
  });
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field
        name="title"
        validators={{ onSubmit: ({ value }) => (value ? undefined : "Enter a title.") }}
      >
        {(field) => (
          <TextField
            label="Title"
            name={field.name}
            value={field.state.value}
            onChange={(event) => field.handleChange(event.target.value)}
            onBlur={field.handleBlur}
            error={field.state.meta.errors[0]}
          />
        )}
      </form.Field>
      <form.Field name="pages">
        {(field) => (
          <TextField
            label="Pages"
            type="number"
            name={field.name}
            value={field.state.value}
            onChange={(event) => field.handleChange(event.target.value)}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <form.Field name="shelf">
        {(field) => (
          <Select
            label="Shelf"
            name={field.name}
            value={field.state.value}
            onChange={(event) => field.handleChange(event.target.value)}
            onBlur={field.handleBlur}
          >
            {shelves}
          </Select>
        )}
      </form.Field>
      <form.Field name="review">
        {(field) => (
          <TextArea
            label="Review"
            name={field.name}
            value={field.state.value}
            onChange={(event) => field.handleChange(event.target.value)}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <form.Field
        name="days"
        validators={{ onSubmit: ({ value }) => (value.length > 0 ? undefined : "Pick a day.") }}
      >
        {(field) => (
          <CheckboxGroup
            label="Days"
            options={days}
            name={field.name}
            value={field.state.value}
            onChange={({ target }) =>
              field.handleChange((before) =>
                target.checked
                  ? [...before, target.value]
                  : before.filter((day) => day !== target.value),
              )
            }
            onBlur={field.handleBlur}
            error={field.state.meta.errors[0]}
          />
        )}
      </form.Field>
      <form.Field name="shared">
        {(field) => (
          <Checkbox
            label="Share it"
            name={field.name}
            checked={field.state.value}
            onChange={(event) => field.handleChange(event.target.checked)}
            onBlur={field.handleBlur}
          />
        )}
      </form.Field>
      <Button type="submit">Save Book</Button>
    </form>
  );
}

let root: Root;

function show(form: ReactNode) {
  root.render(form);
}

beforeEach(() => {
  save.mockClear();
  root = createRoot(document.body.appendChild(document.createElement("div")));
});

afterEach(() => {
  root.unmount();
  document.body.replaceChildren();
});

const title = page.getByRole("textbox", { name: "Title" });
const submit = page.getByRole("button", { name: "Save Book" });

async function fillIn() {
  await userEvent.type(title, "Emma");
  await userEvent.type(page.getByRole("spinbutton", { name: "Pages" }), "474");
  await userEvent.selectOptions(page.getByRole("combobox", { name: "Shelf" }), "Poetry");
  await userEvent.type(page.getByRole("textbox", { name: "Review" }), "Witty.");
  await userEvent.click(page.getByText("Tuesday"));
  await userEvent.click(page.getByText("Share it"));
}

test.each([
  { library: "React Hook Form", form: <HookForm /> },
  { library: "TanStack Form", form: <TanStackForm /> },
])("$library shows errors, goes to the first one, and sends once", async ({ form }) => {
  show(form);
  await userEvent.click(submit);
  await expect.element(title).toHaveFocus();
  await expect.element(title).toHaveAccessibleDescription("Enter a title.");
  const alerts = page.getByRole("alert");
  await expect.element(alerts.first()).toHaveTextContent("Enter a title.");
  await expect.element(alerts.last()).toHaveTextContent("Pick a day.");

  // With only the group left wrong, focus goes to its first box.
  await userEvent.type(title, "x");
  await userEvent.click(submit);
  await expect.element(page.getByRole("checkbox", { name: "Monday" })).toHaveFocus();
  expect(save).not.toHaveBeenCalled();

  await userEvent.clear(title);
  await fillIn();
  await userEvent.click(submit);
  await expect
    .poll(() => save.mock.calls)
    .toEqual([
      [
        {
          title: "Emma",
          pages: "474",
          shelf: "poetry",
          review: "Witty.",
          days: ["2"],
          shared: true,
        },
      ],
    ]);
  await expect.element(alerts).not.toBeInTheDocument();
});

function ProgressiveForm() {
  const { register } = useForm<Pick<Book, "days">>({
    defaultValues: { days: [] },
    progressive: true,
  });
  return (
    <form>
      <CheckboxGroup
        label="Days"
        options={days}
        {...register("days", { required: "Pick a day." })}
      />
    </form>
  );
}

test("a required group doesn't make every box required", async () => {
  show(<ProgressiveForm />);
  const monday = page.getByRole("checkbox", { name: "Monday" });
  // Only then does React Hook Form know its rules, and pass them on as attributes.
  await userEvent.click(monday);
  await expect.element(monday).toBeChecked();
  await expect.element(monday).not.toBeRequired();
  await expect.element(page.getByRole("checkbox", { name: "Tuesday" })).not.toBeRequired();
});

const received = vi.fn<(entries: [string, FormDataEntryValue][]) => void>();

function PlainForm() {
  const [error, action] = useActionState(async (_previous: string | null, form: FormData) => {
    received([...form.entries()]);
    return Promise.resolve("That didn't save. Try again.");
  }, null);
  return (
    <form action={action}>
      <TextField label="Title" name="title" required />
      <TextField label="Pages" name="pages" type="number" />
      <Select label="Shelf" name="shelf">
        {shelves}
      </Select>
      <TextArea label="Review" name="review" />
      <CheckboxGroup label="Days" name="days" options={days} defaultValue={["1"]} />
      <Checkbox label="Share it" name="shared" />
      <Button type="submit">Save Book</Button>
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </form>
  );
}

test("a plain form with an action sends every field once, without a form library", async () => {
  received.mockClear();
  show(<PlainForm />);
  // The browser's own check for a required field.
  await userEvent.click(submit);
  await expect.element(title).toHaveFocus();
  expect(received).not.toHaveBeenCalled();

  await fillIn();
  await userEvent.click(submit);
  await expect.element(page.getByRole("alert")).toHaveTextContent("That didn't save. Try again.");
  expect(received.mock.calls).toEqual([
    [
      [
        ["title", "Emma"],
        ["pages", "474"],
        ["shelf", "poetry"],
        ["review", "Witty."],
        ["days", "1"],
        ["days", "2"],
        ["shared", "on"],
      ],
    ],
  ]);
});
