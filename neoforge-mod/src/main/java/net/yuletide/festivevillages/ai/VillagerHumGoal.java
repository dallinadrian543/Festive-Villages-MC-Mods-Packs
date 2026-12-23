package net.yuletide.festivevillages.ai;

import net.minecraft.core.particles.ParticleTypes;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.sounds.SoundEvent;
import net.minecraft.sounds.SoundSource;
import net.minecraft.world.entity.ai.goal.Goal;
import net.minecraft.world.entity.npc.villager.Villager;
import net.yuletide.festivevillages.config.FestiveConfig;
import net.yuletide.festivevillages.registry.ModSounds;

public class VillagerHumGoal extends Goal {
    private final Villager villager;
    private int cooldown;

    public VillagerHumGoal(Villager villager) {
        this.villager = villager;
        this.cooldown = 20 + villager.getRandom().nextInt(80);
    }

    @Override
    public boolean canUse() {
        return villager.isAlive() && !villager.isSleeping();
    }

    @Override
    public void tick() {
        if (--cooldown > 0) return;

        int base = FestiveConfig.VILLAGER_HUM_INTERVAL_TICKS.get();
        cooldown = Math.max(60, base + villager.getRandom().nextInt(80) - 40);

        if (villager.level() instanceof ServerLevel serverLevel) {
            SoundEvent tune = villager.getRandom().nextBoolean()
                    ? ModSounds.VILLAGER_HUM_JINGLE.get()
                    : ModSounds.VILLAGER_HUM_DECK.get();
            float pitch = 0.92f + villager.getRandom().nextFloat() * 0.16f;
            serverLevel.playSound(null, villager.blockPosition(), tune,
                    SoundSource.NEUTRAL, 0.42f, pitch);
            serverLevel.sendParticles(ParticleTypes.NOTE,
                    villager.getX(), villager.getY() + villager.getBbHeight() + 0.35, villager.getZ(),
                    1, 0.25, 0.1, 0.25, 0.02);
        }
    }
}
