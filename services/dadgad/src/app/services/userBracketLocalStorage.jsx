export function checkForArtistBracket(artist, storedBrackets) {
  if (!storedBrackets || storedBrackets.length == 0) {
    return false;
  } else {
    // Check if storedbracket contains a bracket with artist ID
    for (var i = 0; i < storedBrackets.length; i++) {
      let artistCheck = storedBrackets[i].artist == artist;
      if (!artistCheck) {
        continue;
      } else {
        return true
      }
    }
  }
}

function updateArtistBracket(artist, storedBrackets, newBracket) {
  return storedBrackets.map(bracket => 
    bracket.artist === artist ? { ...bracket, ...newBracket } : bracket
  );
}

/**
 * Build the localStorage payload for resume. Championship + champion must be
 * included or finished / late-round brackets crash on restore.
 */
export function buildUserBracketSnapshot(artist, state, extras = {}) {
  const champion = state.champion ?? null;
  return {
    artist,
    bracket: state.bracket || {},
    round: state.round ?? 1,
    currentRoundProgres: state.currentRoundProgres ?? 0,
    championshipBracket: state.championshipBracket || {},
    champion,
    bracket_id: extras.bracket_id ?? state.bracket_id ?? null,
    updatedAt: extras.updatedAt || new Date().toISOString(),
    isCompleted: Boolean(champion),
  };
}

export function getStoredArtistBracket(artist) {
  const storedBrackets = JSON.parse(localStorage.getItem('userBracket')) || [];
  return storedBrackets.find((item) => item.artist == artist) || null;
}

export function listStoredBrackets() {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const stored = JSON.parse(localStorage.getItem('userBracket')) || [];
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export function updateUserBracketLocalStorage(currentBracket) {
  var userBracketStored = JSON.parse(localStorage.getItem("userBracket")) || [];
  
  let bracketIsStored = checkForArtistBracket(currentBracket.artist, userBracketStored);

  if (!bracketIsStored) {
    userBracketStored.push(currentBracket);
    localStorage.setItem("userBracket", JSON.stringify(userBracketStored));
  } else {
    let updatedBracket = updateArtistBracket(currentBracket.artist, userBracketStored, currentBracket);
    localStorage.setItem("userBracket", JSON.stringify(updatedBracket));
  }
}
