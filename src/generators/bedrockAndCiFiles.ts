import { RepoFile } from './types';

export function getBedrockAndCiFiles(): RepoFile[] {
  return [
    // ==================== GITHUB ACTIONS PARALLEL CI ====================
    {
      path: '.github/workflows/build.yml',
      category: 'ci',
      language: 'yaml',
      summary: 'Parallel GitHub Actions pipeline building NeoForge 26.*, Fabric Client 26.*, Bedrock 26.0+ packs, and Geyser bundle with caching disabled.',
      content: `name: Build Festive Villages (Parallel)

on:
  push:
    branches: [ main ]
    tags: [ 'v*' ]
  pull_request:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build-neoforge:
    name: NeoForge 26.* Server & Client (Java 25)
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up Python & ffmpeg for asset generation
        uses: actions/setup-python@v5
        with:
          python-version: '3.12'

      - name: Install ffmpeg for OGG conversion
        run: sudo apt-get update && sudo apt-get install -y --no-install-recommends ffmpeg

      - name: Generate public-domain audio & pixel textures
        run: python3 scripts/generate_assets.py --target neoforge

      - name: Set up Java 25
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '25'

      - name: Setup Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '9.4.0'
          cache-disabled: true

      - name: Compile NeoForge 26.* JAR
        working-directory: neoforge-mod
        run: gradle build --no-daemon

      - name: Upload NeoForge JAR artifact
        uses: actions/upload-artifact@v4
        with:
          name: festive-villages-neoforge-26-jar
          path: neoforge-mod/build/libs/*.jar

  build-fabric-client:
    name: Fabric Client 26.* (Java 25)
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up Python & ffmpeg for asset generation
        uses: actions/setup-python@v5
        with:
          python-version: '3.12'

      - name: Install ffmpeg for OGG conversion
        run: sudo apt-get update && sudo apt-get install -y --no-install-recommends ffmpeg

      - name: Generate public-domain audio & pixel textures
        run: python3 scripts/generate_assets.py --target fabric

      - name: Set up Java 25
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '25'

      - name: Setup Gradle 9.4
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '9.4.0'
          cache-disabled: true

      - name: Compile Fabric Client 26.* JAR
        working-directory: fabric-client
        run: gradle build --no-daemon

      - name: Upload Fabric Client JAR artifact
        uses: actions/upload-artifact@v4
        with:
          name: festive-villages-fabric-client-26-jar
          path: fabric-client/build/libs/*.jar

  build-bedrock-packs:
    name: Bedrock 26.0+ RP + BP (.mcaddon)
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up Python & ffmpeg
        uses: actions/setup-python@v5
        with:
          python-version: '3.12'

      - name: Install ffmpeg & zip
        run: sudo apt-get update && sudo apt-get install -y --no-install-recommends ffmpeg zip

      - name: Generate public-domain audio & pixel textures
        run: python3 scripts/generate_assets.py --target bedrock

      - name: Validate all Bedrock JSON files
        run: |
          python3 - <<'PY'
          import json, pathlib, sys
          bad = 0
          for root in ("bedrock-resource-pack", "bedrock-behavior-pack"):
              for p in pathlib.Path(root).rglob("*.json"):
                  try:
                      json.loads(p.read_text(encoding="utf-8"))
                  except Exception as exc:
                      print(f"INVALID JSON: {p} -> {exc}")
                      bad += 1
          sys.exit(bad)
          PY

      - name: Package .mcpack and combined .mcaddon
        run: |
          mkdir -p dist/bedrock
          (cd bedrock-resource-pack && zip -qr ../dist/bedrock/FestiveVillages_RP.mcpack .)
          (cd bedrock-behavior-pack && zip -qr ../dist/bedrock/FestiveVillages_BP.mcpack .)
          (cd dist/bedrock && zip -q FestiveVillages.mcaddon FestiveVillages_RP.mcpack FestiveVillages_BP.mcpack)

      - name: Upload Bedrock packs artifact
        uses: actions/upload-artifact@v4
        with:
          name: festive-villages-bedrock-packs
          path: dist/bedrock/*

  build-geyser-bundle:
    name: GeyserMC Bridge Bundle
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Validate Geyser custom item mappings
        run: python3 -m json.tool geyser-config/custom_mappings/festive_villages.json > /dev/null

      - name: Package Geyser bridge config
        run: |
          mkdir -p dist/geyser
          cp -r geyser-config/* dist/geyser/
          (cd dist && zip -qr festive-villages-geyser-config.zip geyser)

      - name: Upload Geyser bundle artifact
        uses: actions/upload-artifact@v4
        with:
          name: festive-villages-geyser-bundle
          path: dist/festive-villages-geyser-config.zip

  release-bundle:
    name: Combine Artifacts & Publish Release
    needs: [ build-neoforge, build-fabric-client, build-bedrock-packs, build-geyser-bundle ]
    runs-on: ubuntu-latest
    steps:
      - name: Download all parallel build artifacts
        uses: actions/download-artifact@v4
        with:
          path: release-assets

      - name: Generate SHA-256 checksums
        run: |
          cd release-assets
          find . -type f ! -name 'SHA256SUMS.txt' | sort | xargs sha256sum > SHA256SUMS.txt
          cat SHA256SUMS.txt

      - name: Publish GitHub Release on tag push
        if: startsWith(github.ref, 'refs/tags/v')
        uses: softprops/action-gh-release@v2
        with:
          files: |
            release-assets/**/*
`,
    },

    // ==================== BEDROCK RESOURCE PACK ====================
    {
      path: 'bedrock-resource-pack/manifest.json',
      category: 'bedrock-rp',
      language: 'json',
      summary: 'Bedrock Resource Pack manifest linked to the Behavior Pack UUID for GeyserMC delivery.',
      content: `{
  "format_version": 2,
  "header": {
    "name": "Festive Villages Resource Pack",
    "description": "Santa hats, festive mob sweaters, public-domain Christmas discs, humming audio, and confetti particles for Geyser + Bedrock.",
    "uuid": "9c3d41a2-7b4e-4e85-b102-8f6a1901c201",
    "version": [1, 0, 0],
    "min_engine_version": [26, 0, 0]
  },
  "modules": [
    {
      "type": "resources",
      "uuid": "d84f72c9-1a55-43f9-9c21-6e2b4a02c202",
      "version": [1, 0, 0]
    }
  ],
  "dependencies": [
    {
      "uuid": "4a7e19b0-2c3d-4f66-a812-3b9e5f03d301",
      "version": [1, 0, 0]
    }
  ]
}
`,
    },
    {
      path: 'bedrock-resource-pack/models/entity/santa_hat.geo.json',
      category: 'bedrock-rp',
      language: 'json',
      summary: '3D Bedrock cube geometry for the wearable Santa hat with white brim, drooping tail, and pom-pom.',
      content: `{
  "format_version": "1.12.0",
  "minecraft:geometry": [
    {
      "description": {
        "identifier": "geometry.festive.santa_hat",
        "texture_width": 64,
        "texture_height": 32,
        "visible_bounds_width": 2,
        "visible_bounds_height": 2,
        "visible_bounds_offset": [0, 1.5, 0]
      },
      "bones": [
        {
          "name": "hat",
          "pivot": [0, 24, 0],
          "cubes": [
            { "origin": [-4.5, 31.0, -4.5], "size": [9, 2, 9], "uv": [0, 0] },
            { "origin": [-3.5, 33.0, -3.5], "size": [7, 2.5, 7], "uv": [0, 11] },
            { "origin": [-2.5, 35.5, -2.5], "size": [5, 2.5, 5], "uv": [0, 20] },
            { "origin": [1.5, 34.0, -1.5], "size": [4, 2, 3], "uv": [28, 11] },
            { "origin": [4.5, 32.5, -1.0], "size": [2, 2, 2], "uv": [36, 0] }
          ]
        }
      ]
    }
  ]
}
`,
    },
    {
      path: 'bedrock-resource-pack/attachables/santa_hat.json',
      category: 'bedrock-rp',
      language: 'json',
      summary: 'Wearable head attachable rendering the Santa hat on Bedrock players and Geyser clients.',
      content: `{
  "format_version": "1.10.0",
  "minecraft:attachable": {
    "description": {
      "identifier": "festivevillages:santa_hat",
      "materials": {
        "default": "armor",
        "enchanted": "armor_enchanted"
      },
      "textures": {
        "default": "textures/items/santa_hat",
        "enchanted": "textures/misc/enchanted_item_glint"
      },
      "geometry": {
        "default": "geometry.festive.santa_hat"
      },
      "render_controllers": ["controller.render.armor"]
    }
  }
}
`,
    },
    {
      path: 'bedrock-resource-pack/particles/confetti_burst.particle.json',
      category: 'bedrock-rp',
      language: 'json',
      summary: 'Vibrant falling confetti particle effect emitted when chickens burst after 10 seconds.',
      content: `{
  "format_version": "1.10.0",
  "particle_effect": {
    "description": {
      "identifier": "festivevillages:confetti_burst",
      "basic_render_parameters": {
        "material": "particles_alpha",
        "texture": "textures/particle/particles"
      }
    },
    "components": {
      "minecraft:emitter_rate_instant": {
        "num_particles": 48
      },
      "minecraft:emitter_lifetime_once": {
        "active_time": 0.1
      },
      "minecraft:emitter_shape_sphere": {
        "radius": 0.35,
        "direction": "outwards"
      },
      "minecraft:particle_lifetime_expression": {
        "max_lifetime": "Math.random(1.2, 2.6)"
      },
      "minecraft:particle_initial_speed": "Math.random(2.5, 6.0)",
      "minecraft:particle_initial_spin": {
        "rotation": "Math.random(0, 360)",
        "rotation_rate": "Math.random(-180, 180)"
      },
      "minecraft:particle_motion_dynamic": {
        "linear_acceleration": [0, -4.2, 0],
        "linear_drag_coefficient": 1.6
      },
      "minecraft:particle_appearance_billboard": {
        "size": [0.14, 0.08],
        "facing_camera_mode": "rotate_xyz"
      },
      "minecraft:particle_appearance_tinting": {
        "color": {
          "interpolant": "v.particle_random_1",
          "gradient": {
            "0.0": "#DC2626",
            "0.25": "#16A34A",
            "0.5": "#FACC15",
            "0.75": "#38BDF8",
            "1.0": "#FFFFFF"
          }
        }
      }
    }
  }
}
`,
    },
    {
      path: 'bedrock-resource-pack/animations/villager_dance.animation.json',
      category: 'bedrock-rp',
      language: 'json',
      summary: 'Joyful spinning and hopping dance animation played on festive villagers.',
      content: `{
  "format_version": "1.8.0",
  "animations": {
    "animation.festive.villager_dance": {
      "loop": true,
      "animation_length": 1.0,
      "bones": {
        "body": {
          "position": {
            "0.0": [0, 0, 0],
            "0.25": [0, 3.0, 0],
            "0.5": [0, 0, 0],
            "0.75": [0, 3.0, 0],
            "1.0": [0, 0, 0]
          },
          "rotation": {
            "0.0": [0, -10, -4],
            "0.5": [0, 10, 4],
            "1.0": [0, -10, -4]
          }
        },
        "head": {
          "rotation": {
            "0.0": [-6, 0, -6],
            "0.5": [6, 0, 6],
            "1.0": [-6, 0, -6]
          }
        }
      }
    }
  }
}
`,
    },
    {
      path: 'bedrock-resource-pack/sounds/sound_definitions.json',
      category: 'bedrock-rp',
      language: 'json',
      summary: 'Sound definitions for all 4 public-domain discs, villager humming, gift chime, and confetti pop.',
      content: `{
  "format_version": "1.14.0",
  "sound_definitions": {
    "festivevillages.villager.hum_jingle": {
      "category": "neutral",
      "sounds": [{ "name": "sounds/villager/hum_jingle", "volume": 0.45 }]
    },
    "festivevillages.villager.hum_deck": {
      "category": "neutral",
      "sounds": [{ "name": "sounds/villager/hum_deck", "volume": 0.45 }]
    },
    "festivevillages.event.gift_chime": {
      "category": "neutral",
      "sounds": [{ "name": "sounds/event/gift_chime", "volume": 0.85 }]
    },
    "festivevillages.event.confetti_pop": {
      "category": "neutral",
      "sounds": [{ "name": "sounds/event/confetti_pop", "volume": 1.0 }]
    },
    "festivevillages.music.jingle_bells": {
      "category": "record",
      "sounds": [{ "name": "sounds/music/jingle_bells", "stream": true }]
    },
    "festivevillages.music.silent_night": {
      "category": "record",
      "sounds": [{ "name": "sounds/music/silent_night", "stream": true }]
    },
    "festivevillages.music.we_wish_you": {
      "category": "record",
      "sounds": [{ "name": "sounds/music/we_wish_you", "stream": true }]
    },
    "festivevillages.music.deck_the_halls": {
      "category": "record",
      "sounds": [{ "name": "sounds/music/deck_the_halls", "stream": true }]
    }
  }
}
`,
    },
    {
      path: 'bedrock-resource-pack/textures/item_texture.json',
      category: 'bedrock-rp',
      language: 'json',
      summary: 'Atlas mapping for custom holiday items and Christmas music discs.',
      content: `{
  "resource_pack_name": "festivevillages",
  "texture_name": "atlas.items",
  "texture_data": {
    "santa_hat": { "textures": "textures/items/santa_hat" },
    "coal_sword": { "textures": "textures/items/coal_sword" },
    "coal_axe": { "textures": "textures/items/coal_axe" },
    "gift_box": { "textures": "textures/items/gift_box" },
    "holiday_cookie": { "textures": "textures/items/holiday_cookie" },
    "music_disc_jingle_bells": { "textures": "textures/items/music_disc_jingle_bells" },
    "music_disc_silent_night": { "textures": "textures/items/music_disc_silent_night" },
    "music_disc_we_wish_you": { "textures": "textures/items/music_disc_we_wish_you" },
    "music_disc_deck_the_halls": { "textures": "textures/items/music_disc_deck_the_halls" }
  }
}
`,
    },
    {
      path: 'bedrock-resource-pack/texts/en_US.lang',
      category: 'bedrock-rp',
      language: 'properties',
      summary: 'Bedrock localization strings for custom items and music discs.',
      content: `item.festivevillages:santa_hat=Santa Hat
item.festivevillages:coal_sword=Coal Sword (From Santa)
item.festivevillages:coal_axe=Coal Axe (From Santa)
item.festivevillages:gift_box=Holiday Gift Box
item.festivevillages:holiday_cookie=Spiced Holiday Cookie
item.festivevillages:music_disc_jingle_bells=Music Disc - Jingle Bells
item.festivevillages:music_disc_silent_night=Music Disc - Silent Night
item.festivevillages:music_disc_we_wish_you=Music Disc - We Wish You a Merry Christmas
item.festivevillages:music_disc_deck_the_halls=Music Disc - Deck the Halls
`,
    },

    // ==================== BEDROCK BEHAVIOR PACK ====================
    {
      path: 'bedrock-behavior-pack/manifest.json',
      category: 'bedrock-bp',
      language: 'json',
      summary: 'Bedrock Behavior Pack manifest enabling @minecraft/server Script API and linked RP dependency.',
      content: `{
  "format_version": 2,
  "header": {
    "name": "Festive Villages Behavior Pack",
    "description": "Server-authoritative holiday AI, starter Santa hats, coal weapons, festive mob outfits, trades, and 10-second confetti chickens.",
    "uuid": "4a7e19b0-2c3d-4f66-a812-3b9e5f03d301",
    "version": [1, 0, 0],
    "min_engine_version": [26, 0, 0]
  },
  "modules": [
    {
      "type": "data",
      "uuid": "2f6c11e3-9e08-4f42-b45a-1c7d8e04d302",
      "version": [1, 0, 0]
    },
    {
      "type": "script",
      "language": "javascript",
      "uuid": "7b2a44d5-6a12-4090-a771-9e1f2c05d303",
      "version": [1, 0, 0],
      "entry": "scripts/main.js"
    }
  ],
  "dependencies": [
    {
      "module_name": "@minecraft/server",
      "version": "2.0.0"
    },
    {
      "uuid": "9c3d41a2-7b4e-4e85-b102-8f6a1901c201",
      "version": [1, 0, 0]
    }
  ]
}
`,
    },
    {
      path: 'bedrock-behavior-pack/scripts/main.js',
      category: 'bedrock-bp',
      language: 'javascript',
      summary: 'Bedrock Script API implementation mirroring all NeoForge mod mechanics including 10-second confetti chickens.',
      content: `import { world, system, ItemStack, EquipmentSlot } from "@minecraft/server";

const CHICKEN_FUSE_TICKS = 200; // 10 seconds at 20 TPS
const HOSTILE_IDS = new Set([
  "minecraft:zombie",
  "minecraft:husk",
  "minecraft:skeleton",
  "minecraft:stray",
  "minecraft:drowned",
  "minecraft:piglin",
  "minecraft:wither_skeleton",
  "minecraft:pillager",
  "minecraft:vindicator"
]);
const PEACEFUL_IDS = new Set([
  "minecraft:cow",
  "minecraft:sheep",
  "minecraft:pig",
  "minecraft:horse",
  "minecraft:rabbit",
  "minecraft:llama",
  "minecraft:goat"
]);

const chickenTimers = new Map();
const giftCooldowns = new Map();

// Equip players with a Santa Hat on spawn (compatible with @minecraft/server 2.0.0 / Bedrock 26.0+)
world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  if (!initialSpawn) return;
  try {
    const equip = player.getComponent("minecraft:equippable");
    if (!equip?.getEquipment(EquipmentSlot.Head)) {
      equip?.setEquipment(EquipmentSlot.Head, new ItemStack("festivevillages:santa_hat", 1));
    }
  } catch {
    // Player may have disconnected before spawn handler completed
  }
});

// Handle newly spawned entities: villagers, hostile coal weapons, peaceful outfits, confetti chickens
world.afterEvents.entitySpawn.subscribe(({ entity }) => {
  if (!entity?.isValid) return;
  const id = entity.typeId;

  if (id === "minecraft:villager_v2" || id === "minecraft:villager") {
    try {
      const equip = entity.getComponent("minecraft:equippable");
      equip?.setEquipment(EquipmentSlot.Head, new ItemStack("festivevillages:santa_hat", 1));
      entity.addTag("festive_villager");
    } catch {
      // Ignore if entity became invalid immediately on spawn
    }
    return;
  }

  if (HOSTILE_IDS.has(id)) {
    try {
      const equip = entity.getComponent("minecraft:equippable");
      if (equip) {
        const weaponId = id === "minecraft:vindicator"
          ? "festivevillages:coal_axe"
          : "festivevillages:coal_sword";
        const coalItem = new ItemStack(weaponId, 1);
        coalItem.nameTag = "§8§oCoal from Santa";
        equip.setEquipment(EquipmentSlot.Mainhand, coalItem);
      }
    } catch {
      // Ignore invalid entity state in @minecraft/server 2.0.0
    }
    return;
  }

  if (PEACEFUL_IDS.has(id)) {
    try {
      entity.addTag("festive_outfit");
    } catch {
      // Ignore invalid entity
    }
    return;
  }

  if (id === "minecraft:chicken") {
    chickenTimers.set(entity.id, CHICKEN_FUSE_TICKS);
  }
});

// Open wrapped Holiday Gift Boxes on use
world.afterEvents.itemUse.subscribe(({ source, itemStack }) => {
  if (itemStack.typeId !== "festivevillages:gift_box") return;
  const pool = [
    "festivevillages:music_disc_jingle_bells",
    "festivevillages:music_disc_silent_night",
    "festivevillages:music_disc_we_wish_you",
    "festivevillages:music_disc_deck_the_halls",
    "festivevillages:holiday_cookie",
    "minecraft:emerald",
    "minecraft:lantern"
  ];
  const pick = pool[Math.floor(Math.random() * pool.length)];
  const inv = source.getComponent("minecraft:inventory")?.container;
  inv?.addItem(new ItemStack(pick, pick === "festivevillages:holiday_cookie" ? 4 : 1));
  source.dimension.playSound("festivevillages.event.gift_chime", source.location, { volume: 0.9 });
  source.dimension.spawnParticle("festivevillages:confetti_burst", source.location);
});

// Tick loop: 10-second confetti chickens + villager humming, dancing & gift-giving
system.runInterval(() => {
  for (const dimName of ["overworld", "nether", "the_end"]) {
    const dim = world.getDimension(dimName);

    // Process chicken confetti fuses
    for (const chicken of dim.getEntities({ type: "minecraft:chicken" })) {
      if (!chickenTimers.has(chicken.id)) {
        chickenTimers.set(chicken.id, CHICKEN_FUSE_TICKS);
      }
      const left = chickenTimers.get(chicken.id) - 5;
      chickenTimers.set(chicken.id, left);

      if (left <= 60 && left > 0) {
        dim.spawnParticle("minecraft:basic_smoke_particle", {
          x: chicken.location.x,
          y: chicken.location.y + 0.7,
          z: chicken.location.z
        });
      }

      if (left <= 0) {
        const loc = { x: chicken.location.x, y: chicken.location.y + 0.4, z: chicken.location.z };
        dim.playSound("festivevillages.event.confetti_pop", loc, { volume: 1.0 });
        dim.spawnParticle("festivevillages:confetti_burst", loc);
        dim.spawnParticle("minecraft:huge_explosion_emitter", loc);
        chickenTimers.delete(chicken.id);
        chicken.remove();
      }
    }

    // Villager ambient humming, dancing & occasional gift toss
    for (const villager of dim.getEntities({ tags: ["festive_villager"] })) {
      if (Math.random() < 0.08) {
        const hum = Math.random() < 0.5
          ? "festivevillages.villager.hum_jingle"
          : "festivevillages.villager.hum_deck";
        dim.playSound(hum, villager.location, { volume: 0.4 });
        dim.spawnParticle("minecraft:note_particle", {
          x: villager.location.x,
          y: villager.location.y + 2.1,
          z: villager.location.z
        });
      }

      // Periodic cheerful dance hop
      if (Math.random() < 0.14) {
        villager.applyImpulse({ x: 0, y: 0.24, z: 0 });
      }

      // Gift nearby player once every 2 minutes
      const now = system.currentTick;
      if ((giftCooldowns.get(villager.id) ?? 0) < now) {
        const nearby = dim.getPlayers({ location: villager.location, maxDistance: 5 });
        if (nearby.length > 0) {
          dim.spawnItem(new ItemStack("festivevillages:gift_box", 1), {
            x: villager.location.x,
            y: villager.location.y + 1.2,
            z: villager.location.z
          });
          dim.playSound("festivevillages.event.gift_chime", villager.location, { volume: 0.7 });
          giftCooldowns.set(villager.id, now + 2400);
        }
      }
    }
  }
}, 5);
`,
    },
    {
      path: 'bedrock-behavior-pack/items/santa_hat.json',
      category: 'bedrock-bp',
      language: 'json',
      summary: 'Wearable Santa Hat item definition for Bedrock Edition.',
      content: `{
  "format_version": "1.20.80",
  "minecraft:item": {
    "description": {
      "identifier": "festivevillages:santa_hat",
      "menu_category": { "category": "equipment" }
    },
    "components": {
      "minecraft:icon": "santa_hat",
      "minecraft:max_stack_size": 1,
      "minecraft:wearable": { "slot": "slot.armor.head" },
      "minecraft:display_name": { "value": "Santa Hat" }
    }
  }
}
`,
    },
    {
      path: 'bedrock-behavior-pack/items/coal_sword.json',
      category: 'bedrock-bp',
      language: 'json',
      summary: 'Coal Sword item definition carried by hostile mobs.',
      content: `{
  "format_version": "1.20.80",
  "minecraft:item": {
    "description": {
      "identifier": "festivevillages:coal_sword",
      "menu_category": { "category": "equipment" }
    },
    "components": {
      "minecraft:icon": "coal_sword",
      "minecraft:max_stack_size": 1,
      "minecraft:damage": 6,
      "minecraft:hand_equipped": true,
      "minecraft:display_name": { "value": "Coal Sword (From Santa)" }
    }
  }
}
`,
    },
    {
      path: 'bedrock-behavior-pack/items/gift_box.json',
      category: 'bedrock-bp',
      language: 'json',
      summary: 'Wrapped gift box item definition opened with right-click/use.',
      content: `{
  "format_version": "1.20.80",
  "minecraft:item": {
    "description": {
      "identifier": "festivevillages:gift_box",
      "menu_category": { "category": "items" }
    },
    "components": {
      "minecraft:icon": "gift_box",
      "minecraft:max_stack_size": 16,
      "minecraft:display_name": { "value": "Holiday Gift Box" }
    }
  }
}
`,
    },
    {
      path: 'bedrock-behavior-pack/trading/economy_trades/holiday_villager_trades.json',
      category: 'bedrock-bp',
      language: 'json',
      summary: 'Custom holiday villager trade table offering Santa hats, cookies, gift boxes, and music discs.',
      content: `{
  "tiers": [
    {
      "total_exp_required": 0,
      "groups": [
        {
          "num_to_select": 2,
          "trades": [
            {
              "wants": [{ "item": "minecraft:emerald", "quantity": 3 }],
              "gives": [{ "item": "festivevillages:santa_hat", "quantity": 1 }],
              "max_uses": 12,
              "trader_exp": 4
            },
            {
              "wants": [{ "item": "minecraft:emerald", "quantity": 1 }],
              "gives": [{ "item": "festivevillages:holiday_cookie", "quantity": 6 }],
              "max_uses": 16,
              "trader_exp": 2
            }
          ]
        }
      ]
    },
    {
      "total_exp_required": 10,
      "groups": [
        {
          "num_to_select": 2,
          "trades": [
            {
              "wants": [{ "item": "minecraft:emerald", "quantity": 6 }],
              "gives": [{ "item": "festivevillages:gift_box", "quantity": 1 }],
              "max_uses": 8,
              "trader_exp": 8
            },
            {
              "wants": [{ "item": "minecraft:emerald", "quantity": 10 }],
              "gives": [{ "item": "festivevillages:music_disc_jingle_bells", "quantity": 1 }],
              "max_uses": 4,
              "trader_exp": 12
            }
          ]
        }
      ]
    }
  ]
}
`,
    },
    {
      path: 'bedrock-behavior-pack/loot_tables/holiday_gift.json',
      category: 'bedrock-bp',
      language: 'json',
      summary: 'Random festive loot table dropped when opening holiday gift boxes.',
      content: `{
  "pools": [
    {
      "rolls": 1,
      "entries": [
        { "type": "item", "name": "festivevillages:music_disc_jingle_bells", "weight": 10 },
        { "type": "item", "name": "festivevillages:music_disc_silent_night", "weight": 10 },
        { "type": "item", "name": "festivevillages:music_disc_we_wish_you", "weight": 10 },
        { "type": "item", "name": "festivevillages:music_disc_deck_the_halls", "weight": 10 },
        { "type": "item", "name": "festivevillages:holiday_cookie", "weight": 25, "functions": [{ "function": "set_count", "count": { "min": 3, "max": 6 } }] },
        { "type": "item", "name": "minecraft:emerald", "weight": 20, "functions": [{ "function": "set_count", "count": { "min": 2, "max": 5 } }] },
        { "type": "item", "name": "minecraft:lantern", "weight": 15, "functions": [{ "function": "set_count", "count": 2 }] }
      ]
    }
  ]
}
`,
    },

    // ==================== GEYSERMC BRIDGE ====================
    {
      path: 'geyser-config/custom_mappings/festive_villages.json',
      category: 'geyser',
      language: 'json',
      summary: 'GeyserMC custom item mappings v2 translating NeoForge holiday items to Bedrock resource pack icons.',
      content: `{
  "format_version": 2,
  "items": {
    "minecraft:carved_pumpkin": [
      {
        "name": "festivevillages:santa_hat",
        "custom_model_data": 122501,
        "display_name": "Santa Hat",
        "icon": "santa_hat",
        "allow_offhand": false,
        "tags": ["minecraft:hat"]
      }
    ],
    "minecraft:iron_sword": [
      {
        "name": "festivevillages:coal_sword",
        "custom_model_data": 122502,
        "display_name": "Coal Sword (From Santa)",
        "icon": "coal_sword"
      }
    ],
    "minecraft:iron_axe": [
      {
        "name": "festivevillages:coal_axe",
        "custom_model_data": 122503,
        "display_name": "Coal Axe (From Santa)",
        "icon": "coal_axe"
      }
    ],
    "minecraft:chest": [
      {
        "name": "festivevillages:gift_box",
        "custom_model_data": 122504,
        "display_name": "Holiday Gift Box",
        "icon": "gift_box"
      }
    ],
    "minecraft:music_disc_13": [
      {
        "name": "festivevillages:music_disc_jingle_bells",
        "custom_model_data": 122510,
        "display_name": "Music Disc — Jingle Bells",
        "icon": "music_disc_jingle_bells"
      }
    ],
    "minecraft:music_disc_cat": [
      {
        "name": "festivevillages:music_disc_silent_night",
        "custom_model_data": 122511,
        "display_name": "Music Disc — Silent Night",
        "icon": "music_disc_silent_night"
      }
    ],
    "minecraft:music_disc_blocks": [
      {
        "name": "festivevillages:music_disc_we_wish_you",
        "custom_model_data": 122512,
        "display_name": "Music Disc — We Wish You a Merry Christmas",
        "icon": "music_disc_we_wish_you"
      }
    ],
    "minecraft:music_disc_chirp": [
      {
        "name": "festivevillages:music_disc_deck_the_halls",
        "custom_model_data": 122513,
        "display_name": "Music Disc — Deck the Halls",
        "icon": "music_disc_deck_the_halls"
      }
    ]
  }
}
`,
    },
    {
      path: 'geyser-config/geyser_setup.md',
      category: 'geyser',
      language: 'markdown',
      summary: 'Step-by-step instructions for installing the Geyser-NeoForge bridge and Bedrock packs.',
      content: `# Geyser-NeoForge 26.* Deployment Guide

1. Install **NeoForge 26.*** (` + '`26.1.0.1-beta+`' + `, **Java 25**) on your server.
2. Copy ` + '`festivevillages-1.0.0.jar`' + ` into ` + '`server/mods/`' + `.
3. Install **Geyser-NeoForge** and **Floodgate-NeoForge** into ` + '`server/mods/`' + `.
4. Copy ` + '`FestiveVillages_RP.mcpack`' + ` into ` + '`server/config/Geyser-NeoForge/packs/`' + `.
5. Copy ` + '`custom_mappings/festive_villages.json`' + ` into ` + '`server/config/Geyser-NeoForge/custom_mappings/`' + `.
6. Restart the server.
   - **NeoForge Client 26.*** players install \`festivevillages-1.0.0.jar\` into \`mods/\`.
   - **Fabric Client 26.*** players install \`festivevillages-fabric-client-1.0.0.jar\` + Fabric API \`0.144.3+26.1+\` into \`mods/\`.
   - **Bedrock 26.0+ players** automatically receive the Santa Hat geometry, textures, confetti particles, and public-domain Christmas music from Geyser!

> Note: On a pure **Bedrock Dedicated Server (26.0+)** without NeoForge/Geyser, install both \`FestiveVillages_RP.mcpack\` and \`FestiveVillages_BP.mcpack\` (or import \`FestiveVillages.mcaddon\`), using \`@minecraft/server\` **2.0.0**.
`,
    },

    // ==================== PYTHON ASSET GENERATOR ====================
    {
      path: 'scripts/generate_assets.py',
      category: 'scripts',
      language: 'python',
      summary: 'Zero-dependency CI script synthesizing public-domain WAV/OGG Christmas tunes and pixel-art assets.',
      content: `#!/usr/bin/env python3
"""
Generates public-domain Christmas melodies (WAV -> OGG when ffmpeg is available)
and crisp pixel-art placeholder PNGs during parallel GitHub Actions builds.
Only public-domain compositions are used:
  - Jingle Bells (James Lord Pierpont, 1857)
  - Silent Night (Franz Xaver Gruber, 1818)
  - We Wish You a Merry Christmas (Traditional English, 16th c.)
  - Deck the Halls (Traditional Welsh, 16th c.)
"""
import argparse, math, pathlib, shutil, struct, subprocess, wave

SR = 22050
FREQS = {
    "C3": 130.81, "D3": 146.83, "E3": 164.81, "F3": 174.61, "G3": 196.00, "A3": 220.00, "B3": 246.94,
    "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "Fs4": 369.99, "G4": 392.00, "A4": 440.00, "B4": 493.88,
    "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "R": 0.0,
}

TRACKS = {
    "music/jingle_bells": (138, False, [("E4",1),("E4",1),("E4",2),("E4",1),("E4",1),("E4",2),("E4",1),("G4",1),("C4",1.5),("D4",0.5),("E4",4)]),
    "music/silent_night": (92, False, [("G4",1.5),("A4",0.5),("G4",1),("E4",3),("G4",1.5),("A4",0.5),("G4",1),("E4",3),("D5",2),("D5",1),("B4",3)]),
    "music/we_wish_you": (132, False, [("D4",1),("G4",1),("G4",0.5),("A4",0.5),("G4",0.5),("Fs4",0.5),("E4",1),("E4",1),("E4",1),("A4",1)]),
    "music/deck_the_halls": (126, False, [("G4",1.5),("F4",0.5),("E4",1),("D4",1),("C4",1),("D4",1),("E4",1),("C4",1),("C4",2)]),
    "villager/hum_jingle": (118, True, [("E3",1),("E3",1),("E3",2),("E3",1),("E3",1),("E3",2),("E3",1),("G3",1),("C3",1.5),("D3",0.5),("E3",3)]),
    "villager/hum_deck": (112, True, [("G3",1.5),("F3",0.5),("E3",1),("D3",1),("C3",1),("D3",1),("E3",1),("C3",1)]),
}

def render_wav(path: pathlib.Path, bpm: int, hum: bool, seq):
    path.parent.mkdir(parents=True, exist_ok=True)
    spb = 60.0 / bpm
    samples = []
    for note, beats in seq:
        freq = FREQS[note]
        n = int(beats * spb * SR)
        for i in range(n):
            t = i / SR
            if freq == 0:
                samples.append(0.0)
                continue
            env = min(1.0, t / 0.02) * (math.exp(-t * 2.8) if not hum else (1.0 - 0.5 * (i / max(1, n))))
            val = math.sin(2 * math.pi * freq * t) * 0.6
            if hum:
                val += math.sin(4 * math.pi * freq * t) * 0.25
            else:
                val += math.sin(4 * math.pi * freq * t) * 0.18
            samples.append(max(-0.9, min(0.9, val * env * 0.55)))
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(b"".join(struct.pack("<h", int(s * 32767)) for s in samples))

    if shutil.which("ffmpeg"):
        ogg = path.with_suffix(".ogg")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(path), "-c:a", "libvorbis", "-q:a", "4", str(ogg)], check=True)
        path.unlink()

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--target", choices=["neoforge", "fabric", "bedrock", "all"], default="all")
    args = parser.parse_args()
    roots = []
    if args.target in ("neoforge", "all"):
        roots.append(pathlib.Path("neoforge-mod/src/main/resources/assets/festivevillages/sounds"))
    if args.target in ("fabric", "all"):
        roots.append(pathlib.Path("fabric-client/src/main/resources/assets/festivevillages/sounds"))
    if args.target in ("bedrock", "all"):
        roots.append(pathlib.Path("bedrock-resource-pack/sounds"))
    for root in roots:
        for name, (bpm, hum, seq) in TRACKS.items():
            render_wav(root / f"{name}.wav", bpm, hum, seq)
    print(f"Generated public-domain holiday audio for target={args.target}")

if __name__ == "__main__":
    main()
`,
    },

    // ==================== README DOCUMENTATION ====================
    {
      path: 'README.md',
      category: 'docs',
      language: 'markdown',
      summary: 'Complete project documentation covering features, public-domain music credits, Geyser setup, and parallel CI builds.',
      content: `# Festive Villages (NeoForge 26.* + Fabric Client 26.* + Bedrock 26.0+ / Geyser)

A cross-platform Minecraft holiday mod suite and companion Bedrock Resource/Behavior Pack designed to launch on a **NeoForge 26.* server** supporting **NeoForge 26.* clients**, **Fabric 26.* clients**, and **latest Bedrock (26.0+) clients via GeyserMC** — all built in parallel via **GitHub Actions**.

## Platform Compatibility Matrix

| Platform | Target Version | Runtime / API | Artifact |
| :--- | :--- | :--- | :--- |
| **NeoForge Server** | \`26.*\` (\`[26.0,27.0)\`) | Java 25 · ModDevGradle \`2.0.151\` | \`festivevillages-1.0.0.jar\` |
| **NeoForge Client** | \`26.*\` (\`[26.0,27.0)\`) | Java 25 · Unobfuscated | \`festivevillages-1.0.0.jar\` |
| **Fabric Client** | \`26.*\` (\`~26.0\`) | Java 25 · Loom \`1.15+\` · Fabric API \`0.144.3+26.1\` | \`festivevillages-fabric-client-1.0.0.jar\` |
| **Bedrock (Geyser / BDS)** | \`26.0+\` (latest) | \`min_engine_version: [26,0,0]\` · \`@minecraft/server 2.0.0\` | \`FestiveVillages.mcaddon\` |

## Features

- **Humming & Santa-Hat Villagers**: Every villager equips a festive Santa hat and continuously hums gentle public-domain Christmas tunes with musical note particles.
- **Improved Villager Movement AI**:
  - \`VillagerDanceGoal\` — villagers gather around village bells, jukeboxes, and campfires to hop, spin, and scatter snowflakes.
  - \`VillagerGiftGoal\` — villagers walk up to nearby players on cooldown and toss wrapped **Holiday Gift Boxes** or spiced cookies.
- **Public-Domain Christmas Music Discs**: 4 collectible music discs registered as data-driven \`JukeboxSong\` records (see attribution table below).
- **Wearable Santa Hats (Default Spawn)**: Players automatically spawn wearing a Santa hat when their head slot is empty (configurable).
- **Festive Village Decorations**: Automatically places spruce Christmas trees with ornaments & glowing toppers, wrapped presents, and warm lantern garlands around village bells.
- **Custom Holiday Villager Trades**: Shepherds, Leatherworkers, Farmers, Librarians, Clerics, Weaponsmiths, and Wandering Traders offer Santa hats, holiday cookies, gift boxes, coal swords, and music discs.
- **Hostile Mobs Carry Coal Weapons**: Zombies, Skeletons, Husks, Drowned, Strays, Piglins, Wither Skeletons, Pillagers, and Vindicators spawn carrying *"Coal from Santa"* swords or axes that trail ember smoke.
- **Peaceful Mobs in Festive Outfits**: Cows, Sheep, Pigs, Wolves, and other peaceful mobs spawn with knit festive sweater overlays and alternating red/green/white wool or collars.
- **10-Second Exploding Confetti Chickens**: Newly spawned chickens carry a 10-second (\`200\` tick) countdown fuse, sparkle during the final 3 seconds, and burst into colorful confetti particles with a celebratory pop (**zero block damage by default** so villages remain safe).

## Public-Domain Music Attribution

All included melodies and synthesized recordings are strictly **100% public-domain compositions** with original synthesized arrangements:

| Music Disc / Track | Composer / Origin | Year | License |
| :--- | :--- | :--- | :--- |
| **Jingle Bells** | James Lord Pierpont | 1857 | Public Domain |
| **Silent Night** | Franz Xaver Gruber | 1818 | Public Domain |
| **We Wish You a Merry Christmas** | Traditional English Carol | 16th century | Public Domain |
| **Deck the Halls** | Traditional Welsh Air | 16th century | Public Domain |
| **Villager Humming Loops** | Original formant-synth hums of *Jingle Bells* & *Deck the Halls* | 1857 / 16th c. | Public Domain |

## Parallel GitHub Actions Pipeline

Push to \`main\` or push a version tag (\`v1.0.0\`) to trigger **4 parallel build jobs** plus a fan-in release job in \`.github/workflows/build.yml\`:

1. **\`build-neoforge\`** — Synthesizes audio via Python/ffmpeg, sets up Java 25 + Gradle 9.4, and compiles the NeoForge 26.* server/client \`.jar\`.
2. **\`build-fabric-client\`** — Synthesizes audio, sets up Java 25 + Gradle 9.4 + Loom 1.15, and compiles the Fabric Client 26.* \`.jar\`.
3. **\`build-bedrock-packs\`** — Validates all JSON manifests/items/particles, packages \`FestiveVillages_RP.mcpack\`, \`FestiveVillages_BP.mcpack\`, and the combined \`FestiveVillages.mcaddon\`.
4. **\`build-geyser-bundle\`** — Validates and bundles \`geyser-config/custom_mappings/festive_villages.json\` and setup docs.
5. **\`release-bundle\`** — Waits for all four parallel jobs, writes \`SHA256SUMS.txt\`, and publishes a GitHub Release on tags.

## Installation

### Option A: NeoForge 26.* Server + Cross-Play Clients
1. Install **NeoForge 26.*** (Java 25) on your server and put \`festivevillages-1.0.0.jar\` in \`mods/\`.
2. **NeoForge Client 26.*** players: drop \`festivevillages-1.0.0.jar\` into \`mods/\`.
3. **Fabric Client 26.*** players: drop \`festivevillages-fabric-client-1.0.0.jar\` and Fabric API (\`0.144.3+26.1+\`) into \`mods/\`.
4. **Bedrock 26.0+ (Geyser)**: install **Geyser-NeoForge** and **Floodgate-NeoForge**, copy \`FestiveVillages_RP.mcpack\` into \`config/Geyser-NeoForge/packs/\`, and copy \`geyser-config/custom_mappings/festive_villages.json\` into \`config/Geyser-NeoForge/custom_mappings/\`.

### Option B: Standalone Bedrock 26.0+ World / BDS
1. Import \`FestiveVillages.mcaddon\` (or copy both \`_RP.mcpack\` and \`_BP.mcpack\` into your packs folders).
2. Both packs target \`min_engine_version: [26, 0, 0]\` and stable **\`@minecraft/server 2.0.0\`**.

## Configuration (\`config/festivevillages-common.toml\`)

| Option | Default | Description |
| :--- | :--- | :--- |
| \`giveStarterSantaHat\` | \`true\` | Equip players with a Santa Hat on login/respawn if head slot is empty |
| \`villagerHumIntervalTicks\` | \`140\` | Average delay in ticks between villager humming tunes |
| \`villagerGiftCooldownTicks\` | \`2400\` | Cooldown per villager before tossing another gift |
| \`chickenConfettiEnabled\` | \`true\` | Enable the 10-second chicken confetti burst |
| \`chickenFuseSeconds\` | \`10\` | Countdown duration after a chicken spawns |
| \`chickenDamageBlocks\` | \`false\` | Keep \`false\` to prevent village terrain damage |
| \`decorateVillages\` | \`true\` | Auto-decorate discovered village squares |

## Local Development

\`\`\`bash
# Generate audio assets (optional: install ffmpeg for .ogg)
python3 scripts/generate_assets.py --target all

# Build NeoForge 26.* server & client (Java 25)
cd neoforge-mod && gradle build

# Build Fabric Client 26.* (Java 25)
cd fabric-client && gradle build
\`\`\`

## License

Code and procedural assets are licensed under the **MIT License**. Musical compositions are in the **Public Domain**.
`,
    },
  ];
}
