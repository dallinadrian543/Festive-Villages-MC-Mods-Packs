package net.yuletide.festivevillages.event;

import net.minecraft.ChatFormatting;
import net.minecraft.core.component.DataComponents;
import net.minecraft.core.particles.DustParticleOptions;
import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.network.chat.Component;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.sounds.SoundSource;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.animal.Animal;
import net.minecraft.world.entity.animal.Chicken;
import net.minecraft.world.entity.animal.Sheep;
import net.minecraft.world.entity.animal.Wolf;
import net.minecraft.world.entity.monster.Monster;
import net.minecraft.world.entity.monster.Pillager;
import net.minecraft.world.entity.monster.Vindicator;
import net.minecraft.world.entity.npc.Villager;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.DyeColor;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.Level;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.neoforge.event.entity.EntityJoinLevelEvent;
import net.neoforged.neoforge.event.entity.player.PlayerEvent;
import net.neoforged.neoforge.event.tick.EntityTickEvent;
import net.yuletide.festivevillages.ai.VillagerDanceGoal;
import net.yuletide.festivevillages.ai.VillagerGiftGoal;
import net.yuletide.festivevillages.ai.VillagerHumGoal;
import net.yuletide.festivevillages.config.FestiveConfig;
import net.yuletide.festivevillages.registry.ModItems;
import net.yuletide.festivevillages.registry.ModSounds;
import net.yuletide.festivevillages.world.VillageDecorationHandler;
import org.joml.Vector3f;

import java.util.List;

public final class ModEvents {
    private static final String NBT_INIT = "FestiveVillagesInit";
    private static final String NBT_CHICKEN_FUSE = "FestiveChickenFuse";
    private static final String NBT_PLAYER_HAT_GIVEN = "FestiveStarterHatGiven";

    private static final List<Vector3f> CONFETTI_COLORS = List.of(
            new Vector3f(0.86f, 0.15f, 0.15f), // crimson
            new Vector3f(0.09f, 0.64f, 0.29f), // evergreen
            new Vector3f(0.98f, 0.80f, 0.08f), // gold
            new Vector3f(0.22f, 0.74f, 0.97f), // frost blue
            new Vector3f(1.00f, 1.00f, 1.00f)  // snow white
    );

    @SubscribeEvent
    public static void onPlayerLoggedIn(PlayerEvent.PlayerLoggedInEvent event) {
        giveDefaultSantaHat(event.getEntity());
    }

    @SubscribeEvent
    public static void onPlayerRespawn(PlayerEvent.PlayerRespawnEvent event) {
        if (!event.isEndConquered()) {
            equipSantaHatIfEmpty(event.getEntity());
        }
    }

    private static void giveDefaultSantaHat(Player player) {
        if (!FestiveConfig.GIVE_STARTER_SANTA_HAT.get()) return;
        if (!player.getPersistentData().getBoolean(NBT_PLAYER_HAT_GIVEN)) {
            equipSantaHatIfEmpty(player);
            player.getPersistentData().putBoolean(NBT_PLAYER_HAT_GIVEN, true);
        }
    }

    private static void equipSantaHatIfEmpty(Player player) {
        if (player.getItemBySlot(EquipmentSlot.HEAD).isEmpty()) {
            player.setItemSlot(EquipmentSlot.HEAD, new ItemStack(ModItems.SANTA_HAT.get()));
        }
    }

