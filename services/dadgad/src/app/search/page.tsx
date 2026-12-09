"use client";

import React, { useState } from 'react';

import Loading from '../components/Loading';
import ArtistCardSkeleton from '../components/skeleton_loaders/ArtistCardSkeleton';
import ArtistSearchCard from '../components/ArtistSearchCard';
import {
  useGetTaskStatusQuery,
  useStartSearchMutation,
} from '../services/jsonServerApi';

function SearchPage() {
  const [query, setQuery] = useState('');
  const [taskId, setTaskId] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [stopPolling, setStopPolling] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [startSearch, { isLoading: isSubmitting }] = useStartSearchMutation();

  const {
    data: statusData,
    error: taskError,
  } = useGetTaskStatusQuery(taskId as string, {
    skip: !taskId,
    pollingInterval: stopPolling || !taskId ? 0 : 2000,
  });

  // Adjust polling flag during render when the task reaches a terminal status.
  // Prefer this over an Effect to avoid cascading renders (react-hooks/set-state-in-effect).
  if (
    !stopPolling &&
    (statusData?.status === 'SUCCESS' || statusData?.status === 'FAILURE')
  ) {
    setStopPolling(true);
  }

  const isPolling =
    Boolean(taskId) &&
    !stopPolling &&
    (!statusData ||
      (statusData.status !== 'SUCCESS' && statusData.status !== 'FAILURE'));

  const displayError =
    error || (taskError ? new Error('Error fetching status') : null);

  const handleSearch = async () => {
    setTaskId(null);
    setError(null);
    setStopPolling(false);
    setHasSearched(true);
    try {
      const result = await startSearch(query).unwrap();
      setTaskId(result.task_id);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Search failed'));
    }
  };

  const artists =
    statusData?.status === 'SUCCESS'
      ? statusData.result?.results?.artists?.data || []
      : [];

  const artistList = artists.map((artistResult) => (
    <ArtistSearchCard
      key={artistResult.id}
      artistResult={{
        id: artistResult.id,
        attributes: {
          name: artistResult.attributes?.name || 'Unknown artist',
          genreNames: Array.isArray(artistResult.attributes?.genreNames)
            ? artistResult.attributes.genreNames
            : undefined,
          url:
            typeof artistResult.attributes?.url === 'string'
              ? artistResult.attributes.url
              : undefined,
          artwork: artistResult.attributes?.artwork
            ? {
                url: artistResult.attributes.artwork.url,
                width: artistResult.attributes.artwork.width,
                height: artistResult.attributes.artwork.height,
              }
            : undefined,
        },
      }}
    />
  ));

  const results = statusData?.status === 'SUCCESS' ? statusData : null;

  return (
    <div className="my-4 w-90 mx-auto">
      <div className="container d-flex justify-content-center">
        <div className="w-100" style={{ maxWidth: '36rem' }}>
          <h1 className="mb-3">Search for Artist</h1>
          <p className="text-body-secondary mb-3">
            Find an artist, preview genres, then start a song bracket.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="d-flex gap-2"
          >
            <input
              type="text"
              className="form-control"
              placeholder="Artist name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search for artist"
            />
            <button
              disabled={isSubmitting || !query.trim()}
              className="btn btn-primary"
              type="submit"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {displayError && (
        <p className="container text-danger mt-3" role="alert">
          {displayError.message}
        </p>
      )}

      {(isSubmitting || (isPolling && !statusData)) && (
        <div className="container grid d-flex flex-wrap justify-content-center mt-3">
          <Loading message="Submitting Search..." />
        </div>
      )}

      {statusData &&
        (statusData.status === 'PENDING' || statusData.status === 'QUEUED') && (
          <div className="container grid d-flex flex-wrap justify-content-center mt-3">
            <ArtistCardSkeleton />
          </div>
        )}

      {results && artists.length > 0 && (
        <div className="container grid d-flex flex-wrap justify-content-center mt-3">
          {artistList}
        </div>
      )}

      {results && artists.length === 0 && (
        <p className="container text-center mt-4 text-body-secondary">
          No artists matched “{query}”. Try a different spelling or a shorter name.
        </p>
      )}

      {hasSearched && !taskId && !displayError && !isSubmitting && (
        <p className="container text-center mt-4 text-body-secondary">
          Enter an artist name to begin.
        </p>
      )}

      {statusData && statusData.status === 'FAILURE' && (
        <div className="container d-flex flex-column align-items-center mt-3">
          <p className="text-danger" role="alert">
            There was an error processing your search. Please try again.
          </p>
        </div>
      )}
    </div>
  );
}

export default SearchPage;
