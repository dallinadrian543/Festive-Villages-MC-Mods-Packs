package net.yuletide.festivevillages.world;

import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.resources.Identifier;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.levelgen.Heightmap;

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

public final class VillageDecorationHandler {
    private static final Set<Long> DECORATED_REGIONS = ConcurrentHashMap.newKeySet();

    private static BlockState vanillaBlockState(String id) {
        Block block = BuiltInRegistries.BLOCK.getValue(Identifier.withDefaultNamespace(id));
        return block.defaultBlockState();
    }

    public static void tryDecorateNear(ServerLevel level, BlockPos villagerPos) {
        long regionKey = (((long) (villagerPos.getX() >> 6)) << 32) ^ ((villagerPos.getZ() >> 6) & 0xFFFFFFFFL);
        if (!DECORATED_REGIONS.add(regionKey)) return;

        // Locate village bell within 24 blocks
        BlockPos bellPos = findBell(level, villagerPos, 24);
        BlockPos center = bellPos != null ? bellPos : villagerPos;

        // Place decorated Christmas tree 4 blocks northeast of village center
        int treeX = center.getX() + 4;
        int treeZ = center.getZ() - 4;
        int treeY = level.getHeight(Heightmap.Types.MOTION_BLOCKING_NO_LEAVES, treeX, treeZ);
        buildChristmasTree(level, new BlockPos(treeX, treeY, treeZ));

        BlockState redWool = vanillaBlockState("red_wool");

        // String warm lantern garlands along four cardinal posts
        for (Direction dir : Direction.Plane.HORIZONTAL) {
            BlockPos postBase = center.relative(dir, 5);
            int y = level.getHeight(Heightmap.Types.MOTION_BLOCKING_NO_LEAVES, postBase.getX(), postBase.getZ());
            BlockPos p = new BlockPos(postBase.getX(), y, postBase.getZ());
            if (level.getBlockState(p).isAir()) {
                level.setBlockAndUpdate(p, Blocks.SPRUCE_FENCE.defaultBlockState());
                level.setBlockAndUpdate(p.above(1), Blocks.SPRUCE_FENCE.defaultBlockState());
                level.setBlockAndUpdate(p.above(2), redWool);
                level.setBlockAndUpdate(p.above(3), Blocks.LANTERN.defaultBlockState());
            }
        }
    }

    private static BlockPos findBell(ServerLevel level, BlockPos origin, int radius) {
        for (BlockPos pos : BlockPos.betweenClosed(
                origin.offset(-radius, -6, -radius), origin.offset(radius, 8, radius))) {
            if (level.getBlockState(pos).is(Blocks.BELL)) {
                return pos.immutable();
            }
        }
        return null;
    }

    private static void buildChristmasTree(ServerLevel level, BlockPos base) {
        BlockState redWool = vanillaBlockState("red_wool");
        BlockState greenWool = vanillaBlockState("green_wool");

        // Trunk
        for (int i = 0; i < 6; i++) {
            level.setBlockAndUpdate(base.above(i), Blocks.SPRUCE_LOG.defaultBlockState());
        }
        // Conical spruce layers with alternating red/gold ornaments
        for (int layer = 0; layer < 4; layer++) {
            int y = base.getY() + 2 + layer;
            int radius = Math.max(1, 3 - layer);
            for (int dx = -radius; dx <= radius; dx++) {
                for (int dz = -radius; dz <= radius; dz++) {
                    if (Math.abs(dx) + Math.abs(dz) > radius + 1) continue;
                    BlockPos leafPos = new BlockPos(base.getX() + dx, y, base.getZ() + dz);
                    if (dx == 0 && dz == 0) continue;
                    boolean ornament = Math.abs(dx) == radius && Math.abs(dz) == radius;
                    BlockState state = ornament
                            ? ((layer % 2 == 0) ? redWool : Blocks.GOLD_BLOCK.defaultBlockState())
                            : Blocks.SPRUCE_LEAVES.defaultBlockState();
                    level.setBlockAndUpdate(leafPos, state);
                }
            }
        }
        // Star topper
        level.setBlockAndUpdate(base.above(6), Blocks.GLOWSTONE.defaultBlockState());

        // Wrapped presents around the tree base
        level.setBlockAndUpdate(base.offset(1, 0, 1), redWool);
        level.setBlockAndUpdate(base.offset(-1, 0, 1), greenWool);
        level.setBlockAndUpdate(base.offset(1, 0, -1), Blocks.GOLD_BLOCK.defaultBlockState());
    }

    private VillageDecorationHandler() {}
}
