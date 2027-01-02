"use client";

import { Button, Dialog } from "@cubit-design/react";
import { useState } from "react";

export function GoalDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="text" onClick={() => setOpen(true)}>
        Clear Books
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Clear all 12 books?"
        closeText="Cancel"
        action={<Button onClick={() => setOpen(false)}>Clear Books</Button>}
      >
        <p>This starts your year over.</p>
      </Dialog>
    </>
  );
}
