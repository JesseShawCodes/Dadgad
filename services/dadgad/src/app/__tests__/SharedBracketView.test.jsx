import React from 'react';
import { render, screen } from '@testing-library/react';
import SharedBracketView from '../components/SharedBracketView';

describe('SharedBracketView', () => {
  it('renders artist, champion, and matchups from detail payload', () => {
    render(
      <SharedBracketView
        detail={{
          artist_name: 'Demo Artist',
          is_completed: true,
          champion: { attributes: { name: 'Winning Song' } },
          bracket: {
            group1: {
              round1: {
                roundMatchups: [
                  {
                    matchupId: 'a1a2',
                    round: 1,
                    attributes: {
                      matchupComplete: true,
                      song1: { song: { id: '1', attributes: { name: 'Song A' } } },
                      song2: { song: { id: '2', attributes: { name: 'Song B' } } },
                      winner: { id: '1', attributes: { name: 'Song A' } },
                    },
                  },
                ],
              },
            },
          },
          championship: {},
        }}
      />,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Demo Artist');
    expect(screen.getByText('Champion: Winning Song')).toBeInTheDocument();
    expect(screen.getByText('Song A')).toBeInTheDocument();
    expect(screen.getByText('Song B')).toBeInTheDocument();
    expect(screen.getByText('Winner: Song A')).toBeInTheDocument();
  });

  it('renders multiple unfilled TBD matchups without key collisions', () => {
    const pending = {
      matchupId: 'TBDTBD',
      round: 5,
      attributes: {
        matchupComplete: false,
        song1: null,
        song2: null,
        winner: null,
      },
    };

    render(
      <SharedBracketView
        detail={{
          artist_name: 'Demo Artist',
          is_completed: false,
          bracket: {},
          championship: {
            round5: {
              roundMatchups: [pending, { ...pending }],
            },
          },
        }}
      />,
    );

    expect(screen.getAllByText('Awaiting pick')).toHaveLength(2);
    expect(screen.getAllByText('TBD')).toHaveLength(4);
  });
});
