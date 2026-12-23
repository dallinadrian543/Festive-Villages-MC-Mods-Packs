package net.yuletide.festivevillages.ai;

import net.minecraft.core.BlockPos;
import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.entity.ai.goal.Goal;
import net.minecraft.world.entity.npc.villager.Villager;
import net.minecraft.world.level.block.Blocks;

import java.util.EnumSet;

public class VillagerDanceGoal extends Goal {
    private final Villager villager;
    private int danceTicks;
    private int cooldown = 100;
    private BlockPos musicCenter;

    public VillagerDanceGoal(Villager villager) {
        this.villager = villager;
        this.setFlags(EnumSet.of(Flag.LOOK, Flag.JUMP));
    }

    @Override
    public boolean canUse() {
        if (villager.isSleeping() || villager.isTrading() || --cooldown > 0) return false;
        musicCenter = findFestiveAnchor();
        return musicCenter != null && villager.getRandom().nextInt(6) == 0;
    }

    @Override
    public boolean canContinueToUse() {
        return danceTicks > 0 && !villager.isSleeping() && !villager.isTrading();
    }

    @Override
    public void start() {
        danceTicks = 120 + villager.getRandom().nextInt(80);
        if (musicCenter != null) {
            villager.getNavigation().moveTo(
                    musicCenter.getX() + 0.5, musicCenter.getY(), musicCenter.getZ() + 0.5, 0.65);
        }
    }

    @Override
    public void tick() {
        danceTicks--;
        // Rhythmic festive spin and hop
        float spinYaw = (villager.getYRot() + 14.0f) % 360.0f;
        villager.setYRot(spinYaw);
        villager.setYHeadRot(spinYaw);

        if (villager.onGround() && danceTicks % 14 == 0) {
            villager.getJumpControl().jump();
        }
        if (villager.level() instanceof ServerLevel serverLevel && danceTicks % 18 == 0) {
            serverLevel.sendParticles(ParticleTypes.NOTE,
                    villager.getX(), villager.getY() + 2.0, villager.getZ(), 2, 0.3, 0.15, 0.3, 0.05);
            serverLevel.sendParticles(ParticleTypes.SNOWFLAKE,
                    villager.getX(), villager.getY() + 1.5, villager.getZ(), 2, 0.4, 0.25, 0.4, 0.01);
        }
    }

    @Override
    public void stop() {
        cooldown = 260 + villager.getRandom().nextInt(240);
    }

    private BlockPos findFestiveAnchor() {
        BlockPos origin = villager.blockPosition();
        for (BlockPos pos : BlockPos.betweenClosed(origin.offset(-10, -3, -10), origin.offset(10, 3, 10))) {
            var state = villager.level().getBlockState(pos);
            if (state.is(Blocks.BELL) || state.is(Blocks.JUKEBOX) || state.is(Blocks.CAMPFIRE)) {
                return pos.immutable();
            }
        }
        return null;
    }
}
