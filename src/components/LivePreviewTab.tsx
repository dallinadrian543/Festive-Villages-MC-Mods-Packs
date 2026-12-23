import { useEffect, useRef, useState } from 'react';
import { Gift, Plus, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { sharedSynth } from '../generators/musicEngine';

interface ChickenEntity {
  id: number;
  x: number;
  y: number;
  vx: number;
  fuseLeft: number; // seconds
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
  rot: number;
}

interface NoteParticle {
  x: number;
  y: number;
  vy: number;
  life: number;
  color: string;
}

interface GiftEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const CONFETTI_PALETTE = ['#DC2626', '#16A34A', '#FACC15', '#38BDF8', '#FFFFFF', '#F43F5E'];

export default function LivePreviewTab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundRef = useRef(true);
  soundRef.current = soundEnabled;

  const [chickenCount, setChickenCount] = useState(0);
  const [burstCount, setBurstCount] = useState(0);
  const [giftCount, setGiftCount] = useState(0);

  const chickensRef = useRef<ChickenEntity[]>([]);
  const confettiRef = useRef<ConfettiParticle[]>([]);
  const notesRef = useRef<NoteParticle[]>([]);
  const giftsRef = useRef<GiftEntity[]>([]);
  const nextIdRef = useRef(1);

  const spawnChicken = () => {
    const id = nextIdRef.current++;
    chickensRef.current.push({
      id,
      x: 240 + Math.random() * 440,
      y: 325 + Math.random() * 35,
      vx: (Math.random() < 0.5 ? -1 : 1) * (18 + Math.random() * 20),
      fuseLeft: 10.0,
    });
    setChickenCount(chickensRef.current.length);
  };

  const triggerGift = () => {
    giftsRef.current.push({
      x: 340,
      y: 280,
      vx: 115,
      vy: -135,
      life: 1.45,
    });
    setGiftCount((c) => c + 1);
  };

  const resetScene = () => {
    chickensRef.current = [];
    confettiRef.current = [];
    giftsRef.current = [];
    setChickenCount(0);
    setBurstCount(0);
    setGiftCount(0);
  };

  useEffect(() => {
    // Seed one chicken on load so users immediately see the countdown mechanic
    if (chickensRef.current.length === 0) {
      chickensRef.current.push({ id: nextIdRef.current++, x: 520, y: 342, vx: 22, fuseLeft: 10.0 });
      setChickenCount(1);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const snow = Array.from({ length: 65 }, () => ({
      x: Math.random() * 920,
      y: Math.random() * 430,
      r: 1.5 + Math.random() * 2.2,
      s: 16 + Math.random() * 24,
    }));

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let humTimer = 2.4;

    const drawSantaHat = (cx: number, cy: number, scale = 1) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(-10, -10, 20, 8);
      ctx.fillRect(-7, -15, 13, 6);
      ctx.fillRect(4, -12, 8, 5);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-12, -3, 24, 5);
      ctx.fillRect(10, -10, 5, 5);
      ctx.restore();
    };

    const drawVillager = (x: number, y: number, phase: number, giftPose = false) => {
      const hop = Math.abs(Math.sin(elapsed * 4.5 + phase)) * 12;
      const sway = Math.sin(elapsed * 3.0 + phase) * 3;
      ctx.save();
      ctx.translate(x, y - hop);
      // Shadow
      ctx.fillStyle = 'rgba(15,23,42,0.22)';
      ctx.beginPath();
      ctx.ellipse(0, hop + 4, 15, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      // Santa robe
      ctx.fillStyle = '#B91C1C';
      ctx.fillRect(-11, -34, 22, 34);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-2, -34, 4, 34);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(-11, -15, 22, 4);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-3, -15, 6, 4);
      // Crossed or gift arms
      ctx.fillStyle = '#991B1B';
      if (giftPose) {
        ctx.fillRect(8, -26, 12, 7);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(14, -33, 10, 10);
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(18, -33, 2, 10);
      } else {
        ctx.fillRect(-14, -27, 28, 7);
      }
      // Head
      ctx.save();
      ctx.translate(sway, -44);
      ctx.fillStyle = '#C68B59';
      ctx.fillRect(-10, -10, 20, 20);
      ctx.fillStyle = '#451A03';
      ctx.fillRect(-7, -3, 14, 2);
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(-6, -1, 3, 3);
      ctx.fillRect(3, -1, 3, 3);
      ctx.fillStyle = '#A97142';
      ctx.fillRect(-2, 1, 4, 8);
      drawSantaHat(0, -10, 1.05);
      ctx.restore();
      ctx.restore();
    };

    const drawPlayer = (x: number, y: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = 'rgba(15,23,42,0.22)';
      ctx.beginPath();
      ctx.ellipse(0, 4, 14, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1D4ED8';
      ctx.fillRect(-9, -18, 18, 18);
      ctx.fillStyle = '#0F766E';
      ctx.fillRect(-11, -38, 22, 20);
      ctx.fillStyle = '#E5B48F';
      ctx.fillRect(-9, -56, 18, 18);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(-5, -49, 3, 3);
      ctx.fillRect(2, -49, 3, 3);
      drawSantaHat(0, -56, 0.95);
      ctx.restore();
    };

    const drawFestiveMob = (kind: 'cow' | 'sheep' | 'pig', x: number, y: number, t: number) => {
      const bob = Math.sin(t * 2 + x * 0.05) * 1.5;
      ctx.save();
      ctx.translate(x, y + bob);
      const bodyColor = kind === 'cow' ? '#7C5338' : kind === 'sheep' ? '#F8FAFC' : '#F9A8D4';
      const sweater = kind === 'cow' ? '#B91C1C' : kind === 'sheep' ? '#14532D' : '#991B1B';
      const scarf = kind === 'sheep' ? '#DC2626' : '#FACC15';
      // Legs
      ctx.fillStyle = kind === 'pig' ? '#EC4899' : '#334155';
      ctx.fillRect(-16, -8, 5, 8);
      ctx.fillRect(-6, -8, 5, 8);
      ctx.fillRect(6, -8, 5, 8);
      ctx.fillRect(14, -8, 5, 8);
      // Body + knit sweater
      ctx.fillStyle = bodyColor;
      ctx.fillRect(-18, -26, 36, 18);
      ctx.fillStyle = sweater;
      ctx.fillRect(-13, -26, 26, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-11, -19, 4, 4);
      ctx.fillRect(-2, -19, 4, 4);
      ctx.fillRect(7, -19, 4, 4);
      // Scarf & head
      ctx.fillStyle = scarf;
      ctx.fillRect(12, -27, 4, 19);
      ctx.fillStyle = bodyColor;
      ctx.fillRect(14, -34, 14, 14);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(22, -29, 2, 2);
      drawSantaHat(21, -34, 0.55);
      ctx.restore();
    };

    const drawHostileMob = (kind: 'zombie' | 'skeleton', x: number, y: number, t: number) => {
      const sway = Math.sin(t * 2.5 + (kind === 'zombie' ? 0 : 1.5)) * 2;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = 'rgba(15,23,42,0.22)';
      ctx.beginPath();
      ctx.ellipse(0, 4, 13, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      // Body
      ctx.fillStyle = kind === 'zombie' ? '#0F766E' : '#CBD5E1';
      ctx.fillRect(-9, -34, 18, 34);
      // Head
      ctx.fillStyle = kind === 'zombie' ? '#4D7C0F' : '#F1F5F9';
      ctx.fillRect(-9, -52, 18, 18);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(-6, -45, 3, 3);
      ctx.fillRect(3, -45, 3, 3);
      // Coal Sword ("From Santa")
      ctx.save();
      ctx.translate(-14, -22 + sway);
      ctx.rotate(-0.45);
      ctx.fillStyle = '#451A03';
      ctx.fillRect(-2, -2, 4, 12);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(-6, -4, 12, 3);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(-3, -24, 6, 20);
      ctx.fillStyle = '#F97316';
      ctx.fillRect(-1, -18, 2, 2);
      ctx.fillRect(0, -10, 2, 2);
      ctx.restore();
      // Label
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#E2E8F0';
      ctx.textAlign = 'center';
      ctx.fillText('Coal Sword', 0, -58);
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Sky gradient (crisp winter twilight)
      const sky = ctx.createLinearGradient(0, 0, 0, 310);
      sky.addColorStop(0, '#0F172A');
      sky.addColorStop(0.65, '#1E293B');
      sky.addColorStop(1, '#334155');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 920, 430);

      // Stars
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      for (let i = 0; i < 24; i++) {
        ctx.fillRect((i * 73) % 900, (i * 29) % 150, 2, 2);
      }

      // Snowy hills
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(0, 285, 920, 145);
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 294, 920, 136);

      // Village Houses with snow roofs & wreaths
      const drawHouse = (hx: number, hy: number) => {
        ctx.fillStyle = '#78350F';
        ctx.fillRect(hx, hy, 110, 74);
        ctx.fillStyle = '#92400E';
        ctx.fillRect(hx + 6, hy + 6, 98, 62);
        // Warm glowing window
        ctx.fillStyle = '#FDE047';
        ctx.fillRect(hx + 16, hy + 24, 24, 22);
        ctx.fillStyle = '#78350F';
        ctx.fillRect(hx + 27, hy + 24, 2, 22);
        ctx.fillRect(hx + 16, hy + 34, 24, 2);
        // Door with holly wreath
        ctx.fillStyle = '#451A03';
        ctx.fillRect(hx + 62, hy + 28, 28, 46);
        ctx.fillStyle = '#15803D';
        ctx.fillRect(hx + 69, hy + 36, 14, 14);
        ctx.fillStyle = '#451A03';
        ctx.fillRect(hx + 73, hy + 40, 6, 6);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(hx + 74, hy + 36, 4, 4);
        // Pitched snow roof
        ctx.fillStyle = '#451A03';
        ctx.beginPath();
        ctx.moveTo(hx - 12, hy + 2);
        ctx.lineTo(hx + 55, hy - 44);
        ctx.lineTo(hx + 122, hy + 2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(hx - 12, hy + 2);
        ctx.lineTo(hx + 55, hy - 44);
        ctx.lineTo(hx + 122, hy + 2);
        ctx.lineTo(hx + 108, hy + 2);
        ctx.lineTo(hx + 55, hy - 32);
        ctx.lineTo(hx + 2, hy + 2);
        ctx.closePath();
        ctx.fill();
      };

      drawHouse(48, 228);
      drawHouse(745, 228);

      // Warm lantern garland string between cottages
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(155, 232);
      ctx.quadraticCurveTo(460, 200, 748, 232);
      ctx.stroke();
      for (let i = 1; i <= 11; i++) {
        const u = i / 12;
        const gx = 155 + (748 - 155) * u;
        const gy = (1 - u) * (1 - u) * 232 + 2 * (1 - u) * u * 200 + u * u * 232;
        ctx.fillStyle = i % 2 === 0 ? '#FACC15' : '#EF4444';
        ctx.fillRect(gx - 4, gy + 2, 8, 8);
      }

      // Tall decorated Christmas Tree
      const tx = 610;
      const ty = 304;
      ctx.fillStyle = '#78350F';
      ctx.fillRect(tx - 10, ty - 28, 20, 32);
      ctx.fillStyle = '#14532D';
      ctx.fillRect(tx - 54, ty - 60, 108, 34);
      ctx.fillStyle = '#15803D';
      ctx.fillRect(tx - 40, ty - 92, 80, 34);
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(tx - 26, ty - 122, 52, 32);
      ctx.fillStyle = '#22C55E';
      ctx.fillRect(tx - 14, ty - 146, 28, 26);
      // Glowing star topper
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(tx - 8, ty - 162, 16, 16);
      // Ornaments
      const orns = [
        [-30, -48, '#DC2626'], [22, -46, '#FACC15'], [0, -76, '#DC2626'],
        [-22, -82, '#38BDF8'], [18, -104, '#FACC15'], [-8, -110, '#DC2626'],
      ] as const;
      orns.forEach(([ox, oy, c]) => {
        ctx.fillStyle = c;
        ctx.fillRect(tx + ox, ty + oy, 7, 7);
      });
      // Wrapped gifts around tree base
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(tx - 38, ty - 14, 18, 16);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(tx - 30, ty - 14, 3, 16);
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(tx + 22, ty - 12, 18, 14);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(tx + 30, ty - 12, 3, 14);

      // Village Bell Post
      ctx.fillStyle = '#78350F';
      ctx.fillRect(286, 240, 8, 66);
      ctx.fillRect(272, 240, 36, 8);
      ctx.fillStyle = '#EAB308';
      ctx.fillRect(283, 250, 14, 15);

      // Ambient humming sound & note particles
      humTimer -= dt;
      if (humTimer <= 0) {
        humTimer = 3.6 + Math.random() * 2.2;
        if (soundRef.current) sharedSynth.playHumSnip();
        notesRef.current.push(
          { x: 245, y: 270, vy: -28, life: 1.8, color: '#16A34A' },
          { x: 342, y: 268, vy: -26, life: 1.8, color: '#DC2626' }
        );
      }

      // Draw entities
      drawFestiveMob('cow', 118, 355, elapsed);
      drawFestiveMob('sheep', 175, 378, elapsed);
      drawFestiveMob('pig', 692, 378, elapsed);

      drawVillager(245, 336, 0, false);
      drawVillager(340, 336, 1.4, true);
      drawPlayer(458, 342);

      drawHostileMob('zombie', 790, 352, elapsed);
      drawHostileMob('skeleton', 855, 364, elapsed);

      // Update & draw thrown gift boxes
      giftsRef.current = giftsRef.current.filter((g) => {
        g.life -= dt;
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.vy += 240 * dt;
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(g.x - 8, g.y - 8, 16, 16);
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(g.x - 2, g.y - 8, 4, 16);
        ctx.fillRect(g.x - 8, g.y - 2, 16, 4);
        return g.life > 0;
      });

      // Update & draw 10-second exploding confetti chickens
      let explodedThisFrame = 0;
      chickensRef.current = chickensRef.current.filter((c) => {
        c.fuseLeft -= dt;
        c.x += c.vx * dt;
        if (c.x < 190 || c.x > 730) c.vx *= -1;

        const danger = c.fuseLeft <= 3.0;
        const shake = danger ? Math.sin(elapsed * 38) * 3 : 0;

        // Chicken sprite
        ctx.save();
        ctx.translate(c.x + shake, c.y);
        ctx.fillStyle = 'rgba(15,23,42,0.22)';
        ctx.beginPath();
        ctx.ellipse(0, 2, 11, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = danger && Math.floor(elapsed * 10) % 2 === 0 ? '#FEE2E2' : '#FFFFFF';
        ctx.fillRect(-10, -18, 20, 14);
        ctx.fillRect(3, -27, 10, 10);
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(12, -23, 5, 3);
        ctx.fillRect(-6, -4, 3, 5);
        ctx.fillRect(2, -4, 3, 5);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(10, -20, 3, 4);
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(9, -25, 2, 2);
        // Countdown label
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = danger ? '#DC2626' : '#0F172A';
        ctx.fillText(`${Math.max(0, c.fuseLeft).toFixed(1)}s`, 0, -34);
        ctx.restore();

        if (c.fuseLeft <= 0) {
          explodedThisFrame++;
          if (soundRef.current) sharedSynth.playConfettiPop();
          for (let i = 0; i < 42; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 70 + Math.random() * 190;
            confettiRef.current.push({
              x: c.x,
              y: c.y - 12,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 90,
              color: CONFETTI_PALETTE[i % CONFETTI_PALETTE.length],
              size: 4 + Math.random() * 4,
              life: 1.4 + Math.random() * 0.9,
              rot: Math.random() * Math.PI,
            });
          }
          return false;
        }
        return true;
      });

      if (explodedThisFrame > 0) {
        setBurstCount((b) => b + explodedThisFrame);
        setChickenCount(chickensRef.current.length);
      }

      // Draw confetti burst particles
      confettiRef.current = confettiRef.current.filter((p) => {
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt;
        p.rot += dt * 7;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
        return p.life > 0;
      });

      // Draw musical notes
      notesRef.current = notesRef.current.filter((n) => {
        n.life -= dt;
        n.y += n.vy * dt;
        ctx.save();
        ctx.globalAlpha = Math.max(0, n.life / 1.8);
        ctx.font = '700 18px sans-serif';
        ctx.fillStyle = n.color;
        ctx.fillText('♪', n.x, n.y);
        ctx.restore();
        return n.life > 0;
      });

      // Falling snow
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      for (const f of snow) {
        f.y += f.s * dt;
        if (f.y > 430) {
          f.y = -4;
          f.x = Math.random() * 920;
        }
        ctx.fillRect(f.x, f.y, f.r, f.r);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Interactive Village Simulation</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live canvas preview of humming & dancing Santa-hat villagers, festive outfits, coal weapons, and 10-second confetti chickens.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={spawnChicken}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Spawn Chicken (10s Fuse)
            </button>
            <button
              onClick={triggerGift}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5" />
              Toss Gift
            </button>
            <button
              onClick={() => setSoundEnabled((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              {soundEnabled ? 'Sound On' : 'Muted'}
            </button>
            <button
              onClick={resetScene}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="bg-slate-900 w-full flex justify-center">
          <canvas
            ref={canvasRef}
            width={920}
            height={430}
            className="w-full max-w-[1120px] h-auto block"
          />
        </div>

        <div className="grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-200 bg-slate-50">
          <div className="px-6 py-4">
            <p className="text-xs text-slate-500">Active Chickens</p>
            <p className="text-lg font-semibold text-slate-900 tabular-nums">{chickenCount}</p>
          </div>
          <div className="px-6 py-4">
            <p className="text-xs text-slate-500">Confetti Bursts</p>
            <p className="text-lg font-semibold text-slate-900 tabular-nums">{burstCount}</p>
          </div>
          <div className="px-6 py-4">
            <p className="text-xs text-slate-500">Gifts Tossed</p>
            <p className="text-lg font-semibold text-slate-900 tabular-nums">{giftCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
