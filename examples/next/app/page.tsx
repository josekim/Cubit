import { Badge, ButtonLink, Card, Progress, SkipLink } from "@cubit-design/react";
import { Stack, styled } from "@cubit-design/react/jsx";
import Link from "next/link";
import { AddBook } from "./add-book";
import { GoalDialog } from "./goal-dialog";

export default function Page() {
  return (
    <>
      <SkipLink />
      <styled.main id="main" css={{ p: "4" }}>
        <Stack gap="4">
          <styled.h1 css={{ textStyle: "xl", fontWeight: "strong" }}>Cubit in Next.js</styled.h1>
          <Card tone="dark">
            <styled.h2 css={{ textStyle: "lg" }}>12 books read.</styled.h2>
            <Progress
              label="Books read this year"
              value={12}
              max={40}
              valueText="12 of 40 books"
              marker={{ value: 18, label: "Steady pace: 18 books" }}
            />
            <Badge tone="attention">Behind</Badge>
            <ButtonLink as={Link} href="/#main">
              Log a Book
            </ButtonLink>
            <GoalDialog />
          </Card>
          <AddBook />
        </Stack>
      </styled.main>
    </>
  );
}
