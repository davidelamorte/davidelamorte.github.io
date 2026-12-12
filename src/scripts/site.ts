import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
/* One curve for the whole unfold: it starts softly and settles long, so a tall panel never lurches open. */
const unfold = CustomEase.create('unfold', '0.3, 0, 0.1, 1');

const root = document.documentElement;
const say = document.querySelector<HTMLElement>('.say')!;
const stash = document.querySelector<HTMLElement>('.stash')!;
const triggers = [...say.querySelectorAll<HTMLAnchorElement>('.t')];
const order = triggers.map((t) => t.dataset.k!);
const panel = (k: string) => document.getElementById(k)!;
const trigger = (k: string) => triggers[order.indexOf(k)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let open: string | null = null;

/* The last word on the visual line where the trigger ends: the panel goes right after it, so the sentence splits between two lines. */
const lineEnd = (t: HTMLElement) => {
  let last = t.closest<HTMLElement>('.w')!;
  const rects = last.getClientRects();
  const r = rects[rects.length - 1];
  const mid = (r.top + r.bottom) / 2;
  for (let n = last.nextElementSibling; n?.classList.contains('w'); n = n.nextElementSibling) {
    const q = n.getClientRects()[0];
    if (!q || q.top > mid || q.bottom < mid) break;
    last = n as HTMLElement;
  }
  return last;
};

/* The panel's height and the page scroll are one movement: a single tween sets both on every frame,
   so the word travels to the top of the window at the same pace as its panel opens underneath it. */
const clipOf = (p: HTMLElement) => p.querySelector<HTMLElement>('.panel__clip')!;
let motion: gsap.core.Tween | null = null;
let follow = true;
const settle = () => { motion?.progress(1); motion = null; };
['wheel', 'touchstart', 'pointerdown'].forEach((ev) => addEventListener(ev, () => { follow = false; }, { passive: true }));

const setTone = (k: string | null) => (k ? (root.dataset.tone = k) : delete root.dataset.tone);

const mark = () => {
  say.classList.toggle('has-open', !!open);
  triggers.forEach((t) => {
    const on = t.dataset.k === open;
    t.setAttribute('aria-expanded', String(on));
    t.parentElement!.classList.toggle('is-active', on);
  });
};

const putAway = (k: string) => {
  const p = panel(k);
  p.classList.remove('is-open');
  stash.append(p);
};

function show(k: string, instant = false) {
  if (open === k) return hide();
  const t = trigger(k), p = panel(k);
  settle();
  if (open) {
    // swap: the previous panel leaves at once and the page holds still where the reader is
    const old = panel(open);
    const above = !!(old.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING);
    const h = old.offsetHeight;
    clipOf(old).style.height = '';
    putAway(open);
    if (above) window.scrollBy({ top: -h, behavior: 'instant' });
  }
  lineEnd(t).after(p);
  open = k;
  setTone(k);
  mark();
  history.replaceState(null, '', '#' + k);
  const c = clipOf(p);
  const to = Math.max(0, t.getBoundingClientRect().top + scrollY - Math.max(76, innerHeight * 0.1));
  p.classList.toggle('no-anim', instant || reduced);
  void p.offsetHeight;
  p.classList.add('is-open');
  if (instant || reduced) { c.style.height = ''; return window.scrollTo({ top: to, behavior: 'instant' }); }
  const h = c.scrollHeight, from = scrollY, at = { v: 0 };
  follow = true;
  c.style.height = '0px';
  motion = gsap.to(at, {
    v: 1, duration: gsap.utils.clamp(0.7, 1, 0.55 + h / 2400), ease: unfold,
    onUpdate: () => {
      c.style.height = h * at.v + 'px';
      if (follow) window.scrollTo({ top: from + (to - from) * at.v, behavior: 'instant' });
    },
    onComplete: () => { c.style.height = ''; },
  });
}

function hide() {
  if (!open) return;
  const k = open, p = panel(k);
  open = null;
  setTone(null);
  mark();
  history.replaceState(null, '', location.pathname);
  if (reduced) return putAway(k);
  motion?.kill();
  const c = clipOf(p), h = c.offsetHeight, at = { v: 1 };
  c.style.height = h + 'px';
  p.classList.remove('no-anim', 'is-open');
  motion = gsap.to(at, {
    v: 0, duration: gsap.utils.clamp(0.55, 0.8, 0.45 + h / 3000), ease: unfold,
    onUpdate: () => { c.style.height = h * at.v + 'px'; },
    onComplete: () => { c.style.height = ''; if (open !== k) putAway(k); },
  });
}

triggers.forEach((t) => {
  const k = t.dataset.k!;
  t.addEventListener('click', (e) => { e.preventDefault(); show(k); });
  t.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); show(k); } });
});

