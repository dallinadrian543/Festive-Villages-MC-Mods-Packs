import { useEffect, useState } from 'react';
import { Download, Play, Square } from 'lucide-react';
import {
  generateTrackWavBytes,
  PUBLIC_DOMAIN_TRACKS,
  sharedSynth,
} from '../generators/musicEngine';
import { CarolTrack } from '../generators/types';

export default function MusicStudioTab() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'disc' | 'hum'>('all');

  useEffect(() => {
    return () => {
      sharedSynth.stop();
    };
  }, []);

  const visibleTracks = PUBLIC_DOMAIN_TRACKS.filter((t) =>
    filter === 'all' ? true : t.mode === filter
  );

  const togglePlay = (track: CarolTrack) => {
    if (playingId === track.id) {
      sharedSynth.stop();
      setPlayingId(null);
      return;
    }
    setPlayingId(track.id);
    sharedSynth.playTrack(track, () => setPlayingId(null));
  };

  const downloadWav = (track: CarolTrack) => {
    const bytes = generateTrackWavBytes(track);
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);
    const blob = new Blob([copy], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${track.id}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Public-Domain Christmas Music & Hums</h2>
          <p className="text-sm text-slate-600 mt-1">
            Original synthesized arrangements of verified public-domain carols — zero copyrighted recordings.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              ['all', 'All Tracks'],
              ['disc', 'Music Discs'],
              ['hum', 'Villager Hums'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleTracks.map((track) => {
          const isPlaying = playingId === track.id;
          return (
            <div
              key={track.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                {/* Clean geometric vinyl disc visual */}
                <div
                  className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center border-4 border-slate-900"
                  style={{ backgroundColor: track.sleeveColor }}
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: track.discColor }}
                  >
                    <div className="w-2 h-2 rounded-full bg-slate-950" />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500">
                    {track.mode === 'disc' ? 'Music Disc' : 'Villager Hum'} · {track.year} · {track.license}
                  </p>
                  <h3 className="text-base font-semibold text-slate-900 mt-0.5">{track.title}</h3>
                  <p className="text-xs text-slate-500">{track.composer}</p>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{track.description}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-slate-500 tabular-nums">{track.bpm} BPM</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePlay(track)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isPlaying
                        ? 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
                        : 'bg-[#14532D] text-white hover:bg-[#166534]'
                    }`}
                  >
                    {isPlaying ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? 'Stop' : 'Play'}
                  </button>
                  <button
                    onClick={() => downloadWav(track)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    WAV
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Public Domain Ledger */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">Copyright Verification Ledger</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-6">Title</th>
                <th className="py-3 px-6">Composer / Origin</th>
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6">Recording Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {PUBLIC_DOMAIN_TRACKS.map((t) => (
                <tr key={t.id}>
                  <td className="py-3 px-6 font-medium text-slate-900 whitespace-nowrap">{t.title}</td>
                  <td className="py-3 px-6 text-slate-600">{t.composer}</td>
                  <td className="py-3 px-6 text-slate-600 tabular-nums whitespace-nowrap">{t.year}</td>
                  <td className="py-3 px-6 text-[#14532D] font-medium whitespace-nowrap">Public Domain</td>
                  <td className="py-3 px-6 text-slate-600">Original procedural synthesis</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
