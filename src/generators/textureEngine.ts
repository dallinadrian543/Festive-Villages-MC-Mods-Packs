import { GeneratedTexture } from './types';

type PixelDrawer = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

function px(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, w = 1, h = 1) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function renderToDataUrl(w: number, h: number, draw: PixelDrawer): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.imageSmoothingEnabled = false;
  draw(ctx, w, h);
  return canvas.toDataURL('image/png');
}

function drawSantaHat(ctx: CanvasRenderingContext2D) {
  // Pom-pom
  px(ctx, 11, 3, '#E2E8F0', 3, 3);
  px(ctx, 12, 3, '#FFFFFF', 2, 2);
  // Drooping red tail
  px(ctx, 9, 4, '#991B1B', 3, 2);
  px(ctx, 10, 4, '#DC2626', 2, 1);
  // Hat cone
  px(ctx, 6, 4, '#B91C1C', 4, 2);
  px(ctx, 4, 6, '#DC2626', 7, 2);
  px(ctx, 5, 5, '#EF4444', 4, 1);
  px(ctx, 3, 8, '#B91C1C', 9, 2);
  px(ctx, 4, 8, '#DC2626', 6, 2);
  px(ctx, 4, 6, '#B91C1C', 1, 2);
  // White fluffy trim
  px(ctx, 2, 10, '#CBD5E1', 11, 3);
  px(ctx, 2, 10, '#FFFFFF', 10, 2);
  px(ctx, 3, 12, '#E2E8F0', 9, 1);
  px(ctx, 11, 11, '#E2E8F0', 2, 1);
}

function drawCoalSword(ctx: CanvasRenderingContext2D) {
  // Handle
  px(ctx, 2, 13, '#451A03', 2, 2);
  px(ctx, 3, 12, '#78350F', 2, 2);
  px(ctx, 1, 14, '#1C1917', 2, 1);
  // Crossguard wrapped in red holiday ribbon
  px(ctx, 3, 9, '#991B1B', 2, 2);
  px(ctx, 4, 10, '#DC2626', 2, 2);
  px(ctx, 5, 11, '#991B1B', 2, 2);
  // Chunky lump-of-coal blade with warm ember flecks
  for (let i = 0; i < 8; i++) {
    const x = 5 + i;
    const y = 9 - i;
    px(ctx, x, y, '#0F172A', 2, 2);
    px(ctx, x + 1, y, '#334155', 1, 1);
    if (i === 2 || i === 5) {
      px(ctx, x, y + 1, '#F97316', 1, 1);
    }
    if (i === 3 || i === 6) {
      px(ctx, x + 1, y, '#FACC15', 1, 1);
    }
  }
  px(ctx, 13, 1, '#1E293B', 2, 2);
  px(ctx, 14, 1, '#475569', 1, 1);
}

function drawCoalAxe(ctx: CanvasRenderingContext2D) {
  for (let i = 0; i < 10; i++) {
    px(ctx, 3 + i, 13 - i, '#78350F', 1, 1);
    px(ctx, 4 + i, 13 - i, '#451A03', 1, 1);
  }
  px(ctx, 7, 2, '#0F172A', 5, 4);
  px(ctx, 6, 3, '#1E293B', 6, 3);
  px(ctx, 5, 4, '#334155', 3, 3);
  px(ctx, 8, 6, '#1E293B', 3, 3);
  px(ctx, 7, 4, '#F97316', 1, 1);
  px(ctx, 10, 3, '#FACC15', 1, 1);
  // Red bow collar
  px(ctx, 8, 7, '#DC2626', 2, 1);
}

function drawGiftBox(ctx: CanvasRenderingContext2D) {
  // Box body
  px(ctx, 2, 6, '#991B1B', 12, 8);
  px(ctx, 3, 6, '#DC2626', 10, 7);
  // Lid
  px(ctx, 1, 4, '#B91C1C', 14, 3);
  px(ctx, 2, 4, '#EF4444', 12, 2);
  // Gold ribbon cross
  px(ctx, 7, 4, '#EAB308', 2, 10);
  px(ctx, 2, 9, '#FACC15', 12, 2);
  // Bow loops
  px(ctx, 5, 2, '#FACC15', 3, 2);
  px(ctx, 8, 2, '#FACC15', 3, 2);
  px(ctx, 7, 3, '#CA8A04', 2, 1);
  px(ctx, 6, 2, '#FEF08A', 1, 1);
  px(ctx, 9, 2, '#FEF08A', 1, 1);
}

