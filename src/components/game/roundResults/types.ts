type Standing = {
  team: number;
  scores: number[];
  total: number;
};

export type StandingsProps = {
  standings: Standing[];
  leaders: number[];
};
