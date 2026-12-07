// Inventory: the strip at the bottom of the screen. Mara carries exactly two
// objects the whole game — a brass key and an oil can — and the strip always
// shows both, so the screenshots always show a two-object inventory.
// Clicking an object selects it; clicking a hotspot then tries to use it there.

const slotsEl = document.getElementById('slots');

export const ITEMS = [
  {
    id: 'key',
    name: 'Brass Key',
    icon: '<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="11" cy="17" r="7" fill="none" stroke="#ffd76a" stroke-width="3"/><line x1="17" y1="17" x2="30" y2="17" stroke="#ffd76a" stroke-width="3"/><line x1="25" y1="17" x2="25" y2="23" stroke="#ffd76a" stroke-width="3"/><line x1="29" y1="17" x2="29" y2="22" stroke="#ffd76a" stroke-width="3"/></svg>',
  },
  {
    id: 'oil',
    name: 'Oil Can',
    icon: '<svg width="34" height="34" viewBox="0 0 34 34"><rect x="8" y="14" width="16" height="14" rx="3" fill="#c97b2d" stroke="#8a4d16" stroke-width="2"/><path d="M24 16 L31 10" stroke="#c97b2d" stroke-width="4" stroke-linecap="round"/><rect x="12" y="8" width="8" height="7" rx="2" fill="#8a4d16"/></svg>',
  },
];

let selected = null;
const listeners = new Set();

/** The id of the currently selected object, or null. */
export function selectedItem() {
  return selected;
}

/** Select an object (or null to clear), then tell the listeners. */
export function selectItem(id) {
  selected = selected === id ? null : id;
  render();
  for (const fn of listeners) fn(selected);
}

/** Run `fn` whenever the selection changes. */
export function onSelection(fn) {
  listeners.add(fn);
}

/** Draw the two slots. The strip never changes size during play. */
export function render() {
  slotsEl.innerHTML = '';
  for (const item of ITEMS) {
    const slot = document.createElement('div');
    slot.className = 'slot' + (selected === item.id ? ' selected' : '');
    slot.dataset.item = item.id;
    slot.title = item.name;
    slot.innerHTML = item.icon + '<span class="name">' + item.name + '</span>';
    slot.addEventListener('click', () => selectItem(item.id));
    slotsEl.appendChild(slot);
  }
}
