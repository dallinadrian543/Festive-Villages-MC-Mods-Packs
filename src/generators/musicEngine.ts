import { CarolTrack, NoteEvent } from './types';

const NOTE_FREQS: Record<string, number> = {
  R: 0,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  Ab4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
};

export const PUBLIC_DOMAIN_TRACKS: CarolTrack[] = [
  {
    id: 'jingle_bells',
    title: 'Jingle Bells',
    composer: 'James Lord Pierpont',
    year: '1857',
    license: 'Public Domain',
    discColor: '#16A34A',
    sleeveColor: '#14532D',
    bpm: 138,
    mode: 'disc',
    description: 'Music-box arrangement with sleigh-bell pulse for the emerald Christmas music disc.',
    filePathJava: 'neoforge-mod/src/main/resources/assets/festivevillages/sounds/music/jingle_bells.wav',
    filePathBedrock: 'bedrock-resource-pack/sounds/music/jingle_bells.wav',
    notes: [
      { note: 'E4', beats: 1, bass: 'C3' }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 2, bass: 'G3' },
      { note: 'E4', beats: 1, bass: 'C3' }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 2, bass: 'G3' },
      { note: 'E4', beats: 1, bass: 'C3' }, { note: 'G4', beats: 1 }, { note: 'C4', beats: 1.5 }, { note: 'D4', beats: 0.5 }, { note: 'E4', beats: 4, bass: 'G3' },
      { note: 'F4', beats: 1, bass: 'F3' }, { note: 'F4', beats: 1 }, { note: 'F4', beats: 1.5 }, { note: 'F4', beats: 0.5 },
      { note: 'F4', beats: 1, bass: 'C3' }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 0.5 }, { note: 'E4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'G3' }, { note: 'D4', beats: 1 }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 2, bass: 'G3' }, { note: 'G4', beats: 2 },
      { note: 'E4', beats: 1, bass: 'C3' }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 2, bass: 'G3' },
      { note: 'E4', beats: 1, bass: 'C3' }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 2, bass: 'G3' },
      { note: 'E4', beats: 1, bass: 'C3' }, { note: 'G4', beats: 1 }, { note: 'C4', beats: 1.5 }, { note: 'D4', beats: 0.5 }, { note: 'E4', beats: 4, bass: 'C3' },
      { note: 'F4', beats: 1, bass: 'F3' }, { note: 'F4', beats: 1 }, { note: 'F4', beats: 1.5 }, { note: 'F4', beats: 0.5 },
      { note: 'F4', beats: 1, bass: 'C3' }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 0.5 }, { note: 'E4', beats: 0.5 },
      { note: 'G4', beats: 1, bass: 'G3' }, { note: 'G4', beats: 1 }, { note: 'F4', beats: 1 }, { note: 'D4', beats: 1 }, { note: 'C4', beats: 4, bass: 'C3' },
    ],
  },
  {
    id: 'silent_night',
    title: 'Silent Night',
    composer: 'Franz Xaver Gruber',
    year: '1818',
    license: 'Public Domain',
    discColor: '#38BDF8',
    sleeveColor: '#0C4A6E',
    bpm: 92,
    mode: 'disc',
    description: 'Gentle celesta waltz in 3/4 time for the frosty sapphire music disc.',
    filePathJava: 'neoforge-mod/src/main/resources/assets/festivevillages/sounds/music/silent_night.wav',
    filePathBedrock: 'bedrock-resource-pack/sounds/music/silent_night.wav',
    notes: [
      { note: 'G4', beats: 1.5, bass: 'C3' }, { note: 'A4', beats: 0.5 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 3, bass: 'C3' },
      { note: 'G4', beats: 1.5, bass: 'C3' }, { note: 'A4', beats: 0.5 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 3, bass: 'C3' },
      { note: 'D5', beats: 2, bass: 'G3' }, { note: 'D5', beats: 1 }, { note: 'B4', beats: 3, bass: 'G3' },
      { note: 'C5', beats: 2, bass: 'C3' }, { note: 'C5', beats: 1 }, { note: 'G4', beats: 3, bass: 'C3' },
      { note: 'A4', beats: 2, bass: 'F3' }, { note: 'A4', beats: 1 }, { note: 'C5', beats: 1.5, bass: 'F3' }, { note: 'B4', beats: 0.5 }, { note: 'A4', beats: 1 },
      { note: 'G4', beats: 1.5, bass: 'C3' }, { note: 'A4', beats: 0.5 }, { note: 'G4', beats: 1 }, { note: 'E4', beats: 3, bass: 'C3' },
      { note: 'D5', beats: 2, bass: 'G3' }, { note: 'D5', beats: 1 }, { note: 'F5', beats: 1.5, bass: 'G3' }, { note: 'D5', beats: 0.5 }, { note: 'B4', beats: 1 },
      { note: 'C5', beats: 3, bass: 'C3' }, { note: 'E5', beats: 3, bass: 'C3' },
      { note: 'C5', beats: 1.5, bass: 'G3' }, { note: 'G4', beats: 0.5 }, { note: 'E4', beats: 1 }, { note: 'G4', beats: 1.5, bass: 'G3' }, { note: 'F4', beats: 0.5 }, { note: 'D4', beats: 1 },
      { note: 'C4', beats: 4, bass: 'C3' },
    ],
  },
  {
    id: 'we_wish_you',
    title: 'We Wish You a Merry Christmas',
    composer: 'Traditional English Carol',
    year: '16th century',
    license: 'Public Domain',
    discColor: '#DC2626',
    sleeveColor: '#7F1D1D',
    bpm: 132,
    mode: 'disc',
    description: 'Bright festive waltz for the crimson holiday music disc and village square dances.',
    filePathJava: 'neoforge-mod/src/main/resources/assets/festivevillages/sounds/music/we_wish_you.wav',
    filePathBedrock: 'bedrock-resource-pack/sounds/music/we_wish_you.wav',
    notes: [
      { note: 'D4', beats: 1 },
      { note: 'G4', beats: 1, bass: 'G3' }, { note: 'G4', beats: 0.5 }, { note: 'A4', beats: 0.5 }, { note: 'G4', beats: 0.5 }, { note: 'Fs4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'E3' }, { note: 'E4', beats: 1 }, { note: 'E4', beats: 1 },
      { note: 'A4', beats: 1, bass: 'A3' }, { note: 'A4', beats: 0.5 }, { note: 'B4', beats: 0.5 }, { note: 'A4', beats: 0.5 }, { note: 'G4', beats: 0.5 },
      { note: 'Fs4', beats: 1, bass: 'D3' }, { note: 'D4', beats: 1 }, { note: 'D4', beats: 1 },
      { note: 'B4', beats: 1, bass: 'G3' }, { note: 'B4', beats: 0.5 }, { note: 'C5', beats: 0.5 }, { note: 'B4', beats: 0.5 }, { note: 'A4', beats: 0.5 },
      { note: 'G4', beats: 1, bass: 'E3' }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 0.5 }, { note: 'D4', beats: 0.5 },
      { note: 'E4', beats: 1, bass: 'C3' }, { note: 'A4', beats: 1, bass: 'D3' }, { note: 'Fs4', beats: 1 },
      { note: 'G4', beats: 3, bass: 'G3' },
    ],
  },
  {
    id: 'deck_the_halls',
    title: 'Deck the Halls',
    composer: 'Traditional Welsh Air',
    year: '16th century',
    license: 'Public Domain',
    discColor: '#EAB308',
    sleeveColor: '#713F12',
    bpm: 126,
    mode: 'disc',
    description: 'Lively gold-sleeve music disc arrangement with warm chime harmonics.',
    filePathJava: 'neoforge-mod/src/main/resources/assets/festivevillages/sounds/music/deck_the_halls.wav',
    filePathBedrock: 'bedrock-resource-pack/sounds/music/deck_the_halls.wav',
    notes: [
      { note: 'G4', beats: 1.5, bass: 'C3' }, { note: 'F4', beats: 0.5 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 1 },
      { note: 'C4', beats: 1, bass: 'C3' }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'C4', beats: 1 },
      { note: 'D4', beats: 0.5, bass: 'G3' }, { note: 'E4', beats: 0.5 }, { note: 'F4', beats: 0.5 }, { note: 'D4', beats: 0.5 }, { note: 'E4', beats: 1.5 }, { note: 'D4', beats: 0.5 },
      { note: 'C4', beats: 1, bass: 'C3' }, { note: 'B3', beats: 1 }, { note: 'C4', beats: 2 },
      { note: 'G4', beats: 1.5, bass: 'C3' }, { note: 'F4', beats: 0.5 }, { note: 'E4', beats: 1 }, { note: 'D4', beats: 1 },
      { note: 'C4', beats: 1, bass: 'C3' }, { note: 'D4', beats: 1 }, { note: 'E4', beats: 1 }, { note: 'C4', beats: 1 },
      { note: 'D4', beats: 0.5, bass: 'G3' }, { note: 'E4', beats: 0.5 }, { note: 'F4', beats: 0.5 }, { note: 'D4', beats: 0.5 }, { note: 'E4', beats: 1.5 }, { note: 'D4', beats: 0.5 },
      { note: 'C4', beats: 1, bass: 'C3' }, { note: 'B3', beats: 1 }, { note: 'C4', beats: 2 },
    ],
  },
  {
    id: 'villager_hum_jingle',
    title: 'Villager Hum: Jingle Bells',
    composer: 'James Lord Pierpont (Hum Synth)',
    year: '1857',
    license: 'Public Domain',
    discColor: '#14532D',
    sleeveColor: '#0F172A',
    bpm: 118,
    mode: 'hum',
    description: 'Low-pass warm nasal "hmm-hmm-hmm" tune looped ambiently by villagers all day.',
    filePathJava: 'neoforge-mod/src/main/resources/assets/festivevillages/sounds/villager/hum_jingle.wav',
    filePathBedrock: 'bedrock-resource-pack/sounds/villager/hum_jingle.wav',
    notes: [
      { note: 'E3', beats: 1 }, { note: 'E3', beats: 1 }, { note: 'E3', beats: 1.8 }, { note: 'R', beats: 0.2 },
      { note: 'E3', beats: 1 }, { note: 'E3', beats: 1 }, { note: 'E3', beats: 1.8 }, { note: 'R', beats: 0.2 },
      { note: 'E3', beats: 1 }, { note: 'G3', beats: 1 }, { note: 'C3', beats: 1.5 }, { note: 'D3', beats: 0.5 }, { note: 'E3', beats: 3 }, { note: 'R', beats: 1 },
    ],
  },
  {
    id: 'villager_hum_deck',
    title: 'Villager Hum: Deck the Halls',
    composer: 'Traditional Welsh Air (Hum Synth)',
    year: '16th century',
    license: 'Public Domain',
    discColor: '#14532D',
    sleeveColor: '#0F172A',
    bpm: 112,
    mode: 'hum',
    description: 'Secondary cozy humming motif alternating among villagers near bells and campfires.',
    filePathJava: 'neoforge-mod/src/main/resources/assets/festivevillages/sounds/villager/hum_deck.wav',
    filePathBedrock: 'bedrock-resource-pack/sounds/villager/hum_deck.wav',
    notes: [
      { note: 'G3', beats: 1.5 }, { note: 'F3', beats: 0.5 }, { note: 'E3', beats: 1 }, { note: 'D3', beats: 1 },
      { note: 'C3', beats: 1 }, { note: 'D3', beats: 1 }, { note: 'E3', beats: 1 }, { note: 'C3', beats: 1 },
      { note: 'D3', beats: 0.5 }, { note: 'E3', beats: 0.5 }, { note: 'F3', beats: 0.5 }, { note: 'D3', beats: 0.5 }, { note: 'E3', beats: 1.5 }, { note: 'D3', beats: 0.5 },
      { note: 'C3', beats: 2 }, { note: 'R', beats: 0.5 },
    ],
  },
];

