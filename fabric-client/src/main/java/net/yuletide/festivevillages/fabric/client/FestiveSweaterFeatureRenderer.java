package net.yuletide.festivevillages.fabric.client;

import com.mojang.blaze3d.vertex.PoseStack;
import net.minecraft.client.model.EntityModel;
import net.minecraft.client.renderer.SubmitNodeCollector;
import net.minecraft.client.renderer.entity.RenderLayerParent;
import net.minecraft.client.renderer.entity.layers.RenderLayer;
import net.minecraft.client.renderer.entity.state.LivingEntityRenderState;
import net.minecraft.resources.Identifier;
import net.yuletide.festivevillages.fabric.FestiveVillagesFabricClient;

public class FestiveSweaterFeatureRenderer<S extends LivingEntityRenderState, M extends EntityModel<? super S>>
        extends RenderLayer<S, M> {

    private final Identifier sweaterTexture;

    public FestiveSweaterFeatureRenderer(RenderLayerParent<S, M> parent, String mobKey) {
        super(parent);
        this.sweaterTexture = Identifier.fromNamespaceAndPath(
                FestiveVillagesFabricClient.MOD_ID,
                "textures/entity/" + mobKey + "/festive_sweater.png"
        );
    }

    @Override
    public void submit(PoseStack poseStack, SubmitNodeCollector collector, int packedLight,
                       S state, float yRot, float xRot) {
        if (state.isInvisible) return;
        renderColoredCutoutModel(this.getParentModel(), sweaterTexture, poseStack, collector,
                packedLight, state, 0xFFFFFFFF, state.outlineColor);
    }
}
