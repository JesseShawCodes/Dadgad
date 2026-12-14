import React from 'react';
import { render, screen } from '@testing-library/react';
import ArtistSearchCard from '../components/ArtistSearchCard';

describe('ArtistSearchCard', () => {
  it('renders genres and Apple Music link when provided', () => {
    render(
      <ArtistSearchCard
        artistResult={{
          id: 'a1',
          attributes: {
            name: 'Test Artist',
            genreNames: ['Rock', 'Indie'],
            url: 'https://music.apple.com/artist/test',
            artwork: {
              url: 'https://example.com/art.jpg',
              width: 400,
              height: 400,
            },
          },
        }}
      />,
    );

    expect(screen.getByText('Test Artist')).toBeInTheDocument();
    expect(screen.getByText('Rock · Indie')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start Bracket' })).toHaveAttribute(
      'href',
      '/artist/Test%20Artist',
    );
    expect(screen.getByRole('link', { name: 'Open in Apple Music' })).toHaveAttribute(
      'href',
      'https://music.apple.com/artist/test',
    );
  });
});
