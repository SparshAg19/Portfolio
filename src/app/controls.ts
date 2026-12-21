import { player } from "./player";
// Bind once at document start, so even the first click works before hydration.
export const controls = String.raw`
(() => {
  const root = document.documentElement;
  try {
    root.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
  } catch {}

  const byId = id => document.getElementById(id);
  function bindNavigation(header, signal) {
    if (!header) return;
    const links = [...header.querySelectorAll('nav a')];
    const sections = links.map(link => byId(link.hash.slice(1)));
    const progress = header.querySelector('.progress');
    let current, frame;
    function update() {
      frame = 0;
      const end = Math.max(1, root.scrollHeight - innerHeight);
      const fraction = Math.max(0, Math.min(1, scrollY / end));
      const line = header.offsetHeight + innerHeight * .18;
      const index = fraction >= .999 ? sections.length - 1 :
        Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= line));
      if (links[index] !== current) {
        current?.removeAttribute('aria-current');
        current = links[index];
        current.setAttribute('aria-current', 'location');
      }
      progress.style.transform = 'scaleX(' + fraction + ')';
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener('scroll', schedule, {passive:true, signal});
    window.addEventListener('resize', schedule, {signal});
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    signal?.addEventListener('abort', () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      current?.removeAttribute('aria-current');
      progress.style.removeProperty('transform');
    }, {once:true});
    update();
  }
  // The standalone export has no React runtime. In Next, wait for the header's effect.
  if (document.currentScript.hasAttribute('data-standalone')) {
    document.addEventListener('DOMContentLoaded', () => bindNavigation(document.querySelector('header')), {once:true});
  } else {
    document.addEventListener('portfolio:navigation', event => bindNavigation(event.target, event.detail));
  }
  const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit'
  });
  function updateClock() {
    const clock = byId('clock');
    if (clock) clock.textContent = localTime.format(new Date()) + ' IST';
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateClock);
  } else updateClock();
  setInterval(updateClock, 15000);

  ${player}
  let score = 0;
  let start = 0;
  function reset() {
    score = 0;
    byId('score').textContent = 'Catch 10 stars. The first one starts the clock.';
    const star = byId('star');
    star.style.left = star.style.top = '50%';
    star.hidden = false;
    byId('replay').hidden = true;
  }

  function matches() {
    return [...byId('matches').children].filter(item => !item.hidden);
  }
  function highlight(index) {
    const items = matches();
    const selected = items[index];
    for (const item of byId('matches').children) item.classList.toggle('selected', item === selected);
    selected?.scrollIntoView({block:'nearest'});
  }
  function search() {
    const terms = byId('query').value.trim().toLowerCase().split(/\s+/);
    for (const item of byId('matches').children) {
      const words = (item.textContent + ' ' + (item.dataset.keywords || '')).toLowerCase();
      item.hidden = !terms.every(term => words.includes(term));
    }
    byId('empty').hidden = matches().length > 0;
    highlight(0);
  }
  function show(id) {
    const modal = byId(id);
    document.querySelector('dialog[open]')?.close();
    if (id === 'arcade') reset();
    const next = modal.querySelector('[data-next]');
    if (next) {
      const current = document.querySelector('[data-project=' + JSON.stringify(next.dataset.next) + ']');
      next.hidden = !current.hidden && document.querySelectorAll('.project:not([hidden])').length === 1;
    }
    modal.showModal();
    if (id === 'arcade') byId('star').focus();
    modal.scrollTop = 0;
    if (id === 'finder') {
      byId('query').value = '';
      byId('query').focus();
      search();
    }
  }
  document.addEventListener('input', event => {
    if (event.target.id === 'query') search();
  });
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (byId('finder').open) byId('finder').close();
      else show('finder');
    } else if (event.target.id === 'query') {
      const items = matches();
      if (!items.length) return;
      const index = items.findIndex(el => el.classList.contains('selected'));
      if (event.key === 'Enter') {
        event.preventDefault();
        items[index]?.click();
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        highlight((index + delta + items.length) % items.length);
      }
    }
  });
  let copyTimeout;
  async function copyEmail() {
    const email = document.querySelector('.email');
    const label = byId('copy').querySelector('span');
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      label.textContent = 'Copied!';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email.firstChild);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = 'Selected';
    }
    clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => label.textContent = 'Copy', 2300);
  }
  document.addEventListener('click', event => {
    const target = event.target;
    if (target.closest('#matches a')) byId('finder').close();
    if (target instanceof HTMLDialogElement) target.close();
    const button = target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-play')) transport(!audio);
    if (button.id === 'skip') {
      track = (track+1) % tracks.length;
      transport(Boolean(audio));
    }
    if (button.id === 'copy') copyEmail();
    if (button.dataset.filter) {
      for (const option of document.querySelectorAll('[data-filter]')) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      for (const card of document.querySelectorAll('.project')) {
        card.hidden = button.dataset.filter !== 'All' && button.dataset.filter !== card.dataset.field;
      }

      const count = document.querySelectorAll('.project:not([hidden])').length;
      byId('total').textContent = '(' + String(count).padStart(2, '0') + ')';
    }
    if (button.hasAttribute('data-next')) {
      const all = [...document.querySelectorAll('.project')];
      const current = all[Number(button.dataset.next)];
      const cards = current.hidden ? all : all.filter(item => !item.hidden);
      show('work-' + cards[(cards.indexOf(current)+1)%cards.length].dataset.project);
    }
    if (button.dataset.open) show(button.dataset.open);

    if (button.id === 'theme') {
      const dark = root.classList.toggle('dark');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
    }
    if (button.hasAttribute('data-close')) button.closest('dialog').close();
    if (button.id === 'replay') {
      reset();
      byId('star').focus();
    }
    if (button.id === 'star') {
      if (!score) start = performance.now();
      score++;
      const seconds = ((performance.now() - start) / 1000).toFixed(2);
      if (score === 10) {
        byId('score').textContent = 'All 10 stars caught in ' + seconds + ' seconds!';
        button.hidden = true;
        byId('replay').hidden = false;
        byId('replay').focus();
      } else {
        byId('score').textContent = score + ' / 10 stars · ' + seconds + ' s';
        const x = parseFloat(button.style.left);
        const y = parseFloat(button.style.top);
        let nx, ny;
        do {
          nx = 14 + 72 * Math.random();
          ny = 14 + 72 * Math.random();
        } while (Math.hypot(x - nx, y - ny) < 30);
        button.style.left = nx + '%';
        button.style.top = ny + '%';
      }
    }
  });
})();
`;
