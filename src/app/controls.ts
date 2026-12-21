import { highway } from "./highway";
import { guide } from "./guide";
import { mix } from "./mix";
import { delivery } from "./delivery";
import { player } from "./player";
// Bind once at document start, so even the first click works before hydration.
export const controls = String.raw`
(() => {
  const root = document.documentElement;
  let mode = 'auto';
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') mode = saved;
  } catch {}
  const clock = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Kolkata', hour:'2-digit', hourCycle:'h23'});
  function atmosphere() {
    const hour = Number(clock.format(new Date()));
    const phase = mode !== 'auto' ? mode :
      hour < 6 ? 'night' : hour < 9 ? 'dawn' : hour < 17 ? 'day' : hour < 19 ? 'dusk' : 'night';
    if (root.dataset.phase === phase) return;
    root.dataset.phase = phase;
    root.classList.toggle('dark', ['dusk','night','dark'].includes(phase));
    window.dispatchEvent(new Event('resize'));
  }
  atmosphere();
  setInterval(atmosphere,60000);
  document.addEventListener('visibilitychange',atmosphere);
  function bindSkyPicker(signal) {
    const trigger = byId('theme');
    const picker = trigger.closest('.sky-picker');
    const panel = byId('sky-mode');
    const options = [...panel.querySelectorAll('[data-sky]')];
    function sync() {
      options.forEach(option => option.setAttribute('aria-pressed', String(option.dataset.sky === mode)));
    }
    function setOpen(open, restore = false) {
      panel.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
      if (open) options.find(option => option.dataset.sky === mode).focus({preventScroll:true});
      else if (restore) trigger.focus({preventScroll:true});
    }
    sync();
    trigger.addEventListener('click', () => setOpen(panel.hidden), {signal});
    panel.addEventListener('click', event => {
      const option = event.target.closest('[data-sky]');
      if (!option) return;
      mode = option.dataset.sky;
      try { localStorage.setItem('theme',mode); } catch {}
      sync();
      setOpen(false,true);
      atmosphere();
    }, {signal});
    function dismiss(event) {
      if (!panel.hidden && !picker.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss, {signal});
    document.addEventListener('focusin', dismiss, {signal});
    picker.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false,true);
      } else if (['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
        event.preventDefault();
        if (panel.hidden) return setOpen(true);
        const i = options.indexOf(document.activeElement);
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length-1 :
          (i + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
        options[next].focus({preventScroll:true});
      }
    }, {signal});
  }

  const byId = id => document.getElementById(id);
  ${highway}
  ${guide}
  function bindNavigation(header, signal) {
    if (!header) return;
    bindSkyPicker(signal);
    bindScout(signal);
    const links = [...header.querySelectorAll('nav a')];
    const sections = links.map(link => byId(link.hash.slice(1)));
    const progress = header.querySelector('.progress');
    let drive;
    let current, frame;
    function update() {
      frame = 0;

      const end = Math.max(1, root.scrollHeight - innerHeight);
      const fraction = Math.max(0, Math.min(1, scrollY / end));
      const line = header.offsetHeight + (innerHeight - header.offsetHeight) * .36;
      const index = fraction >= .999 ? sections.length - 1 :
        Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= line));
      if (links[index] !== current) {
        current?.removeAttribute('aria-current');
        current = links[index];
        current.setAttribute('aria-current', 'location');
      }
      header.querySelector("nav").style.setProperty("--position", String(index));
      progress.style.transform = 'scaleX(' + fraction + ')';
      drive?.();
      const stop = links[index].hash === '#work' ? document.querySelector('[data-stop][aria-pressed="true"]') : null;
      const zone = stop && !stop.hasAttribute('data-works') ? stop.dataset.stop : '';
      if (root.dataset.zone !== zone) {
        root.dataset.zone = zone;
        byId('project-hint').textContent = zone ? 'About ' + byId('title-'+zone).textContent : 'Projects';
      }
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
    drive = bindDrive(signal);
    loadMix();
  }
  // The standalone export has no React runtime. In Next, wait for the header's effect.
  if (document.currentScript.hasAttribute('data-standalone')) {
    document.addEventListener('DOMContentLoaded', () => bindNavigation(document.querySelector('header')), {once:true});
  } else {
    let mounted=false;
    const fallback=new AbortController();
    document.addEventListener('portfolio:navigation', event => {
      mounted=true;
      fallback.abort();
      bindNavigation(event.target, event.detail);
    });
    // Keep the inline controls usable if the framework chunks cannot load.
    window.addEventListener('load', () => {
      setTimeout(() => {
        if(!mounted)bindNavigation(document.querySelector('header'),fallback.signal);
      },1200);
    },{once:true});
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
  ${mix}
  let score = 0;
  let start = 0;
  function reset() {
    score = 0;
    byId('cheer').hidden = true;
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
    if (id === 'studio') refreshMix();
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
    if (event.defaultPrevented) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (byId('finder').open) byId('finder').close();
      else show('finder');
    } else if (event.key === 'Escape' && !document.querySelector('dialog[open]') && document.querySelector('.flipped')) {
      flipDeck();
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
  ${delivery}
  document.addEventListener('click', event => {
    const target = event.target;
    if (target.closest('#matches a')) byId('finder').close();
    if (target instanceof HTMLDialogElement) target.close();
    const button = target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-flip')) flipDeck();
    if (button.hasAttribute('data-story')) selectStory(button);
    if (button.hasAttribute('data-play')) transport(!audio);
    if (button.id === 'skip') {
      track = (track+1) % tracks.length;
      transport(Boolean(audio));
    }

    if (button.hasAttribute('data-next')) {
      const count=byId('work').querySelectorAll('dialog').length;
      show('work-'+((Number(button.dataset.next)+1)%count));
    }
    if (button.dataset.open) show(button.dataset.open);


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
        byId('cheer').hidden = false;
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
