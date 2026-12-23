import { ArrowRight, Download, GitBranch, Layers, Music, Play } from 'lucide-react';
import { RepoFile } from '../generators/types';

interface OverviewTabProps {
  files: RepoFile[];
  isExporting: boolean;
  exportLabel: string;
  onDownloadZip: () => void;
  onOpenFile: (path: string) => void;
  onNavigate: (tab: 'overview' | 'preview' | 'music' | 'files' | 'assets') => void;
}

const FEATURE_MATRIX = [
  {
    feature: 'Villagers hum Christmas tunes',
    detail: 'Ambient public-domain hum loops with note particles every ~7s',
    javaFile: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/ai/VillagerHumGoal.java',
    bedrockFile: 'bedrock-behavior-pack/scripts/main.js',
  },
  {
    feature: 'Santa hats on villagers & players',
    detail: 'Wearable head-slot item equipped automatically on spawn and respawn',
    javaFile: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/item/SantaHatItem.java',
    bedrockFile: 'bedrock-resource-pack/models/entity/santa_hat.geo.json',
  },
  {
    feature: 'Villager dance & gift-giving AI',
    detail: 'Hops and spins around bells/jukeboxes; tosses wrapped gift boxes to players',
    javaFile: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/ai/VillagerDanceGoal.java',
    bedrockFile: 'bedrock-resource-pack/animations/villager_dance.animation.json',
  },
  {
    feature: '4 public-domain music discs',
    detail: 'Jingle Bells, Silent Night, We Wish You, and Deck the Halls',
    javaFile: 'neoforge-mod/src/main/resources/data/festivevillages/jukebox_song/jingle_bells.json',
    bedrockFile: 'bedrock-resource-pack/sounds/sound_definitions.json',
  },
  {
    feature: 'Festive village decorations',
    detail: 'Spruce Christmas trees, ornaments, wrapped presents, and lantern garlands',
    javaFile: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/world/VillageDecorationHandler.java',
    bedrockFile: 'bedrock-resource-pack/particles/confetti_burst.particle.json',
  },
  {
    feature: 'Custom holiday villager trades',
    detail: 'Santa hats, cookies, gift boxes, coal swords, and music discs across professions',
    javaFile: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/event/ModTrades.java',
    bedrockFile: 'bedrock-behavior-pack/trading/economy_trades/holiday_villager_trades.json',
  },
  {
    feature: 'Hostile mobs carry coal weapons',
    detail: 'Named "Coal from Santa" swords and axes trailing dark ember smoke',
    javaFile: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/event/ModEvents.java',
    bedrockFile: 'bedrock-behavior-pack/items/coal_sword.json',
  },
  {
    feature: 'Peaceful mobs in festive outfits',
    detail: 'Knit red/green sweater layers and dyed holiday wool or collars',
    javaFile: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/client/FestiveOutfitLayer.java',
    bedrockFile: 'bedrock-resource-pack/textures/item_texture.json',
  },
  {
    feature: '10-second confetti chickens',
    detail: 'Burst safely into multi-colored confetti particles 10s after spawning',
    javaFile: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/event/ModEvents.java',
    bedrockFile: 'bedrock-behavior-pack/scripts/main.js',
  },
];

