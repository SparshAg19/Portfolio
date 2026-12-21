export const mix = String.raw`
  function flipDeck() {
    const turn = document.querySelector('.turn');
    const flipped = turn.classList.toggle('flipped');
    turn.querySelector('.player').inert = flipped;
    byId('sleeve').inert = !flipped;
    byId('meet').setAttribute('aria-expanded', String(flipped));
    const focus = flipped ? turn.querySelector('[data-story][aria-expanded=true]') : turn.querySelector('.disc');
    focus.focus({preventScroll:true});
    const box = turn.parentElement.getBoundingClientRect();
    if (box.bottom > innerHeight || box.top < 80) turn.parentElement.scrollIntoView({block:'center'});
  }
  function selectStory(button) {
    for (const part of document.querySelectorAll('[data-story]')) {
      part.setAttribute('aria-expanded',String(part === button));
      byId(part.getAttribute('aria-controls')).hidden = part !== button;
    }
    if (button.getBoundingClientRect().top < 85) button.scrollIntoView({block:'center'});
  }

  const melody = Array(8).fill(0);
  const scales = [[74,76,78,81,83], [69,72,74,76,79]];
  function mixReference() {
    const code = track + '-' + melody.join('');
    if (location.protocol === 'file:') return code;
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set('mix',code);
    return url.href;
  }
  let mixTimer, tick, firstBeat, loaded = false;
  function sequence() {
    if (!audio) return;
    const step = tracks[track].beat / 2;
    const elapsed = audio.currentTime - firstBeat;
    tick = Math.max(tick, Math.ceil(elapsed/step));
    while (tick*step <= elapsed+.12) {
      const note = melody[tick%8];
      if (note) tone(scales[track][note-1], firstBeat + tick*step, step*1.7, .095, 'sine');
      tick++;
    }
    if (byId('studio').open) {
      const beat = Math.floor(Math.max(0, elapsed)/step)%8;
      const columns = document.querySelector('.score').children;
      if (!columns[beat].classList.contains('now')) {
        for (let i=0; i<8; i++) columns[i].classList.toggle('now',i === beat);
      }
    }
    mixTimer = setTimeout(sequence, 45);
  }
  function refreshMix() {
    byId('backing').textContent = tracks[track].title;
    byId('listen').textContent = audio ? 'Stop mix' : 'Play mix';
    byId('mix-link').hidden = true;
    byId('attach-mix').disabled = !melody.some(Boolean);
    byId('mix-status').textContent = '';
    byId('share-mix').textContent = location.protocol === 'file:' ? 'Copy code' : 'Copy link';
    byId('paste-mix').hidden = location.protocol !== 'file:';
    for (const key of document.querySelectorAll('[data-note]')) {
      key.setAttribute('aria-pressed', String(melody[key.dataset.beat] === Number(key.dataset.note)));
    }
    if (!audio) document.querySelector('.score .now')?.classList.remove('now');
  }
  function readCode(code) {
    if (!/^[01]-[0-5]{8}$/.test(code)) return false;
    track = Number(code[0]);
    for (let i=0; i<8; i++) melody[i] = Number(code[i+2]);
    transport(false);
    refreshMix();
    return true;
  }
  function loadMix() {
    if (loaded) return;
    loaded = true;
    const code = new URLSearchParams(location.search).get('mix');
    if (code && readCode(code)) {
      show('studio');
      byId('mix-status').textContent = 'Someone left you a melody. Press play to hear it.';
    }
  }
  document.addEventListener('input', event => {
    if (event.target.id === 'volume') {
      const slider = event.target;
      const level = Number(slider.value);
      slider.parentElement.style.setProperty('--angle', (level*2.6-130)+'deg');
      slider.nextElementSibling.textContent = level+'%';
      if (audio) master.gain.setTargetAtTime(level/75,audio.currentTime,.015);
    }
    if (event.target.id === 'pattern') {
      if (readCode(event.target.value.trim())) {
        byId('mix-status').textContent = 'Melody loaded. Press play to listen.';
        event.target.value = '';
      } else byId('mix-status').textContent = event.target.value ? 'Enter a code like 0-12345432.' : '';
    }
  });
  document.addEventListener('keydown', event => {
    const pad = event.target.closest('[data-note]');
    if (!pad) return;
    const shifts = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,1], ArrowDown: [0,-1] };
    const move = shifts[event.key];
    if (!move) return;
    event.preventDefault();
    const beat = (Number(pad.dataset.beat) + move[0] + 8) % 8;
    const note = (Number(pad.dataset.note) + move[1] + 4) % 5 + 1;
    document.querySelector('[data-beat="' + beat + '"][data-note="' + note + '"]').focus();
  });
  document.addEventListener('click', async event => {
    const key = event.target.closest('#studio button');
    if (!key) return;
    if (key.dataset.note) {
      const beat = Number(key.dataset.beat);
      const note = Number(key.dataset.note);
      melody[beat] = melody[beat] === note ? 0 : note;
      refreshMix();
    }
    if (key.id === 'clear-mix') {
      melody.fill(0);
      refreshMix();
      byId('mix-status').textContent = 'Your notes are cleared. The backing track stays.';
    }
    if (key.id === 'attach-mix') {
      const message = byId('message');
      if (byId('letter').inert && !byId('again').parentElement.hidden) byId('again').click();
      if (message.readOnly || byId('letter').inert) {
        byId('mix-status').textContent = 'Your last postcard is still on its way. Try again in a moment.';
        return;
      }
      const reference = mixReference();
      const line = 'My version of ' + tracks[track].title + ' — ' + reference;
      const draft = message.value.trim() ? message.value + '\n\n' + line : 'Hey Sparsh, I made a tune for you!\n\n' + line;
      if (!message.value.includes(reference)) {
        if (draft.length > message.maxLength) {
          byId('mix-status').textContent = 'Shorten your postcard first so the tune fits.';
          return;
        }
        message.value = draft;
      }
      byId('studio').close();
      byId('letter').scrollIntoView({block:'center'});
      message.focus({preventScroll:true});
      message.setSelectionRange(message.value.length,message.value.length);
    }
    if (key.id === 'share-mix') {
      const file = location.protocol === 'file:';
      const text = mixReference();
      try {
        await navigator.clipboard.writeText(text);
        byId('mix-status').textContent = file ? 'Code copied. Paste it into another offline copy.' : 'Link copied. Anyone with it can play your melody.';
      } catch {
        const field = byId('mix-link');
        field.value = text;
        field.hidden = false;
        field.select();
        byId('mix-status').textContent = 'Copy the selected ' + (file ? 'code.' : 'link.');
      }
    }
  });
`;
