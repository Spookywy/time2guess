import type { RoundNumber, TeamResult } from "@/types/common";

export const rounds: RoundNumber[] = [1, 2, 3];
const teamList = new Intl.ListFormat("fr");

export function getStandings(teamScores: TeamResult[], round: RoundNumber) {
  const standings = teamScores
    .map((score, index) => {
      const scores = rounds.slice(0, round).map((n) => score[`round${n}`]);
      return {
        team: index + 1,
        scores,
        total: scores.reduce((sum, points) => sum + points, 0),
      };
    })
    .sort((a, b) => b.total - a.total);
  const leaders = standings
    .filter(({ total }) => total === standings[0].total)
    .map(({ team }) => team);

  return { standings, leaders };
}

export function formatWinnerMessage(leaders: number[]) {
  return leaders.length === 1
    ? `L’équipe ${leaders[0]} gagne !`
    : `Équipes ${teamList.format(leaders.map(String))} à égalité !`;
}

export function getCardSize(teamCount: number) {
  if (teamCount === 2) {
    return {
      list: "gap-4",
      card: "gap-3 p-4",
      total: "text-4xl",
    };
  }
  if (teamCount === 3) {
    return {
      list: "gap-3 [@media(max-height:659px)]:gap-2",
      card: "gap-1.5 px-4 py-2 [@media(max-height:659px)]:py-1.5",
      total: "text-[2rem] leading-9",
    };
  }
  return {
    list: "gap-2 [@media(max-height:659px)]:gap-1.5",
    card: "gap-1 px-4 py-2.5 [@media(max-height:659px)]:py-1.5",
    total: "text-[1.75rem] leading-8",
  };
}
