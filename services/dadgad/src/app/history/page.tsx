"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";

type HistoryEntry = {
  artist?: string;
  round?: number;
  isCompleted?: boolean;
  champion?: { song?: { attributes?: { name?: string } } } | null;
  bracket_id?: number | string | null;
  updatedAt?: string;
};

const EMPTY_STORE = "[]";

function subscribeToBracketStore(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function getBracketStoreSnapshot() {
  if (typeof window === "undefined") {
    return EMPTY_STORE;
  }
  try {
    return localStorage.getItem("userBracket") || EMPTY_STORE;
  } catch {
    return EMPTY_STORE;
  }
}

function getServerBracketStoreSnapshot() {
  return EMPTY_STORE;
}

function formatUpdatedAt(value?: string) {
  if (!value) {
    return "Saved on this device";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Saved on this device";
  }
  return `Updated ${date.toLocaleString()}`;
}

export default function HistoryPage() {
  const storedJson = useSyncExternalStore(
    subscribeToBracketStore,
    getBracketStoreSnapshot,
    getServerBracketStoreSnapshot,
  );

  const entries = useMemo(() => {
    try {
      const parsed = JSON.parse(storedJson);
      return Array.isArray(parsed) ? (parsed as HistoryEntry[]) : [];
    } catch {
      return [];
    }
  }, [storedJson]);

  return (
    <div className="container py-4">
      <h1 className="mb-2">Tournament history</h1>
      <p className="text-body-secondary mb-4">
        Brackets saved on this device. Resume picks up where you left off on this browser.
      </p>

      {entries.length === 0 ? (
        <div className="history-card">
          <div>
            <h2 className="h5 mb-1">No saved tournaments yet</h2>
            <p className="history-card__meta mb-0">
              Start a bracket from Search and it will show up here automatically.
            </p>
          </div>
          <Link href="/search" className="btn btn-primary">
            Search artists
          </Link>
        </div>
      ) : (
        <ul className="history-list">
          {entries.map((entry) => {
            const artist = entry.artist || "Unknown artist";
            const completed = Boolean(entry.isCompleted || entry.champion);
            const championName = entry.champion?.song?.attributes?.name;
            return (
              <li key={`${artist}-${entry.bracket_id || entry.updatedAt || entry.round}`} className="history-card">
                <div>
                  <h2 className="h5 mb-1">{artist}</h2>
                  <p className="history-card__meta mb-1">
                    {completed ? "Completed" : `In progress · Round ${entry.round || 1}`}
                    {championName ? ` · Champion: ${championName}` : ""}
                  </p>
                  <p className="history-card__meta mb-0">{formatUpdatedAt(entry.updatedAt)}</p>
                </div>
                <div className="share-actions">
                  <Link
                    href={`/artist/${encodeURIComponent(artist)}`}
                    className="btn btn-primary btn-sm"
                  >
                    Resume
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
