# Festive Villages (NeoForge 26.* + Fabric Client 26.* + Bedrock 26.0+ / Geyser)

A cross-platform Minecraft holiday mod suite and companion Bedrock Resource/Behavior Pack designed to launch on a **NeoForge 26.* server** supporting **NeoForge 26.* clients**, **Fabric 26.* clients**, and **latest Bedrock (26.0+) clients via GeyserMC** — all built in parallel via **GitHub Actions**.

## Platform Compatibility Matrix

| Platform | Target Version | Runtime / API | Artifact |
| :--- | :--- | :--- | :--- |
| **NeoForge Server** | `26.*` (`26.1.2.130`) | Java 25 · ModDevGradle `2.0.151` | `festivevillages-1.0.0.jar` |
| **NeoForge Client** | `26.*` (`26.1.2.130`) | Java 25 · Unobfuscated | `festivevillages-1.0.0.jar` |
| **Fabric Client** | `26.*` (`>=26.0 <27.0`) | Java 25 · Loom `1.20.2` · Fabric API `0.155.5+26.1.2` | `festivevillages-fabric-client-1.0.0.jar` |
| **Bedrock (Geyser / BDS)** | `26.0+` (latest) | `min_engine_version: [26,0,0]` · `@minecraft/server 2.0.0` | `FestiveVillages.mcaddon` |

## Features

- **Humming & Santa-Hat Villagers**: Every villager equips a festive Santa hat and continuously hums gentle public-domain Christmas tunes with musical note particles.
- **Improved Villager Movement AI**:
  - `VillagerDanceGoal` — villagers gather around village bells, jukeboxes, and campfires to hop, spin, and scatter snowflakes.
  - `VillagerGiftGoal` — villagers walk up to nearby players on cooldown and toss wrapped **Holiday Gift Boxes** or spiced cookies.
- **Public-Domain Christmas Music Discs**: 4 collectible music discs registered as data-driven `JukeboxSong` records (see attribution table below).
- **Wearable Santa Hats (Default Spawn)**: Players automatically spawn wearing a Santa hat when their head slot is empty (configurable).
- **Festive Village Decorations**: Automatically places spruce Christmas trees with ornaments & glowing toppers, wrapped presents, and warm lantern garlands around village bells.
- **Custom Holiday Villager Trades**: Data-driven trades for Shepherds, Leatherworkers, Farmers, Librarians, Clerics, Weaponsmiths, Wandering Traders, and all apprentice villagers offering Santa hats, holiday cookies, gift boxes, coal swords, and music discs.
- **Hostile Mobs Carry Coal Weapons**: Zombies, Skeletons, Husks, Drowned, Strays, Piglins, Wither Skeletons, Pillagers, and Vindicators spawn carrying *"Coal from Santa"* swords or axes that trail ember smoke.
- **Peaceful Mobs in Festive Outfits**: Cows, Sheep, Pigs, Wolves, and other peaceful mobs spawn with knit festive sweater overlays and alternating red/green/white wool.
- **10-Second Exploding Confetti Chickens**: Newly spawned chickens carry a 10-second (`200` tick) countdown fuse, sparkle during the final 3 seconds, and burst into colorful confetti particles with a celebratory pop (**zero block damage by default** so villages remain safe).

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

Push to `main` or push a version tag (`v1.0.0`) to trigger **4 parallel build jobs** plus a fan-in release job in `.github/workflows/build.yml` (with GitHub Actions/Gradle caching disabled):

1. **`build-neoforge`** — Synthesizes `.ogg` audio and entity overlay PNGs via Python/ffmpeg, sets up Java 25 + Gradle 9.4, and compiles the NeoForge 26.* server/client `.jar`.
2. **`build-fabric-client`** — Synthesizes `.ogg` audio and entity overlay PNGs, sets up Java 25 + Gradle 9.9 + Loom 1.20.2, and compiles the Fabric Client 26.* `.jar`.
3. **`build-bedrock-packs`** — Generates `.ogg` audio, validates all JSON manifests/items/particles, packages `FestiveVillages_RP.mcpack`, `FestiveVillages_BP.mcpack`, and the combined `FestiveVillages.mcaddon`.
4. **`build-geyser-bundle`** — Validates and bundles `geyser-config/custom_mappings/festive_villages.json` and setup docs.
5. **`release-bundle`** — Waits for all four parallel jobs, writes `SHA256SUMS.txt`, and publishes a GitHub Release on tags.

## Installation

### Option A: NeoForge 26.* Server + Cross-Play Clients
1. Install **NeoForge 26.*** (`26.1.2.130`, Java 25) on your server and put `festivevillages-1.0.0.jar` in `mods/`.
2. **NeoForge Client 26.*** players: drop `festivevillages-1.0.0.jar` into `mods/`.
3. **Fabric Client 26.*** players: drop `festivevillages-fabric-client-1.0.0.jar` and Fabric API (`0.155.5+26.1.2+`) into `mods/`.
4. **Bedrock 26.0+ (Geyser)**: install **Geyser-NeoForge** and **Floodgate-NeoForge**, copy `FestiveVillages_RP.mcpack` into `config/Geyser-NeoForge/packs/`, and copy `geyser-config/custom_mappings/festive_villages.json` into `config/Geyser-NeoForge/custom_mappings/`.

### Option B: Standalone Bedrock 26.0+ World / BDS
1. Import `FestiveVillages.mcaddon` (or copy both `_RP.mcpack` and `_BP.mcpack` into your packs folders).
2. Both packs target `min_engine_version: [26, 0, 0]` and stable **`@minecraft/server 2.0.0`**.

## Configuration (`config/festivevillages-common.toml`)

| Option | Default | Description |
| :--- | :--- | :--- |
| `giveStarterSantaHat` | `true` | Equip players with a Santa Hat on login/respawn if head slot is empty |
| `villagerHumIntervalTicks` | `140` | Average delay in ticks between villager humming tunes |
| `villagerGiftCooldownTicks` | `2400` | Cooldown per villager before tossing another gift |
| `chickenConfettiEnabled` | `true` | Enable the 10-second chicken confetti burst |
| `chickenFuseSeconds` | `10` | Countdown duration after a chicken spawns |
| `chickenDamageBlocks` | `false` | Keep `false` to prevent village terrain damage |
| `decorateVillages` | `true` | Auto-decorate discovered village squares |

## Local Development

```bash
# Generate audio assets (optional: install ffmpeg for .ogg)
python3 scripts/generate_assets.py --target all

# Build NeoForge 26.* server & client (Java 25)
cd neoforge-mod && gradle build

# Build Fabric Client 26.* (Java 25)
cd fabric-client && gradle build
```

## License

Code and procedural assets are licensed under the **MIT License**. Musical compositions are in the **Public Domain**.
