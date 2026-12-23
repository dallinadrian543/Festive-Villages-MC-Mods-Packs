package net.yuletide.festivevillages.registry;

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