    @SubscribeEvent
    public static void onEntityJoin(EntityJoinLevelEvent event) {
        if (event.getLevel().isClientSide()) return;
        var entity = event.getEntity();

        // 1. Villagers: Santa Hat + continuous humming + dancing + gift-giving AI + decorate nearby village bell
        if (entity instanceof Villager villager) {
            if (!villager.getPersistentData().getBoolean(NBT_INIT)) {
                villager.getPersistentData().putBoolean(NBT_INIT, true);
                villager.setItemSlot(EquipmentSlot.HEAD, new ItemStack(ModItems.SANTA_HAT.get()));
                villager.setDropChance(EquipmentSlot.HEAD, 0.0f);
                if (FestiveConfig.DECORATE_VILLAGES.get() && event.getLevel() instanceof ServerLevel serverLevel) {
                    VillageDecorationHandler.tryDecorateNear(serverLevel, villager.blockPosition());
                }
            }
            villager.goalSelector.addGoal(3, new VillagerGiftGoal(villager));
            villager.goalSelector.addGoal(4, new VillagerDanceGoal(villager));
            villager.goalSelector.addGoal(5, new VillagerHumGoal(villager));
            return;
        }

        // 2. Hostile mobs: equip Coal ("From Santa") weapons
        if ((entity instanceof Monster || entity instanceof Pillager)
                && !entity.getPersistentData().getBoolean(NBT_INIT)) {
            entity.getPersistentData().putBoolean(NBT_INIT, true);
            if (entity instanceof net.minecraft.world.entity.Mob mob) {
                ItemStack coalWeapon = mob instanceof Vindicator
                        ? new ItemStack(ModItems.COAL_AXE.get())
                        : new ItemStack(ModItems.COAL_SWORD.get());
                coalWeapon.set(DataComponents.CUSTOM_NAME,
                        Component.literal("Coal from Santa").withStyle(ChatFormatting.DARK_GRAY, ChatFormatting.ITALIC));
                mob.setItemSlot(EquipmentSlot.MAINHAND, coalWeapon);
                mob.setDropChance(EquipmentSlot.MAINHAND, 0.08f);
            }
            return;
        }

        // 3. Chickens: start 10-second confetti countdown fuse when spawned
        if (entity instanceof Chicken chicken && FestiveConfig.CHICKEN_CONFETTI_ENABLED.get()) {
            if (!chicken.getPersistentData().contains(NBT_CHICKEN_FUSE)) {
                int fuseTicks = FestiveConfig.CHICKEN_FUSE_SECONDS.get() * 20;
                chicken.getPersistentData().putInt(NBT_CHICKEN_FUSE, fuseTicks);
            }
        }

        // 4. Peaceful mobs: festive outfit metadata + dyed wool/collar variations
        if (entity instanceof Animal animal && !animal.getPersistentData().getBoolean(NBT_INIT)) {
            animal.getPersistentData().putBoolean(NBT_INIT, true);
            int outfitIdx = Math.abs(animal.getUUID().hashCode()) % 3;
            animal.getPersistentData().putInt("FestiveOutfitVariant", outfitIdx);
            if (animal instanceof Sheep sheep) {
                sheep.setColor(switch (outfitIdx) {
                    case 0 -> DyeColor.RED;
                    case 1 -> DyeColor.GREEN;
                    default -> DyeColor.WHITE;
                });
            }
            if (animal instanceof Wolf wolf) {
                wolf.setCollarColor(outfitIdx == 0 ? DyeColor.RED : DyeColor.LIME);
            }
        }
    }

    @SubscribeEvent
    public static void onEntityTickPost(EntityTickEvent.Post event) {
        if (!(event.getEntity().level() instanceof ServerLevel serverLevel)) return;

        // Subtle ember smoke trail on mobs carrying Santa's Coal weapons
        if (event.getEntity() instanceof Monster monster && monster.tickCount % 16 == 0) {
            ItemStack main = monster.getMainHandItem();
            if (main.is(ModItems.COAL_SWORD.get()) || main.is(ModItems.COAL_AXE.get())) {
                serverLevel.sendParticles(ParticleTypes.SMOKE,
                        monster.getX(), monster.getY() + 1.1, monster.getZ(),
                        1, 0.2, 0.2, 0.2, 0.01);
            }
        }

        // 10-second exploding confetti chickens
        if (event.getEntity() instanceof Chicken chicken && FestiveConfig.CHICKEN_CONFETTI_ENABLED.get()) {
            if (!chicken.getPersistentData().contains(NBT_CHICKEN_FUSE)) return;
            int fuse = chicken.getPersistentData().getInt(NBT_CHICKEN_FUSE) - 1;
            chicken.getPersistentData().putInt(NBT_CHICKEN_FUSE, fuse);

            // Warning sparkles during final 3 seconds
            if (fuse <= 60 && fuse > 0 && fuse % 8 == 0) {
                Vector3f color = CONFETTI_COLORS.get(chicken.getRandom().nextInt(CONFETTI_COLORS.size()));
                serverLevel.sendParticles(new DustParticleOptions(color, 1.1f),
                        chicken.getX(), chicken.getY() + 0.65, chicken.getZ(),
                        4, 0.22, 0.22, 0.22, 0.02);
            }

            if (fuse <= 0) {
                triggerConfettiBurst(serverLevel, chicken);
            }
        }
    }

    private static void triggerConfettiBurst(ServerLevel level, Chicken chicken) {
        double x = chicken.getX();
        double y = chicken.getY() + 0.4;
        double z = chicken.getZ();

        boolean breakBlocks = FestiveConfig.CHICKEN_DAMAGE_BLOCKS.get();
        level.explode(chicken, x, y, z, breakBlocks ? 1.8f : 0.0f,
                breakBlocks ? Level.ExplosionInteraction.MOB : Level.ExplosionInteraction.NONE);

        level.playSound(null, chicken.blockPosition(), ModSounds.CONFETTI_POP.get(),
                SoundSource.NEUTRAL, 1.1f, 0.95f + chicken.getRandom().nextFloat() * 0.2f);

        // Multi-colored festive confetti shower
        for (Vector3f color : CONFETTI_COLORS) {
            level.sendParticles(new DustParticleOptions(color, 1.6f),
                    x, y + 0.3, z, 24, 0.9, 0.8, 0.9, 0.16);
        }
        level.sendParticles(ParticleTypes.FIREWORK, x, y + 0.3, z, 28, 0.5, 0.5, 0.5, 0.22);
        level.sendParticles(ParticleTypes.POOF, x, y + 0.2, z, 10, 0.35, 0.35, 0.35, 0.08);

        chicken.discard();
    }

    private ModEvents() {}
}
