"use client";

import Link from 'next/link';

function songLabel(slot) {
  if (!slot?.song) {
    return 'TBD';
  }
  return slot.song.attributes?.name || slot.song.name || 'Unknown song';
}

function SharedMatchup({ matchup }) {
  const song1 = matchup?.attributes?.song1;
  const song2 = matchup?.attributes?.song2;
  const winnerId = matchup?.attributes?.winner?.id;

  return (
    <div className="shared-matchup">
      <div className="shared-matchup__songs">
        <span className={`shared-matchup__song ${winnerId && song1?.song?.id === winnerId ? 'is-winner' : ''}`}>
          {songLabel(song1)}
        </span>
        <span aria-hidden="true">vs</span>
        <span className={`shared-matchup__song ${winnerId && song2?.song?.id === winnerId ? 'is-winner' : ''}`}>
          {songLabel(song2)}
        </span>
      </div>
      {matchup?.attributes?.matchupComplete ? (
        <p className="mb-0 small text-body-secondary">
          Winner: {matchup.attributes.winner?.attributes?.name || 'Selected'}
        </p>
      ) : (
        <p className="mb-0 small text-body-secondary">Awaiting pick</p>
      )}
    </div>
  );
}

function SharedRoundSection({ title, matchups }) {
  if (!matchups?.length) {
    return null;
  }
  return (
    <section>
      <h2 className="h4 mb-3">{title}</h2>
      <div className="d-grid gap-2">
        {matchups.map((matchup, index) => (
          // Server unfilled slots all serialize as matchupId "TBDTBD" — index keeps keys unique.
          <SharedMatchup
            key={`${title}-${matchup.round ?? 'r'}-${index}-${matchup.matchupId || 'open'}`}
            matchup={matchup}
          />
        ))}
      </div>
    </section>
  );
}

export default function SharedBracketView({ detail }) {
  const artistName = detail?.artist_name || 'Unknown artist';
  const structured = detail?.bracket || {};
  const championship = detail?.championship || {};
  const championName =
    detail?.champion?.attributes?.name ||
    detail?.champion?.song?.attributes?.name;

  const groupRoundEntries = [];
  Object.entries(structured).forEach(([groupName, rounds]) => {
    Object.entries(rounds || {}).forEach(([roundKey, roundData]) => {
      const roundNumber = Number(String(roundKey).replace('round', '')) || 0;
      groupRoundEntries.push({
        key: `${groupName}-${roundKey}`,
        groupName,
        roundNumber,
        matchups: roundData?.roundMatchups || [],
      });
    });
  });
  groupRoundEntries.sort((a, b) => a.roundNumber - b.roundNumber || a.groupName.localeCompare(b.groupName));

  const championshipEntries = Object.entries(championship)
    .map(([roundKey, roundData]) => ({
      key: roundKey,
      roundNumber: Number(String(roundKey).replace('round', '')) || 0,
      matchups: roundData?.roundMatchups || [],
    }))
    .sort((a, b) => a.roundNumber - b.roundNumber);

  return (
    <div className="shared-bracket">
      <header>
        <p className="text-body-secondary mb-1">Shared bracket</p>
        <h1 className="mb-2">{artistName}</h1>
        <p className="mb-0">
          Status:{' '}
          {detail?.is_completed || championName ? 'Completed' : 'In progress'}
        </p>
        {championName ? (
          <p className="mt-2 mb-0 fw-semibold">Champion: {championName}</p>
        ) : null}
        <div className="share-actions mt-3">
          <Link
            href={`/artist/${encodeURIComponent(artistName)}`}
            className="btn btn-primary btn-sm"
          >
            Open artist page
          </Link>
        </div>
      </header>

      {groupRoundEntries.map((entry) => (
        <SharedRoundSection
          key={entry.key}
          title={`${entry.groupName} · Round ${entry.roundNumber}`}
          matchups={entry.matchups}
        />
      ))}

      {championshipEntries.map((entry) => (
        <SharedRoundSection
          key={entry.key}
          title={`Championship · Round ${entry.roundNumber}`}
          matchups={entry.matchups}
        />
      ))}
    </div>
  );
}
