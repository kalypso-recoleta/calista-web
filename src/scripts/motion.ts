// Animations « plaisir » du site (déc. 2026) — sans bibliothèque lourde.
// Tout est désactivé si le visiteur a demandé moins d'animations
// (prefers-reduced-motion) ou si le navigateur est trop ancien : le texte
// reste toujours dans la page, donc rien ne change pour Google.
import Lenis from 'lenis';

const html = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

if (!reduce && 'IntersectionObserver' in window) {
  html.classList.add('fx');

  /* ── 1. Défilement fluide (Lenis) ───────────────────────── */
  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (t) { e.preventDefault(); lenis.scrollTo(t as HTMLElement, { offset: -90, duration: 1.3 }); }
    })
  );

  /* ── 2. Titres : les mots montent un par un, derrière un masque ── */
  const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  const split = (el: HTMLElement) => {
    if (el.dataset.split) return;
    el.dataset.split = '1';
    const words = (el.textContent || '').trim().split(/\s+/);
    el.setAttribute('aria-label', words.join(' '));
    el.innerHTML = words
      .map((w, i) => `<span class="w" aria-hidden="true"><span style="transition-delay:${(i * 0.055).toFixed(3)}s">${esc(w)}</span></span>`)
      .join(' ');
  };
  const titles = document.querySelectorAll<HTMLElement>('.hero h1, main h2');
  titles.forEach((el) => {
    // On ne découpe que les titres « simples » (texte seul, sans lien ni balise)
    if (el.children.length === 0) split(el);
  });

  /* ── 3. Apparition au défilement ────────────────────────── */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      // La photo de l'accueil est masquée (clip-path) : on observe son conteneur
      if (e.target.matches('.hero-grid')) e.target.querySelector('.hero-media')?.classList.add('in');
      io.unobserve(e.target);
      if (e.target.matches('.sv')) countUp(e.target as HTMLElement);
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
  );
  document.querySelectorAll('[data-split], .eyebrow, .hero-grid, .sv').forEach((el) => io.observe(el));

  /* ── 4. Chiffres qui défilent (ex. « 5,5 % », « 15 días ») ─
     Le vrai texte n'est jamais modifié : les valeurs intermédiaires vont dans
     data-n, affiché par-dessus en CSS (::after, voir global.css). Un robot qui
     lit la page pendant l'animation trouve donc toujours le bon chiffre. */
  function countUp(el: HTMLElement) {
    const txt = el.textContent || '';
    const m = txt.match(/(\d+)([.,](\d+))?/);
    if (!m) return;
    const target = parseFloat(m[0].replace(',', '.'));
    const dec = m[3] ? m[3].length : 0;
    const sep = m[2] ? m[2][0] : ',';
    const [before, after] = [txt.slice(0, m.index), txt.slice(m.index! + m[0].length)];
    const t0 = performance.now(), dur = 1400;
    const step = (now: number) => {
      // « now » peut précéder t0 (début de l'image en cours) : jamais sous 0
      const p = Math.min(1, Math.max(0, (now - t0) / dur));
      if (p === 1) { delete el.dataset.n; return; }
      const v = target * (1 - Math.pow(1 - p, 3));
      el.dataset.n = before + v.toFixed(dec).replace('.', sep) + after;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ── 5. Bandeau violet qui défile en continu ────────────── */
  document.querySelectorAll<HTMLElement>('.tira ul').forEach((ul) => {
    const items = Array.from(ul.children);
    const track = document.createElement('div');
    track.className = 'tira-track';
    for (let k = 0; k < 4; k++) {
      const copy = ul.cloneNode(true) as HTMLElement;
      if (k > 0) copy.setAttribute('aria-hidden', 'true');
      track.appendChild(copy);
    }
    if (items.length) { ul.replaceWith(track); }
  });

  /* ── 6. Photo de l'accueil : léger effet de profondeur ──── */
  const heroImg = document.querySelector<HTMLElement>('.hero-media img');
  if (heroImg) {
    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      if (scroll < 1200) heroImg.style.translate = `0 ${scroll * 0.08}px`;
    });
  }

  /* ── 7. Boutons « magnétiques » (souris seulement) ──────── */
  if (fine) {
    document.querySelectorAll<HTMLElement>('.btn--primary, .btn--ghost').forEach((b) => {
      b.addEventListener('mousemove', (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        b.style.translate = `${x}px ${y}px`;
      });
      b.addEventListener('mouseleave', () => { b.style.translate = ''; });
    });
  }
}
