// Two original four-bar loops. Schedule against the audio clock to avoid timer drift.
export const player = String.raw`
  const tracks = [
    { title: 'Coastline', beat: .72, roots: [50,45,47,43], tune: [12,19,26,28,23,19,16,19] },
    { title: 'Night bus', beat: .57, roots: [45,41,48,43], tune: [24,19,15,12,22,19,12,19] }
  ];
  let track = 0, audio, timer, bar, nextBar;
  function tone(midi, at, duration, gain, type) {
    const osc = audio.createOscillator();
    const env = audio.createGain();
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((midi-69)/12);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(gain, at + .024);
    env.gain.exponentialRampToValueAtTime(.0001, at + duration);
    osc.connect(env).connect(audio.destination);
    osc.start(at);
    osc.stop(at + duration);
  }
  function queueBar() {
    const {beat, roots, tune} = tracks[track];
    if (nextBar < audio.currentTime) nextBar = audio.currentTime + .02;
    const root = roots[bar++ % 4];
    tone(root - 12, nextBar, beat*4, .13, 'sine');
    for (const step of [0,7,16]) tone(root+step, nextBar, beat*3.9, .045, 'sine');
    tune.forEach((step,i) => {
      if ((i+bar)%4 !== 1) tone(root+step, nextBar + beat*i/2, beat*1.4, .039, 'triangle');
    });
    nextBar += beat*4;
    timer = setTimeout(queueBar, (nextBar-audio.currentTime-.15)*1000);
  }
  function transport(play) {
    clearTimeout(timer);
    if (audio) audio.close();
    audio = null;
    const song = byId('song');
    if (play) {
      try {
        audio = new AudioContext();
        audio.resume();
        bar = 0;
        nextBar = audio.currentTime + .03;
        queueBar();
      } catch {
        if (audio) audio.close();
        audio = null;
        song.textContent = 'Audio unavailable';
        return;
      }
    }
    document.querySelector('.deck').classList.toggle('playing',play);
    for (const button of document.querySelectorAll('[data-play]'))
      button.setAttribute('aria-label', play ? 'Stop music' : 'Play music');
    song.textContent = (play ? 'Playing · ' : 'Play · ') + tracks[track].title;
  }
  window.addEventListener('pagehide', () => { if (audio) transport(false); });
`;
