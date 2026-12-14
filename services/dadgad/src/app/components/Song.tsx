import Image from 'next/image';
import type { Song as SongType } from '../api/types';

type SongProps = {
  song: SongType;
};

export default function Song({ song }: SongProps) {
  const dimensions: Record<string, number> = {
    '{w}': 70,
    '{h}': 70,
  };
  const artwork = song.attributes?.artwork;
  const name = song.attributes?.name;
  const albumName = song.attributes?.albumName;
  const artUrl = artwork?.url
    ? artwork.url.replace(/{w}|{h}/g, (match) => String(dimensions[match]))
    : '';

  return (
    <li
      className="d-flex justify-content-between song-row"
      style={{
        color: `#${artwork?.textColor1 ?? 'ffffff'}`,
        backgroundColor: `#${artwork?.bgColor ?? '333333'}`,
      }}
    >
      {artUrl ? (
        <Image
          className="rounded"
          src={artUrl}
          alt={`${albumName ?? 'Album'} Album Cover`}
          width={70}
          height={70}
        />
      ) : null}
      <div>
        {name}
        -
        {albumName}
      </div>
    </li>
  );
}
