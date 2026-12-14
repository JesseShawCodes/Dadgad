import { useContext } from 'react';
import Matchup from './Matchup';
import { Context } from '../context/BracketContext';

export default function Championship() {
  const [state] = useContext(Context)!;

  const roundMatchups = state.championshipBracket?.[`round${state.round}`]?.roundMatchups;

  return (
    <>
      {
        state.champion || !roundMatchups ? null : (
          <div key="Championship Round">
            <div>
          {roundMatchups.map((matchup, index) => {
            const song1 = matchup.attributes.song1;
            const song2 = matchup.attributes.song2;
            if (!song1 || !song2) {
              return null;
            }
            return (
              <Matchup
                song1={song1}
                song2={song2}
                matchup={matchup}
                key={matchup.matchupId}
                groupName="Championship Round"
                index={index}
              />
            );
          })}
            </div>
          </div>
        )
      }
    </>
  );
}