function drawHolidayCookie(ctx: CanvasRenderingContext2D) {
  // Gingerbread star/round cookie
  px(ctx, 4, 3, '#92400E', 8, 10);
  px(ctx, 3, 4, '#92400E', 10, 8);
  px(ctx, 4, 4, '#B45309', 8, 8);
  px(ctx, 5, 5, '#D97706', 6, 6);
  // White icing zigzag
  px(ctx, 5, 5, '#FFFFFF', 2, 1);
  px(ctx, 7, 6, '#FFFFFF', 2, 1);
  px(ctx, 9, 5, '#FFFFFF', 2, 1);
  // Holly berries & peppermint chips
  px(ctx, 5, 9, '#DC2626', 2, 2);
  px(ctx, 9, 8, '#16A34A', 2, 2);
  px(ctx, 7, 10, '#FACC15', 1, 1);
}

function drawDisc(centerColor: string, ringColor: string): PixelDrawer {
  return (ctx) => {
    px(ctx, 5, 2, '#1E293B', 6, 12);
    px(ctx, 3, 4, '#1E293B', 10, 8);
    px(ctx, 2, 5, '#0F172A', 12, 6);
    px(ctx, 4, 3, '#0F172A', 8, 10);
    // Grooves
    px(ctx, 4, 5, '#334155', 8, 6);
    px(ctx, 5, 4, '#334155', 6, 8);
    px(ctx, 5, 5, '#0F172A', 6, 6);
    // Colored center label
    px(ctx, 6, 6, centerColor, 4, 4);
    px(ctx, 5, 7, ringColor, 1, 2);
    px(ctx, 10, 7, ringColor, 1, 2);
    px(ctx, 7, 5, ringColor, 2, 1);
    px(ctx, 7, 10, ringColor, 2, 1);
    // Spindle hole
    px(ctx, 7, 7, '#0F172A', 2, 2);
    // Specular shine
    px(ctx, 4, 4, '#94A3B8', 2, 1);
  };
}

function drawFestiveSweaterMob(base: string, spot: string, sweater: string, accent: string): PixelDrawer {
  return (ctx) => {
    // 32x32 schematic portrait showing mob with festive sweater & Santa hat
    px(ctx, 0, 0, '#F1F5F9', 32, 32);
    // Santa hat
    px(ctx, 9, 3, '#B91C1C', 14, 5);
    px(ctx, 11, 1, '#DC2626', 10, 4);
    px(ctx, 22, 4, '#FFFFFF', 4, 4);
    px(ctx, 8, 7, '#FFFFFF', 16, 3);
    // Head
    px(ctx, 8, 10, base, 16, 10);
    px(ctx, 8, 10, spot, 5, 5);
    px(ctx, 11, 14, '#0F172A', 2, 2);
    px(ctx, 19, 14, '#0F172A', 2, 2);
    px(ctx, 12, 17, '#FDE2E4', 8, 3);
    // Festive knit sweater body
    px(ctx, 6, 20, sweater, 20, 10);
    for (let x = 7; x < 25; x += 4) {
      px(ctx, x, 22, '#FFFFFF', 2, 2);
      px(ctx, x + 2, 26, accent, 2, 2);
    }
    // Scarf
    px(ctx, 6, 20, accent, 20, 2);
    px(ctx, 20, 22, accent, 3, 5);
  };
}

function drawSantaVillager(ctx: CanvasRenderingContext2D) {
  px(ctx, 0, 0, '#E2E8F0', 32, 32);
  // Santa hat
  px(ctx, 10, 2, '#DC2626', 12, 5);
  px(ctx, 21, 5, '#FFFFFF', 4, 4);
  px(ctx, 9, 7, '#FFFFFF', 14, 3);
  // Villager head + signature nose
  px(ctx, 10, 10, '#C68B59', 12, 10);
  px(ctx, 11, 13, '#451A03', 10, 1); // unibrow
  px(ctx, 12, 14, '#16A34A', 2, 2);
  px(ctx, 18, 14, '#16A34A', 2, 2);
  px(ctx, 14, 15, '#A97142', 4, 6);
  // Santa robe
  px(ctx, 7, 20, '#B91C1C', 18, 11);
  px(ctx, 14, 20, '#FFFFFF', 4, 11);
  px(ctx, 7, 25, '#0F172A', 18, 2);
  px(ctx, 14, 25, '#FACC15', 4, 2);
}

