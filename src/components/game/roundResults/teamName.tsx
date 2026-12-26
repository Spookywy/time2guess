import { faCrown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function TeamName({
  team,
  isLeader,
}: {
  team: number;
  isLeader: boolean;
}) {
  return (
    <>
      Équipe {team}
      {isLeader && (
        <FontAwesomeIcon
          icon={faCrown}
          aria-hidden={false}
          aria-label="En tête"
          className="ml-2 text-lg text-dark-orange sm:ml-3 sm:text-xl"
        />
      )}
    </>
  );
}
