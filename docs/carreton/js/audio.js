const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const AudioSys = (() => {
  let ac = null, master, musicBus, sfxBus, noiseBuf;
  let rodG, rodF, rodF2, derG, derF, motG, rollSrc, rollF, rollG, windG, windF, brakeG, crowdG, crowdF;
  let muted = false, vol = 0.8, musVol = 0.7, sfxVol = 0.8, comp = null, mode = null, nextT = 0, stepIdx = 0, timer = null, echoBus = null;
  const ks = new Map();

  function init() {
    if (ac) { if (ac.state !== 'running') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    // en el celular, búfer más grande (menos cortes) y un limitador al final para que nunca sature
    const mobile = matchMedia('(pointer: coarse)').matches;
    try { ac = new AC({ latencyHint: mobile ? 'playback' : 'interactive' }); } catch (e) { ac = new AC(); }
    comp = ac.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 8; comp.ratio.value = 12; comp.attack.value = 0.003; comp.release.value = 0.25;
    const out = ac.createGain(); out.gain.value = 0.85;
    master = ac.createGain(); master.gain.value = muted ? 0 : vol; master.connect(comp); comp.connect(out); out.connect(ac.destination);
    musicBus = ac.createGain(); musicBus.gain.value = 0.3 * musVol; musicBus.connect(master);
    sfxBus = ac.createGain(); sfxBus.gain.value = 0.75 * sfxVol; sfxBus.connect(master);
    // eco para el túnel
    echoBus = ac.createGain(); echoBus.gain.value = 0;
    const dl = ac.createDelay(0.5); dl.delayTime.value = 0.13; const fb = ac.createGain(); fb.gain.value = 0.35;
    echoBus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(sfxBus);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const loopNoise = () => { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.start(); return s; };
    // ruedas
    rollSrc = loopNoise(); rollF = ac.createBiquadFilter(); rollF.type = 'bandpass'; rollF.frequency.value = 700; rollF.Q.value = 0.8;
    rollG = ac.createGain(); rollG.gain.value = 0; rollSrc.connect(rollF); rollF.connect(rollG); rollG.connect(sfxBus); rollG.connect(echoBus);
    // viento
    const w = loopNoise(); windF = ac.createBiquadFilter(); windF.type = 'highpass'; windF.frequency.value = 900;
    windG = ac.createGain(); windG.gain.value = 0; w.connect(windF); windF.connect(windG); windG.connect(sfxBus);
    // freno de zapato
    const b = loopNoise(); const bf = ac.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 2600; bf.Q.value = 2.5;
    brakeG = ac.createGain(); brakeG.gain.value = 0; b.connect(bf); bf.connect(brakeG); brakeG.connect(sfxBus);
    // público
    const c = loopNoise(); crowdF = ac.createBiquadFilter(); crowdF.type = 'bandpass'; crowdF.frequency.value = 900; crowdF.Q.value = 0.6;
    crowdG = ac.createGain(); crowdG.gain.value = 0; c.connect(crowdF); crowdF.connect(crowdG); crowdG.connect(sfxBus);
    // rodamientos de acero: dos resonancias metálicas que suben con la velocidad
    const rd = loopNoise(); rodG = ac.createGain(); rodG.gain.value = 0; rodF = ac.createBiquadFilter(); rodF.type = 'bandpass'; rodF.Q.value = 7; rodF2 = ac.createBiquadFilter(); rodF2.type = 'bandpass'; rodF2.Q.value = 11; rd.connect(rodF); rd.connect(rodF2); rodF.connect(rodG); rodF2.connect(rodG); rodG.connect(sfxBus);
    // derrape
    const dd = loopNoise(); derF = ac.createBiquadFilter(); derF.type = 'bandpass'; derF.Q.value = 3.5; derG = ac.createGain(); derG.gain.value = 0; dd.connect(derF); derF.connect(derG); derG.connect(sfxBus);
    // motor de micro
    motG = ac.createGain(); motG.gain.value = 0; const ml = ac.createBiquadFilter(); ml.type = 'lowpass'; ml.frequency.value = 240; for (const f of [41, 55, 83]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(ml); o.start(); } ml.connect(motG); motG.connect(sfxBus);
    timer = setInterval(schedule, 30);
  }
  const ok = () => ac && ac.state === 'running';
  function setMuted(m) { muted = m; if (ac) master.gain.setTargetAtTime(m ? 0 : vol, ac.currentTime, 0.05); }
  function setVolume(v) { vol = clamp(v, 0, 1); if (ac && !muted) master.gain.setTargetAtTime(vol, ac.currentTime, 0.05); }
  function setSfxVolume(v) { sfxVol = clamp(v, 0, 1); if (ac) sfxBus.gain.setTargetAtTime(0.75 * sfxVol, ac.currentTime, 0.05); }
  function setMusicVolume(v) { musVol = clamp(v, 0, 1); if (ac) musicBus.gain.setTargetAtTime(0.3 * musVol, ac.currentTime, 0.05); }
  // no repetir el mismo efecto más de una vez cada 45 ms (evita amontonar sonidos y cortes)
  const lastFx = {};
  const rate = (name) => { const t = ac.currentTime; if (lastFx[name] && t - lastFx[name] < 0.045) return false; lastFx[name] = t; return true; };
  // solo reprograma un parámetro si cambió de verdad (en celulares, miles de eventos por segundo terminan cortando el audio)
  function setParam(prm, v, tc) {
    if (!ac) return;
    const last = prm._last;
    if (last != null && Math.abs(v - last) < Math.max(0.004, Math.abs(last) * 0.03)) return;
    prm._last = v; const t = ac.currentTime;
    prm.cancelScheduledValues(t); prm.setTargetAtTime(v, t, tc);
  }
  function setTarget(g, v, tc = 0.06) { setParam(g.gain, v, tc); }

  const SURF_F = { tierra: 260, cemento: 900, adoquin: 620, madera: 420, metal: 1900 };
  function updateRide(speed, surf, onGround, braking, crowd, tunnel, o = {}) {
    if (ok()) { const q = clamp(speed / 20, 0, 1.3); setTarget(rodG, onGround ? (o.rod || 0) * Math.min(.16, q * .15) : 0, .05); setParam(rodF.frequency, 1500 + q * 2300, .08); setParam(rodF2.frequency, 2900 + q * 3800, .08); setTarget(derG, onGround ? clamp(o.der || 0, 0, 1) * .3 : 0, .04); setParam(derF.frequency, 900 + q * 700, .06); setTarget(motG, clamp(o.motor || 0, 0, 1) * .3, .1); }
    if (!ok()) return;
    const s = clamp(speed / 26, 0, 1.2);
    setTarget(rollG, onGround ? 0.04 + s * 0.2 : 0, 0.04);
    setParam(rollF.frequency, (SURF_F[surf] || 700) * (0.8 + s * 0.6), 0.08);
    setTarget(windG, s * s * 0.15, 0.1);
    setParam(windF.frequency, 700 + s * 1500, 0.1);
    setTarget(brakeG, braking && onGround ? 0.06 + s * 0.14 : 0, 0.03);
    setTarget(crowdG, crowd * 0.15, 0.25);
    setTarget(echoBus, tunnel ? 0.45 : 0, 0.2);
  }
  function silenceRide() { if (!ac) return; [rodG, derG, motG, rollG, windG, brakeG, crowdG].forEach(g => setTarget(g, 0, 0.08)); }

  function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  function noiseHit(t, freq, q, peak, dec, type = 'bandpass', bus = sfxBus) {
    const s = ac.createBufferSource(); s.buffer = noiseBuf; const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain(); env(g, t, 0.004, peak, dec); s.connect(f); f.connect(g); g.connect(bus); s.start(t, Math.random() * 1.5); s.stop(t + dec + 0.05);
  }
  function tone(t, type, f0, f1, peak, dur, bus = sfxBus) {
    const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ac.createGain(); env(g, t, 0.006, peak, dur); o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
  }
  const sfx = {
    jump() { if (!ok()) return; const t = ac.currentTime; tone(t, 'triangle', 180, 420, 0.25, 0.18); noiseHit(t, 1200, 1, 0.2, 0.12); },
    boost() { if (!ok()) return; const t = ac.currentTime; tone(t, 'sawtooth', 220, 880, 0.12, 0.25); },
    land(h) { if (!ok() || !rate('land')) return; const t = ac.currentTime; tone(t, 'sine', 120, 45, 0.35 * h, 0.22); noiseHit(t, 500, 0.8, 0.3 * h, 0.15); },
    clack() { if (!ok() || !rate('clack')) return; noiseHit(ac.currentTime, 1500, 2, 0.12, 0.035); },
    crash() { if (!ok()) return; const t = ac.currentTime; noiseHit(t, 320, 0.6, 0.5, 0.35); tone(t, "sine", 150, 60, 0.22, 0.3); for (let i = 0; i < 6; i++) noiseHit(t + 0.08 + i * 0.06 + Math.random() * 0.03, 2500 + Math.random() * 2500, 6, 0.18, 0.05); },
    nut() { if (!ok() || !rate('nut')) return; const t = ac.currentTime; tone(t, 'square', 1320, 0, 0.07, 0.07); tone(t + 0.06, 'square', 1760, 0, 0.07, 0.1); },
    trick() { if (!ok() || !rate('trick')) return; const t = ac.currentTime; noiseHit(t, 2000, 0.7, 0.25, 0.3, 'bandpass'); },
    cheer() { if (!ok() || !rate('cheer')) return; const t = ac.currentTime; for (let i = 0; i < 5; i++) noiseHit(t + i * 0.05, 700 + Math.random() * 900, 1.2, 0.25, 0.6); },
    // el público celebra: rugido que crece, aplausos, silbidos y un "¡eeeh!" de voces (todo sintetizado)
    roar(power = 1, dur = 2.2) {
      if (!ok() || !rate('roar')) return; const t = ac.currentTime;
      const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
      const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1100, t + 0.6); f.Q.value = 0.7;
      const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.32 * power, t + 0.35); g.gain.setValueAtTime(0.32 * power, t + dur * 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(sfxBus); s.start(t, Math.random()); s.stop(t + dur + 0.1);
      const n = Math.round(14 * power + 6);
      for (let i = 0; i < n; i++) noiseHit(t + 0.1 + Math.random() * dur * 0.8, 1400 + Math.random() * 1800, 2.5, 0.12 * power, 0.04);
      const voices = Math.round(3 + 3 * power);
      for (let i = 0; i < voices; i++) {
        const o = ac.createOscillator(), og = ac.createGain(), vf = ac.createBiquadFilter(); o.type = 'sawtooth';
        const f0 = 180 + Math.random() * 220, t0 = t + Math.random() * 0.3, d = 0.7 + Math.random() * 0.9;
        o.frequency.setValueAtTime(f0, t0); o.frequency.linearRampToValueAtTime(f0 * (1.25 + Math.random() * 0.3), t0 + d * 0.6); o.frequency.linearRampToValueAtTime(f0 * 1.05, t0 + d);
        vf.type = 'bandpass'; vf.frequency.value = 900 + Math.random() * 600; vf.Q.value = 3;
        og.gain.setValueAtTime(0.0001, t0); og.gain.linearRampToValueAtTime(0.05 * power, t0 + 0.08); og.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        o.connect(vf); vf.connect(og); og.connect(sfxBus); o.start(t0); o.stop(t0 + d + 0.05);
      }
      if (power > 0.6) for (let i = 0; i < 2; i++) { const t0 = t + 0.2 + Math.random() * 0.8; tone(t0, 'sine', 2300, 3000, 0.06 * power, 0.25); tone(t0 + 0.3, 'sine', 3000, 2200, 0.05 * power, 0.3); }
    },
    bocina() { if (!ok() || !rate('bocina')) return; const t = ac.currentTime; for (const f of [311, 392]) for (const d of [0, .22]) tone(t + d, 'sawtooth', f, f * .99, .13, .19); },
    maullido() { if (!ok() || !rate('miau')) return; const t = ac.currentTime; tone(t, 'sawtooth', 620, 880, .07, .16); tone(t + .15, 'sawtooth', 880, 430, .07, .32); },
    // golpes según de qué es el vehículo y contra qué pega. f va de 0 a 1
    impacto(v, m, f) {
      if (!ok() || !rate('impacto')) return; const t = ac.currentTime, k = .35 + .65 * f;
      if (v === 'carreton') { tone(t, 'sine', 135, 62, .34 * k, .16); noiseHit(t, 260, 1.1, .42 * k, .11); for (let i = 0; i < 4; i++) noiseHit(t + .03 + i * .035 + Math.random() * .02, 2300 + Math.random() * 2200, 9, .15 * k, .05); }
      else if (v === 'bici') { for (const [h, a] of [[412, .15], [688, .1], [1130, .06]]) tone(t, 'triangle', h, h * .985, a * k, .2); noiseHit(t, 340, 1, .32 * k, .09); noiseHit(t + .06, 3400, 5, .1 * k, .12); }
      else if (v === 'rollers') { noiseHit(t, 950, 1.3, .34 * k, .05); tone(t, 'sine', 210, 105, .22 * k, .1); noiseHit(t + .05, 2600, 4, .1 * k, .04); }
      else { noiseHit(t, 1750, 1.4, .36 * k, .035); tone(t, 'triangle', 330, 190, .26 * k, .06); tone(t, 'sine', 120, 70, .2 * k, .12); }
      if (m === 'lata') { for (const [h, a] of [[187, .22], [311, .12], [473, .07]]) tone(t, 'triangle', h, h * .96, a * k, .34); noiseHit(t, 720, .8, .36 * k, .14); }
      else if (m === 'madera') { noiseHit(t, 430, 1.6, .34 * k, .09); tone(t, 'triangle', 175, 120, .2 * k, .09); }
      else if (m === 'cuerpo') noiseHit(t, 230, .8, .4 * k, .12);
      else noiseHit(t, 170, .7, .5 * k, .12, 'lowpass');
    },
    cruje(f) { if (!ok() || !rate('cruje')) return; const t = ac.currentTime; for (let i = 0; i < 5; i++) { const d = i * .085 + Math.random() * .05, h = 210 + Math.random() * 190; tone(t + d, 'sawtooth', h, h * .72, .035 + .05 * f, .06); noiseHit(t + d, 900 + Math.random() * 900, 5, .07 + .08 * f, .035); } },
    junta(f) { if (!ok() || !rate('junta')) return; const t = ac.currentTime; noiseHit(t, 420, 1.6, .15 * f, .03); noiseHit(t + .055, 380, 1.6, .11 * f, .03); },
    roza() { if (!ok() || !rate('roza')) return; noiseHit(ac.currentTime, 900, .8, .3, .22); },
    ave(k) { if (!ok() || !rate('ave' + k)) return; const t = ac.currentTime; if (k) { for (let i = 0; i < 6; i++) noiseHit(t + i * .055, 1500 - i * 60, 1.2, .05, .07); return; } for (let i = 0; i < 3; i++) { tone(t + i * .24, 'triangle', 1500, 1050, .06, .17); tone(t + i * .24, 'sawtooth', 1510, 1040, .018, .17); } },
    bark() { if (!ok()) return; const t = ac.currentTime; for (let i = 0; i < 2; i++) { tone(t + i * 0.16, 'sawtooth', 520, 300, 0.18, 0.09); noiseHit(t + i * 0.16, 900, 2, 0.12, 0.08); } },
    beep(hi) { if (!ok()) return; tone(ac.currentTime, 'square', hi ? 880 : 440, 0, 0.18, hi ? 0.55 : 0.18); },
    buy() { if (!ok()) return; const t = ac.currentTime; for (let i = 0; i < 3; i++) { noiseHit(t + i * 0.09, 3200, 8, 0.22, 0.06); } tone(t + 0.28, 'triangle', 660, 0, 0.2, 0.25); },
    click() { if (!ok()) return; noiseHit(ac.currentTime, 2400, 4, 0.12, 0.03); },
    cable() { if (!ok()) return; const t = ac.currentTime; tone(t, 'sawtooth', 70, 60, 0.12, 0.35); noiseHit(t, 5000, 1, 0.12, 0.3, 'highpass'); },
    carton() { if (!ok() || !rate('carton')) return; const t = ac.currentTime; noiseHit(t, 420, .7, .4, .13); noiseHit(t + .05, 1500, .9, .12, .09); },
    tacho() { if (!ok() || !rate('tacho')) return; const t = ac.currentTime; tone(t, 'triangle', 170, 95, .34, .2); noiseHit(t, 700, 1.1, .3, .12); tone(t + .11, 'triangle', 150, 100, .14, .14); },
    cajon() { if (!ok() || !rate('cajon')) return; const t = ac.currentTime; tone(t, 'square', 260, 140, .12, .07); noiseHit(t, 1100, 1.4, .3, .08); noiseHit(t + .07, 900, 1.4, .16, .07); },
    tarro() { if (!ok() || !rate('tarro')) return; const t = ac.currentTime; tone(t, 'triangle', 210, 180, .3, .55); tone(t, 'sine', 517, 505, .12, .7); noiseHit(t, 1300, .8, .3, .1); },
    cone() { if (!ok() || !rate('cone')) return; const t = ac.currentTime; tone(t, 'triangle', 300, 200, 0.18, 0.12); }
  };

  // ---------- Música original: guitarra (Karplus-Strong) + acordeón ----------
  function ksBuf(freq) {
    const k = Math.round(freq * 10); if (ks.has(k)) return ks.get(k);
    const sr = ac.sampleRate, N = Math.max(2, Math.round(sr / freq)), len = Math.floor(sr * 1.3);
    const buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0), ring = new Float32Array(N);
    for (let i = 0; i < N; i++) ring[i] = Math.random() * 2 - 1;
    let idx = 0;
    for (let i = 0; i < len; i++) { const a = ring[idx], b = ring[(idx + 1) % N]; ring[idx] = (a + b) * 0.4985; d[i] = a; idx = (idx + 1) % N; }
    ks.set(k, buf); return buf;
  }
  const mf = m => 440 * Math.pow(2, (m - 69) / 12);
  function pluck(t, midi, vol) {
    const s = ac.createBufferSource(); s.buffer = ksBuf(mf(midi));
    const g = ac.createGain(); g.gain.value = vol; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 3200;
    s.connect(f); f.connect(g); g.connect(musicBus); s.start(t); s.stop(t + 1.25);
  }
  function accordion(t, midi, dur, vol) {
    const f0 = mf(midi), o1 = ac.createOscillator(), o2 = ac.createOscillator(); o1.type = 'sawtooth'; o2.type = 'square';
    o1.frequency.value = f0; o2.frequency.value = f0 * 1.0045;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1700; lp.Q.value = 1.2;
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.03); g.gain.setValueAtTime(vol, t + dur - 0.05); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    const trem = ac.createOscillator(); trem.frequency.value = 5.6; const tg = ac.createGain(); tg.gain.value = vol * 0.18; trem.connect(tg); tg.connect(g.gain);
    o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(musicBus);
    [o1, o2, trem].forEach(o => { o.start(t); o.stop(t + dur + 0.02); });
  }
  function bass(t, midi, dur, vol) {
    const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = mf(midi);
    const g = ac.createGain(); env(g, t, 0.01, vol, dur); o.connect(g); g.connect(musicBus); o.start(t); o.stop(t + dur + 0.05);
  }
  function guiro(t, vol) { for (let i = 0; i < 4; i++) noiseHit(t + i * 0.012, 4200, 3, vol, 0.02, 'bandpass', musicBus); }

  // Cueca porteña original en Re mayor, 6/8 (16 compases)
  const CH = { D: [50, 57, 62, 66, 69], A: [45, 52, 57, 61, 64], G: [43, 50, 55, 59, 62], E: [40, 47, 52, 56, 59], Am: [45, 52, 57, 60, 64], Dm: [50, 57, 62, 65, 69], C: [48, 52, 55, 60, 64], F: [41, 48, 53, 57, 60] };
  const CUECA_CH = ['D', 'D', 'A', 'A', 'A', 'A', 'D', 'D', 'G', 'G', 'D', 'D', 'A', 'A', 'D', 'D'];
  const CUECA_MEL = [[0, 69, 2], [2, 66, 1], [3, 69, 2], [5, 74, 1], [6, 78, 3], [9, 76, 1], [10, 74, 1], [11, 73, 1], [12, 71, 2], [14, 73, 1], [15, 76, 2], [17, 73, 1], [18, 69, 5],
    [24, 76, 2], [26, 73, 1], [27, 76, 2], [29, 79, 1], [30, 78, 2], [32, 76, 1], [33, 74, 2], [35, 73, 1], [36, 74, 3], [39, 69, 3], [42, 74, 5],
    [48, 71, 2], [50, 74, 1], [51, 79, 2], [53, 78, 1], [54, 76, 2], [56, 74, 1], [57, 71, 3], [60, 69, 2], [62, 74, 1], [63, 78, 2], [65, 76, 1], [66, 74, 5],
    [72, 73, 2], [74, 76, 1], [75, 81, 2], [77, 79, 1], [78, 78, 2], [80, 76, 1], [81, 73, 3], [84, 74, 2], [86, 78, 1], [87, 76, 2], [89, 73, 1], [90, 74, 5]];
  const melMap = new Map(CUECA_MEL.map(m => [m[0], m]));
  // Cumbia porteña original para la carrera (4/4, semicorcheas)
  const CUMBIA_CH = ['Am', 'Dm', 'G', 'C', 'F', 'Dm', 'E', 'E'];
  const CUMBIA_RIFF = [[0, 76, 2], [2, 77, 2], [4, 76, 2], [6, 74, 2], [8, 72, 4], [12, 71, 2], [14, 69, 2]];

  function schedule() {
    if (!ac || !mode) return;
    if (ac.state !== 'running') return;
    const now = ac.currentTime;
    if (nextT < now) nextT = now + 0.05;
    while (nextT < now + 0.15) {
      if (mode === 'menu') {
        const e = 0.19, i = stepIdx % 96, bar = Math.floor(i / 6), pos = i % 6, ch = CH[CUECA_CH[bar]];
        if (pos === 0 || pos === 2 || pos === 3 || pos === 5) {
          const acc = (pos === 0 || pos === 3) ? 0.22 : 0.13;
          ch.forEach((m, k) => pluck(nextT + k * 0.012, m + 12, acc * (k === 0 ? 1 : 0.75)));
        }
        if (pos === 0) bass(nextT, ch[0] - 12 + 12, e * 2.5, 0.28);
        if (pos === 3) bass(nextT, ch[1] - 12 + 12, e * 2.5, 0.22);
        const m = melMap.get(i); if (m) accordion(nextT, m[1], m[2] * e * 0.95, 0.09);
        nextT += e;
      } else if (mode === 'race') {
        const s16 = 0.15, i = stepIdx % 128, bar = Math.floor(i / 16), pos = i % 16, ch = CH[CUMBIA_CH[bar]];
        if (pos % 4 === 0) guiro(nextT, 0.13); else if (pos % 2 === 0) guiro(nextT, 0.07);
        if (pos === 0) bass(nextT, ch[0] - 12, s16 * 3, 0.3);
        if (pos === 6) bass(nextT, ch[1] - 12, s16 * 1.5, 0.22);
        if (pos === 8) bass(nextT, ch[1] - 12, s16 * 3, 0.26);
        if (pos === 14) bass(nextT, ch[0] - 12, s16 * 1.5, 0.22);
        if (pos % 4 === 2) ch.slice(2).forEach(mm => accordion(nextT, mm + 12, s16 * 0.9, 0.035));
        if (pos === 0 || pos === 8) noiseHit(nextT, 180, 1, 0.22, 0.12, 'lowpass', musicBus);
        if (bar % 4 === 3) { const r = CUMBIA_RIFF.find(q => q[0] === pos); if (r) accordion(nextT, r[1], r[2] * s16 * 0.95, 0.075); }
        nextT += s16;
      }
      stepIdx++;
    }
  }
  // en la toma de cine la música se va al fondo y queda el viento con el mar
  function cine(on) { if (!ac) return; musicBus.gain.setTargetAtTime(0.3 * musVol * (on ? .3 : 1), ac.currentTime, on ? .15 : .3); if (on && ok()) { const t = ac.currentTime; noiseHit(t, 520, .5, .3, 3.2); noiseHit(t + .9, 340, .6, .26, 2.8); } }
  function music(m) { if (mode === m) return; mode = m; stepIdx = 0; if (ac) nextT = ac.currentTime + 0.08; }
  // callado del todo mientras no se juega (ahorra batería)
  function duerme(si) { if (ac) (si ? ac.suspend() : ac.resume()).catch(() => { }); }
  return { init, duerme, setMuted, setVolume, setMusicVolume, setSfxVolume, updateRide, silenceRide, sfx, music, cine, get ready() { return ok(); } };
})();
export default AudioSys;
