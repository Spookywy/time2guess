import SecondaryButton from "@/components/buttons/secondaryButton";
import type { RoundNumber, TeamResult } from "@/types/common";
import { faRankingStar, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import DesktopStandings from "./desktopStandings";
import MobileStandings from "./mobileStandings";
import { formatWinnerMessage, getStandings } from "./utils";

type RoundResultsProps = {
  round: RoundNumber;
  teamScores: TeamResult[];
  changeRound: () => void;
};

export default function RoundResults({
  round,
  teamScores,
  changeRound,
}: RoundResultsProps) {
  const router = useRouter();

  // Disable the play button for 3 seconds to prevent the user from clicking it accidentally
  const [playButtonIsDisabled, setPlayButtonIsDisabled] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setPlayButtonIsDisabled(false);
    }, 3000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const { standings, leaders } = getStandings(teamScores, round);
  const iconSize =
    standings.length === 2
      ? "text-7xl"
      : standings.length === 3
        ? "text-6xl"
        : "text-[2.5rem]";

  return (
    <div className="mx-4 mt-4 flex min-h-[calc(100%-var(--header-height))] flex-col items-center gap-3 pb-4 text-center text-2xl text-jet sm:gap-4 sm:pb-6">
      <h1 className="text-[clamp(1.5rem,8.5vw,3.75rem)] font-extrabold leading-tight text-dark-orange sm:leading-none">
        Fin de la manche {round}
      </h1>
      <div className="my-auto flex w-full max-w-2xl flex-col items-center gap-4 max-sm:[@media(max-height:659px)]:gap-2 sm:gap-5">
        <div className="flex flex-col items-center gap-2">
          <FontAwesomeIcon
            icon={round === 3 ? faTrophy : faRankingStar}
            className={`${iconSize} sm:text-6xl max-sm:[@media(max-height:659px)]:hidden`}
          />
          {round === 3 && (
            <p className="text-xl font-extrabold max-[359px]:text-lg sm:text-3xl">
              {formatWinnerMessage(leaders)}
            </p>
          )}
        </div>
        <MobileStandings standings={standings} leaders={leaders} />
        <DesktopStandings standings={standings} leaders={leaders} />
      </div>
      <SecondaryButton
        label={round === 3 ? "Nouvelle partie" : "Manche suivante"}
        onClick={round === 3 ? () => router.push("/") : changeRound}
        disabled={playButtonIsDisabled}
      />
    </div>
  );
}
