"use client";

import { useContext, useState } from 'react';
import { useParams } from 'next/navigation';
import { Context } from '../context/BracketContext';
import { normalizeArtistHandle } from '../services/artistHandle';
import { getStoredArtistBracket } from '../services/userBracketLocalStorage';

function ShareBracketButton() {
  const { handle } = useParams();
  const artistHandle = normalizeArtistHandle(handle);
  const [state] = useContext(Context);
  const [copied, setCopied] = useState(false);

  const values = state.values && typeof state.values === 'object' ? state.values : {};
  const stored = typeof window !== 'undefined' ? getStoredArtistBracket(artistHandle) : null;
  const bracketId = values.bracket_id || stored?.bracket_id;

  const sharePath = bracketId
    ? `/brackets/${bracketId}`
    : artistHandle
      ? `/artist/${encodeURIComponent(artistHandle)}`
      : '/search';

  const copyShareLink = async () => {
    const url = `${window.location.origin}${sharePath}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="share-actions">
      <button type="button" className="btn btn-outline-primary btn-sm" onClick={copyShareLink}>
        {copied ? 'Link copied' : 'Copy share link'}
      </button>
    </div>
  );
}

export default ShareBracketButton;
