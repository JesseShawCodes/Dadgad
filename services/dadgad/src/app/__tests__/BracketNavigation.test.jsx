import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import BracketNavigation from '../components/BracketNavigation';
import { Context } from '../context/BracketContext';

describe('BracketNavigation', () => {
  it('disables next past the playable round and previous on round 1', () => {
    const dispatch = jest.fn();
    const state = {
      round: 1,
      currentRound: 2,
      championshipBracket: {},
    };

    render(
      <Context.Provider value={[state, dispatch]}>
        <BracketNavigation />
      </Context.Provider>,
    );

    expect(screen.getByRole('button', { name: 'View previous round' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'View next round' })).toBeEnabled();

    fireEvent.click(screen.getByRole('button', { name: 'View next round' }));
    expect(dispatch).toHaveBeenCalledWith({
      type: 'setRound',
      payload: { round: 2 },
    });
  });

  it('allows browsing back without mutating round progress', () => {
    const dispatch = jest.fn();
    const state = {
      round: 2,
      currentRound: 2,
      championshipBracket: {},
    };

    render(
      <Context.Provider value={[state, dispatch]}>
        <BracketNavigation />
      </Context.Provider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'View previous round' }));
    expect(dispatch).toHaveBeenCalledWith({
      type: 'setRound',
      payload: { round: 1 },
    });
    expect(dispatch).not.toHaveBeenCalledWith(
      expect.objectContaining({ type: 'setCurrentRoundProgres' }),
    );
  });
});
