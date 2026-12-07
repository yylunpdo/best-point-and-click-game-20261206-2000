// Dialogue: every line the game speaks, and what Pip the gull remembers.
// Pip is the NPC who remembers what Mara has done: his lines change after the
// door is opened and again after the lamp is lit, so the story is solved from
// what he says, not by trying every object on every hotspot.

const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');

/** Show a line in the dialogue bar. */
export function say(speaker, text) {
  speakerEl.textContent = speaker;
  lineEl.textContent = text;
}

/** Pip's line, chosen by what has already happened in this playthrough. */
export function pipLine(state) {
  if (state.lampLit) return 'Pip: She shines again! You did it, keeper — the whole sea can see us!';
  if (state.doorOpen) return 'Pip: The lamp needs oil now — hurry, keeper, the tide is coming in!';
  if (state.talkedToPip) return 'Pip: Still locked? The brass key opens it. You are carrying it, keeper!';
  return 'Pip: The lamp has been dark for days! The door is locked, but the lamp will need oil once it is open.';
}

/** Mara's look line for a hotspot she cannot use yet. */
export function lookLine(hotspot, state) {
  if (hotspot === 'door') {
    return state.doorOpen
      ? 'Mara: The door stands open. The lamp room waits above.'
      : 'Mara: Locked tight. The brass key should open it.';
  }
  if (hotspot === 'lamp') {
    if (!state.doorOpen) return 'Mara: The lamp is behind the locked door.';
    if (state.lampLit) return 'Mara: Burning bright and steady.';
    return 'Mara: The lamp is dry as a bone. It needs oil.';
  }
  return 'Mara: Just Pip, keeping watch as always.';
}
