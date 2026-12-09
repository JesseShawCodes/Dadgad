import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import myImage from '../logo.png';
import { faMusic } from '@fortawesome/free-solid-svg-icons';

type ArtistAttributes = {
  genreNames?: string[];
  name: string;
  url?: string;
  artwork?: {
      url?: string;
      width?: number;
      height?: number;
  }
};

type ArtistRelationships = {
  albums?: {
    href?: string;
    data?: unknown[];
  };
};

type Artist = {
  id: string;
  type?: string;
  href?: string;
  attributes: ArtistAttributes;
  relationships?: ArtistRelationships;
};

type ArtistSearchCardProps = {
  artistResult: Artist;
};

export default function ArtistSearchCard({artistResult}: ArtistSearchCardProps) {
  const genres = (artistResult.attributes.genreNames || []).slice(0, 3);
  const appleUrl = artistResult.attributes.url;
  const artistPath = `/artist/${encodeURIComponent(artistResult.attributes.name)}`;

  return (
    <div className="mt-4 mx-4 card artist-search-card g-col-6 g-col-md-4" key={artistResult.id}>
      {
        artistResult.attributes.artwork?.url ? (
          <Image
            src={artistResult.attributes.artwork.url}
            className="card-img-top"
            alt={`${artistResult.attributes.name} promo`}
            width={400}
            height={400}
            unoptimized
          />
        ) : (
        <div className="h-100 placeholder-image-container d-flex justify-content-center align-items-center">
          <div className="d-flex flex-column">
            <Image src={myImage} alt="" aria-hidden="true" className="me-2" style={{width: '50px', height: 'auto'}}/>
            <FontAwesomeIcon icon={faMusic} />
          </div>
        </div>
        )
      }
      <div className="p-3 d-flex flex-column gap-2">
        <h2 className="h5 text-center mb-0">
          {artistResult.attributes.name}
        </h2>
        {genres.length > 0 ? (
          <p className="artist-search-card__genres text-center mb-0">
            {genres.join(' · ')}
          </p>
        ) : null}
        <Link
          href={artistPath}
          className="btn btn-primary"
          id={artistResult.id}
        >
          Start Bracket
        </Link>
        {appleUrl ? (
          <a
            href={appleUrl}
            className="btn btn-outline-secondary btn-sm"
            target="_blank"
            rel="noreferrer"
          >
            Open in Apple Music
          </a>
        ) : null}
      </div>
    </div>
  )
}
