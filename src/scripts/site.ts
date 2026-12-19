// ---------- Light / dark theme ----------
const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

function applyTheme(theme: 'light' | 'dark') {
  document.documentElement.setAttribute('data-theme', theme);
  themeBtn?.setAttribute('aria-pressed', String(theme === 'dark'));
  themeMeta?.setAttribute('content', theme === 'dark' ? '#121615' : '#f6f1e8');
}

applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
themeBtn?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
});

// ---------- Mobile navigation ----------
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const nav = document.querySelector<HTMLElement>('[data-nav]');

function setNav(open: boolean) {
  if (!toggle || !nav) return;
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  document.body.classList.toggle('nav-open', open);
}

toggle?.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
nav?.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('open')) {
    setNav(false);
    toggle?.focus();
  }
});

// ---------- Header shadow once the page is scrolled ----------
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Highlight the section in view ----------
const links = new Map<string, HTMLAnchorElement>();
nav?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => links.set(a.hash.slice(1), a));
if ('IntersectionObserver' in window && links.size) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((a) => a.removeAttribute('aria-current'));
        links.get(entry.target.id)?.setAttribute('aria-current', 'true');
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  links.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

// ---------- Lightbox ----------
const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
const lbImg = dialog?.querySelector<HTMLImageElement>('[data-lb-img]');
const lbCaption = dialog?.querySelector<HTMLElement>('[data-lb-caption]');
const prevBtn = dialog?.querySelector<HTMLButtonElement>('[data-lb-prev]');
const nextBtn = dialog?.querySelector<HTMLButtonElement>('[data-lb-next]');

let group: HTMLAnchorElement[] = [];
let index = 0;
let opener: HTMLElement | null = null;

function show(i: number) {
  if (!lbImg || !lbCaption || !group.length) return;
  index = (i + group.length) % group.length;
  const a = group[index];
  const img = a.querySelector('img');
  lbImg.src = a.href;
  lbImg.alt = img?.alt ?? '';
  lbImg.width = Number(a.dataset.w) || 0;
  lbImg.height = Number(a.dataset.h) || 0;
  lbCaption.textContent = a.dataset.caption ?? '';
  const multiple = group.length > 1;
  if (prevBtn) prevBtn.hidden = !multiple;
  if (nextBtn) nextBtn.hidden = !multiple;
}

if (dialog && typeof dialog.showModal === 'function') {
  document.querySelectorAll<HTMLAnchorElement>('a[data-lightbox]').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      group = Array.from(document.querySelectorAll<HTMLAnchorElement>(`a[data-lightbox="${a.dataset.lightbox}"]`));
      opener = a;
      show(group.indexOf(a));
      dialog.showModal();
      document.body.classList.add('lb-open');
    });
  });

  dialog.querySelector('[data-lb-close]')?.addEventListener('click', () => dialog.close());
  prevBtn?.addEventListener('click', () => show(index - 1));
  nextBtn?.addEventListener('click', () => show(index + 1));
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  // close when clicking the backdrop (outside the image and buttons)
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || (e.target as HTMLElement).classList.contains('lightbox-inner')) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('lb-open');
    opener?.focus();
  });
}
