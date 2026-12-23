package net.yuletide.festivevillages.registry;

import net.minecraft.core.registries.Registries;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.food.FoodProperties;
import net.minecraft.world.item.AxeItem;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.JukeboxSong;
import net.minecraft.world.item.Rarity;
import net.minecraft.world.item.ToolMaterial;
import net.minecraft.world.item.component.Consumables;
import net.neoforged.neoforge.registries.DeferredItem;
import net.neoforged.neoforge.registries.DeferredRegister;
import net.yuletide.festivevillages.FestiveVillagesMod;
import net.yuletide.festivevillages.item.GiftBoxItem;
import net.yuletide.festivevillages.item.SantaHatItem;

public final class ModItems {
    public static final DeferredRegister.Items ITEMS = DeferredRegister.createItems(FestiveVillagesMod.MOD_ID);

    public static final DeferredItem<SantaHatItem> SANTA_HAT = ITEMS.registerItem("santa_hat",
            props -> new SantaHatItem(props
                    .stacksTo(1)
                    .rarity(Rarity.UNCOMMON)
                    .equippable(EquipmentSlot.HEAD)));

    public static final DeferredItem<GiftBoxItem> GIFT_BOX = ITEMS.registerItem("gift_box",
            props -> new GiftBoxItem(props
                    .stacksTo(16)
                    .rarity(Rarity.RARE)));

    public static final DeferredItem<Item> HOLIDAY_COOKIE = ITEMS.registerItem("holiday_cookie",
            props -> new Item(props.food(
                    new FoodProperties.Builder()
                            .nutrition(4)
                            .saturationModifier(0.6f)
                            .build(),
                    Consumables.defaultFood().consumeSeconds(0.8f).build()
            )));

    public static final DeferredItem<Item> COAL_SWORD = ITEMS.registerItem("coal_sword",
            props -> new Item(props
                    .sword(ToolMaterial.IRON, 2.0f, -2.4f)
                    .durability(210)));

    public static final DeferredItem<AxeItem> COAL_AXE = ITEMS.registerItem("coal_axe",
            props -> new AxeItem(ToolMaterial.IRON, 5.0f, -3.1f, props.durability(210)));

    public static final DeferredItem<Item> DISC_JINGLE_BELLS = registerDisc("music_disc_jingle_bells", "jingle_bells");
    public static final DeferredItem<Item> DISC_SILENT_NIGHT = registerDisc("music_disc_silent_night", "silent_night");
    public static final DeferredItem<Item> DISC_WE_WISH_YOU = registerDisc("music_disc_we_wish_you", "we_wish_you");
    public static final DeferredItem<Item> DISC_DECK_THE_HALLS = registerDisc("music_disc_deck_the_halls", "deck_the_halls");

    private static DeferredItem<Item> registerDisc(String itemId, String songName) {
        ResourceKey<JukeboxSong> songKey = ResourceKey.create(
                Registries.JUKEBOX_SONG,
                Identifier.fromNamespaceAndPath(FestiveVillagesMod.MOD_ID, songName)
        );
        return ITEMS.registerItem(itemId, props -> new Item(props
                .stacksTo(1)
                .rarity(Rarity.RARE)
                .jukeboxPlayable(songKey)));
    }

    private ModItems() {}
}
