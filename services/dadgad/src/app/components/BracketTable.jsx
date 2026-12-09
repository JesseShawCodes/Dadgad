import React, { useContext, useMemo } from 'react';
import Group from './Group';
import Championship from './Championship';
import { Context } from '../context/BracketContext';
import { isObjectEmpty } from '../services/dataService';
import ProgressCircle from './ProgressCircle';
import Champion from './Champion';
import BracketNavigation from './BracketNavigation';
import ShareBracketButton from './ShareBracketButton';

function BracketTable() {
  const value = useContext(Context);
  const [state, dispatch] = value;
  const championshipRound = !isObjectEmpty(state.championshipBracket);
  const isBrowsing = state.currentRound > 0 && state.round < state.currentRound;

  const roundHeader = championshipRound && state.round >= 5
    ? 'Championship Round'
    : `Round ${state.round}`;

  const groupsList = state.groups;

  const liveMessage = useMemo(() => {
    if (state.champion?.song?.attributes?.name) {
      return `Champion crowned: ${state.champion.song.attributes.name}`;
    }
    if (isBrowsing) {
      return `Browsing round ${state.round}. Return to round ${state.currentRound} to keep picking.`;
    }
    return `Playing round ${state.round}. Progress ${Math.round(Number(state.currentRoundProgres) * 100) || 0} percent.`;
  }, [state.champion, state.round, state.currentRound, state.currentRoundProgres, isBrowsing]);

  const groupContainer = (groupName, stateContainer) => {
    let group;
    if (typeof (groupName) === 'object') {
      group = groupName.name;
    } else {
      group = groupName;
    }
    const round = `round${stateContainer.round}`;

    const matchups = stateContainer.bracket?.[group]?.[round];
    if (!matchups?.roundMatchups) {
      return null;
    }

    return <Group groupName={group} matchups={matchups} key={group} round={round} />;
  };

  return (
    <>
      <div className="bracket-live-region" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>
      <BracketNavigation />
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <h2 className="my-0">
          {roundHeader}
        </h2>
        <ShareBracketButton />
      </div>
      {!championshipRound && (
        <div className="bracket-group-filters" role="group" aria-label="Filter bracket groups">
          <button
            type="button"
            className={`btn btn-sm ${state.selectedGroup === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => dispatch({ type: 'setSelectedGroup', payload: { selectedGroup: 'all' } })}
          >
            All groups
          </button>
          {groupsList.map((group) => (
            <button
              key={`filter-${group.name}`}
              type="button"
              className={`btn btn-sm ${state.selectedGroup === group.name ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => dispatch({ type: 'setSelectedGroup', payload: { selectedGroup: group.name } })}
            >
              {group.name}
            </button>
          ))}
        </div>
      )}
      {
        !state.champion ? <ProgressCircle /> : null
      }
      {
        championshipRound === true && state.round >= 5 ? <Championship />
          : state.selectedGroup === 'all'
            ? groupsList
              .map((group) => (
                <div key={`group-container-${group.name}`}>
                  {groupContainer(group, state)}
                </div>
              ))
            : Object.entries(state.bracket).map(([group]) => (
              state.selectedGroup === group
                ? (
                  <div key={`group-container-${group}`}>
                    {groupContainer(group, state)}
                  </div>
                )
                : null))
      }
      {
        state.champion ? <Champion /> : null
      }
    </>
  );
}

export default BracketTable;
