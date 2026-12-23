package net.yuletide.festivevillages;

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
