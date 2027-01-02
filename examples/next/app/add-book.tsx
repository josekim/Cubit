import { Button, Checkbox, CheckboxGroup, Select, TextArea, TextField } from "@cubit-design/react";
import { Stack } from "@cubit-design/react/jsx";

async function addBook(form: FormData) {
  "use server";
  // A real app saves it here.
  await Promise.resolve(form.get("title"));
}

/** A form that needs no JavaScript in the browser: its fields render on the server. */
export function AddBook() {
  return (
    <form action={addBook}>
      <Stack gap="4">
        <TextField label="Title" name="title" required />
        <TextField label="Finished on" name="finished" type="date" />
        <Select label="Shelf" name="shelf">
          <optgroup label="Novels">
            <option value="classics">Classics</option>
            <option value="mystery">Mystery</option>
          </optgroup>
        </Select>
        <TextArea label="Review" name="review" hint="A line or two is enough." />
        <CheckboxGroup
          label="Read on"
          name="day"
          options={[
            { value: "weekdays", label: "Weekdays" },
            { value: "weekends", label: "Weekends" },
          ]}
        />
        <Checkbox label="Show it to friends" name="shared" />
        <Button type="submit">Add Book</Button>
      </Stack>
    </form>
  );
}
