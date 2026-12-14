import React, { useContext } from 'react';
import { Context } from '../context/BracketContext';

function ProgressCircle() {
  const value = useContext(Context);
  const [state] = value;
  const progress = Math.round(Number(state.currentRoundProgres) * 100) || 0;

  return (
    <div
      className="set-size charts-container"
      role="progressbar"
      aria-label="Current round progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      aria-valuetext={`${progress} percent complete`}
    >
      <div className={`pie-wrapper progress-${progress}`}>
        <span className="label" data-testid="progress-circle-label">
          {progress}
          <span className="smaller">%</span>
        </span>
        <div className="pie">
          <div className="left-side half-circle"></div>
          <div className="right-side half-circle"></div>
        </div>
      </div>
    </div>
  );
}

export default ProgressCircle;
