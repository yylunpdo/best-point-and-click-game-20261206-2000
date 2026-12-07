// Cursor: the label that follows the mouse and says what a hotspot answers.
// The verb changes with what Mara is carrying and what has already happened,
// so the player always knows what a click will do before clicking.

const labelEl = document.getElementById('cursor-label');

const VERBS = {
  door: (state, selected) => {
    if (state.doorOpen) return 'Look at the open door';
    return selected === 'key' ? 'Unlock the door' : 'Look at the locked door';
  },
  gull: () => 'Talk to Pip',
  lamp: (state, selected) => {
    if (state.lampLit) return 'Look at the shining lamp';
    if (!state.doorOpen) return 'Look at the dark lamp';
    return selected === 'oil' ? 'Pour oil and light the lamp' : 'Look at the dry lamp';
  },
};

/** The verb shown for a hotspot right now. */
export function verbFor(hotspot, state, selected) {
  const fn = VERBS[hotspot];
  return fn ? fn(state, selected) : 'Look';
}

/** Attach hover labels to every hotspot element. `read` returns the live state. */
export function attachCursor(read) {
  for (const el of document.querySelectorAll('.hotspot')) {
    const hotspot = el.dataset.hotspot;
    el.addEventListener('mousemove', (event) => {
      const { state, selected } = read();
      labelEl.textContent = verbFor(hotspot, state, selected);
      labelEl.style.display = 'block';
      labelEl.style.left = event.offsetX + 18 + 'px';
      labelEl.style.top = event.offsetY + 14 + 'px';
    });
    el.addEventListener('mouseleave', () => {
      labelEl.style.display = 'none';
    });
  }
}