function renderTrackSamples(track: CarolTrack, sampleRate = 22050): Float32Array {
  const secPerBeat = 60 / track.bpm;
  const totalBeats = track.notes.reduce((sum, n) => sum + n.beats, 0);
  const totalSamples = Math.ceil((totalBeats * secPerBeat + 0.8) * sampleRate);
  const buffer = new Float32Array(totalSamples);

  let cursorSec = 0;
  for (const ev of track.notes) {
    const durSec = ev.beats * secPerBeat;
    const freq = NOTE_FREQS[ev.note] || 0;
    const bassFreq = ev.bass ? NOTE_FREQS[ev.bass] || 0 : 0;

    if (freq > 0) {
      const start = Math.floor(cursorSec * sampleRate);
      const len = Math.floor((durSec + (track.mode === 'hum' ? 0.04 : 0.14)) * sampleRate);
      for (let i = 0; i < len && start + i < totalSamples; i++) {
        const t = i / sampleRate;
        const progress = t / Math.max(0.05, durSec);

        if (track.mode === 'hum') {
          // Warm villager formant hum with gentle vibrato
          const vib = 1 + Math.sin(2 * Math.PI * 5.2 * t) * 0.01;
          const env =
            Math.min(1, t / 0.045) *
            Math.max(0, 1 - Math.pow(Math.max(0, progress - 0.72) / 0.28, 1.5));
          const p = 2 * Math.PI * freq * vib * t;
          const sig =
            0.52 * Math.sin(p) +
            0.28 * Math.sin(2 * p) +
            0.12 * Math.sin(3 * p) +
            0.06 * Math.sin(4 * p);
          buffer[start + i] += sig * env * 0.34;
        } else {
          // Sparkling celesta / music box + subtle bass accompaniment
          const env = Math.min(1, t / 0.008) * Math.exp(-t * 3.4);
          const p = 2 * Math.PI * freq * t;
          let sig =
            0.65 * Math.sin(p) +
            0.22 * Math.sin(2 * p) * Math.exp(-t * 5) +
            0.1 * Math.sin(3 * p) * Math.exp(-t * 8);
          if (bassFreq > 0) {
            const pb = 2 * Math.PI * bassFreq * t;
            sig += 0.26 * Math.sin(pb) * Math.exp(-t * 2.2);
          }
          buffer[start + i] += sig * env * 0.32;
        }
      }
    }
    cursorSec += durSec;
  }

  // Normalize gently
  let peak = 0;
  for (let i = 0; i < buffer.length; i++) {
    const abs = Math.abs(buffer[i]);
    if (abs > peak) peak = abs;
  }
  if (peak > 0.88) {
    const scale = 0.88 / peak;
    for (let i = 0; i < buffer.length; i++) buffer[i] *= scale;
  }
  return buffer;
}

