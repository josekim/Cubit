import { useState } from "react";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { Stack, styled } from "../../styled-system/jsx/index.js";
import { Button } from "../button/button.tsx";
import { ErrorMessage } from "./error-message.tsx";

const meta = preview.meta({ title: "ErrorMessage", component: ErrorMessage });

function SaveForm() {
  const [failed, setFailed] = useState(false);
  return (
    <Stack gap="4">
      <Button onClick={() => setFailed(true)}>Save Book</Button>
      {failed && (
        <ErrorMessage>That didn't save. Check your connection and try again.</ErrorMessage>
      )}
    </Stack>
  );
}

/** Appears after something went wrong, and is read out at once. Focus stays where it was. */
export const InAForm = meta.story({
  render: () => <SaveForm />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "That didn't save. Check your connection and try again.",
    );
    await expect(canvas.getByRole("button")).toHaveFocus();
  },
});

/** Below the row it belongs to. */
export const InARow = meta.story({
  render: () => (
    <styled.ul css={{ listStyle: "none" }}>
      <styled.li css={{ borderBlock: "subtle", py: "2" }}>
        <styled.div
          css={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            overflowWrap: "anywhere",
          }}
        >
          The Hobbit
          <Button variant="text">Undo</Button>
        </styled.div>
        <ErrorMessage>It's too late to undo this one.</ErrorMessage>
      </styled.li>
    </styled.ul>
  ),
});
