import TeamName from "./teamName";
import type { StandingsProps } from "./types";
import { rounds } from "./utils";

export default function DesktopStandings({
  standings,
  leaders,
}: StandingsProps) {
  return (
    <table
      aria-label="Classement des équipes"
      className="hidden w-full table-fixed border-separate border-spacing-y-2 tabular-nums sm:table"
    >
      <thead className="text-lg">
        <tr>
          <th scope="col" className="w-[30%] pl-6 text-left">
            Classement
          </th>
          {rounds.map((n) => (
            <th scope="col" key={n}>
              Manche {n}
            </th>
          ))}
          <th scope="col" className="w-[18%]">
            Total
          </th>
        </tr>
      </thead>
      <tbody>
        {standings.map(({ team, scores, total }) => {
          const isLeader = leaders.includes(team);
          return (
            <tr key={team} className={isLeader ? "bg-white/80" : "bg-white/40"}>
              <th
                scope="row"
                className="whitespace-nowrap rounded-l-2xl py-4 pl-6 text-left"
              >
                <TeamName team={team} isLeader={isLeader} />
              </th>
              {rounds.map((n) =>
                n <= scores.length ? (
                  <td key={n}>{scores[n - 1]}</td>
                ) : (
                  <td key={n} aria-label="À venir" className="opacity-40">
                    –
                  </td>
                ),
              )}
              <td className="rounded-r-2xl text-3xl font-extrabold">{total}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
