import { Button, Checkbox, ErrorMessage, Select, TextField } from "@cubit-design/react";
import { Stack } from "@cubit-design/react/jsx";
import { useState } from "react";

export function AddBook() {
  const [error, setError] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setError("That didn't save. Try again.");
      }}
    >
      <Stack gap="4">
        <TextField label="Title" name="title" required />
        <Select label="Shelf" name="shelf">
          <option value="classics">Classics</option>
          <option value="mystery">Mystery</option>
        </Select>
        <Checkbox label="Show it to friends" name="shared" />
        <Button type="submit">Add Book</Button>
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </Stack>
    </form>
  );
}