export default function OverviewTab({
  files,
  isExporting,
  exportLabel,
  onDownloadZip,
  onOpenFile,
  onNavigate,
}: OverviewTabProps) {
  const neoforgeCount = files.filter((f) => f.category === 'neoforge').length;
  const fabricCount = files.filter((f) => f.category === 'fabric').length;
  const bedrockCount = files.filter((f) => f.category === 'bedrock-rp' || f.category === 'bedrock-bp').length;

  return (
    <div className="space-y-12">
      {/* Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-8">
          <div className="space-y-5">
            <p className="text-xs font-medium text-slate-500">
              NeoForge 26.* · Fabric Client 26.* · Bedrock 26.0+ · GeyserMC
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
              Complete holiday mod and cross-play pack, built in parallel.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-prose">
              Download a ready-to-push repository combining the NeoForge 26.* server &amp; client mod, Fabric Client
              26.* mod, latest Bedrock 26.0+ Resource and Behavior Packs, Geyser custom item mappings, public-domain
              Christmas music, pixel-art textures, and a 4-job parallel GitHub Actions pipeline.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={onDownloadZip}
              disabled={isExporting}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <Download className="w-4 h-4" />
              {isExporting ? exportLabel || 'Packaging ZIP...' : 'Download Full Repository'}
            </button>
            <button
              onClick={() => onNavigate('preview')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
            >
              <Play className="w-4 h-4" />
              Open Village Preview
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 min-h-[280px]">
          <img
            src="/src/assets/images/hero_festive_village_1797999978505.jpg"
            alt="Snow-covered voxel winter village with lantern garlands, decorated evergreen tree, and villagers wearing Santa hats"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent flex items-end p-6">
            <p className="text-sm text-slate-100 font-medium">
              Village square auto-decorations, humming villagers in Santa hats, and safe confetti chickens.
            </p>
          </div>
        </div>
      </section>

      {/* Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">NeoForge 26.*</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">{neoforgeCount} files</p>
          <p className="mt-1 text-xs text-slate-500">Server &amp; Client · Java 25</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">Fabric Client 26.*</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">{fabricCount} files</p>
          <p className="mt-1 text-xs text-slate-500">Loom 1.15 · Java 25</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">Bedrock 26.0+</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">{bedrockCount} files</p>
          <p className="mt-1 text-xs text-slate-500">@minecraft/server 2.0.0</p>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-slate-500">Parallel CI Jobs</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">4 + 1</p>
          <p className="mt-1 text-xs text-slate-500">Concurrent build &amp; release</p>
        </div>
      </section>

      {/* Parallel GitHub Actions Pipeline + Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-slate-900">Parallel GitHub Actions Pipeline</h2>
              <button
                onClick={() => onOpenFile('.github/workflows/build.yml')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                View build.yml
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              All four platform artifacts build concurrently on separate Ubuntu runners before joining into a single
              checksummed GitHub Release.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <GitBranch className="w-3.5 h-3.5" />
                  Job 1 · Parallel
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900">build-neoforge</p>
                <p className="mt-1 text-xs text-slate-600">Java 25, Gradle 9.4, ModDevGradle 2.0.151 (26.* server &amp; client)</p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <GitBranch className="w-3.5 h-3.5" />
                  Job 2 · Parallel
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900">build-fabric-client</p>
                <p className="mt-1 text-xs text-slate-600">Java 25, Gradle 9.4, Fabric Loom 1.15 unobfuscated (26.* client)</p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Layers className="w-3.5 h-3.5" />
                  Job 3 · Parallel
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900">build-bedrock-packs</p>
                <p className="mt-1 text-xs text-slate-600">JSON validation, 26.0+ RP/BP .mcpack &amp; .mcaddon archive</p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Music className="w-3.5 h-3.5" />
                  Job 4 · Parallel
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900">build-geyser-bundle</p>
                <p className="mt-1 text-xs text-slate-600">Geyser v2 custom item mappings &amp; server setup bundle</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-[#14532D]/5 border border-[#14532D]/20 rounded-lg flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">Job 5 · Fan-In · release-bundle</p>
                <p className="text-xs text-slate-600">
                  Waits for jobs 1–4, generates SHA256SUMS.txt, and publishes all artifacts on version tags.
                </p>
              </div>
              <button
                onClick={() => onOpenFile('README.md')}
                className="text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Read README.md
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          <div className="relative h-56 lg:h-full min-h-[220px] bg-slate-100">
            <img
              src="/src/assets/images/pack_banner_items_1797999978805.jpg"
              alt="Voxel holiday items including Santa hat, black coal sword, wrapped gift box, and four colored Christmas music discs"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 border-t border-slate-200 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">Custom Items & Music Discs</p>
              <p className="text-xs text-slate-500 mt-0.5">Generated PNG icons and WAV tracks bundled in ZIP</p>
            </div>
            <button
              onClick={() => onNavigate('assets')}
              className="text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Textures
            </button>
          </div>
        </div>
      </section>

      {/* Feature Parity Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Feature Parity Matrix</h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any source link to inspect the exact NeoForge Java class or Bedrock pack implementation.
            </p>
          </div>
          <button
            onClick={() => onNavigate('music')}
            className="text-xs font-medium text-[#B91C1C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Audition Carols
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-6">Feature</th>
                <th className="py-3 px-6">Behavior</th>
                <th className="py-3 px-6">NeoForge Mod</th>
                <th className="py-3 px-6">Bedrock / Geyser</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {FEATURE_MATRIX.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-6 font-medium text-slate-900 whitespace-nowrap">{row.feature}</td>
                  <td className="py-3.5 px-6 text-slate-600">{row.detail}</td>
                  <td className="py-3.5 px-6">
                    <button
                      onClick={() => onOpenFile(row.javaFile)}
                      className="font-mono text-xs text-[#14532D] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      {row.javaFile.split('/').pop()}
                    </button>
                  </td>
                  <td className="py-3.5 px-6">
                    <button
                      onClick={() => onOpenFile(row.bedrockFile)}
                      className="font-mono text-xs text-[#B91C1C] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      {row.bedrockFile.split('/').pop()}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
