package net.yuletide.festivevillages.registry;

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
