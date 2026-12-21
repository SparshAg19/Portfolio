// Two original four-bar loops. Schedule against the audio clock to avoid timer drift.
export const player = String.raw`
  const tracks = [
    { title: 'Coastline', beat: .72, roots: [50,45,47,43], tune: [12,19,26,28,23,19,16,19] },
    { title: 'Night bus', beat: .57, roots: [45,41,48,43], tune: [24,19,15,12,22,19,12,19] }
  ];
  let track = 0, audio, master, timer, bar, nextBar;
  let meterFrame;
  function connectMeter() {
    const meter = document.querySelector('.meter');
    const bands = [...meter.children];
    const analyser = audio.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = .72;
    master.connect(analyser);
    const bins = new Uint8Array(analyser.frequencyBinCount);
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let last = 0;
    function draw(now) {
      if (now-last > 45 && motion.matches && meter.offsetWidth && meter.getBoundingClientRect().bottom > 0) {
        last = now;
        analyser.getByteFrequencyData(bins);
        bands.forEach((band, index) => {
          const hz = 65 * Math.pow(20,index/(bands.length-1));
          const bin = Math.round(hz*analyser.fftSize/audio.sampleRate);
          const level = Math.max(bins[bin-1],bins[bin],bins[bin+1])/255;
          band.style.setProperty('--level', Math.max(.09,level).toFixed(2));
        });
      }
      meterFrame = requestAnimationFrame(draw);
    }
    meterFrame = requestAnimationFrame(draw);
  }
  function tone(midi, at, duration, gain, type) {
    const osc = audio.createOscillator();
    const env = audio.createGain();
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((midi-69)/12);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(gain, at + .024);
    env.gain.exponentialRampToValueAtTime(.0001, at + duration);
    osc.connect(env).connect(master);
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
    clearTimeout(mixTimer);
    cancelAnimationFrame(meterFrame);
    if (audio) audio.close();
    audio = null;
    const song = byId('song');
    if (play) {
      try {
        audio = new AudioContext();
        master = audio.createGain();
        master.gain.value = Number(byId("volume").value)/75;
        master.connect(audio.destination);
        audio.resume();
        connectMeter();
        bar = 0;
        nextBar = audio.currentTime + .03;
        firstBeat = nextBar;
        tick = 0;
        queueBar();
        sequence();
      } catch {
        if (audio) audio.close();
        audio = null;
        song.textContent = 'Audio unavailable';
        return;
      }
    }
    refreshMix();
    document.querySelector('.deck').classList.toggle('playing',play);
    for (const button of document.querySelectorAll('[data-play]'))
      button.setAttribute('aria-label', play ? 'Stop music' : 'Play music');
    song.textContent = (play ? 'Playing · ' : 'Play · ') + tracks[track].title;
  }
  window.addEventListener('pagehide', () => { if (audio) transport(false); });
`;
