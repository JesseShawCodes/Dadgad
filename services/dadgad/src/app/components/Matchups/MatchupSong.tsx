"use client";
import { useContext, useState } from 'react';
import { useParams } from 'next/navigation';

import MatchupSongButton from './MatchupSongButton';
import { Context } from '../../context/BracketContext';
import { applyLocalMatchupPick } from '../../services/bracketLocalUpdate';
import { normalizeArtistHandle } from '../../services/artistHandle';
import { buildUserBracketSnapshot } from '../../services/userBracketLocalStorage';
import type { Song, SongSlot } from '../../api/types';

type MatchupSongProps = {
  thissong: SongSlot;
  opponent: SongSlot;
  matchupId: string;
  round?: number;
  group: string;
  winner?: Song | null;
  disabled?: boolean;
};

export default function MatchupSong({
  thissong, opponent, matchupId, round, group, winner, disabled = false,
}: MatchupSongProps) {
  const { handle } = useParams();
  const artistHandle = normalizeArtistHandle(handle);
  const [state, dispatch] = useContext(Context)!;
  const [boxShadow, setBoxShadow] = useState('none');
  const playRound = state.currentRound || state.round;
  const browsing = playRound > 0 && state.round < playRound;
  const picksLocked = disabled || browsing;

  const selectWinner = () => {
    if (picksLocked) {
      return;
    }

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

    const values =
      state.values && typeof state.values === 'object' && !Array.isArray(state.values)
        ? state.values
        : {};
    const bracketId =
      'bracket_id' in values ? values.bracket_id : undefined;
    dispatch({
      type: 'setUserBracket',
      payload: {
        userBracket: buildUserBracketSnapshot(artistHandle, snapshot, {
          bracket_id: bracketId,
        }),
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
      disabled={picksLocked}
    />
  );
}
