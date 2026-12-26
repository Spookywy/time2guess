import TeamName from "./teamName";
import type { StandingsProps } from "./types";
import { getCardSize, rounds } from "./utils";

export default function MobileStandings({
  standings,
  leaders,
}: StandingsProps) {
  const size = getCardSize(standings.length);
  const compact = standings.length >= 4;

  return (
    <ol
      aria-label="Classement des équipes"
      className={`flex w-full flex-col tabular-nums sm:hidden ${size.list}`}
    >
      {standings.map(({ team, scores, total }) => {
        const isLeader = leaders.includes(team);
        return (
          <li
            key={team}
            className={`flex flex-col rounded-2xl border-2 ${size.card} ${
              isLeader
                ? "border-dark-orange bg-white/80"
                : "border-transparent bg-white/50"
            }`}
          >
            <div className="flex items-center justify-between font-extrabold">
              <h2 className={standings.length === 2 ? "text-2xl" : "text-xl"}>
                <TeamName team={team} isLeader={isLeader} />
              </h2>
              <p className={size.total}>
                {total}{" "}
                <span className="text-base font-semibold leading-none">
                  {total === 1 ? "pt" : "pts"}
                </span>
              </p>
            </div>
            <dl className="grid grid-cols-3 divide-x divide-black/10">
              {rounds.map((n) => (
                <div
                  key={n}
                  className={
                    compact ? "flex items-center justify-center gap-2" : ""
                  }
                >
                  <dt
                    className="text-sm font-semibold opacity-75"
                    aria-label={`Manche ${n}`}
                  >
                    {compact ? `M${n}` : `Manche ${n}`}
                  </dt>
                  <dd
                    className={
                      standings.length === 2
                        ? "text-xl font-bold"
                        : "text-lg font-bold leading-6"
                    }
                  >
                    {scores[n - 1] ?? (
                      <>
                        <span className="sr-only">À venir</span>
                        <span aria-hidden="true" className="opacity-40">
                          –
                        </span>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ol>
  );
}
