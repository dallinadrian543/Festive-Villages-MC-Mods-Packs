package net.yuletide.festivevillages.client;

import com.mojang.blaze3d.vertex.PoseStack;
import net.minecraft.client.model.EntityModel;
import net.minecraft.client.renderer.SubmitNodeCollector;
import net.minecraft.client.renderer.entity.RenderLayerParent;
import net.minecraft.client.renderer.entity.layers.RenderLayer;
import net.minecraft.client.renderer.entity.state.LivingEntityRenderState;
import net.minecraft.resources.Identifier;
import net.yuletide.festivevillages.FestiveVillagesMod;

public class SantaHatLayer<S extends LivingEntityRenderState, M extends EntityModel<? super S>> extends RenderLayer<S, M> {
    private static final Identifier SANTA_COAT =
            Identifier.fromNamespaceAndPath(FestiveVillagesMod.MOD_ID, "textures/entity/villager/santa_coat.png");

    public SantaHatLayer(RenderLayerParent<S, M> parent) {
        super(parent);
    }

    @Override
    public void submit(PoseStack poseStack, SubmitNodeCollector collector, int packedLight,
                       S state, float yRot, float xRot) {
        if (state.isInvisible) return;
        renderColoredCutoutModel(this.getParentModel(), SANTA_COAT, poseStack, collector,
                packedLight, state, 0xFFFFFFFF, state.outlineColor);
    }
}
