package net.yuletide.festivevillages.client;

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
