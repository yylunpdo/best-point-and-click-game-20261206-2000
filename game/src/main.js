// Mara and the Last Light: boot, state, walking, and what each hotspot does.
// Mara walks to whatever she clicks, and the action answers when she arrives —
// walking and using answer at once, never a wait and then a separate step.
// The puzzle, in one line: the key opens the door, the oil lights the lamp,
// and Pip the gull tells you both, if you ask him.

import { say, pipLine, lookLine } from './dialogue.js';
import { render as renderInventory, selectedItem, selectItem, onSelection } from './inventory.js';
import { attachCursor } from './cursor.js';
import { stageShot } from './shots.js';

const stage = document.getElementById('stage');
const maraEl = document.getElementById('mara');
const doorClosedEl = document.getElementById('doorClosed');
const doorOpenEl = document.getElementById('doorOpen');
const lampGlassEl = document.getElementById('lampGlass');
const lampGlowEl = document.getElementById('lampGlow');
const beamEl = document.getElementById('beam');
const winBannerEl = document.getElementById('win-banner');
const againEl = document.getElementById('again');
const titleCardEl = document.getElementById('title-card');

const state = {
  started: false,
  doorOpen: false,
  lampLit: false,
  talkedToPip: false,
  won: false,
  maraX: 300,
};

/** Where Mara stops to reach each hotspot, in pier pixels. */
const STOP_X = { door: 1010, gull: 640, lamp: 980 };

/** Paint the whole scene from the state: door, lamp, beam, Mara, banners. */
function render() {
  doorClosedEl.style.display = state.doorOpen ? 'none' : '';
  doorOpenEl.style.display = state.doorOpen ? '' : 'none';
  const glass = lampGlassEl.querySelectorAll('rect');
  for (const pane of glass) pane.setAttribute('fill', state.lampLit ? '#ffd76a' : '#2c3e50');
  lampGlowEl.setAttribute('opacity', state.lampLit ? '0.9' : '0');
  beamEl.setAttribute('opacity', state.lampLit ? '0.9' : '0');
  maraEl.setAttribute('transform', `translate(${state.maraX}, 0)`);
  winBannerEl.style.display = state.won ? 'block' : 'none';
  againEl.style.display = state.won ? 'block' : 'none';
  renderInventory();
}

/** Walk Mara to `x`, then do `then`. Instant when shots freeze motion. */
function walkTo(x, then) {
  state.maraX = x;
  maraEl.setAttribute('transform', `translate(${x}, 0)`);
  window.setTimeout(then, document.body.classList.contains('shot') ? 0 : 650);
}

/** Clear whatever inventory object is selected, if any. */
function clearSelection() {
  const current = selectedItem();
  if (current !== null) selectItem(current);
}

/** What happens when Mara reaches a hotspot she clicked. */
function arrive(hotspot) {
  const selected = selectedItem();
  if (hotspot === 'door') {
    if (state.doorOpen) { say('Mara', lookLine('door', state)); return; }
    if (selected === 'key') {
      state.doorOpen = true;
      clearSelection();
      render();
      say('Mara', 'The old key still turns. The door stands open.');
    } else if (selected !== null) {
      say('Mara', 'That does not fit here.');
    } else {
      say('Mara', lookLine('door', state));
    }
    return;
  }
  if (hotspot === 'gull') {
    say('Pip', pipLine(state));
    state.talkedToPip = true;
    return;
  }
  if (!state.doorOpen) { say('Mara', lookLine('lamp', state)); return; }
  if (state.lampLit) { say('Mara', lookLine('lamp', state)); return; }
  if (selected === 'oil') {
    state.lampLit = true;
    state.won = true;
    clearSelection();
    render();
    say('Mara', 'The light is back — the ships are safe tonight!');
  } else if (selected !== null) {
    say('Mara', 'That does not belong on the lamp.');
  } else {
    say('Mara', lookLine('lamp', state));
  }
}

/** A click (or Enter key) on a hotspot: walk there, then arrive. */
function clickHotspot(hotspot) {
  if (!state.started) return;
  walkTo(STOP_X[hotspot], () => arrive(hotspot));
}

/** Back to the beginning, keeping the title card away. */
function resetGame() {
  state.doorOpen = false;
  state.lampLit = false;
  state.talkedToPip = false;
  state.won = false;
  state.maraX = 300;
  clearSelection();
  render();
  say('Mara', 'The lamp is dark. The tide is coming in. I have to light it tonight.');
}

function boot() {
  attachCursor(() => ({ state, selected: selectedItem() }));
  onSelection(() => {
    // The cursor label refreshes on the next hover; nothing else to do.
  });
  for (const el of document.querySelectorAll('.hotspot')) {
    el.addEventListener('click', () => clickHotspot(el.dataset.hotspot));
  }
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target;
    if (target.classList && target.classList.contains('hotspot')) {
      event.preventDefault();
      clickHotspot(target.dataset.hotspot);
    } else if (target.classList && target.classList.contains('slot')) {
      event.preventDefault();
      selectItem(target.dataset.item);
    }
  });
  againEl.addEventListener('click', resetGame);
  titleCardEl.addEventListener('click', () => {
    state.started = true;
    titleCardEl.style.display = 'none';
    say('Mara', 'The lamp is dark. The tide is coming in. I have to light it tonight.');
  });

  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot) {
    // A staged screenshot: freeze motion, hide the title, set the scene.
    document.body.classList.add('shot');
    state.started = true;
    titleCardEl.style.display = 'none';
    const scene = stageShot(shot, state);
    render();
    if (scene === 'play') say('Pip', pipLine(state));
    if (scene === 'end') say('Mara', 'The light is back — the ships are safe tonight!');
    return;
  }
  render();
}

boot();
