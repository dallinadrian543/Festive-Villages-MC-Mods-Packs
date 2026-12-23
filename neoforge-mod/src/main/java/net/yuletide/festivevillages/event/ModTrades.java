package net.yuletide.festivevillages.event;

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
