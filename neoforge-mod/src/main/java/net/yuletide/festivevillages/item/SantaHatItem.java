package net.yuletide.festivevillages.item;

import net.minecraft.ChatFormatting;
import net.minecraft.network.chat.Component;
import net.minecraft.sounds.SoundEvents;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResultHolder;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.Equipable;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.TooltipFlag;
import net.minecraft.world.level.Level;

import java.util.List;

public class SantaHatItem extends Item implements Equipable {
    public SantaHatItem(Properties properties) {
        super(properties);
    }

    @Override
    public EquipmentSlot getEquipmentSlot() {
        return EquipmentSlot.HEAD;
    }

    @Override
    public InteractionResultHolder<ItemStack> use(Level level, Player player, InteractionHand hand) {
        return this.swapWithEquipmentSlot(this, level, player, hand);
    }

    @Override
    public void appendHoverText(ItemStack stack, TooltipContext ctx, List<Component> tooltip, TooltipFlag flag) {
        tooltip.add(Component.translatable("tooltip.festivevillages.santa_hat").withStyle(ChatFormatting.GRAY));
        playerBellSoundHint(tooltip);
    }

    private void playerBellSoundHint(List<Component> tooltip) {
        tooltip.add(Component.literal("Worn by default on spawn").withStyle(ChatFormatting.GREEN));
    }

    public static void playEquipSound(Player player) {
        player.playSound(SoundEvents.ARMOR_EQUIP_LEATHER.value(), 0.7f, 1.15f);
    }
}
