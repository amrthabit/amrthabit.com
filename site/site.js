// amrthabit.com: the whole behaviour of both pages. Loaded in <head>, so saved settings apply
// before the first paint; the rest waits for the page to exist.

// Appearance: theme and text size. Light unless the visitor picks otherwise.
const DEFAULTS = { theme: 'light', font: 'standard' };
const settings = { ...DEFAULTS };
try {
  const saved = JSON.parse(localStorage.getItem('appearance') || '{}');
  for (const k in DEFAULTS) if (saved[k] && saved[k] !== 'auto') settings[k] = saved[k];
} catch {
  // private browsing or a damaged value: the defaults
}

function apply() {
  const data = document.documentElement.dataset;
  for (const k in DEFAULTS) {
    if (settings[k] === DEFAULTS[k]) delete data[k];
    else data[k] = settings[k];
  }
  // the browser's own colour follows the theme
  const dark =
    settings.theme === 'dark' ||
    (settings.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101418' : '#ffffff');
}
apply();

function appearance() {
  const button = document.querySelector('.app-btn');
  const panel = document.querySelector('.app-panel');
  const open = (yes) => {
    panel.hidden = !yes;
    button.setAttribute('aria-expanded', yes);
  };
  for (const radio of panel.querySelectorAll('input')) {
    radio.checked = settings[radio.name] === radio.value;
    radio.addEventListener('change', () => {
      settings[radio.name] = radio.value;
      apply();
      try {
        localStorage.setItem('appearance', JSON.stringify(settings));
      } catch {
        // private browsing: the choice lasts for this page only
      }
    });
  }
  button.addEventListener('click', () => open(panel.hidden));
  addEventListener('click', (e) => e.target.closest('.appearance') || open(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && open(false));
}

// LABEL: site-feel. A short tick under the finger on every control, as version 7 vibrated on its
// form. Browsers without navigator.vibrate (all of iOS) just do nothing.
function haptics() {
  const tick = (e) => {
    if (e.target instanceof Element && e.target.closest('button, a, label')) navigator.vibrate?.(8);
  };
  document.addEventListener('click', tick, true);
  return () => document.removeEventListener('click', tick, true);
}

// LABEL: card-pop. A mouse on any card pops it up the way TV teca opens one: the contents fade
// out, the plain card grows, the contents fade in at the same text size with more in them (LABEL:
// card-more, the .more parts), and the page dims. Mouse only; touch is unchanged.
//
// There is no separate wait. The whole opening runs on an exponential curve, so hardly anything
// shows at first and most of it arrives at the end; closing is the opposite, quick off the mark
// and soft at the end. Turning back cancels at once: leave while it opens and it is gone, return while it closes and it is open.
// A click does not wait: from wherever it is, a click on the card opens it, and a click outside
// closes it, in CLICKED ms.
//
// Selecting text is never interrupted: nothing opens or closes while the button is held, a card
// with a selection in it stays out until a click elsewhere, and a half open card lets the mouse
// through to the page.
const CARDS = '.page :is(.infobox, .wikitable)';
const LENGTH = 900; // ms to open on hover
const CLICKED = 200; // ms for a click: to finish opening, or to close from a click outside
// the click's curve: the logistic 1 / (1 + e^-x) (a softmax of two), stretched to run 0 to 1,
// so it speeds up, is fastest halfway and slows down again; STEEP sets how sharply
const STEEP = 6;
const logistic = (x) => 1 / (1 + Math.exp(-x));
// closing, by mouse or click: a big attack and a soft landing, 1 - e^-x stretched to run 0 to 1
const ATTACK = 5; // higher jumps harder
const LEAVING = 500; // ms to close once the mouse has left
const FALL = `linear(${Array.from({ length: 21 }, (_, i) =>
  ((1 - Math.exp((-ATTACK * i) / 20)) / (1 - Math.exp(-ATTACK))).toFixed(4)
)})`;
const SMOOTH = `linear(${Array.from({ length: 21 }, (_, i) => {
  const low = logistic(-STEEP / 2);
  return ((logistic(STEEP * (i / 20 - 0.5)) - low) / (1 - 2 * low)).toFixed(4);
})})`;
const RAMP = 'cubic-bezier(0.7, 0, 0.84, 0)';
const GROWS = 0.6; // share of LENGTH after which the growth shows; from then the page holds still

const box = (r) => ({
  left: `${r.left}px`,
  top: `${r.top}px`,
  width: `${r.width}px`,
  height: `${r.height}px`
});

function cardPop() {
  let pop = null; // { el, shade, from, to, closing: [animations] while closing }
  let hold = 0;

  // one run of the sequence; opening goes 0 to 1, closing 1 to 0, both on the same curve
  function run(p, opening) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timing = { duration: opening ? LENGTH : LEAVING, easing: still ? 'steps(1, end)' : opening ? RAMP : FALL, fill: 'forwards' };
    const play = (el, frames) => {
      const at = (f) => ({ ...f, offset: opening ? f.offset : 1 - f.offset });
      return el.animate((opening ? frames : [...frames].reverse()).map(at), timing);
    };
    const [small, big] = p.el.children;
    return [
      play(p.shade, [{ opacity: 0, offset: 0 }, { opacity: 1, offset: 1 }]),
      play(small, [{ opacity: 1, offset: 0 }, { opacity: 0, offset: 0.15 }, { opacity: 0, offset: 1 }]),
      play(p.el, [
        { ...box(p.from), offset: 0 },
        { ...box(p.from), offset: 0.15 },
        { ...box(p.to), offset: 0.8 },
        { ...box(p.to), offset: 1 }
      ]),
      play(big, [{ opacity: 0, offset: 0 }, { opacity: 0, offset: 0.8 }, { opacity: 1, offset: 1 }])
    ];
  }

  function drop() {
    clearTimeout(hold);
    document.documentElement.style.overflow = ''; // scroll is back
    pop?.el.remove();
    pop?.shade.remove();
    pop = null;
  }

  function up(card) {
    drop();
    const from = card.getBoundingClientRect();
    const z = from.width / card.offsetWidth; // the Appearance text size zooms the page
    const vw = document.documentElement.clientWidth;

    const shade = document.createElement('div');
    shade.className = 'pop-shade';
    const el = document.createElement('div');
    el.className = 'pop';
    // two copies: the card as it is, and the fuller one it turns into
    const layer = (name, width, maxWidth) => {
      const wrap = document.createElement('div');
      wrap.className = name;
      const copy = card.cloneNode(true);
      Object.assign(copy.style, { zoom: z, width, maxWidth });
      wrap.append(copy);
      el.append(wrap);
      return copy;
    };
    layer('pop-small', `${card.offsetWidth}px`, 'none');
    // as wide as its words need, up to a readable limit
    const full = layer('pop-big', 'max-content', `${Math.min(1020, vw - 32) / z}px`);
    Object.assign(el.style, box(from));
    el.addEventListener('click', (e) => e.target.closest('a') && drop());
    document.body.append(shade, el);

    const size = full.getBoundingClientRect();
    const width = Math.max(size.width, from.width);
    const height = Math.min(Math.max(size.height, from.height), innerHeight - 32);
    // grown around the card itself, so the mouse stays on it; kept on screen
    const clamp = (x, max) => Math.max(16, Math.min(x, max - 16));
    const to = {
      width,
      height,
      left: clamp(from.left - (width - from.width) / 2, vw - width),
      top: clamp(from.top - (height - from.height) / 2, innerHeight - height)
    };
    const p = (pop = { el, shade, from, to, card, closing: null });
    p.opening = run(p, true);
    p.opening[0].finished.then(() => el.classList.add('open'), () => {});
    // until the growth shows, the wheel still scrolls (and that cancels)
    hold = setTimeout(() => (document.documentElement.style.overflow = 'hidden'), LENGTH * GROWS);
  }

  function leave() {
    const p = pop;
    if (!p || p.closing) return;
    if (!p.el.classList.contains('open')) return drop(); // turned back while opening
    p.closing = run(p, false);
    p.closing[0].finished.then(() => pop === p && drop(), () => {});
  }

  function stay() {
    pop.closing?.forEach((a) => a.cancel()); // back to fully open, at once
    pop.closing = null;
  }

  const selectedIn = (node) => {
    const s = getSelection();
    return !s.isCollapsed && node.contains(s.anchorNode);
  };

  // a press on a half open card holds it where it is until the button says what it meant
  function press(e) {
    if (!pop || pop.dismissed) return;
    const open = pop.el.classList.contains('open');
    if (!open && pop.card.contains(e.target)) pop.opening.forEach((a) => a.pause());
    else if (!open || !pop.el.contains(e.target)) glide(pop, false); // a click outside
  }

  // a plain click on a card (not a link, nothing selected) opens it now
  function release(e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (pop?.dismissed || pop?.el.classList.contains('open')) return;
    const card = e.target.closest(CARDS);
    if (!card || e.target.closest('a') || selectedIn(card)) return drop();
    if (pop?.card !== card) up(card);
    glide(pop, true);
  }

  // the click's move: from wherever the card has got to, straight to open or to shut
  function glide(p, opening) {
    const [small, big] = p.el.children;
    const ends = [
      [p.shade, { opacity: opening ? 1 : 0 }],
      [small, { opacity: opening ? 0 : 1 }],
      [p.el, box(opening ? p.to : p.from)],
      [big, { opacity: opening ? 1 : 0 }]
    ];
    // one keyframe each: it starts from what is on screen
    const timing = { duration: CLICKED, easing: opening ? SMOOTH : FALL, fill: 'forwards' };
    const runs = ends.map(([el, end]) => el.animate([end], timing));
    p.dismissed = !opening;
    p.el.classList.toggle('open', false);
    clearTimeout(hold);
    document.documentElement.style.overflow = 'hidden';
    const done = () => {
      if (opening) p.el.classList.add('open');
      else if (pop === p) drop();
    };
    runs[0].finished.then(done, () => {});
  }

  function move(e) {
    if (e.pointerType !== 'mouse' || e.buttons) return; // a drag, most likely selecting
    if (pop?.dismissed) return; // on its way shut, let it go
    const card = e.target instanceof Element ? e.target.closest(CARDS) : null;
    if (pop) {
      // the hit area is what can be seen, plus the card it came from
      const inside = (r) =>
        e.clientX >= r.left &&
        e.clientX <= r.left + r.width &&
        e.clientY >= r.top &&
        e.clientY <= r.top + r.height;
      const held = inside(pop.el.getBoundingClientRect()) || inside(pop.from);
      if (held || selectedIn(pop.el)) return stay();
      leave();
    }
    if (card && !selectedIn(card) && (!pop || pop.closing)) up(card);
  }

  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerdown', press);
  addEventListener('pointerup', release);
  addEventListener('scroll', drop, { passive: true });
  addEventListener('keydown', (e) => e.key === 'Escape' && drop());
  addEventListener('popstate', drop);
}

document.addEventListener('DOMContentLoaded', () => {
  appearance();
  haptics();
  cardPop();
});
