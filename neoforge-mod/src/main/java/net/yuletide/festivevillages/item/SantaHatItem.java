package net.yuletide.festivevillages.item;

import net.minecraft.ChatFormatting;
import net.minecraft.network.chat.Component;
import net.minecraft.sounds.SoundEvents;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.TooltipFlag;
import net.minecraft.world.item.component.TooltipDisplay;

import java.util.function.Consumer;

public class SantaHatItem extends Item {
    public SantaHatItem(Properties properties) {
        super(properties);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void appendHoverText(ItemStack stack, TooltipContext ctx, TooltipDisplay display,
                                Consumer<Component> tooltip, TooltipFlag flag) {
        tooltip.accept(Component.translatable("tooltip.festivevillages.santa_hat").withStyle(ChatFormatting.GRAY));
        tooltip.accept(Component.literal("Worn by default on spawn").withStyle(ChatFormatting.GREEN));
    }

    public static void playEquipSound(Player player) {
        player.playSound(SoundEvents.ARMOR_EQUIP_LEATHER.value(), 0.7f, 1.15f);
    }
}
