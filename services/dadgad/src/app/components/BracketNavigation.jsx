import { useContext } from 'react';
import { Context } from '../context/BracketContext';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';

function BracketNavigation() {
  const value = useContext(Context);
  const [state, dispatch] = value;
  const playRound = state.currentRound || state.round;
  const canGoPrevious = state.round > 1;
  const canGoNext = state.round < playRound;

  const handlePrevious = () => {
    if (!canGoPrevious) {
      return;
    }
    dispatch({ type: 'setRound', payload: { round: state.round - 1 } });
  };

  const handleNext = () => {
    if (!canGoNext) {
      return;
    }
    dispatch({ type: 'setRound', payload: { round: state.round + 1 } });
  };

  const roundLabel = Object.keys(state.championshipBracket || {}).length
    && state.round >= 5
    ? `Championship · Round ${state.round}`
    : `Round ${state.round}`;

  return (
    <div className="bracket-nav d-flex align-items-center justify-content-between py-3">
      <button
        type="button"
        onClick={handlePrevious}
        disabled={!canGoPrevious}
        className={`btn px-3 ${canGoPrevious ? 'btn-primary' : 'btn-secondary'}`}
        aria-label="View previous round"
      >
        <FontAwesomeIcon icon={faArrowLeft} className="me-2" aria-hidden="true" />
        Previous
      </button>
      <p className="mb-0 text-center fw-semibold" aria-live="polite">
        {roundLabel}
        {state.round < playRound ? ' (browsing)' : ''}
      </p>
      <button
        type="button"
        onClick={handleNext}
        disabled={!canGoNext}
        className={`btn px-3 ${canGoNext ? 'btn-primary' : 'btn-secondary'}`}
        aria-label="View next round"
      >
        Next
        <FontAwesomeIcon icon={faArrowRight} className="ms-2" aria-hidden="true" />
      </button>
    </div>
  );
}

export default BracketNavigation;
