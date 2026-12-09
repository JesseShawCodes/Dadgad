import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import SharedBracketPage from '../brackets/[id]/page';
import { ApiClientError, fetchBracketDetail } from '../api/client';

jest.mock('next/navigation', () => ({
  useParams: () => ({ id: '42' }),
}));

jest.mock('../api/client', () => {
  const actual = jest.requireActual('../api/client');
  return {
    ...actual,
    fetchBracketDetail: jest.fn(),
  };
});

describe('SharedBracketPage', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('loads and renders a shared bracket', async () => {
    fetchBracketDetail.mockResolvedValue({
      artist_name: 'Share Artist',
      is_completed: false,
      bracket: {},
      championship: {},
    });

    render(<SharedBracketPage />);

    expect(screen.getByText('Loading shared bracket...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Share Artist');
    });
  });

  it('shows an error when the bracket cannot be loaded', async () => {
    fetchBracketDetail.mockRejectedValue(
      new ApiClientError('Bracket not found', 404, { error: 'Bracket not found' }),
    );

    render(<SharedBracketPage />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Bracket not found');
    });
  });
});
