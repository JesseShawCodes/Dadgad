import { React, useContext } from 'react';
import { useParams } from 'next/navigation';

import { Context } from '../../context/BracketContext';
import WarningMessage from '../WarningMessage';
import { normalizeArtistHandle } from '../../services/artistHandle';
import { getStoredArtistBracket } from '../../services/userBracketLocalStorage';

function InProgressBracket() {
  const { handle } = useParams();
  const artistHandle = normalizeArtistHandle(handle);
  const value = useContext(Context);
  const [, dispatch] = value;
  const storedBracket = getStoredArtistBracket(artistHandle);
  const isCompleted = Boolean(storedBracket?.champion);

  const showInProgressBracket = () => {
    const inProgressBracket = getStoredArtistBracket(artistHandle);
    if (!inProgressBracket) {
      return;
    }

    const championshipBracket = inProgressBracket.championshipBracket || {};
    const hasChampionship = Object.keys(championshipBracket).length > 0;
    // Legacy saves may store round 5/6 without championship data; fall back so Group does not crash.
    const resumeRound = (!hasChampionship && inProgressBracket.round > 4)
      ? 4
      : inProgressBracket.round;

    dispatch({ type: 'setRound', payload: { round: resumeRound } });
    dispatch({ type: 'setCurrentRound', payload: { currentRound: resumeRound } });
    dispatch({ type: 'setBracket', payload: { bracket: inProgressBracket.bracket } });
    dispatch({
      type: 'setCurrentRoundProgres',
      payload: { currentRoundProgres: inProgressBracket.currentRoundProgres },
    });
    dispatch({
      type: 'setChampionshipBracket',
      payload: { championshipBracket },
    });
    dispatch({
      type: 'setChampion',
      payload: { champion: inProgressBracket.champion || undefined },
    });
  };

  return (
    <>
      <WarningMessage
        message={
          isCompleted
            ? 'You have a completed bracket saved for this artist.'
            : 'You currently have a bracket in progress for this artist.'
        }
        type="info"
      />
      <button type="button" className="btn btn-primary" onClick={showInProgressBracket}>
        {isCompleted ? 'Show Completed Bracket' : 'Show In Progress Bracket'}
      </button>
    </>
  );
}

export default InProgressBracket;