export function encodeWavFromSamples(samples: Float32Array, sampleRate = 22050): Uint8Array {
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataSize = samples.length * 2;
  const buf = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buf);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Uint8Array(buf);
}

export function generateTrackWavBytes(track: CarolTrack): Uint8Array {
  return encodeWavFromSamples(renderTrackSamples(track, 22050), 22050);
}

export function generateConfettiPopWavBytes(): Uint8Array {
  const sampleRate = 22050;
  const len = Math.floor(sampleRate * 0.45);
  const buf = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    const pop = Math.sin(2 * Math.PI * (340 - 260 * Math.min(1, t * 7)) * t) * Math.exp(-t * 24);
    const sparkle = (Math.random() * 2 - 1) * Math.exp(-t * 14) * 0.35;
    const chime =
      (Math.sin(2 * Math.PI * 1046.5 * t) + Math.sin(2 * Math.PI * 1318.5 * t)) *
      Math.exp(-t * 9) *
      0.16;
    buf[i] = Math.max(-0.9, Math.min(0.9, pop * 0.6 + sparkle + chime));
  }
  return encodeWavFromSamples(buf, sampleRate);
}

export function generateGiftChimeWavBytes(): Uint8Array {
  const sampleRate = 22050;
  const len = Math.floor(sampleRate * 0.65);
  const buf = new Float32Array(len);
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    const start = Math.floor(idx * 0.085 * sampleRate);
    for (let i = 0; start + i < len; i++) {
      const t = i / sampleRate;
      buf[start + i] += Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 6.5) * 0.25;
    }
  });
  return encodeWavFromSamples(buf, sampleRate);
}

