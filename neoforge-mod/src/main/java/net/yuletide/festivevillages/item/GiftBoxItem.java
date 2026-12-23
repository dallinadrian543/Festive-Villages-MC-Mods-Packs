package net.yuletide.festivevillages.item;

import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.sounds.SoundSource;
import net.minecraft.util.RandomSource;
import net.minecraft.world.InteractionHand;
import net.minecraft.world.InteractionResult;
import net.minecraft.world.entity.item.ItemEntity;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;
import net.minecraft.world.level.Level;
import net.yuletide.festivevillages.registry.ModItems;
import net.yuletide.festivevillages.registry.ModSounds;

public class GiftBoxItem extends Item {
    public GiftBoxItem(Properties properties) {
        super(properties);
    }

    @Override
    public InteractionResult use(Level level, Player player, InteractionHand hand) {
        ItemStack stack = player.getItemInHand(hand);
        if (!level.isClientSide() && level instanceof ServerLevel serverLevel) {
            RandomSource random = level.getRandom();
            ItemStack reward = pickGift(random);
            if (!player.getInventory().add(reward)) {
                ItemEntity dropped = new ItemEntity(
                        serverLevel,
                        player.getX(),
                        player.getY() + 0.5,
                        player.getZ(),
                        reward
                );
                dropped.setNoPickUpDelay();
                serverLevel.addFreshEntity(dropped);
            }
            serverLevel.playSound(null, player.blockPosition(), ModSounds.GIFT_CHIME.get(),
                    SoundSource.PLAYERS, 0.9f, 1.0f + random.nextFloat() * 0.2f);
            serverLevel.sendParticles(ParticleTypes.HAPPY_VILLAGER,
                    player.getX(), player.getY() + 1.2, player.getZ(), 18, 0.5, 0.5, 0.5, 0.1);
            serverLevel.sendParticles(ParticleTypes.FIREWORK,
                    player.getX(), player.getY() + 1.1, player.getZ(), 12, 0.35, 0.35, 0.35, 0.12);
            if (!player.getAbilities().instabuild) {
                stack.shrink(1);
            }
        }
        return InteractionResult.SUCCESS;
    }

    private static ItemStack pickGift(RandomSource random) {
        return switch (random.nextInt(9)) {
            case 0 -> new ItemStack(ModItems.DISC_JINGLE_BELLS.get());
            case 1 -> new ItemStack(ModItems.DISC_SILENT_NIGHT.get());
            case 2 -> new ItemStack(ModItems.DISC_WE_WISH_YOU.get());
            case 3 -> new ItemStack(ModItems.DISC_DECK_THE_HALLS.get());
            case 4 -> new ItemStack(ModItems.HOLIDAY_COOKIE.get(), 4 + random.nextInt(4));
            case 5 -> new ItemStack(Items.EMERALD, 2 + random.nextInt(5));
            case 6 -> new ItemStack(Items.LANTERN, 2);
            case 7 -> new ItemStack(Items.GOLD_INGOT, 1 + random.nextInt(3));
            default -> new ItemStack(ModItems.SANTA_HAT.get());
        };
    }
}
