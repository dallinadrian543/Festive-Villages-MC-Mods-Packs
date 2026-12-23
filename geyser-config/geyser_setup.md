# Geyser-NeoForge 26.* Deployment Guide

1. Install **NeoForge 26.*** (`26.1.0.1-beta+`, **Java 25**) on your server.
2. Copy `festivevillages-1.0.0.jar` into `server/mods/`.
3. Install **Geyser-NeoForge** and **Floodgate-NeoForge** into `server/mods/`.
4. Copy `FestiveVillages_RP.mcpack` into `server/config/Geyser-NeoForge/packs/`.
5. Copy `custom_mappings/festive_villages.json` into `server/config/Geyser-NeoForge/custom_mappings/`.
6. Restart the server.
   - **NeoForge Client 26.*** players install `festivevillages-1.0.0.jar` into `mods/`.
   - **Fabric Client 26.*** players install `festivevillages-fabric-client-1.0.0.jar` + Fabric API `0.144.3+26.1+` into `mods/`.
   - **Bedrock 26.0+ players** automatically receive the Santa Hat geometry, textures, confetti particles, and public-domain Christmas music from Geyser!

> Note: On a pure **Bedrock Dedicated Server (26.0+)** without NeoForge/Geyser, install both `FestiveVillages_RP.mcpack` and `FestiveVillages_BP.mcpack` (or import `FestiveVillages.mcaddon`), using `@minecraft/server` **2.0.0**.
