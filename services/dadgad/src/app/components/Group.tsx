import { useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import Matchup from './Matchup';
import { Context } from '../context/BracketContext';
import type { RoundData } from '../api/types';

type GroupProps = {
  groupName: string;
  matchups: RoundData;
  round: string;
};

export default function Group({ groupName, matchups, round }: GroupProps) {
  const [state] = useContext(Context)!;

  const groupMatchups = matchups.roundMatchups ?? [];
  return (
    <div className={groupName} key={groupName}>
      <h2 className="mt-1">
        {groupName}
        {state.bracket[groupName][round].progress === 1 ? <FontAwesomeIcon icon={faCheckCircle} className="text-success" /> : null}
      </h2>
      <ul className="list-group">
        {groupMatchups.map((matchup, index) => {
          const song1 = matchup.attributes.song1;
          const song2 = matchup.attributes.song2;
          if (!song1 || !song2) {
            return null;
          }
          return (
            <li className="list-group-item border-0" key={matchup.matchupId}>
              <Matchup
                song1={song1}
                song2={song2}
                matchup={matchup}
                key={matchup.matchupId}
                groupName={groupName}
                index={index}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
