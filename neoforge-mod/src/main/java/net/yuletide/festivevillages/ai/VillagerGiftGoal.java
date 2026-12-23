package net.yuletide.festivevillages.ai;

import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.sounds.SoundSource;
import net.minecraft.world.entity.ai.goal.Goal;
import net.minecraft.world.entity.item.ItemEntity;
import net.minecraft.world.entity.npc.villager.Villager;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.ItemStack;
import net.yuletide.festivevillages.config.FestiveConfig;
import net.yuletide.festivevillages.registry.ModItems;
import net.yuletide.festivevillages.registry.ModSounds;

import java.util.EnumSet;

public class VillagerGiftGoal extends Goal {
    private static final String NBT_GIFT_COOLDOWN = "FestiveGiftCooldown";
    private final Villager villager;
    private Player targetPlayer;
    private int approachTicks;

    public VillagerGiftGoal(Villager villager) {
        this.villager = villager;
        this.setFlags(EnumSet.of(Flag.MOVE, Flag.LOOK));
    }

    @Override
    public boolean canUse() {
        if (villager.isSleeping() || villager.isBaby()) return false;
        long nextAllowed = villager.getPersistentData().getLongOr(NBT_GIFT_COOLDOWN, 0L);
        if (villager.level().getGameTime() < nextAllowed) return false;

        targetPlayer = villager.level().getNearestPlayer(villager, 12.0);
        return targetPlayer != null && !targetPlayer.isSpectator();
    }

    @Override
    public void start() {
        approachTicks = 120;
    }

    @Override
    public void tick() {
        if (targetPlayer == null || !targetPlayer.isAlive()) return;
        approachTicks--;
        villager.getLookControl().setLookAt(targetPlayer, 30.0f, 30.0f);
        villager.getNavigation().moveTo(targetPlayer, 0.72);

        if (villager.distanceToSqr(targetPlayer) <= 9.0 && villager.level() instanceof ServerLevel serverLevel) {
            ItemStack gift = villager.getRandom().nextFloat() < 0.7f
                    ? new ItemStack(ModItems.GIFT_BOX.get())
                    : new ItemStack(ModItems.HOLIDAY_COOKIE.get(), 2);

            ItemEntity entity = new ItemEntity(
                    serverLevel,
                    villager.getX(),
                    villager.getY() + 1.25,
                    villager.getZ(),
                    gift
            );
            var delta = targetPlayer.position().subtract(villager.position()).normalize().scale(0.24);
            entity.setDeltaMovement(delta.x, 0.28, delta.z);
            serverLevel.addFreshEntity(entity);

            serverLevel.playSound(null, villager.blockPosition(), ModSounds.GIFT_CHIME.get(),
                    SoundSource.NEUTRAL, 0.8f, 1.1f);
            serverLevel.sendParticles(ParticleTypes.HEART,
                    villager.getX(), villager.getY() + 2.0, villager.getZ(), 5, 0.35, 0.2, 0.35, 0.02);

            long cooldown = FestiveConfig.VILLAGER_GIFT_COOLDOWN_TICKS.get();
            villager.getPersistentData().putLong(NBT_GIFT_COOLDOWN, serverLevel.getGameTime() + cooldown);
            targetPlayer = null;
        }
    }

    @Override
    public boolean canContinueToUse() {
        return targetPlayer != null && approachTicks > 0 && villager.distanceToSqr(targetPlayer) <= 225.0;
    }
}
