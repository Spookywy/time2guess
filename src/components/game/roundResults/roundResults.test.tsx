import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import RoundResults from "./index";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

afterEach(cleanup);

test("shows each team's total and round breakdown on its mobile card", () => {
  render(
    <RoundResults
      round={1}
      teamScores={[
        { round1: 0, round2: 0, round3: 0 },
        { round1: 40, round2: 0, round3: 0 },
      ]}
      changeRound={vi.fn()}
    />,
  );

  const cards = screen.getAllByRole("listitem");
  expect(cards).toHaveLength(2);
  const first = within(cards[0]);
  expect(
    first.getByRole("heading", { name: "Équipe 2 En tête" }),
  ).toBeDefined();
  expect(first.getByRole("paragraph").textContent).toBe("40 pts");
  expect(first.getAllByRole("term").map((label) => label.textContent)).toEqual([
    "Manche 1",
    "Manche 2",
    "Manche 3",
  ]);
  expect(first.getAllByText("À venir")).toHaveLength(2);
  expect(within(cards[1]).getAllByRole("definition")[0].textContent).toBe("0");
});

test("ranks teams by total and distinguishes a zero from an unplayed round", () => {
  render(
    <RoundResults
      round={2}
      teamScores={[
        { round1: 0, round2: 15, round3: 0 },
        { round1: 24, round2: 5, round3: 0 },
        { round1: 16, round2: 20, round3: 0 },
      ]}
      changeRound={vi.fn()}
    />,
  );

  expect(
    screen.getAllByRole("rowheader").map((cell) => cell.textContent),
  ).toEqual(["Équipe 3", "Équipe 2", "Équipe 1"]);
  const cards = screen.getAllByRole("listitem");
  expect(cards).toHaveLength(3);
  expect(within(cards[0]).getByText("Manche 2")).toBeDefined();
  expect(within(cards[0]).getByRole("paragraph").textContent).toBe("36 pts");
  const teamOne = within(screen.getByRole("row", { name: /Équipe 1/ }));
  expect(teamOne.getAllByRole("cell").map((cell) => cell.textContent)).toEqual([
    "0",
    "15",
    "–",
    "15",
  ]);
  expect(screen.getByRole("button", { name: "Manche suivante" })).toBeDefined();
});

test("marks each team tied for first in a four-team game", () => {
  render(
    <RoundResults
      round={3}
      teamScores={[
        { round1: 8, round2: 9, round3: 10 },
        { round1: 12, round2: 10, round3: 12 },
        { round1: 7, round2: 11, round3: 7 },
        { round1: 13, round2: 10, round3: 11 },
      ]}
      changeRound={vi.fn()}
    />,
  );

  expect(screen.getByText("Équipes 2 et 4 à égalité !")).toBeDefined();
  const cards = screen.getAllByRole("listitem");
  expect(cards).toHaveLength(4);
  expect(
    within(cards[0]).getByRole("term", { name: "Manche 3" }).textContent,
  ).toBe("M3");
  expect(
    within(screen.getByRole("list")).getAllByRole("img", { name: "En tête" }),
  ).toHaveLength(2);
  const leaders = screen.getAllByRole("row", { name: /En tête/ });
  expect(leaders).toHaveLength(2);
  for (const row of leaders) {
    expect(within(row).getByRole("cell", { name: "34" })).toBeDefined();
  }
  expect(screen.getByRole("button", { name: "Nouvelle partie" })).toBeDefined();
});
