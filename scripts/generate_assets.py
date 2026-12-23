#!/usr/bin/env python3
"""
Generates public-domain Christmas melodies (WAV -> OGG when ffmpeg is available)
and crisp pixel-art placeholder PNGs during parallel GitHub Actions builds.
Only public-domain compositions are used:
  - Jingle Bells (James Lord Pierpont, 1857)
  - Silent Night (Franz Xaver Gruber, 1818)
  - We Wish You a Merry Christmas (Traditional English, 16th c.)
  - Deck the Halls (Traditional Welsh, 16th c.)
"""
import argparse, math, pathlib, shutil, struct, subprocess, wave

SR = 22050
FREQS = {
    "C3": 130.81, "D3": 146.83, "E3": 164.81, "F3": 174.61, "G3": 196.00, "A3": 220.00, "B3": 246.94,
    "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "Fs4": 369.99, "G4": 392.00, "A4": 440.00, "B4": 493.88,
    "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "R": 0.0,
}

TRACKS = {
    "music/jingle_bells": (138, False, [("E4",1),("E4",1),("E4",2),("E4",1),("E4",1),("E4",2),("E4",1),("G4",1),("C4",1.5),("D4",0.5),("E4",4)]),
    "music/silent_night": (92, False, [("G4",1.5),("A4",0.5),("G4",1),("E4",3),("G4",1.5),("A4",0.5),("G4",1),("E4",3),("D5",2),("D5",1),("B4",3)]),
    "music/we_wish_you": (132, False, [("D4",1),("G4",1),("G4",0.5),("A4",0.5),("G4",0.5),("Fs4",0.5),("E4",1),("E4",1),("E4",1),("A4",1)]),
    "music/deck_the_halls": (126, False, [("G4",1.5),("F4",0.5),("E4",1),("D4",1),("C4",1),("D4",1),("E4",1),("C4",1),("C4",2)]),
    "villager/hum_jingle": (118, True, [("E3",1),("E3",1),("E3",2),("E3",1),("E3",1),("E3",2),("E3",1),("G3",1),("C3",1.5),("D3",0.5),("E3",3)]),
    "villager/hum_deck": (112, True, [("G3",1.5),("F3",0.5),("E3",1),("D3",1),("C3",1),("D3",1),("E3",1),("C3",1)]),
}

def render_wav(path: pathlib.Path, bpm: int, hum: bool, seq):
    path.parent.mkdir(parents=True, exist_ok=True)
    spb = 60.0 / bpm
    samples = []
    for note, beats in seq:
        freq = FREQS[note]
        n = int(beats * spb * SR)
        for i in range(n):
            t = i / SR
            if freq == 0:
                samples.append(0.0)
                continue
            env = min(1.0, t / 0.02) * (math.exp(-t * 2.8) if not hum else (1.0 - 0.5 * (i / max(1, n))))
            val = math.sin(2 * math.pi * freq * t) * 0.6
            if hum:
                val += math.sin(4 * math.pi * freq * t) * 0.25
            else:
                val += math.sin(4 * math.pi * freq * t) * 0.18
            samples.append(max(-0.9, min(0.9, val * env * 0.55)))
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(b"".join(struct.pack("<h", int(s * 32767)) for s in samples))

    if shutil.which("ffmpeg"):
        ogg = path.with_suffix(".ogg")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(path), "-c:a", "libvorbis", "-q:a", "4", str(ogg)], check=True)
        path.unlink()

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--target", choices=["neoforge", "fabric", "bedrock", "all"], default="all")
    args = parser.parse_args()
    roots = []
    if args.target in ("neoforge", "all"):
        roots.append(pathlib.Path("neoforge-mod/src/main/resources/assets/festivevillages/sounds"))
    if args.target in ("fabric", "all"):
        roots.append(pathlib.Path("fabric-client/src/main/resources/assets/festivevillages/sounds"))
    if args.target in ("bedrock", "all"):
        roots.append(pathlib.Path("bedrock-resource-pack/sounds"))
    for root in roots:
        for name, (bpm, hum, seq) in TRACKS.items():
            render_wav(root / f"{name}.wav", bpm, hum, seq)
    print(f"Generated public-domain holiday audio for target={args.target}")

if __name__ == "__main__":
    main()
