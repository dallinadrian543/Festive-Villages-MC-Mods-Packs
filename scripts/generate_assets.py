#!/usr/bin/env python3
"""
Generates public-domain Christmas melodies (WAV -> OGG when ffmpeg is available)
and crisp pixel-art entity/item PNGs during parallel GitHub Actions builds.
Only public-domain compositions are used:
  - Jingle Bells (James Lord Pierpont, 1857)
  - Silent Night (Franz Xaver Gruber, 1818)
  - We Wish You a Merry Christmas (Traditional English, 16th c.)
  - Deck the Halls (Traditional Welsh, 16th c.)
"""
import argparse, math, pathlib, shutil, struct, subprocess, wave, zlib

SR = 22050
FREQS = {
    "C3": 130.81, "D3": 146.83, "E3": 164.81, "F3": 174.61, "G3": 196.00, "A3": 220.00, "B3": 246.94,
    "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "Fs4": 369.99, "G4": 392.00, "A4": 440.00, "B4": 493.88,
    "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99, "A5": 880.00, "R": 0.0,
}

TRACKS = {
    "music/jingle_bells": (138, False, [("E4",1),("E4",1),("E4",2),("E4",1),("E4",1),("E4",2),("E4",1),("G4",1),("C4",1.5),("D4",0.5),("E4",4)]),
    "music/silent_night": (92, False, [("G4",1.5),("A4",0.5),("G4",1),("E4",3),("G4",1.5),("A4",0.5),("G4",1),("E4",3),("D5",2),("D5",1),("B4",3)]),
    "music/we_wish_you": (132, False, [("D4",1),("G4",1),("G4",0.5),("A4",0.5),("G4",0.5),("Fs4",0.5),("E4",1),("E4",1),("E4",1),("A4",1)]),
    "music/deck_the_halls": (126, False, [("G4",1.5),("F4",0.5),("E4",1),("D4",1),("C4",1),("D4",1),("E4",1),("C4",1),("C4",2)]),
    "villager/hum_jingle": (118, True, [("E3",1),("E3",1),("E3",2),("E3",1),("E3",1),("E3",2),("E3",1),("G3",1),("C3",1.5),("D3",0.5),("E3",3)]),
    "villager/hum_deck": (112, True, [("G3",1.5),("F3",0.5),("E3",1),("D3",1),("C3",1),("D3",1),("E3",1),("C3",1)]),
    "event/gift_chime": (150, False, [("C5",0.4),("E5",0.4),("G5",0.8)]),
    "event/confetti_pop": (180, False, [("G4",0.2),("C5",0.25),("G5",0.45)]),
}


def encode_png_rgba(width: int, height: int, pixels: bytes) -> bytes:
    def chunk(tag: bytes, payload: bytes) -> bytes:
        crc = zlib.crc32(tag + payload) & 0xFFFFFFFF
        return struct.pack(">I", len(payload)) + tag + payload + struct.pack(">I", crc)

    raw_rows = b"".join(
        b"\x00" + pixels[y * width * 4 : (y + 1) * width * 4]
        for y in range(height)
    )
    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"IDAT", zlib.compress(raw_rows, 9))
        + chunk(b"IEND", b"")
    )


def build_festive_overlay_png(size: int, primary: tuple[int, int, int], trim: tuple[int, int, int], hat_top: bool) -> bytes:
    buf = bytearray(size * size * 4)
    for y in range(size):
        for x in range(size):
            idx = (y * size + x) * 4
            r, g, b, a = 0, 0, 0, 0
            if hat_top and y < size // 3:
                if y >= size // 3 - 3:
                    r, g, b, a = 248, 250, 252, 235
                else:
                    r, g, b, a = 210, 32, 38, 225
            elif (size // 3) <= y < (size * 2) // 3:
                if (y % 4 == 0) or ((x + y) % 7 == 0):
                    r, g, b, a = trim[0], trim[1], trim[2], 215
                else:
                    r, g, b, a = primary[0], primary[1], primary[2], 205
            buf[idx : idx + 4] = bytes((r, g, b, a))
    return encode_png_rgba(size, size, bytes(buf))


def ensure_entity_textures(assets_root: pathlib.Path):
    specs = {
        "textures/entity/villager/santa_coat.png": (64, (208, 30, 38), (248, 250, 252), True),
        "textures/entity/cow/festive_sweater.png": (64, (190, 28, 34), (22, 163, 74), False),
        "textures/entity/sheep/festive_sweater.png": (64, (22, 140, 62), (220, 38, 38), False),
        "textures/entity/pig/festive_sweater.png": (64, (205, 34, 42), (250, 204, 21), False),
    }
    for rel, (sz, pri, trim, hat) in specs.items():
        out = assets_root / rel
        if not out.exists():
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_bytes(build_festive_overlay_png(sz, pri, trim, hat))


def render_wav(path: pathlib.Path, bpm: int, hum: bool, seq, keep_wav: bool):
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
        if not keep_wav:
            path.unlink()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--target", choices=["neoforge", "fabric", "bedrock", "all"], default="all")
    args = parser.parse_args()

    java_roots = []
    if args.target in ("neoforge", "all"):
        java_roots.append(pathlib.Path("neoforge-mod/src/main/resources/assets/festivevillages"))
    if args.target in ("fabric", "all"):
        java_roots.append(pathlib.Path("fabric-client/src/main/resources/assets/festivevillages"))

    for assets_root in java_roots:
        ensure_entity_textures(assets_root)
        sounds_root = assets_root / "sounds"
        for name, (bpm, hum, seq) in TRACKS.items():
            render_wav(sounds_root / f"{name}.wav", bpm, hum, seq, keep_wav=False)

    if args.target in ("bedrock", "all"):
        sounds_root = pathlib.Path("bedrock-resource-pack/sounds")
        for name, (bpm, hum, seq) in TRACKS.items():
            render_wav(sounds_root / f"{name}.wav", bpm, hum, seq, keep_wav=False)

    print(f"Generated public-domain holiday audio & textures for target={args.target}")


if __name__ == "__main__":
    main()
