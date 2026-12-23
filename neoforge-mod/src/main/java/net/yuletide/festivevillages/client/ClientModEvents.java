package net.yuletide.festivevillages.client;

import net.minecraft.client.renderer.entity.CowRenderer;
import net.minecraft.client.renderer.entity.EntityRenderer;
import net.minecraft.client.renderer.entity.PigRenderer;
import net.minecraft.client.renderer.entity.SheepRenderer;
import net.minecraft.client.renderer.entity.VillagerRenderer;
import net.minecraft.world.entity.EntityType;
import net.minecraft.world.entity.player.PlayerModelType;
import net.neoforged.api.distmarker.Dist;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.fml.common.EventBusSubscriber;
import net.neoforged.neoforge.client.event.EntityRenderersEvent;
import net.yuletide.festivevillages.FestiveVillagesMod;

@EventBusSubscriber(modid = FestiveVillagesMod.MOD_ID, value = Dist.CLIENT)
public final class ClientModEvents {
    @SubscribeEvent
    @SuppressWarnings({"unchecked", "rawtypes"})
    public static void onAddLayers(EntityRenderersEvent.AddLayers event) {
        for (EntityType<?> type : event.getEntityTypes()) {
            EntityRenderer<?, ?> renderer = event.getRenderer((EntityType) type);
            if (renderer instanceof VillagerRenderer villagerRenderer) {
                villagerRenderer.addLayer(new SantaHatLayer<>(villagerRenderer));
            } else if (renderer instanceof CowRenderer cowRenderer) {
                cowRenderer.addLayer(new FestiveOutfitLayer<>(cowRenderer, "cow"));
            } else if (renderer instanceof SheepRenderer sheepRenderer) {
                sheepRenderer.addLayer(new FestiveOutfitLayer<>(sheepRenderer, "sheep"));
            } else if (renderer instanceof PigRenderer pigRenderer) {
                pigRenderer.addLayer(new FestiveOutfitLayer<>(pigRenderer, "pig"));
            }
        }
        for (PlayerModelType skin : event.getSkins()) {
            var playerRenderer = event.getPlayerRenderer(skin);
            if (playerRenderer != null) {
                playerRenderer.addLayer(new SantaHatLayer<>(playerRenderer));
            }
        }
    }

    private ClientModEvents() {}
}
