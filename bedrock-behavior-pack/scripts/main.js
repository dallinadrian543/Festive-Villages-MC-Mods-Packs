import { world, system, ItemStack, EquipmentSlot } from "@minecraft/server";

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