// inside a panel: previous word, next word, close
document.addEventListener('click', (e) => {
  const el = e.target as Element;
  const b = el.closest<HTMLElement>('[data-go]');
  // a click anywhere outside the open panel (the rest of the sentence, the empty page) closes it
  if (!b) { if (open && !el.closest('.panel, .t, a, button') && !getSelection()?.toString()) hide(); return; }
  const k = b.dataset.go;
  if (k) show(k);
  else { const t = open && trigger(open); hide(); t && t.focus({ preventScroll: true }); }
});
addEventListener('keydown', (e) => {
  if (!open || e.altKey || e.ctrlKey || e.metaKey) return;
  const at = order.indexOf(open);
  if (e.key === 'Escape') { const t = trigger(open); hide(); t.focus({ preventScroll: true }); }
  else if (e.key === 'ArrowRight' && order[at + 1]) show(order[at + 1]);
  else if (e.key === 'ArrowLeft' && order[at - 1]) show(order[at - 1]);
});

// the lines change with the window: put the open panel back under the right one
let rz = 0, w0 = innerWidth;
addEventListener('resize', () => {
  if (innerWidth === w0) return;
  w0 = innerWidth;
  clearTimeout(rz);
  rz = window.setTimeout(() => {
    if (!open) return;
    settle();
    const p = panel(open);
    stash.append(p);
    lineEnd(trigger(open)).after(p);
    p.classList.add('no-anim', 'is-open');
  }, 120);
});

// deep link: /c#worx opens that word
if (order.includes(location.hash.slice(1))) {
  const k = location.hash.slice(1);
  document.fonts.ready.then(() => show(k, true));
}

/* The screenshot follows the cursor while it is over a word (mouse only). The page itself does not react to hover:
   only the word fills. The card stays up while the pointer travels from one word to the next, so it never blinks. */
if (!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const peek = document.querySelector<HTMLElement>('.peek')!;
  const img = peek.querySelector('img')!;
  const card = peek.querySelector<HTMLElement>('.peek__card')!, num = peek.querySelector('.peek__n')!, name = peek.querySelector('.peek__t')!;
  const x = gsap.quickTo(peek, 'x', { duration: 0.5, ease: 'power3' });
  const y = gsap.quickTo(peek, 'y', { duration: 0.5, ease: 'power3' });
  let off = 0, seen = false;
  // the card never leaves the window: near the right or bottom edge it stays inside
  const at = (e: PointerEvent) => [Math.min(e.clientX, innerWidth - card.offsetWidth - 48), Math.min(e.clientY, innerHeight - card.offsetHeight - 44)];
  addEventListener('pointermove', (e) => {
    const [px, py] = at(e);
    if (!seen) { seen = true; gsap.set(peek, { x: px, y: py }); }
    x(px); y(py);
  }, { passive: true });
  const drop = () => { clearTimeout(off); peek.classList.remove('is-on'); };
  triggers.forEach((t) => {
    const src = t.dataset.thumb;
    t.addEventListener('pointerenter', (e) => {
      clearTimeout(off);
      if (!src || open === t.dataset.k) return drop();
      if (!peek.classList.contains('is-on')) { const [px, py] = at(e); gsap.set(peek, { x: px, y: py }); }
      if (img.getAttribute('src') !== src) img.src = src;
      card.style.setProperty('--tone', getComputedStyle(t).getPropertyValue('--tone'));
      num.textContent = String(order.indexOf(t.dataset.k!) + 1).padStart(2, '0');
      name.textContent = t.dataset.title || '';
      peek.classList.add('is-on');
    });
    t.addEventListener('pointerleave', () => { clearTimeout(off); off = window.setTimeout(drop, 140); });
    t.addEventListener('click', drop);
  });
  addEventListener('scroll', drop, { passive: true });
  const warm = () => triggers.forEach((t) => t.dataset.thumb && (new Image().src = t.dataset.thumb));
  'requestIdleCallback' in window ? requestIdleCallback(warm) : setTimeout(warm, 1500);
}
