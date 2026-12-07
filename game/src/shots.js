// Screenshot scenes: the three fixed states behind ?shot=start|play|end.
// Each one is a state the real game can reach by playing, applied at once so
// the frame is deterministic: the same seed always gives the same frame.
// The scenes are staged on top of a fresh state, never by editing pixels.

/** Put `state` into the named scene and return which screen it shows. */
export function stageShot(name, state) {
  if (name === 'play') {
    // Mid-game: the door stands open, Mara has reached the gull, and Pip is
    // telling her the lamp still needs oil.
    state.doorOpen = true;
    state.talkedToPip = true;
    state.maraX = 640;
    return 'play';
  }
  if (name === 'end') {
    // The ending: door open, lamp lit, beam sweeping, Mara at the lighthouse.
    state.doorOpen = true;
    state.talkedToPip = true;
    state.lampLit = true;
    state.won = true;
    state.maraX = 950;
    return 'end';
  }
  // Start: everything as the game opens — locked door, dark lamp, Mara at the
  // near end of the pier, title card up.
  state.maraX = 300;
  return 'start';
}