export class WebAudioSynth {
  private ctx: AudioContext | null = null;
  private stopTimer: number | null = null;
  private activeNodes: AudioNode[] = [];

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  stop(): void {
    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // already stopped
      }
    }
    this.activeNodes = [];
  }

  playTrack(track: CarolTrack, onEnded?: () => void): void {
    this.stop();
    const ctx = this.ensureContext();
    const master = ctx.createGain();
    master.gain.value = 0.26;
    master.connect(ctx.destination);
    this.activeNodes.push(master);

    const secPerBeat = 60 / track.bpm;
    let time = ctx.currentTime + 0.04;

    const scheduleNote = (ev: NoteEvent) => {
      const dur = ev.beats * secPerBeat;
      const freq = NOTE_FREQS[ev.note] || 0;
      if (freq > 0) {
        if (track.mode === 'hum') {
          const osc = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc2.type = 'triangle';
          osc.frequency.setValueAtTime(freq, time);
          osc2.frequency.setValueAtTime(freq * 1.003, time);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(520, time);
          filter.Q.setValueAtTime(2.6, time);
          gain.gain.setValueAtTime(0.0001, time);
          gain.gain.linearRampToValueAtTime(0.55, time + 0.045);
          gain.gain.setValueAtTime(0.45, time + Math.max(0.06, dur - 0.08));
          gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
          osc.connect(filter);
          osc2.connect(filter);
          filter.connect(gain);
          gain.connect(master);
          osc.start(time);
          osc2.start(time);
          osc.stop(time + dur + 0.02);
          osc2.stop(time + dur + 0.02);
          this.activeNodes.push(osc, osc2);
        } else {
          const osc = ctx.createOscillator();
          const over = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          over.type = 'sine';
          osc.frequency.setValueAtTime(freq, time);
          over.frequency.setValueAtTime(freq * 2, time);
          gain.gain.setValueAtTime(0.0001, time);
          gain.gain.linearRampToValueAtTime(0.6, time + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.14);
          osc.connect(gain);
          over.connect(gain);
          gain.connect(master);
          osc.start(time);
          over.start(time);
          osc.stop(time + dur + 0.16);
          over.stop(time + dur + 0.16);
          this.activeNodes.push(osc, over);
        }

        if (ev.bass && track.mode === 'disc') {
          const bassFreq = NOTE_FREQS[ev.bass] || 0;
          if (bassFreq > 0) {
            const bassOsc = ctx.createOscillator();
            const bassGain = ctx.createGain();
            bassOsc.type = 'sine';
            bassOsc.frequency.setValueAtTime(bassFreq, time);
            bassGain.gain.setValueAtTime(0.0001, time);
            bassGain.gain.linearRampToValueAtTime(0.28, time + 0.02);
            bassGain.gain.exponentialRampToValueAtTime(0.0001, time + dur * 1.4);
            bassOsc.connect(bassGain);
            bassGain.connect(master);
            bassOsc.start(time);
            bassOsc.stop(time + dur * 1.45);
            this.activeNodes.push(bassOsc);
          }
        }
      }
      time += dur;
    };

    for (const ev of track.notes) {
      scheduleNote(ev);
    }

    const totalMs = Math.max(200, Math.round((time - ctx.currentTime + 0.2) * 1000));
    this.stopTimer = window.setTimeout(() => {
      this.stop();
      if (onEnded) onEnded();
    }, totalMs);
  }

  playConfettiPop(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);

    // Celebratory chime sparkle
    [880, 1174.66, 1567.98].forEach((f, idx) => {
      const bell = ctx.createOscillator();
      const bg = ctx.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(f, now + idx * 0.04);
      bg.gain.setValueAtTime(0.001, now + idx * 0.04);
      bg.gain.linearRampToValueAtTime(0.11, now + idx * 0.04 + 0.01);
      bg.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.32);
      bell.connect(bg);
      bg.connect(ctx.destination);
      bell.start(now + idx * 0.04);
      bell.stop(now + idx * 0.04 + 0.34);
    });
  }

  playHumSnip(): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const snippet = [
      { f: 164.81, d: 0.22 },
      { f: 164.81, d: 0.22 },
      { f: 196.0, d: 0.36 },
    ];
    let t = now;
    snippet.forEach((n) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(n.f, t);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.1, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + n.d);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + n.d + 0.02);
      t += n.d + 0.04;
    });
  }
}

export const sharedSynth = new WebAudioSynth();
