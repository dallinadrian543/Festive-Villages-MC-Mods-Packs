package net.yuletide.festivevillages.client;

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