function drawPackIcon(ctx: CanvasRenderingContext2D) {
  // Deep pine night sky
  px(ctx, 0, 0, '#0F2922', 32, 32);
  px(ctx, 0, 24, '#F8FAFC', 32, 8);
  // Snowflakes
  [[4, 4], [25, 6], [9, 10], [27, 13], [18, 4]].forEach(([x, y]) => px(ctx, x, y, '#E2E8F0', 2, 2));
  // Spruce tree
  px(ctx, 14, 20, '#78350F', 4, 6);
  px(ctx, 8, 18, '#15803D', 16, 4);
  px(ctx, 10, 14, '#16A34A', 12, 5);
  px(ctx, 12, 10, '#22C55E', 8, 5);
  px(ctx, 14, 7, '#22C55E', 4, 4);
  px(ctx, 14, 4, '#FACC15', 4, 4);
  // Ornaments
  px(ctx, 11, 19, '#DC2626', 2, 2);
  px(ctx, 19, 17, '#FACC15', 2, 2);
  px(ctx, 14, 13, '#DC2626', 2, 2);
  // Tiny red gift
  px(ctx, 6, 22, '#DC2626', 5, 4);
  px(ctx, 8, 22, '#FACC15', 1, 4);
  px(ctx, 6, 24, '#FACC15', 5, 1);
  // Tiny confetti dot
  px(ctx, 23, 21, '#38BDF8', 2, 2);
  px(ctx, 26, 19, '#F43F5E', 2, 2);
}

let cachedTextures: GeneratedTexture[] | null = null;

