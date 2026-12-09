"use client";
import { React, useContext, useState } from 'react';
import { useParams } from 'next/navigation';
import PropTypes from 'prop-types';

import MatchupSongButton from './MatchupSongButton';
import { Context } from '../../context/BracketContext';
import { applyLocalMatchupPick } from '../../services/bracketLocalUpdate';
import { normalizeArtistHandle } from '../../services/artistHandle';
import { buildUserBracketSnapshot } from '../../services/userBracketLocalStorage';

export default function MatchupSong({
  thissong, opponent, matchupId, round, group, winner,
}) {
  const { handle } = useParams();
  const artistHandle = normalizeArtistHandle(handle);
  const [state, dispatch] = useContext(Context);
  const [boxShadow, setBoxShadow] = useState('none');

  const selectWinner = () => {
    const snapshot = applyLocalMatchupPick({
      dispatch,
      state,
      thissong,
      opponent,
      matchupId,
      round,
      group,
    });

    if (!snapshot) {
      return;
    }

    dispatch({
      type: 'setUserBracket',
      payload: {
        userBracket: buildUserBracketSnapshot(artistHandle, snapshot),
      },
    });
  };

  const winnerId = typeof winner !== 'undefined' && winner !== null ? winner.id : null;

  return (
    <MatchupSongButton
      thissong={thissong}
      boxShadow={boxShadow}
      setBoxShadow={setBoxShadow}
      selectWinner={selectWinner}
      winner={winnerId}
    />
  );
}

MatchupSong.propTypes = {
  thissong: PropTypes.shape({
    id: PropTypes.string.isRequired,
    rank: PropTypes.number.isRequired,
    attributes: PropTypes.shape({
      name: PropTypes.string.isRequired,
      albumName: PropTypes.string.isRequired,
      artistName: PropTypes.string.isRequired,
      artwork: PropTypes.shape({
        textColor1: PropTypes.string.isRequired,
        bgColor: PropTypes.string.isRequired,
        url: PropTypes.string.isRequired,
      }),
    }),
  }).isRequired,
  opponent: PropTypes.shape({
    id: PropTypes.string.isRequired,
    rank: PropTypes.number.isRequired,
    attributes: PropTypes.shape({
      name: PropTypes.string.isRequired,
      albumName: PropTypes.string.isRequired,
      artistName: PropTypes.string.isRequired,
      artwork: PropTypes.shape({
        textColor1: PropTypes.string.isRequired,
        bgColor: PropTypes.string.isRequired,
        url: PropTypes.string.isRequired,
      }),
    }),
  }).isRequired,
};
