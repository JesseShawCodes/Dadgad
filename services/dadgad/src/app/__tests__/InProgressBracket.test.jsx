/**
 * @file This file contains tests for the InProgressBracket component.
 * @summary The tests in this file verify that the InProgressBracket component renders correctly and that its functionality works as expected.
 * @description The tests use mock data and functions to simulate the component's behavior in a controlled environment.
 */

import { render, screen, fireEvent } from "@testing-library/react";
import InProgressBracket from "../components/song_list/InProgressBracket";
import { Context } from '../context/BracketContext';

// Mock the 'next/navigation' module to provide a consistent 'useParams' hook for tests.
jest.mock('next/navigation', () => ({
  useParams: () => ({ handle: 'test-artist' }),
}));

function installLocalStorage(userBracket) {
  const localStorageMock = {
    store: {
      userBracket: JSON.stringify(userBracket),
    },
    getItem(key) {
      return this.store[key] || null;
    },
    setItem(key, value) {
      this.store[key] = String(value);
    },
    removeItem(key) {
      delete this.store[key];
    },
    clear() {
      this.store = {};
    },
  };

  Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
    configurable: true,
  });
}

describe('In Progress Bracket Message', () => {
  it('renders the Inprogress Bracket Component and handles button click', () => {
    installLocalStorage([
      {
        // Matches normalizeArtistHandle('test-artist') → 'test artist'
        artist: 'test artist',
        round: 2,
        bracket: {
          "round-1": [],
          "round-2": [],
        },
        currentRoundProgres: 50,
        championshipBracket: {},
        champion: null,
      },
    ]);

    const dispatch = jest.fn();
    const state = {};
    const value = [state, dispatch];

    render(
      <Context.Provider value={value}>
        <InProgressBracket />
      </Context.Provider>
    );

    expect(screen.getByText('You currently have a bracket in progress for this artist.')).toBeInTheDocument();

    const button = screen.getByText('Show In Progress Bracket');
    expect(button).toBeInTheDocument();

    fireEvent.click(button);

    expect(dispatch).toHaveBeenCalledWith({
      type: 'setRound',
      payload: { round: 2 },
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: 'setBracket',
      payload: {
        bracket: {
          "round-1": [],
          "round-2": [],
        },
      },
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: 'setCurrentRoundProgres',
      payload: { currentRoundProgres: 50 },
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: 'setChampionshipBracket',
      payload: { championshipBracket: {} },
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: 'setChampion',
      payload: { champion: undefined },
    });
  });

  it('restores championship and champion for a completed saved bracket', () => {
    const championshipBracket = {
      round5: { progress: 1, roundMatchups: [{ matchupId: 'ab' }] },
      round6: { progress: 1, roundMatchups: [{ matchupId: 'cd' }] },
    };
    const champion = { song: { id: 'c', attributes: { name: 'Champ' } } };

    installLocalStorage([
      {
        artist: 'test artist',
        round: 6,
        bracket: { group1: { round4: { roundMatchups: [] } } },
        currentRoundProgres: 1,
        championshipBracket,
        champion,
      },
    ]);

    const dispatch = jest.fn();

    render(
      <Context.Provider value={[{}, dispatch]}>
        <InProgressBracket />
      </Context.Provider>
    );

    expect(screen.getByText('You have a completed bracket saved for this artist.')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Show Completed Bracket'));

    expect(dispatch).toHaveBeenCalledWith({
      type: 'setRound',
      payload: { round: 6 },
    });
    expect(dispatch).toHaveBeenCalledWith({
      type: 'setChampionshipBracket',
      payload: { championshipBracket },
    });
    expect(dispatch).toHaveBeenCalledWith({
      type: 'setChampion',
      payload: { champion },
    });
  });

  it('falls back to round 4 when legacy save has late round without championship data', () => {
    installLocalStorage([
      {
        artist: 'test artist',
        round: 6,
        bracket: { group1: { round4: { roundMatchups: [] } } },
        currentRoundProgres: 1,
      },
    ]);

    const dispatch = jest.fn();

    render(
      <Context.Provider value={[{}, dispatch]}>
        <InProgressBracket />
      </Context.Provider>
    );

    fireEvent.click(screen.getByText('Show In Progress Bracket'));

    expect(dispatch).toHaveBeenCalledWith({
      type: 'setRound',
      payload: { round: 4 },
    });
  });
});
