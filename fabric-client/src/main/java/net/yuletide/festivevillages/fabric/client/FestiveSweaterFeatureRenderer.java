package net.yuletide.festivevillages.fabric.client;

import com.mojang.blaze3d.vertex.PoseStack;
import net.minecraft.client.model.EntityModel;
import net.minecraft.client.renderer.MultiBufferSource;
import net.minecraft.client.renderer.entity.RenderLayerParent;
import net.minecraft.client.renderer.entity.layers.RenderLayer;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.entity.LivingEntity;
import net.yuletide.festivevillages.fabric.FestiveVillagesFabricClient;

public class FestiveSweaterFeatureRenderer<T extends LivingEntity, M extends EntityModel<T>>
        extends RenderLayer<T, M> {

    private final ResourceLocation sweaterTexture;

    public FestiveSweaterFeatureRenderer(RenderLayerParent<T, M> parent, String mobKey) {
        super(parent);
        this.sweaterTexture = ResourceLocation.fromNamespaceAndPath(
                FestiveVillagesFabricClient.MOD_ID,
                "textures/entity/" + mobKey + "/festive_sweater.png"
        );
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
