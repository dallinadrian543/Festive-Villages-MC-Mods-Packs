package net.yuletide.festivevillages.config;

import net.neoforged.neoforge.common.ModConfigSpec;

public final class FestiveConfig {
    private static final ModConfigSpec.Builder BUILDER = new ModConfigSpec.Builder();

    public static final ModConfigSpec.BooleanValue GIVE_STARTER_SANTA_HAT = BUILDER
            .comment("Equip players with a Santa Hat on login and respawn when their head slot is empty.")
            .define("giveStarterSantaHat", true);

    public static final ModConfigSpec.IntValue VILLAGER_HUM_INTERVAL_TICKS = BUILDER
            .comment("Average delay in ticks between villager Christmas hum tunes (20 ticks = 1 second).")
            .defineInRange("villagerHumIntervalTicks", 140, 40, 1200);

    public static final ModConfigSpec.IntValue VILLAGER_GIFT_COOLDOWN_TICKS = BUILDER
            .comment("Cooldown in ticks before the same villager can gift a player again.")
            .defineInRange("villagerGiftCooldownTicks", 2400, 200, 24000);

    public static final ModConfigSpec.BooleanValue CHICKEN_CONFETTI_ENABLED = BUILDER
            .comment("Make newly spawned chickens burst into confetti after the fuse timer.")
            .define("chickenConfettiEnabled", true);

    public static final ModConfigSpec.IntValue CHICKEN_FUSE_SECONDS = BUILDER
            .comment("Seconds after spawning before a chicken bursts into confetti particles.")
            .defineInRange("chickenFuseSeconds", 10, 3, 60);

    public static final ModConfigSpec.BooleanValue CHICKEN_DAMAGE_BLOCKS = BUILDER
            .comment("If false (default), confetti explosions never destroy village structures.")
            .define("chickenDamageBlocks", false);

    public static final ModConfigSpec.BooleanValue DECORATE_VILLAGES = BUILDER
            .comment("Automatically place spruce trees, lantern garlands, presents, and wreaths in villages.")
            .define("decorateVillages", true);

    public static final ModConfigSpec SPEC = BUILDER.build();

    private FestiveConfig() {}
}
