import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import AssetsTab from './components/AssetsTab';
import FileExplorerTab from './components/FileExplorerTab';
import LivePreviewTab from './components/LivePreviewTab';
import MusicStudioTab from './components/MusicStudioTab';
import OverviewTab from './components/OverviewTab';
import { downloadCompleteZip, getAllRepoFiles } from './generators/repoBuilder';

type TabId = 'overview' | 'preview' | 'music' | 'files' | 'assets';

const NAV_ITEMS: Array<{ id: TabId; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'preview', label: 'Preview' },
  { id: 'music', label: 'Music' },
  { id: 'files', label: 'Files' },
  { id: 'assets', label: 'Textures' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [selectedPath, setSelectedPath] = useState('.github/workflows/build.yml');
  const [isExporting, setIsExporting] = useState(false);
  const [exportLabel, setExportLabel] = useState('');

  const files = useMemo(() => getAllRepoFiles(), []);

  const handleOpenFile = (path: string) => {
    setSelectedPath(path);
    setActiveTab('files');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadZip = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await downloadCompleteZip((label) => setExportLabel(label));
    } finally {
      setIsExporting(false);
      setExportLabel('');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900 flex flex-col">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('overview');
            }}
            className="text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Festive Villages
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#14532D] text-slate-900'
                      : 'border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            onClick={handleDownloadZip}
            disabled={isExporting}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#14532D] hover:bg-[#166534] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {isExporting ? 'Exporting...' : 'Download ZIP'}
          </button>
        </div>

        {/* Compact mobile tab strip */}
        <div className="md:hidden border-t border-slate-200 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                activeTab === item.id
                  ? 'bg-[#14532D] text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-6 py-10">
        {activeTab === 'overview' && (
          <OverviewTab
            files={files}
            isExporting={isExporting}
            exportLabel={exportLabel}
            onDownloadZip={handleDownloadZip}
            onOpenFile={handleOpenFile}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'preview' && <LivePreviewTab />}
        {activeTab === 'music' && <MusicStudioTab />}
        {activeTab === 'files' && (
          <FileExplorerTab
            files={files}
            selectedPath={selectedPath}
            onSelectPath={setSelectedPath}
          />
        )}
        {activeTab === 'assets' && <AssetsTab />}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>Festive Villages · NeoForge 26.* · Fabric Client 26.* · Bedrock 26.0+ &amp; GeyserMC · MIT License</span>
          <div className="flex items-center gap-5">
            <button onClick={() => handleOpenFile('README.md')} className="hover:text-slate-900 cursor-pointer">
              README.md
            </button>
            <button onClick={() => handleOpenFile('.github/workflows/build.yml')} className="hover:text-slate-900 cursor-pointer">
              GitHub Actions
            </button>
            <button onClick={() => setActiveTab('music')} className="hover:text-slate-900 cursor-pointer">
              Music Attribution
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
