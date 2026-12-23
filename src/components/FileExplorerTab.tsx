import { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode, Search } from 'lucide-react';
import { RepoCategory, RepoFile } from '../generators/types';

interface FileExplorerTabProps {
  files: RepoFile[];
  selectedPath: string;
  onSelectPath: (path: string) => void;
}

const CATEGORIES: Array<{ id: 'all' | RepoCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'ci', label: 'GitHub CI' },
  { id: 'neoforge', label: 'NeoForge' },
  { id: 'fabric', label: 'Fabric' },
  { id: 'bedrock-rp', label: 'Bedrock RP' },
  { id: 'bedrock-bp', label: 'Bedrock BP' },
  { id: 'geyser', label: 'Geyser' },
  { id: 'scripts', label: 'Scripts' },
  { id: 'docs', label: 'README' },
];

export default function FileExplorerTab({
  files,
  selectedPath,
  onSelectPath,
}: FileExplorerTabProps) {
  const [category, setCategory] = useState<'all' | RepoCategory>('all');
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return files.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (!q) return true;
      return f.path.toLowerCase().includes(q) || f.summary.toLowerCase().includes(q);
    });
  }, [files, category, query]);

  const activeFile = useMemo(
    () => files.find((f) => f.path === selectedPath) || filtered[0] || files[0],
    [files, filtered, selectedPath]
  );

  const handleCopy = async () => {
    if (!activeFile) return;
    await navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleDownloadOne = () => {
    if (!activeFile) return;
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.path.split('/').pop() || 'file.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === c.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <label className="relative flex items-center w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter file paths..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 focus:border-[#14532D]"
          />
        </label>
      </div>

      {/* Master / Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden max-h-[680px] flex flex-col">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600 tabular-nums">
            {filtered.length} files
          </div>
          <div className="overflow-y-auto divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-500">
                No files match "{query}".
              </div>
            ) : (
              filtered.map((f) => {
                const isSelected = activeFile?.path === f.path;
                return (
                  <button
                    key={f.path}
                    onClick={() => onSelectPath(f.path)}
                    className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#14532D]/8 text-[#14532D]'
                        : 'hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileCode className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      <span className="font-mono text-xs font-medium truncate">{f.path}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-1">{f.summary}</p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
          {activeFile && (
            <>
              <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-slate-900 truncate">
                    {activeFile.path}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{activeFile.summary}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#14532D]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button
                    onClick={handleDownloadOne}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>

              <div className="bg-slate-950 text-slate-100 overflow-auto max-h-[600px] p-5">
                <pre className="text-xs leading-relaxed font-mono whitespace-pre">
                  <code>{activeFile.content}</code>
                </pre>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
