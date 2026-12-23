package net.yuletide.festivevillages.fabric;

import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.rendering.v1.LivingEntityFeatureRendererRegistrationCallback;
import net.minecraft.client.renderer.entity.CowRenderer;
import net.minecraft.client.renderer.entity.PigRenderer;
import net.minecraft.client.renderer.entity.SheepRenderer;
import net.minecraft.client.renderer.entity.VillagerRenderer;
import net.minecraft.client.renderer.entity.player.PlayerRenderer;
import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.sounds.SoundEvent;
import net.minecraft.world.entity.EntityType;
import net.yuletide.festivevillages.fabric.client.FestiveSweaterFeatureRenderer;
import net.yuletide.festivevillages.fabric.client.SantaHatFeatureRenderer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class FestiveVillagesFabricClient implements ClientModInitializer {
    public static final String MOD_ID = "festivevillages";
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);

    @Override
    public void onInitializeClient() {
        registerSound("villager.hum_jingle");
        registerSound("villager.hum_deck");
        registerSound("event.gift_chime");
        registerSound("event.confetti_pop");
        registerSound("music_disc.jingle_bells");
        registerSound("music_disc.silent_night");
        registerSound("music_disc.we_wish_you");
        registerSound("music_disc.deck_the_halls");

        LivingEntityFeatureRendererRegistrationCallback.EVENT.register(
                (entityType, renderer, helper, context) -> {
                    if (entityType == EntityType.VILLAGER && renderer instanceof VillagerRenderer villagerRenderer) {
                        helper.register(new SantaHatFeatureRenderer<>(villagerRenderer));
                    } else if (renderer instanceof PlayerRenderer playerRenderer) {
                        helper.register(new SantaHatFeatureRenderer<>(playerRenderer));
                    } else if (entityType == EntityType.COW && renderer instanceof CowRenderer cowRenderer) {
                        helper.register(new FestiveSweaterFeatureRenderer<>(cowRenderer, "cow"));
                    } else if (entityType == EntityType.SHEEP && renderer instanceof SheepRenderer sheepRenderer) {
                        helper.register(new FestiveSweaterFeatureRenderer<>(sheepRenderer, "sheep"));
                    } else if (entityType == EntityType.PIG && renderer instanceof PigRenderer pigRenderer) {
                        helper.register(new FestiveSweaterFeatureRenderer<>(pigRenderer, "pig"));
                    }
                }
        );

        LOGGER.info("Festive Villages Fabric Client (MC 26.*) ready!");
    }

    private static void registerSound(String path) {
        ResourceLocation id = ResourceLocation.fromNamespaceAndPath(MOD_ID, path);
        Registry.register(BuiltInRegistries.SOUND_EVENT, id, SoundEvent.createVariableRangeEvent(id));
    }
}
