import { RepoFile } from './types';

export function getNeoforgeFiles(): RepoFile[] {
  return [
    {
      path: 'neoforge-mod/settings.gradle',
      category: 'neoforge',
      language: 'groovy',
      summary: 'Gradle settings enabling NeoForge ModDevGradle plugin repository.',
      content: `pluginManagement {
    repositories {
        gradlePluginPortal()
        maven { url = 'https://maven.neoforged.net/releases' }
    }
}

plugins {
    id 'org.gradle.toolchains.foojay-resolver-convention' version '0.8.0'
}

rootProject.name = 'festive-villages-neoforge'
`,
    },
    {
      path: 'neoforge-mod/gradle.properties',
      category: 'neoforge',
      language: 'properties',
      summary: 'Minecraft 26.*, NeoForge 26.x, Java 25 configuration cache, and mod metadata properties.',
      content: `org.gradle.jvmargs=-Xmx2G
org.gradle.parallel=true
org.gradle.configuration-cache=true

minecraft_version=26.1
minecraft_version_range=[26.0,27.0)
neo_version=26.1.0.1-beta
neo_version_range=[26.0,)
loader_version_range=[4,)

mod_id=festivevillages
mod_name=Festive Villages
mod_license=MIT
mod_version=1.0.0
mod_group_id=net.yuletide.festivevillages
mod_authors=Festive Villages Contributors
mod_description=Holiday villages with humming and dancing Santa-hat villagers, public-domain Christmas music discs, coal weapons, festive mob outfits, village decorations, and 10-second confetti chickens.
`,
    },
    {
      path: 'neoforge-mod/build.gradle',
      category: 'neoforge',
      language: 'groovy',
      summary: 'NeoForge ModDevGradle 2.0.151 build script targeting Minecraft 26.* and Java 25 (no obfuscation).',
      content: `plugins {
    id 'java-library'
    id 'maven-publish'
    id 'net.neoforged.moddev' version '2.0.151'
}

version = mod_version
group = mod_group_id

base {
    archivesName = mod_id
}

// Minecraft 26.x requires Java 25
java.toolchain.languageVersion = JavaLanguageVersion.of(25)

neoForge {
    version = project.neo_version
    validateAccessTransformers = true

    runs {
        client {
            client()
            systemProperty 'neoforge.enabledGameTestNamespaces', project.mod_id
        }
        server {
            server()
            programArgument '--nogui'
            systemProperty 'neoforge.enabledGameTestNamespaces', project.mod_id
        }
    }

    mods {
        "\${mod_id}" {
            sourceSet(sourceSets.main)
        }
    }
}

repositories {
    mavenCentral()
}

tasks.withType(ProcessResources).configureEach {
    var replaceProperties = [
            minecraft_version      : minecraft_version,
            minecraft_version_range: minecraft_version_range,
            neo_version            : neo_version,
            neo_version_range      : neo_version_range,
            loader_version_range   : loader_version_range,
            mod_id                 : mod_id,
            mod_name               : mod_name,
            mod_license            : mod_license,
            mod_version            : mod_version,
            mod_authors            : mod_authors,
            mod_description        : mod_description
    ]
    inputs.properties replaceProperties
    filesMatching(['META-INF/neoforge.mods.toml']) {
        expand replaceProperties
    }
}

tasks.withType(JavaCompile).configureEach {
    options.encoding = 'UTF-8'
    options.release = 25
}
`,
    },
    {
      path: 'neoforge-mod/src/main/resources/META-INF/neoforge.mods.toml',
      category: 'neoforge',
      language: 'toml',
      summary: 'NeoForge mod descriptor manifest.',
      content: `modLoader="javafml"
loaderVersion="\${loader_version_range}"
license="\${mod_license}"

[[mods]]
modId="\${mod_id}"
version="\${mod_version}"
displayName="\${mod_name}"
logoFile="pack_icon.png"
authors="\${mod_authors}"
description='''\${mod_description}'''

[[dependencies.\${mod_id}]]
    modId="neoforge"
    type="required"
    versionRange="\${neo_version_range}"
    ordering="NONE"
    side="BOTH"

[[dependencies.\${mod_id}]]
    modId="minecraft"
    type="required"
    versionRange="\${minecraft_version_range}"
    ordering="NONE"
    side="BOTH"
`,
    },
    {
      path: 'neoforge-mod/src/main/resources/pack.mcmeta',
      category: 'neoforge',
      language: 'json',
      summary: 'Minecraft 26.* resource/data pack metadata.',
      content: `{
  "pack": {
    "pack_format": 64,
    "supported_formats": [48, 99],
    "description": "Festive Villages resources and holiday data (Minecraft 26.*)"
  }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/FestiveVillagesMod.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Main NeoForge mod entrypoint registering items, sounds, creative tab, config, and event buses.',
      content: `package net.yuletide.festivevillages;

import com.mojang.logging.LogUtils;
import net.minecraft.core.registries.Registries;
import net.minecraft.network.chat.Component;
import net.minecraft.world.item.CreativeModeTab;
import net.minecraft.world.item.ItemStack;
import net.neoforged.bus.api.IEventBus;
import net.neoforged.fml.ModContainer;
import net.neoforged.fml.common.Mod;
import net.neoforged.fml.config.ModConfig;
import net.neoforged.neoforge.common.NeoForge;
import net.neoforged.neoforge.registries.DeferredHolder;
import net.neoforged.neoforge.registries.DeferredRegister;
import net.yuletide.festivevillages.config.FestiveConfig;
import net.yuletide.festivevillages.event.ModEvents;
import net.yuletide.festivevillages.event.ModTrades;
import net.yuletide.festivevillages.registry.ModItems;
import net.yuletide.festivevillages.registry.ModSounds;
import org.slf4j.Logger;

@Mod(FestiveVillagesMod.MOD_ID)
public class FestiveVillagesMod {
    public static final String MOD_ID = "festivevillages";
    public static final Logger LOGGER = LogUtils.getLogger();

    public static final DeferredRegister<CreativeModeTab> CREATIVE_TABS =
            DeferredRegister.create(Registries.CREATIVE_MODE_TAB, MOD_ID);

    public static final DeferredHolder<CreativeModeTab, CreativeModeTab> FESTIVE_TAB =
            CREATIVE_TABS.register("festive_tab", () -> CreativeModeTab.builder()
                    .title(Component.translatable("itemGroup.festivevillages"))
                    .icon(() -> new ItemStack(ModItems.SANTA_HAT.get()))
                    .displayItems((params, output) -> {
                        output.accept(ModItems.SANTA_HAT.get());
                        output.accept(ModItems.GIFT_BOX.get());
                        output.accept(ModItems.HOLIDAY_COOKIE.get());
                        output.accept(ModItems.COAL_SWORD.get());
                        output.accept(ModItems.COAL_AXE.get());
                        output.accept(ModItems.DISC_JINGLE_BELLS.get());
                        output.accept(ModItems.DISC_SILENT_NIGHT.get());
                        output.accept(ModItems.DISC_WE_WISH_YOU.get());
                        output.accept(ModItems.DISC_DECK_THE_HALLS.get());
                    })
                    .build());

    public FestiveVillagesMod(IEventBus modEventBus, ModContainer modContainer) {
        ModItems.ITEMS.register(modEventBus);
        ModSounds.SOUND_EVENTS.register(modEventBus);
        CREATIVE_TABS.register(modEventBus);

        modContainer.registerConfig(ModConfig.Type.COMMON, FestiveConfig.SPEC);

        NeoForge.EVENT_BUS.register(ModEvents.class);
        NeoForge.EVENT_BUS.register(ModTrades.class);

        LOGGER.info("Festive Villages initialized — happy holidays!");
    }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/config/FestiveConfig.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Common TOML configuration for hum frequency, chicken fuse duration, block damage, and starter hat.',
      content: `package net.yuletide.festivevillages.config;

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
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/registry/ModSounds.java',
      category: 'neoforge',
      language: 'java',
      summary: 'SoundEvent registrations for public-domain Christmas discs, villager humming, gift chime, and confetti burst.',
      content: `package net.yuletide.festivevillages.registry;

import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.sounds.SoundEvent;
import net.neoforged.neoforge.registries.DeferredHolder;
import net.neoforged.neoforge.registries.DeferredRegister;
import net.yuletide.festivevillages.FestiveVillagesMod;

public final class ModSounds {
    public static final DeferredRegister<SoundEvent> SOUND_EVENTS =
            DeferredRegister.create(Registries.SOUND_EVENT, FestiveVillagesMod.MOD_ID);

    public static final DeferredHolder<SoundEvent, SoundEvent> VILLAGER_HUM_JINGLE =
            register("villager.hum_jingle");
    public static final DeferredHolder<SoundEvent, SoundEvent> VILLAGER_HUM_DECK =
            register("villager.hum_deck");
    public static final DeferredHolder<SoundEvent, SoundEvent> GIFT_CHIME =
            register("event.gift_chime");
    public static final DeferredHolder<SoundEvent, SoundEvent> CONFETTI_POP =
            register("event.confetti_pop");

    public static final DeferredHolder<SoundEvent, SoundEvent> DISC_JINGLE_BELLS =
            register("music_disc.jingle_bells");
    public static final DeferredHolder<SoundEvent, SoundEvent> DISC_SILENT_NIGHT =
            register("music_disc.silent_night");
    public static final DeferredHolder<SoundEvent, SoundEvent> DISC_WE_WISH_YOU =
            register("music_disc.we_wish_you");
    public static final DeferredHolder<SoundEvent, SoundEvent> DISC_DECK_THE_HALLS =
            register("music_disc.deck_the_halls");

    private static DeferredHolder<SoundEvent, SoundEvent> register(String name) {
        ResourceLocation id = ResourceLocation.fromNamespaceAndPath(FestiveVillagesMod.MOD_ID, name);
        return SOUND_EVENTS.register(name, () -> SoundEvent.createVariableRangeEvent(id));
    }

    private ModSounds() {}
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/registry/ModItems.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Deferred registrations for Santa Hat, Coal Sword/Axe, Gift Box, Holiday Cookie, and 4 Christmas music discs.',
      content: `package net.yuletide.festivevillages.registry;

import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceKey;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.food.FoodProperties;
import net.minecraft.world.item.AxeItem;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.JukeboxSong;
import net.minecraft.world.item.Rarity;
import net.minecraft.world.item.SwordItem;
import net.minecraft.world.item.Tiers;
import net.neoforged.neoforge.registries.DeferredItem;
import net.neoforged.neoforge.registries.DeferredRegister;
import net.yuletide.festivevillages.FestiveVillagesMod;
import net.yuletide.festivevillages.item.GiftBoxItem;
import net.yuletide.festivevillages.item.SantaHatItem;

public final class ModItems {
    public static final DeferredRegister.Items ITEMS = DeferredRegister.createItems(FestiveVillagesMod.MOD_ID);

    public static final DeferredItem<SantaHatItem> SANTA_HAT = ITEMS.register("santa_hat",
            () -> new SantaHatItem(new Item.Properties().stacksTo(1).rarity(Rarity.UNCOMMON)));

    public static final DeferredItem<GiftBoxItem> GIFT_BOX = ITEMS.register("gift_box",
            () -> new GiftBoxItem(new Item.Properties().stacksTo(16).rarity(Rarity.RARE)));

    public static final DeferredItem<Item> HOLIDAY_COOKIE = ITEMS.registerSimpleItem("holiday_cookie",
            new Item.Properties().food(new FoodProperties.Builder()
                    .nutrition(4)
                    .saturationModifier(0.6f)
                    .fast()
                    .build()));

    public static final DeferredItem<SwordItem> COAL_SWORD = ITEMS.register("coal_sword",
            () -> new SwordItem(Tiers.IRON, new Item.Properties()
                    .durability(210)
                    .attributes(SwordItem.createAttributes(Tiers.IRON, 2, -2.4f))));

    public static final DeferredItem<AxeItem> COAL_AXE = ITEMS.register("coal_axe",
            () -> new AxeItem(Tiers.IRON, new Item.Properties()
                    .durability(210)
                    .attributes(AxeItem.createAttributes(Tiers.IRON, 5.0f, -3.1f))));

    public static final DeferredItem<Item> DISC_JINGLE_BELLS = registerDisc("music_disc_jingle_bells", "jingle_bells");
    public static final DeferredItem<Item> DISC_SILENT_NIGHT = registerDisc("music_disc_silent_night", "silent_night");
    public static final DeferredItem<Item> DISC_WE_WISH_YOU = registerDisc("music_disc_we_wish_you", "we_wish_you");
    public static final DeferredItem<Item> DISC_DECK_THE_HALLS = registerDisc("music_disc_deck_the_halls", "deck_the_halls");

    private static DeferredItem<Item> registerDisc(String itemId, String songName) {
        ResourceKey<JukeboxSong> songKey = ResourceKey.create(
                Registries.JUKEBOX_SONG,
                ResourceLocation.fromNamespaceAndPath(FestiveVillagesMod.MOD_ID, songName)
        );
        return ITEMS.register(itemId, () -> new Item(new Item.Properties()
                .stacksTo(1)
                .rarity(Rarity.RARE)
                .jukeboxPlayable(songKey)));
    }

    private ModItems() {}
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/item/SantaHatItem.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Wearable head-slot Santa hat item compatible with players, villagers, and Geyser custom model data.',
      content: `package net.yuletide.festivevillages.item;

import net.minecraft.ChatFormatting;
import net.minecraft.network.chat.Component;
import net.minecraft.sounds.SoundEvents;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResultHolder;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.Equipable;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.TooltipFlag;
import net.minecraft.world.level.Level;

import java.util.List;

public class SantaHatItem extends Item implements Equipable {
    public SantaHatItem(Properties properties) {
        super(properties);
    }

    @Override
    public EquipmentSlot getEquipmentSlot() {
        return EquipmentSlot.HEAD;
    }

    @Override
    public InteractionResultHolder<ItemStack> use(Level level, Player player, InteractionHand hand) {
        return this.swapWithEquipmentSlot(this, level, player, hand);
    }

    @Override
    public void appendHoverText(ItemStack stack, TooltipContext ctx, List<Component> tooltip, TooltipFlag flag) {
        tooltip.add(Component.translatable("tooltip.festivevillages.santa_hat").withStyle(ChatFormatting.GRAY));
        playerBellSoundHint(tooltip);
    }

    private void playerBellSoundHint(List<Component> tooltip) {
        tooltip.add(Component.literal("Worn by default on spawn").withStyle(ChatFormatting.GREEN));
    }

    public static void playEquipSound(Player player) {
        player.playSound(SoundEvents.ARMOR_EQUIP_LEATHER.value(), 0.7f, 1.15f);
    }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/item/GiftBoxItem.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Interactive wrapped gift box that opens with chime and confetti particles to grant festive loot.',
      content: `package net.yuletide.festivevillages.item;

import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.sounds.SoundSource;
import net.minecraft.util.RandomSource;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResultHolder;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.level.Level;
import net.yuletide.festivevillages.registry.ModItems;
import net.yuletide.festivevillages.registry.ModSounds;

public class GiftBoxItem extends Item {
    public GiftBoxItem(Properties properties) {
        super(properties);
    }

    @Override
    public InteractionResultHolder<ItemStack> use(Level level, Player player, InteractionHand hand) {
        ItemStack stack = player.getItemInHand(hand);
        if (!level.isClientSide && level instanceof ServerLevel serverLevel) {
            ItemStack reward = pickGift(level.random);
            if (!player.getInventory().add(reward)) {
                player.drop(reward, false);
            }
            serverLevel.playSound(null, player.blockPosition(), ModSounds.GIFT_CHIME.get(),
                    SoundSource.PLAYERS, 0.9f, 1.0f + level.random.nextFloat() * 0.2f);
            serverLevel.sendParticles(ParticleTypes.HAPPY_VILLAGER,
                    player.getX(), player.getY() + 1.2, player.getZ(), 18, 0.5, 0.5, 0.5, 0.1);
            serverLevel.sendParticles(ParticleTypes.FIREWORK,
                    player.getX(), player.getY() + 1.1, player.getZ(), 12, 0.35, 0.35, 0.35, 0.12);
            if (!player.getAbilities().instabuild) {
                stack.shrink(1);
            }
        }
        return InteractionResultHolder.sidedSuccess(stack, level.isClientSide());
    }

    private static ItemStack pickGift(RandomSource random) {
        return switch (random.nextInt(9)) {
            case 0 -> new ItemStack(ModItems.DISC_JINGLE_BELLS.get());
            case 1 -> new ItemStack(ModItems.DISC_SILENT_NIGHT.get());
            case 2 -> new ItemStack(ModItems.DISC_WE_WISH_YOU.get());
            case 3 -> new ItemStack(ModItems.DISC_DECK_THE_HALLS.get());
            case 4 -> new ItemStack(ModItems.HOLIDAY_COOKIE.get(), 4 + random.nextInt(4));
            case 5 -> new ItemStack(Items.EMERALD, 2 + random.nextInt(5));
            case 6 -> new ItemStack(Items.LANTERN, 2);
            case 7 -> new ItemStack(Items.GOLD_INGOT, 1 + random.nextInt(3));
            default -> new ItemStack(ModItems.SANTA_HAT.get());
        };
    }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/ai/VillagerHumGoal.java',
      category: 'neoforge',
      language: 'java',
      summary: 'AI goal causing villagers to continuously hum public-domain Christmas melodies with note particles.',
      content: `package net.yuletide.festivevillages.ai;

import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.sounds.SoundEvent;
import net.minecraft.sounds.SoundSource;
import net.minecraft.world.entity.ai.goal.Goal;
import net.minecraft.world.entity.npc.Villager;
import net.yuletide.festivevillages.config.FestiveConfig;
import net.yuletide.festivevillages.registry.ModSounds;

public class VillagerHumGoal extends Goal {
    private final Villager villager;
    private int cooldown;

    public VillagerHumGoal(Villager villager) {
        this.villager = villager;
        this.cooldown = 20 + villager.getRandom().nextInt(80);
    }

    @Override
    public boolean canUse() {
        return villager.isAlive() && !villager.isSleeping();
    }

    @Override
    public void tick() {
        if (--cooldown > 0) return;

        int base = FestiveConfig.VILLAGER_HUM_INTERVAL_TICKS.get();
        cooldown = Math.max(60, base + villager.getRandom().nextInt(80) - 40);

        if (villager.level() instanceof ServerLevel serverLevel) {
            SoundEvent tune = villager.getRandom().nextBoolean()
                    ? ModSounds.VILLAGER_HUM_JINGLE.get()
                    : ModSounds.VILLAGER_HUM_DECK.get();
            float pitch = 0.92f + villager.getRandom().nextFloat() * 0.16f;
            serverLevel.playSound(null, villager.blockPosition(), tune,
                    SoundSource.NEUTRAL, 0.42f, pitch);
            serverLevel.sendParticles(ParticleTypes.NOTE,
                    villager.getX(), villager.getY() + villager.getBbHeight() + 0.35, villager.getZ(),
                    1, 0.25, 0.1, 0.25, 0.02);
        }
    }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/ai/VillagerDanceGoal.java',
      category: 'neoforge',
      language: 'java',
      summary: 'AI choreography goal making villagers gather near bells or music, hop rhythmically, and spin.',
      content: `package net.yuletide.festivevillages.ai;

import net.minecraft.core.BlockPos;
import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.entity.ai.goal.Goal;
import net.minecraft.world.entity.npc.Villager;
import net.minecraft.world.level.block.Blocks;

import java.util.EnumSet;

public class VillagerDanceGoal extends Goal {
    private final Villager villager;
    private int danceTicks;
    private int cooldown = 100;
    private BlockPos musicCenter;

    public VillagerDanceGoal(Villager villager) {
        this.villager = villager;
        this.setFlags(EnumSet.of(Flag.LOOK, Flag.JUMP));
    }

    @Override
    public boolean canUse() {
        if (villager.isSleeping() || villager.isTrading() || --cooldown > 0) return false;
        musicCenter = findFestiveAnchor();
        return musicCenter != null && villager.getRandom().nextInt(6) == 0;
    }

    @Override
    public boolean canContinueToUse() {
        return danceTicks > 0 && !villager.isSleeping() && !villager.isTrading();
    }

    @Override
    public void start() {
        danceTicks = 120 + villager.getRandom().nextInt(80);
        if (musicCenter != null) {
            villager.getNavigation().moveTo(
                    musicCenter.getX() + 0.5, musicCenter.getY(), musicCenter.getZ() + 0.5, 0.65);
        }
    }

    @Override
    public void tick() {
        danceTicks--;
        // Rhythmic festive spin and hop
        float spinYaw = (villager.getYRot() + 14.0f) % 360.0f;
        villager.setYRot(spinYaw);
        villager.setYHeadRot(spinYaw);

        if (villager.onGround() && danceTicks % 14 == 0) {
            villager.getJumpControl().jump();
        }
        if (villager.level() instanceof ServerLevel serverLevel && danceTicks % 18 == 0) {
            serverLevel.sendParticles(ParticleTypes.NOTE,
                    villager.getX(), villager.getY() + 2.0, villager.getZ(), 2, 0.3, 0.15, 0.3, 0.05);
            serverLevel.sendParticles(ParticleTypes.SNOWFLAKE,
                    villager.getX(), villager.getY() + 1.5, villager.getZ(), 2, 0.4, 0.25, 0.4, 0.01);
        }
    }

    @Override
    public void stop() {
        cooldown = 260 + villager.getRandom().nextInt(240);
    }

    private BlockPos findFestiveAnchor() {
        BlockPos origin = villager.blockPosition();
        for (BlockPos pos : BlockPos.betweenClosed(origin.offset(-10, -3, -10), origin.offset(10, 3, 10))) {
            var state = villager.level().getBlockState(pos);
            if (state.is(Blocks.BELL) || state.is(Blocks.JUKEBOX) || state.is(Blocks.CAMPFIRE)) {
                return pos.immutable();
            }
        }
        return null;
    }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/ai/VillagerGiftGoal.java',
      category: 'neoforge',
      language: 'java',
      summary: 'AI goal allowing villagers to walk up to nearby players and toss wrapped holiday gift boxes.',
      content: `package net.yuletide.festivevillages.ai;

import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.sounds.SoundSource;
import net.minecraft.world.entity.ai.goal.Goal;
import net.minecraft.world.entity.item.ItemEntity;
import net.minecraft.world.entity.npc.Villager;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.ItemStack;
import net.yuletide.festivevillages.config.FestiveConfig;
import net.yuletide.festivevillages.registry.ModItems;
import net.yuletide.festivevillages.registry.ModSounds;

import java.util.EnumSet;

public class VillagerGiftGoal extends Goal {
    private static final String NBT_GIFT_COOLDOWN = "FestiveGiftCooldown";
    private final Villager villager;
    private Player targetPlayer;
    private int approachTicks;

    public VillagerGiftGoal(Villager villager) {
        this.villager = villager;
        this.setFlags(EnumSet.of(Flag.MOVE, Flag.LOOK));
    }

    @Override
    public boolean canUse() {
        if (villager.isSleeping() || villager.isBaby()) return false;
        long nextAllowed = villager.getPersistentData().getLong(NBT_GIFT_COOLDOWN);
        if (villager.level().getGameTime() < nextAllowed) return false;

        targetPlayer = villager.level().getNearestPlayer(villager, 12.0);
        return targetPlayer != null && !targetPlayer.isSpectator();
    }

    @Override
    public void start() {
        approachTicks = 120;
    }

    @Override
    public void tick() {
        if (targetPlayer == null || !targetPlayer.isAlive()) return;
        approachTicks--;
        villager.getLookControl().setLookAt(targetPlayer, 30.0f, 30.0f);
        villager.getNavigation().moveTo(targetPlayer, 0.72);

        if (villager.distanceToSqr(targetPlayer) <= 9.0 && villager.level() instanceof ServerLevel serverLevel) {
            ItemStack gift = villager.getRandom().nextFloat() < 0.7f
                    ? new ItemStack(ModItems.GIFT_BOX.get())
                    : new ItemStack(ModItems.HOLIDAY_COOKIE.get(), 2);

            ItemEntity entity = new ItemEntity(
                    serverLevel,
                    villager.getX(),
                    villager.getY() + 1.25,
                    villager.getZ(),
                    gift
            );
            var delta = targetPlayer.position().subtract(villager.position()).normalize().scale(0.24);
            entity.setDeltaMovement(delta.x, 0.28, delta.z);
            serverLevel.addFreshEntity(entity);

            serverLevel.playSound(null, villager.blockPosition(), ModSounds.GIFT_CHIME.get(),
                    SoundSource.NEUTRAL, 0.8f, 1.1f);
            serverLevel.sendParticles(ParticleTypes.HEART,
                    villager.getX(), villager.getY() + 2.0, villager.getZ(), 5, 0.35, 0.2, 0.35, 0.02);

            long cooldown = FestiveConfig.VILLAGER_GIFT_COOLDOWN_TICKS.get();
            villager.getPersistentData().putLong(NBT_GIFT_COOLDOWN, serverLevel.getGameTime() + cooldown);
            targetPlayer = null;
        }
    }

    @Override
    public boolean canContinueToUse() {
        return targetPlayer != null && approachTicks > 0 && villager.distanceToSqr(targetPlayer) <= 225.0;
    }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/event/ModEvents.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Handles player starter Santa hats, villager AI/hats, hostile coal weapons, peaceful festive outfits, and 10s confetti chickens.',
      content: `package net.yuletide.festivevillages.event;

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
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/event/ModTrades.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Adds holiday-themed villager profession trades and festive Wandering Trader bundles.',
      content: `package net.yuletide.festivevillages.event;

import net.minecraft.world.entity.npc.VillagerProfession;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.item.trading.ItemCost;
import net.minecraft.world.item.trading.MerchantOffer;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.neoforge.event.village.VillagerTradesEvent;
import net.neoforged.neoforge.event.village.WandererTradesEvent;
import net.yuletide.festivevillages.registry.ModItems;

public final class ModTrades {
    @SubscribeEvent
    public static void onVillagerTrades(VillagerTradesEvent event) {
        var trades = event.getTrades();
        VillagerProfession profession = event.getType();

        // All villagers offer a Holiday Gift Box at apprentice level
        trades.get(2).add((trader, random) -> new MerchantOffer(
                new ItemCost(Items.EMERALD, 6),
                new ItemStack(ModItems.GIFT_BOX.get(), 1),
                8, 10, 0.05f
        ));

        if (profession == VillagerProfession.SHEPHERD || profession == VillagerProfession.LEATHERWORKER) {
            trades.get(1).add((trader, random) -> new MerchantOffer(
                    new ItemCost(Items.EMERALD, 3),
                    new ItemStack(ModItems.SANTA_HAT.get(), 1),
                    12, 5, 0.05f
            ));
            trades.get(1).add((trader, random) -> new MerchantOffer(
                    new ItemCost(Items.EMERALD, 1),
                    new ItemStack(Items.RED_WOOL, 4),
                    16, 2, 0.05f
            ));
        }

        if (profession == VillagerProfession.FARMER) {
            trades.get(1).add((trader, random) -> new MerchantOffer(
                    new ItemCost(Items.EMERALD, 1),
                    new ItemStack(ModItems.HOLIDAY_COOKIE.get(), 6),
                    16, 2, 0.05f
            ));
        }

        if (profession == VillagerProfession.LIBRARIAN || profession == VillagerProfession.CLERIC) {
            trades.get(3).add((trader, random) -> new MerchantOffer(
                    new ItemCost(Items.EMERALD, 10),
                    new ItemStack(switch (random.nextInt(4)) {
                        case 0 -> ModItems.DISC_JINGLE_BELLS.get();
                        case 1 -> ModItems.DISC_SILENT_NIGHT.get();
                        case 2 -> ModItems.DISC_WE_WISH_YOU.get();
                        default -> ModItems.DISC_DECK_THE_HALLS.get();
                    }),
                    4, 15, 0.05f
            ));
        }

        if (profession == VillagerProfession.WEAPONSMITH) {
            trades.get(2).add((trader, random) -> new MerchantOffer(
                    new ItemCost(Items.COAL, 12),
                    new ItemStack(ModItems.COAL_SWORD.get()),
                    6, 8, 0.05f
            ));
        }
    }

    @SubscribeEvent
    public static void onWandererTrades(WandererTradesEvent event) {
        event.getGenericTrades().add((trader, random) -> new MerchantOffer(
                new ItemCost(Items.EMERALD, 4),
                new ItemStack(ModItems.SANTA_HAT.get()),
                4, 2, 0.05f
        ));
        event.getRareTrades().add((trader, random) -> new MerchantOffer(
                new ItemCost(Items.EMERALD, 8),
                new ItemStack(ModItems.GIFT_BOX.get(), 2),
                3, 6, 0.05f
        ));
    }

    private ModTrades() {}
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/world/VillageDecorationHandler.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Decorates discovered village squares with spruce Christmas trees, lantern garlands, wreaths, snow, and presents.',
      content: `package net.yuletide.festivevillages.world;

import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.levelgen.Heightmap;

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public final class VillageDecorationHandler {
    private static final Set<Long> DECORATED_REGIONS = ConcurrentHashMap.newKeySet();

    public static void tryDecorateNear(ServerLevel level, BlockPos villagerPos) {
        long regionKey = (((long) (villagerPos.getX() >> 6)) << 32) ^ ((villagerPos.getZ() >> 6) & 0xFFFFFFFFL);
        if (!DECORATED_REGIONS.add(regionKey)) return;

        // Locate village bell within 24 blocks
        BlockPos bellPos = findBell(level, villagerPos, 24);
        BlockPos center = bellPos != null ? bellPos : villagerPos;

        // Place decorated Christmas tree 4 blocks northeast of village center
        int treeX = center.getX() + 4;
        int treeZ = center.getZ() - 4;
        int treeY = level.getHeight(Heightmap.Types.MOTION_BLOCKING_NO_LEAVES, treeX, treeZ);
        buildChristmasTree(level, new BlockPos(treeX, treeY, treeZ));

        // String warm lantern garlands along four cardinal posts
        for (Direction dir : Direction.Plane.HORIZONTAL) {
            BlockPos postBase = center.relative(dir, 5);
            int y = level.getHeight(Heightmap.Types.MOTION_BLOCKING_NO_LEAVES, postBase.getX(), postBase.getZ());
            BlockPos p = new BlockPos(postBase.getX(), y, postBase.getZ());
            if (level.getBlockState(p).isAir()) {
                level.setBlockAndUpdate(p, Blocks.SPRUCE_FENCE.defaultBlockState());
                level.setBlockAndUpdate(p.above(1), Blocks.SPRUCE_FENCE.defaultBlockState());
                level.setBlockAndUpdate(p.above(2), Blocks.RED_WOOL.defaultBlockState());
                level.setBlockAndUpdate(p.above(3), Blocks.LANTERN.defaultBlockState());
            }
        }
    }

    private static BlockPos findBell(ServerLevel level, BlockPos origin, int radius) {
        for (BlockPos pos : BlockPos.betweenClosed(
                origin.offset(-radius, -6, -radius), origin.offset(radius, 8, radius))) {
            if (level.getBlockState(pos).is(Blocks.BELL)) {
                return pos.immutable();
            }
        }
        return null;
    }

    private static void buildChristmasTree(ServerLevel level, BlockPos base) {
        // Trunk
        for (int i = 0; i < 6; i++) {
            level.setBlockAndUpdate(base.above(i), Blocks.SPRUCE_LOG.defaultBlockState());
        }
        // Conical spruce layers with alternating red/green ornaments
        for (int layer = 0; layer < 4; layer++) {
            int y = base.getY() + 2 + layer;
            int radius = Math.max(1, 3 - layer);
            for (int dx = -radius; dx <= radius; dx++) {
                for (int dz = -radius; dz <= radius; dz++) {
                    if (Math.abs(dx) + Math.abs(dz) > radius + 1) continue;
                    BlockPos leafPos = new BlockPos(base.getX() + dx, y, base.getZ() + dz);
                    if (dx == 0 && dz == 0) continue;
                    boolean ornament = Math.abs(dx) == radius && Math.abs(dz) == radius;
                    BlockState state = ornament
                            ? ((layer % 2 == 0) ? Blocks.RED_WOOL : Blocks.GOLD_BLOCK).defaultBlockState()
                            : Blocks.SPRUCE_LEAVES.defaultBlockState();
                    level.setBlockAndUpdate(leafPos, state);
                }
            }
        }
        // Star topper
        level.setBlockAndUpdate(base.above(6), Blocks.GLOWSTONE.defaultBlockState());

        // Wrapped presents around the tree base
        level.setBlockAndUpdate(base.offset(1, 0, 1), Blocks.RED_WOOL.defaultBlockState());
        level.setBlockAndUpdate(base.offset(-1, 0, 1), Blocks.GREEN_WOOL.defaultBlockState());
        level.setBlockAndUpdate(base.offset(1, 0, -1), Blocks.GOLD_BLOCK.defaultBlockState());
    }

    private VillageDecorationHandler() {}
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/client/ClientModEvents.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Registers client-side Santa hat and festive sweater render layers on players, villagers, and peaceful mobs.',
      content: `package net.yuletide.festivevillages.client;

import net.minecraft.client.renderer.entity.CowRenderer;
import net.minecraft.client.renderer.entity.PigRenderer;
import net.minecraft.client.renderer.entity.SheepRenderer;
import net.minecraft.client.renderer.entity.VillagerRenderer;
import net.minecraft.world.entity.EntityType;
import net.neoforged.api.distmarker.Dist;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.fml.common.EventBusSubscriber;
import net.neoforged.neoforge.client.event.EntityRenderersEvent;
import net.yuletide.festivevillages.FestiveVillagesMod;

@EventBusSubscriber(modid = FestiveVillagesMod.MOD_ID, bus = EventBusSubscriber.Bus.MOD, value = Dist.CLIENT)
public final class ClientModEvents {
    @SubscribeEvent
    @SuppressWarnings("unchecked")
    public static void onAddLayers(EntityRenderersEvent.AddLayers event) {
        if (event.getRenderer(EntityType.VILLAGER) instanceof VillagerRenderer villagerRenderer) {
            villagerRenderer.addLayer(new SantaHatLayer<>(villagerRenderer));
        }
        if (event.getRenderer(EntityType.COW) instanceof CowRenderer cowRenderer) {
            cowRenderer.addLayer(new FestiveOutfitLayer<>(cowRenderer, "cow"));
        }
        if (event.getRenderer(EntityType.SHEEP) instanceof SheepRenderer sheepRenderer) {
            sheepRenderer.addLayer(new FestiveOutfitLayer<>(sheepRenderer, "sheep"));
        }
        if (event.getRenderer(EntityType.PIG) instanceof PigRenderer pigRenderer) {
            pigRenderer.addLayer(new FestiveOutfitLayer<>(pigRenderer, "pig"));
        }
    }

    private ClientModEvents() {}
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/client/SantaHatLayer.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Render layer projecting the custom Santa hat texture cleanly onto villager heads.',
      content: `package net.yuletide.festivevillages.client;

import com.mojang.blaze3d.vertex.PoseStack;
import net.minecraft.client.model.EntityModel;
import net.minecraft.client.renderer.MultiBufferSource;
import net.minecraft.client.renderer.entity.RenderLayerParent;
import net.minecraft.client.renderer.entity.layers.RenderLayer;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.entity.LivingEntity;
import net.yuletide.festivevillages.FestiveVillagesMod;

public class SantaHatLayer<T extends LivingEntity, M extends EntityModel<T>> extends RenderLayer<T, M> {
    private static final ResourceLocation SANTA_COAT =
            ResourceLocation.fromNamespaceAndPath(FestiveVillagesMod.MOD_ID, "textures/entity/villager/santa_coat.png");

    public SantaHatLayer(RenderLayerParent<T, M> parent) {
        super(parent);
    }

    @Override
    public void render(PoseStack poseStack, MultiBufferSource buffer, int packedLight,
                       T entity, float limbSwing, float limbSwingAmount,
                       float partialTick, float ageInTicks, float netHeadYaw, float headPitch) {
        if (entity.isInvisible()) return;
        renderColoredCutoutModel(this.getParentModel(), SANTA_COAT, poseStack, buffer,
                packedLight, entity, 0xFFFFFFFF);
    }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/java/net/yuletide/festivevillages/client/FestiveOutfitLayer.java',
      category: 'neoforge',
      language: 'java',
      summary: 'Render layer wrapping peaceful cows, sheep, and pigs in cozy festive sweaters.',
      content: `package net.yuletide.festivevillages.client;

import com.mojang.blaze3d.vertex.PoseStack;
import net.minecraft.client.model.EntityModel;
import net.minecraft.client.renderer.MultiBufferSource;
import net.minecraft.client.renderer.entity.RenderLayerParent;
import net.minecraft.client.renderer.entity.layers.RenderLayer;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.entity.LivingEntity;
import net.yuletide.festivevillages.FestiveVillagesMod;

public class FestiveOutfitLayer<T extends LivingEntity, M extends EntityModel<T>> extends RenderLayer<T, M> {
    private final ResourceLocation sweaterTexture;

    public FestiveOutfitLayer(RenderLayerParent<T, M> parent, String mobKey) {
        super(parent);
        this.sweaterTexture = ResourceLocation.fromNamespaceAndPath(
                FestiveVillagesMod.MOD_ID, "textures/entity/" + mobKey + "/festive_sweater.png");
    }

    @Override
    public void render(PoseStack poseStack, MultiBufferSource buffer, int packedLight,
                       T entity, float limbSwing, float limbSwingAmount,
                       float partialTick, float ageInTicks, float netHeadYaw, float headPitch) {
        if (entity.isInvisible()) return;
        renderColoredCutoutModel(this.getParentModel(), sweaterTexture, poseStack, buffer,
                packedLight, entity, 0xFFFFFFFF);
    }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/resources/assets/festivevillages/sounds.json',
      category: 'neoforge',
      language: 'json',
      summary: 'Maps all public-domain Christmas music discs, villager humming tunes, and SFX.',
      content: `{
  "villager.hum_jingle": {
    "category": "neutral",
    "sounds": [{ "name": "festivevillages:villager/hum_jingle", "volume": 0.45 }]
  },
  "villager.hum_deck": {
    "category": "neutral",
    "sounds": [{ "name": "festivevillages:villager/hum_deck", "volume": 0.45 }]
  },
  "event.gift_chime": {
    "category": "neutral",
    "sounds": [{ "name": "festivevillages:event/gift_chime", "volume": 0.85 }]
  },
  "event.confetti_pop": {
    "category": "neutral",
    "sounds": [{ "name": "festivevillages:event/confetti_pop", "volume": 1.0 }]
  },
  "music_disc.jingle_bells": {
    "category": "record",
    "sounds": [{ "name": "festivevillages:music/jingle_bells", "stream": true }]
  },
  "music_disc.silent_night": {
    "category": "record",
    "sounds": [{ "name": "festivevillages:music/silent_night", "stream": true }]
  },
  "music_disc.we_wish_you": {
    "category": "record",
    "sounds": [{ "name": "festivevillages:music/we_wish_you", "stream": true }]
  },
  "music_disc.deck_the_halls": {
    "category": "record",
    "sounds": [{ "name": "festivevillages:music/deck_the_halls", "stream": true }]
  }
}
`,
    },
    {
      path: 'neoforge-mod/src/main/resources/assets/festivevillages/lang/en_us.json',
      category: 'neoforge',
      language: 'json',
      summary: 'English localization strings for all items, discs, tooltips, and creative tab.',
      content: `{
  "itemGroup.festivevillages": "Festive Villages",
  "item.festivevillages.santa_hat": "Santa Hat",
  "item.festivevillages.gift_box": "Holiday Gift Box",
  "item.festivevillages.holiday_cookie": "Spiced Holiday Cookie",
  "item.festivevillages.coal_sword": "Coal Sword (From Santa)",
  "item.festivevillages.coal_axe": "Coal Axe (From Santa)",
  "item.festivevillages.music_disc_jingle_bells": "Music Disc — Jingle Bells",
  "item.festivevillages.music_disc_silent_night": "Music Disc — Silent Night",
  "item.festivevillages.music_disc_we_wish_you": "Music Disc — We Wish You a Merry Christmas",
  "item.festivevillages.music_disc_deck_the_halls": "Music Disc — Deck the Halls",
  "jukebox_song.festivevillages.jingle_bells": "James Lord Pierpont - Jingle Bells (1857, Public Domain)",
  "jukebox_song.festivevillages.silent_night": "Franz Xaver Gruber - Silent Night (1818, Public Domain)",
  "jukebox_song.festivevillages.we_wish_you": "Traditional English - We Wish You a Merry Christmas (Public Domain)",
  "jukebox_song.festivevillages.deck_the_halls": "Traditional Welsh - Deck the Halls (Public Domain)",
  "tooltip.festivevillages.santa_hat": "Cozy crimson wool cap with white trim."
}
`,
    },
    {
      path: 'neoforge-mod/src/main/resources/data/festivevillages/jukebox_song/jingle_bells.json',
      category: 'neoforge',
      language: 'json',
      summary: 'Data-driven Minecraft 26.* jukebox song definition for Jingle Bells.',
      content: `{
  "comparator_output": 12,
  "description": { "translate": "jukebox_song.festivevillages.jingle_bells" },
  "length_in_seconds": 36.0,
  "sound_event": "festivevillages:music_disc.jingle_bells"
}
`,
    },
    {
      path: 'neoforge-mod/src/main/resources/data/festivevillages/jukebox_song/silent_night.json',
      category: 'neoforge',
      language: 'json',
      summary: 'Data-driven Minecraft 26.* jukebox song definition for Silent Night.',
      content: `{
  "comparator_output": 13,
  "description": { "translate": "jukebox_song.festivevillages.silent_night" },
  "length_in_seconds": 42.0,
  "sound_event": "festivevillages:music_disc.silent_night"
}
`,
    },
    {
      path: 'neoforge-mod/src/main/resources/data/festivevillages/jukebox_song/we_wish_you.json',
      category: 'neoforge',
      language: 'json',
      summary: 'Data-driven Minecraft 26.* jukebox song definition for We Wish You a Merry Christmas.',
      content: `{
  "comparator_output": 14,
  "description": { "translate": "jukebox_song.festivevillages.we_wish_you" },
  "length_in_seconds": 32.0,
  "sound_event": "festivevillages:music_disc.we_wish_you"
}
`,
    },
    {
      path: 'neoforge-mod/src/main/resources/data/festivevillages/jukebox_song/deck_the_halls.json',
      category: 'neoforge',
      language: 'json',
      summary: 'Data-driven Minecraft 26.* jukebox song definition for Deck the Halls.',
      content: `{
  "comparator_output": 15,
  "description": { "translate": "jukebox_song.festivevillages.deck_the_halls" },
  "length_in_seconds": 34.0,
  "sound_event": "festivevillages:music_disc.deck_the_halls"
}
`,
    },
  ];
}
