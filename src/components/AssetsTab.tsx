import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { getGeneratedTextures } from '../generators/textureEngine';
import { GeneratedTexture } from '../generators/types';

export default function AssetsTab() {
  const [filter, setFilter] = useState<'all' | GeneratedTexture['category']>('all');
  const textures = useMemo(() => getGeneratedTextures(), []);

  const visible = textures.filter((t) => (filter === 'all' ? true : t.category === filter));

  const downloadPng = (tex: GeneratedTexture) => {
    const a = document.createElement('a');
    a.href = tex.dataUrl;
    a.download = `${tex.id}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Procedural Pixel-Art Textures</h2>
          <p className="text-sm text-slate-600 mt-1">
            Generated directly in PNG format and written into both NeoForge and Bedrock texture paths when you download the ZIP.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(['all', 'Item', 'Disc', 'Armor / Mob', 'Pack'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === cat ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat === 'all' ? 'All Textures' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visible.map((tex) => (
          <div key={tex.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <div className="h-40 bg-slate-100 border-b border-slate-200 flex items-center justify-center p-4">
              <img
                src={tex.dataUrl}
                alt={tex.label}
                className="w-24 h-24 object-contain pixelated"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 tabular-nums">
                  {tex.category} · {tex.width}×{tex.height} px
                </p>
                <h3 className="text-sm font-semibold text-slate-900 mt-0.5">{tex.label}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{tex.description}</p>
              </div>
              <button
                onClick={() => downloadPng(tex)}
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download PNG
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
