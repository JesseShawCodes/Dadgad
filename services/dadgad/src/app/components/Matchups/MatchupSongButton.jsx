import { React } from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';

function MatchupSongButton({
  thissong, boxShadow, setBoxShadow, selectWinner, winner, disabled = false,
}) {
  const artwork = thissong.song.attributes.artwork || {};
  const bgColor = artwork.bgColor || '333333';
  const textColor = artwork.textColor1 || 'ffffff';
  // Apple Music artwork URLs use {w}/{h} placeholders (same as Song.jsx).
  const artUrl = artwork.url
    ? artwork.url.replace(/\{w\}|\{h\}/g, '48')
    : null;
  const isWinner = winner == thissong.song.id;
  const songName = thissong.song.attributes.name;
  const albumName = thissong.song.attributes.albumName;

  return (
    <button
      className="matchup-song-button user-select-none btn"
      type="button"
      aria-label={`Select ${songName} as winner`}
      aria-pressed={isWinner}
      disabled={disabled}
      style={{
        color: `#${textColor}`,
        backgroundColor: `#${bgColor}`,
        backgroundImage: `linear-gradient(to left, #${bgColor} 0%, color-mix(in srgb, #${bgColor}, black 10%) 90%)`,
        boxShadow: boxShadow,
      }}
      onFocus={() =>
        setBoxShadow(`0 0 10px #${bgColor}, 0 0 10px #${textColor}`)
      }
      onBlur={() => setBoxShadow('none')}
      data-song-id={thissong.song.id}
      onClick={selectWinner}
    >
      {artUrl ? (
        <Image
          src={artUrl}
          alt=""
          aria-hidden="true"
          width={48}
          height={48}
          className="matchup-song-button__art"
          unoptimized
        />
      ) : (
        <span className="matchup-song-button__art" aria-hidden="true" />
      )}
      <span className="matchup-song-button__meta">
        <span className="matchup-song-button__name">
          {songName}
          {' '}
          {isWinner ? (
            <FontAwesomeIcon icon={faCheckCircle} className="text-success" aria-hidden="true" />
          ) : null}
        </span>
        {albumName ? (
          <span className="matchup-song-button__album">{albumName}</span>
        ) : null}
      </span>
    </button>
  );
}

export default MatchupSongButton;
