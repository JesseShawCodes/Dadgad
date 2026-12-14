import { React, useContext } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { Context } from '../context/BracketContext';
import { normalizeArtistHandle } from '../services/artistHandle';

function ArtistName() {
  const value = useContext(Context);
  const [state] = value;
  const { handle } = useParams();
  const fromApi = state.values?.artist_name;
  const displayName = fromApi
    ? normalizeArtistHandle(fromApi)
    : normalizeArtistHandle(handle);
  const artistImage = state.values?.artist_image;

  return (
    <header className="artist-header">
      {artistImage ? (
        <Image
          src={artistImage}
          alt=""
          aria-hidden="true"
          width={72}
          height={72}
          unoptimized
        />
      ) : null}
      <h1 className="mb-0">{displayName}</h1>
    </header>
  );
}

export default ArtistName;
