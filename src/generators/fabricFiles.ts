import { RepoFile } from './types';

export function getFabricFiles(): RepoFile[] {
  return [
    {
      path: 'fabric-client/settings.gradle',
      category: 'fabric',
      language: 'groovy',
      summary: 'Gradle settings enabling Fabric Maven and Foojay Java 25 toolchain resolver for Minecraft 26.*.',
      content: `pluginManagement {
    repositories {
        maven {
            name = 'Fabric'
            url = 'https://maven.fabricmc.net/'
        }
        mavenCentral()
        gradlePluginPortal()
    }
}

plugins {
    id 'org.gradle.toolchains.foojay-resolver-convention' version '0.8.0'
}

rootProject.name = 'festive-villages-fabric-client'
`,
    },
    {
      path: 'fabric-client/gradle.properties',
      category: 'fabric',
      language: 'properties',
      summary: 'Minecraft 26.1, Fabric Loader 0.18.4+, Fabric API 0.144.3+26.1, and Gradle configuration cache properties.',
      content: `org.gradle.jvmargs=-Xmx2G
org.gradle.parallel=true
org.gradle.configuration-cache=true

minecraft_version=26.1
loader_version=0.18.4
fabric_api_version=0.144.3+26.1

mod_version=1.0.0
maven_group=net.yuletide.festivevillages
archives_base_name=festivevillages-fabric-client
`,
    },
    {
      path: 'fabric-client/build.gradle',
      category: 'fabric',
      language: 'groovy',
      summary: 'Unobfuscated Minecraft 26.x Fabric Loom 1.15+ build script targeting Java 25.',
      content: `plugins {
    id 'java'
    id 'net.fabricmc.fabric-loom' version '1.15.0'
    id 'maven-publish'
}

version = project.mod_version
group = project.maven_group

base {
    archivesName = project.archives_base_name
}

repositories {
    mavenCentral()
}

dependencies {
    minecraft "com.mojang:minecraft:\${project.minecraft_version}"
    // Minecraft 26.1+ ships unobfuscated natively; no Yarn mappings required.
    implementation "net.fabricmc:fabric-loader:\${project.loader_version}"
    modImplementation "net.fabricmc.fabric-api:fabric-api:\${project.fabric_api_version}"
}

processResources {
    inputs.property "version", project.version

    filesMatching("fabric.mod.json") {
        expand "version": project.version
    }
}

java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(25)
    }
    withSourcesJar()
}

tasks.withType(JavaCompile).configureEach {
    options.encoding = 'UTF-8'
    options.release = 25
}
`,
    },
    {
      path: 'fabric-client/src/main/resources/fabric.mod.json',
      category: 'fabric',
      language: 'json',
      summary: 'Client-side Fabric 26.* mod manifest with Java 25 and Fabric API requirements.',
      content: `{
  "schemaVersion": 1,
  "id": "festivevillages",
  "version": "\${version}",
  "name": "Festive Villages (Fabric Client)",
  "description": "Client-side visuals, public-domain Christmas audio, Santa hats, festive mob sweaters, and confetti particles for joining Festive Villages 26.* servers.",
  "authors": [
    "Festive Villages Contributors"
  ],
  "license": "MIT",
  "icon": "assets/festivevillages/pack_icon.png",
  "environment": "client",
  "entrypoints": {
    "client": [
      "net.yuletide.festivevillages.fabric.FestiveVillagesFabricClient"
    ]
  },
  "depends": {
    "fabricloader": ">=0.18.4",
    "minecraft": "~26.0",
    "java": ">=25",
    "fabric-api": "*"
  }
}
`,
    },
    {
      path: 'fabric-client/src/main/java/net/yuletide/festivevillages/fabric/FestiveVillagesFabricClient.java',
      category: 'fabric',
      language: 'java',
      summary: 'Fabric 26.* client initializer registering Santa hat and festive sweater render layers plus holiday sound events.',
      content: `package net.yuletide.festivevillages.fabric;

import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.rendering.v1.LivingEntityFeatureRendererRegistrationCallback;
import net.minecraft.client.renderer.entity.CowRenderer;
import net.minecraft.client.renderer.entity.PigRenderer;
import net.minecraft.client.renderer.entity.SheepRenderer;
import net.minecraft.client.renderer.entity.VillagerRenderer;
import net.minecraft.client.renderer.entity.player.PlayerRenderer;
import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.sounds.SoundEvent;
import net.minecraft.world.entity.EntityType;
import net.yuletide.festivevillages.fabric.client.FestiveSweaterFeatureRenderer;
import net.yuletide.festivevillages.fabric.client.SantaHatFeatureRenderer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class FestiveVillagesFabricClient implements ClientModInitializer {
    public static final String MOD_ID = "festivevillages";
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);

    @Override
    public void onInitializeClient() {
        registerSound("villager.hum_jingle");
        registerSound("villager.hum_deck");
        registerSound("event.gift_chime");
        registerSound("event.confetti_pop");
        registerSound("music_disc.jingle_bells");
        registerSound("music_disc.silent_night");
        registerSound("music_disc.we_wish_you");
        registerSound("music_disc.deck_the_halls");

        LivingEntityFeatureRendererRegistrationCallback.EVENT.register(
                (entityType, renderer, helper, context) -> {
                    if (entityType == EntityType.VILLAGER && renderer instanceof VillagerRenderer villagerRenderer) {
                        helper.register(new SantaHatFeatureRenderer<>(villagerRenderer));
                    } else if (renderer instanceof PlayerRenderer playerRenderer) {
                        helper.register(new SantaHatFeatureRenderer<>(playerRenderer));
                    } else if (entityType == EntityType.COW && renderer instanceof CowRenderer cowRenderer) {
                        helper.register(new FestiveSweaterFeatureRenderer<>(cowRenderer, "cow"));
                    } else if (entityType == EntityType.SHEEP && renderer instanceof SheepRenderer sheepRenderer) {
                        helper.register(new FestiveSweaterFeatureRenderer<>(sheepRenderer, "sheep"));
                    } else if (entityType == EntityType.PIG && renderer instanceof PigRenderer pigRenderer) {
                        helper.register(new FestiveSweaterFeatureRenderer<>(pigRenderer, "pig"));
                    }
                }
        );

        LOGGER.info("Festive Villages Fabric Client (MC 26.*) ready!");
    }

    private static void registerSound(String path) {
        ResourceLocation id = ResourceLocation.fromNamespaceAndPath(MOD_ID, path);
        Registry.register(BuiltInRegistries.SOUND_EVENT, id, SoundEvent.createVariableRangeEvent(id));
    }
}
`,
    },
    {
      path: 'fabric-client/src/main/java/net/yuletide/festivevillages/fabric/client/SantaHatFeatureRenderer.java',
      category: 'fabric',
      language: 'java',
      summary: 'Fabric client feature renderer projecting Santa hat & coat overlays on players and villagers.',
      content: `package net.yuletide.festivevillages.fabric.client;

import com.mojang.blaze3d.vertex.PoseStack;
import net.minecraft.client.model.EntityModel;
import net.minecraft.client.renderer.MultiBufferSource;
import net.minecraft.client.renderer.entity.RenderLayerParent;
import net.minecraft.client.renderer.entity.layers.RenderLayer;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.entity.LivingEntity;
import net.yuletide.festivevillages.fabric.FestiveVillagesFabricClient;

public class SantaHatFeatureRenderer<T extends LivingEntity, M extends EntityModel<T>>
        extends RenderLayer<T, M> {

    private static final ResourceLocation SANTA_TEXTURE = ResourceLocation.fromNamespaceAndPath(
            FestiveVillagesFabricClient.MOD_ID,
            "textures/entity/villager/santa_coat.png"
    );

    public SantaHatFeatureRenderer(RenderLayerParent<T, M> parent) {
        super(parent);
    }

    @Override
    public void render(PoseStack poseStack, MultiBufferSource buffer, int packedLight,
                       T entity, float limbSwing, float limbSwingAmount,
                       float partialTick, float ageInTicks, float netHeadYaw, float headPitch) {
        if (entity.isInvisible()) return;
        renderColoredCutoutModel(this.getParentModel(), SANTA_TEXTURE, poseStack, buffer,
                packedLight, entity, 0xFFFFFFFF);
    }
}
`,
    },
    {
      path: 'fabric-client/src/main/java/net/yuletide/festivevillages/fabric/client/FestiveSweaterFeatureRenderer.java',
      category: 'fabric',
      language: 'java',
      summary: 'Fabric client feature renderer adding festive knit sweaters to cows, sheep, and pigs.',
      content: `package net.yuletide.festivevillages.fabric.client;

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
`,
    },
    {
      path: 'fabric-client/src/main/resources/assets/festivevillages/sounds.json',
      category: 'fabric',
      language: 'json',
      summary: 'Client sound mappings matching NeoForge 26.* server sound event IDs.',
      content: `{
  "villager.hum_jingle": {
    "category": "neutral",
    "sounds": [{ "name": "festivevillages:villager/hum_jingle", "volume": 0.45 }]
  },
  "villager.hum_deck": {
    "category": "neutral",
    "sounds": [{ "name": "festivevillages:villager/hum_deck", "volume": 0.45 }]
  },
  "event.gift_chime": {
    "category": "neutral",
    "sounds": [{ "name": "festivevillages:event/gift_chime", "volume": 0.85 }]
  },
  "event.confetti_pop": {
    "category": "neutral",
    "sounds": [{ "name": "festivevillages:event/confetti_pop", "volume": 1.0 }]
  },
  "music_disc.jingle_bells": {
    "category": "record",
    "sounds": [{ "name": "festivevillages:music/jingle_bells", "stream": true }]
  },
  "music_disc.silent_night": {
    "category": "record",
    "sounds": [{ "name": "festivevillages:music/silent_night", "stream": true }]
  },
  "music_disc.we_wish_you": {
    "category": "record",
    "sounds": [{ "name": "festivevillages:music/we_wish_you", "stream": true }]
  },
  "music_disc.deck_the_halls": {
    "category": "record",
    "sounds": [{ "name": "festivevillages:music/deck_the_halls", "stream": true }]
  }
}
`,
    },
    {
      path: 'fabric-client/src/main/resources/assets/festivevillages/lang/en_us.json',
      category: 'fabric',
      language: 'json',
      summary: 'Client localization strings for Fabric 26.* players.',
      content: `{
  "itemGroup.festivevillages": "Festive Villages",
  "item.festivevillages.santa_hat": "Santa Hat",
  "item.festivevillages.gift_box": "Holiday Gift Box",
  "item.festivevillages.holiday_cookie": "Spiced Holiday Cookie",
  "item.festivevillages.coal_sword": "Coal Sword (From Santa)",
  "item.festivevillages.coal_axe": "Coal Axe (From Santa)",
  "item.festivevillages.music_disc_jingle_bells": "Music Disc — Jingle Bells",
  "item.festivevillages.music_disc_silent_night": "Music Disc — Silent Night",
  "item.festivevillages.music_disc_we_wish_you": "Music Disc — We Wish You a Merry Christmas",
  "item.festivevillages.music_disc_deck_the_halls": "Music Disc — Deck the Halls"
}
`,
    },
  ];
}
