import JSZip from 'jszip';
import { getBedrockAndCiFiles } from './bedrockAndCiFiles';
import { getFabricFiles } from './fabricFiles';
import {
  generateConfettiPopWavBytes,
  generateGiftChimeWavBytes,
  generateTrackWavBytes,
  PUBLIC_DOMAIN_TRACKS,
} from './musicEngine';
import { getNeoforgeFiles } from './neoforgeFiles';
import { dataUrlToUint8Array, getGeneratedTextures } from './textureEngine';
import { RepoFile } from './types';

export function getAllRepoFiles(): RepoFile[] {
  return [...getBedrockAndCiFiles(), ...getFabricFiles(), ...getNeoforgeFiles()].sort((a, b) =>
    a.path.localeCompare(b.path)
  );
}

export async function downloadCompleteZip(onProgress?: (label: string) => void): Promise<void> {
  const zip = new JSZip();

  onProgress?.('Adding NeoForge, Fabric & Bedrock sources...');
  const files = getAllRepoFiles();
  for (const file of files) {
    zip.file(file.path, file.content);
  }

  onProgress?.('Generating pixel-art textures...');
  const textures = getGeneratedTextures();
  for (const tex of textures) {
    const bytes = dataUrlToUint8Array(tex.dataUrl);
    zip.file(tex.javaPath, bytes);
    zip.file(tex.javaPath.replace('neoforge-mod/', 'fabric-client/'), bytes);
    zip.file(tex.bedrockPath, bytes);
    if (tex.id === 'pack_icon') {
      zip.file('bedrock-behavior-pack/pack_icon.png', bytes);
      zip.file('fabric-client/src/main/resources/assets/festivevillages/pack_icon.png', bytes);
    }
  }

  onProgress?.('Synthesizing public-domain Christmas audio...');
  for (const track of PUBLIC_DOMAIN_TRACKS) {
    const wav = generateTrackWavBytes(track);
    zip.file(track.filePathJava, wav);
    zip.file(track.filePathJava.replace('neoforge-mod/', 'fabric-client/'), wav);
    zip.file(track.filePathBedrock, wav);
  }

  const popWav = generateConfettiPopWavBytes();
  const chimeWav = generateGiftChimeWavBytes();
  zip.file('neoforge-mod/src/main/resources/assets/festivevillages/sounds/event/confetti_pop.wav', popWav);
  zip.file('fabric-client/src/main/resources/assets/festivevillages/sounds/event/confetti_pop.wav', popWav);
  zip.file('bedrock-resource-pack/sounds/event/confetti_pop.wav', popWav);
  zip.file('neoforge-mod/src/main/resources/assets/festivevillages/sounds/event/gift_chime.wav', chimeWav);
  zip.file('fabric-client/src/main/resources/assets/festivevillages/sounds/event/gift_chime.wav', chimeWav);
  zip.file('bedrock-resource-pack/sounds/event/gift_chime.wav', chimeWav);

  onProgress?.('Compressing repository archive...');
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'festive-villages-neoforge-bedrock.zip';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
