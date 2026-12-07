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

// LABEL: card-pop. A mouse resting on any card pops it up the way TV teca opens one: the
// contents fade out, the plain card grows (teca's 450 ms curve), then the contents fade in at the
// same text size with more in them (LABEL: card-more, the .more parts), and the page dims. Moving off runs it backwards. Mouse only; touch is unchanged.
const CARDS = '.infobox, .wikitable';
const DWELL = 500; // ms the mouse must stay on a card to open it, or off it to close it

const box = (r) => ({
  left: `${r.left}px`,
  top: `${r.top}px`,
  width: `${r.width}px`,
  height: `${r.height}px`
});

const run = (el, frames, duration, easing = 'ease') => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  return el.animate(frames, { duration: still ? 0 : duration, easing, fill: 'forwards' }).finished;
};

function cardPop() {
  let pop = null;
  let timer = 0;
  let waiting = null;
  let leaving = 0;

  const stay = () => {
    clearTimeout(leaving);
    leaving = 0;
  };

  // fade out, grow or shrink, fade in
  async function morph(p, from, to, big, dim) {
    const body = p.el.firstElementChild;
    run(p.shade, [{ opacity: dim }], 450);
    await run(body, [{ opacity: 0 }], 100);
    p.show(big);
    await run(p.el, [box(from), box(to)], 450, 'cubic-bezier(.2,.7,.2,1)');
    await run(body, [{ opacity: 1 }], 150);
  }

  function drop() {
    clearTimeout(timer);
    stay();
    waiting = null;
    if (pop) document.documentElement.style.overflow = ''; // scroll is back
    pop?.el.remove();
    pop?.shade.remove();
    pop = null;
  }

  function down() {
    clearTimeout(timer);
    stay();
    waiting = null;
    const p = pop;
    if (!p || p.closing) return;
    p.closing = true;
    // the dim fades away from where the wait left it, not from full dark again
    p.shade.style.background = getComputedStyle(p.shade).backgroundColor;
    p.el.style.pointerEvents = 'none';
    morph(p, p.to, p.from, false, 0)
      .catch(() => {})
      .finally(() => pop === p && drop());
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
    const body = document.createElement('div');
    const copy = card.cloneNode(true);
    copy.style.zoom = z;
    body.append(copy);
    el.append(body);
    // opened: as wide as its words need, up to a readable limit
    const cap = Math.min(1020, vw - 32) / z;
    const show = (big) => {
      el.classList.toggle('big', big);
      copy.style.width = big ? 'max-content' : `${card.offsetWidth}px`;
      copy.style.maxWidth = big ? `${cap}px` : 'none';
    };
    show(true);
    document.body.append(el);
    const open = copy.getBoundingClientRect();
    const width = Math.max(open.width, from.width);
    const height = Math.min(Math.max(open.height, from.height), innerHeight - 32);
    show(false);
    // grown around the card itself, so the mouse stays on it; kept on screen
    const clamp = (x, max) => Math.max(16, Math.min(x, max - 16));
    const to = {
      width,
      height,
      left: clamp(from.left - (width - from.width) / 2, vw - width),
      top: clamp(from.top - (height - from.height) / 2, innerHeight - height)
    };
    Object.assign(el.style, box(from));
    el.addEventListener('click', drop); // links in the copy work by themselves
    // no page scroll from the first frame of opening to the last of closing
    document.documentElement.style.overflow = 'hidden';
    document.body.append(shade, el);
    pop = { el, shade, from, to, show };
    morph(pop, from, to, true, 1).catch(() => {});
  }

  function move(e) {
    if (e.pointerType !== 'mouse') return;
    if (pop && !pop.closing) {
      // closes after the mouse has been off both the grown card and the card it came from
      const inside = (r) =>
        e.clientX >= r.left &&
        e.clientX <= r.left + r.width &&
        e.clientY >= r.top &&
        e.clientY <= r.top + r.height;
      if (inside(pop.to) || inside(pop.from)) stay();
      else leaving ||= setTimeout(down, DWELL);
      return;
    }
    const card = e.target instanceof Element ? e.target.closest(CARDS) : null;
    if (card === waiting) return;
    clearTimeout(timer);
    waiting = card;
    if (card) timer = setTimeout(() => up(card), DWELL);
  }

  const key = (e) => e.key === 'Escape' && down();
  const on = [
    ['pointermove', move],
    ['scroll', down],
    ['keydown', key],
    ['popstate', drop]
  ];
  on.forEach(([n, f]) => window.addEventListener(n, f, { passive: true }));
  return () => {
    on.forEach(([n, f]) => window.removeEventListener(n, f));
    drop();
  };
}

document.addEventListener('DOMContentLoaded', () => {
  appearance();
  haptics();
  cardPop();
});