export function getGeneratedTextures(): GeneratedTexture[] {
  if (cachedTextures) return cachedTextures;
  if (typeof document === 'undefined') return [];

  cachedTextures = [
    {
      id: 'santa_hat',
      label: 'Santa Hat (Item)',
      category: 'Item',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/santa_hat.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/santa_hat.png',
      description: 'Wearable head-slot hat worn by default by players and all villagers.',
      dataUrl: renderToDataUrl(16, 16, drawSantaHat),
    },
    {
      id: 'coal_sword',
      label: 'Coal Sword',
      category: 'Item',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/coal_sword.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/coal_sword.png',
      description: 'Naughty-list weapon wielded by spawning zombies, husks, piglins, and wither skeletons.',
      dataUrl: renderToDataUrl(16, 16, drawCoalSword),
    },
    {
      id: 'coal_axe',
      label: 'Coal Axe',
      category: 'Item',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/coal_axe.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/coal_axe.png',
      description: 'Heavy coal chopper spawned on vindicators and pillager elites.',
      dataUrl: renderToDataUrl(16, 16, drawCoalAxe),
    },
    {
      id: 'gift_box',
      label: 'Holiday Gift Box',
      category: 'Item',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/gift_box.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/gift_box.png',
      description: 'Tossed by gift-giving villagers; right-click to unwrap random holiday loot.',
      dataUrl: renderToDataUrl(16, 16, drawGiftBox),
    },
    {
      id: 'holiday_cookie',
      label: 'Holiday Cookie',
      category: 'Item',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/holiday_cookie.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/holiday_cookie.png',
      description: 'Spiced gingerbread snack sold by festive bakers and dropped from gifts.',
      dataUrl: renderToDataUrl(16, 16, drawHolidayCookie),
    },
    {
      id: 'music_disc_jingle_bells',
      label: 'Disc: Jingle Bells',
      category: 'Disc',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/music_disc_jingle_bells.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/music_disc_jingle_bells.png',
      description: 'Emerald-label vinyl disc for Pierpont (1857), Public Domain.',
      dataUrl: renderToDataUrl(16, 16, drawDisc('#16A34A', '#4ADE80')),
    },
    {
      id: 'music_disc_silent_night',
      label: 'Disc: Silent Night',
      category: 'Disc',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/music_disc_silent_night.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/music_disc_silent_night.png',
      description: 'Sapphire-label vinyl disc for Gruber (1818), Public Domain.',
      dataUrl: renderToDataUrl(16, 16, drawDisc('#0284C7', '#7DD3FC')),
    },
    {
      id: 'music_disc_we_wish_you',
      label: 'Disc: We Wish You',
      category: 'Disc',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/music_disc_we_wish_you.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/music_disc_we_wish_you.png',
      description: 'Crimson-label vinyl disc for the traditional English carol, Public Domain.',
      dataUrl: renderToDataUrl(16, 16, drawDisc('#DC2626', '#FCA5A5')),
    },
    {
      id: 'music_disc_deck_the_halls',
      label: 'Disc: Deck the Halls',
      category: 'Disc',
      size: 16,
      width: 16,
      height: 16,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/item/music_disc_deck_the_halls.png',
      bedrockPath: 'bedrock-resource-pack/textures/items/music_disc_deck_the_halls.png',
      description: 'Gold-label vinyl disc for the traditional Welsh air, Public Domain.',
      dataUrl: renderToDataUrl(16, 16, drawDisc('#CA8A04', '#FDE047')),
    },
    {
      id: 'santa_villager',
      label: 'Santa Villager Outfit',
      category: 'Armor / Mob',
      size: 32,
      width: 32,
      height: 32,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/entity/villager/santa_coat.png',
      bedrockPath: 'bedrock-resource-pack/textures/entity/villager2/santa_villager.png',
      description: 'Festive coat and Santa hat overlay for humming and dancing villagers.',
      dataUrl: renderToDataUrl(32, 32, drawSantaVillager),
    },
    {
      id: 'festive_cow',
      label: 'Festive Cow Sweater',
      category: 'Armor / Mob',
      size: 32,
      width: 32,
      height: 32,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/entity/cow/festive_sweater.png',
      bedrockPath: 'bedrock-resource-pack/textures/entity/cow/festive_cow.png',
      description: 'Holiday knit red sweater, scarf, and mini Santa hat for peaceful cows.',
      dataUrl: renderToDataUrl(32, 32, drawFestiveSweaterMob('#7C5338', '#4A2F1D', '#B91C1C', '#16A34A')),
    },
    {
      id: 'festive_sheep',
      label: 'Festive Sheep Sweater',
      category: 'Armor / Mob',
      size: 32,
      width: 32,
      height: 32,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/entity/sheep/festive_sweater.png',
      bedrockPath: 'bedrock-resource-pack/textures/entity/sheep/festive_sheep.png',
      description: 'Pine-green knit jumper with crimson scarf for peaceful sheep.',
      dataUrl: renderToDataUrl(32, 32, drawFestiveSweaterMob('#F8FAFC', '#CBD5E1', '#14532D', '#DC2626')),
    },
    {
      id: 'festive_pig',
      label: 'Festive Pig Sweater',
      category: 'Armor / Mob',
      size: 32,
      width: 32,
      height: 32,
      javaPath: 'neoforge-mod/src/main/resources/assets/festivevillages/textures/entity/pig/festive_sweater.png',
      bedrockPath: 'bedrock-resource-pack/textures/entity/pig/festive_pig.png',
      description: 'Berry-red festive cardigan with golden trim for peaceful pigs.',
      dataUrl: renderToDataUrl(32, 32, drawFestiveSweaterMob('#F9A8D4', '#EC4899', '#991B1B', '#EAB308')),
    },
    {
      id: 'pack_icon',
      label: 'Pack & Mod Icon',
      category: 'Pack',
      size: 32,
      width: 32,
      height: 32,
      javaPath: 'neoforge-mod/src/main/resources/pack_icon.png',
      bedrockPath: 'bedrock-resource-pack/pack_icon.png',
      description: 'Shared icon used in NeoForge mod menu, Bedrock Resource Pack, and Behavior Pack.',
      dataUrl: renderToDataUrl(32, 32, drawPackIcon),
    },
  ];

  return cachedTextures;
}

export function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1] || '';
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}
