"""Rebuild the neutral SDR and PQ reference patches with Pillow 10.1+ and FFmpeg with libsvtav1."""

from array import array
from pathlib import Path
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont


ASSETS = Path(__file__).resolve().parents[1] / "psf-studio" / "assets"
WIDTH, HEIGHT = 1100, 234
PATCHES = [(0, "Black"), (0.18, "18% gray"), (1, "SDR white"), (2, "+1 stop"), (4, "+2 stops")]
WHITE_NITS = 203  # Studio's AVIF export reference.


def pq_code(nits):
    """Full-range 10-bit SMPTE ST 2084 code for a neutral patch."""
    light = (nits / 10000) ** (2610 / 16384)
    ratio = (3424 / 4096 + 2413 / 128 * light) / (1 + 2392 / 128 * light)
    return round(1023 * ratio ** (2523 / 32))


def srgb_light(code):
    v = code / 255
    return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4


def swatch(i):
    x = (i + 0.5) * WIDTH / len(PATCHES)
    return (int(x - 66), 27, int(x + 66), 159)


def main():
    sdr = Image.new("L", (WIDTH, HEIGHT), 26)
    draw = ImageDraw.Draw(sdr)
    for i, (light, label) in enumerate(PATCHES):
        rect = swatch(i)
        x0, y0, x1, y1 = rect
        draw.rectangle((x0 - 2, y0 - 2, x1 + 2, y1 + 2), fill=100)
        draw.rectangle(rect, fill=min(range(256), key=lambda code: abs(srgb_light(code) - light)))
        draw.text(((rect[0] + rect[2]) / 2, 193), label, anchor="mm", font=ImageFont.load_default(size=30), fill=212)
    sdr.save(ASSETS / "hdr-reference-sdr.png", optimize=True)

    # Use the same surround and labels. Restore the original light of each patch before encoding PQ.
    codes = [pq_code(WHITE_NITS * srgb_light(i)) for i in range(256)]
    y = array("H", (codes[i] for i in sdr.tobytes()))
    for i, (light, _) in enumerate(PATCHES):
        x0, y0, x1, y1 = swatch(i)
        row = array("H", [pq_code(WHITE_NITS * light)]) * (x1 - x0 + 1)
        for at in range(y0, y1 + 1):
            y[at * WIDTH + x0 : at * WIDTH + x1 + 1] = row
    # Neutral gray has constant chroma in both 4:2:0 planes.
    y.extend(array("H", [512]) * (WIDTH * HEIGHT // 2))
    if sys.byteorder != "little":
        y.byteswap()
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pixel_format", "yuv420p10le",
        "-video_size", f"{WIDTH}x{HEIGHT}", "-color_range", "pc", "-color_primaries", "bt2020",
        "-color_trc", "smpte2084", "-colorspace", "bt2020nc", "-i", "pipe:0", "-frames:v", "1", "-crf", "4",
        "-c:v", "libsvtav1", "-svtav1-params",
        "color-primaries=9:transfer-characteristics=16:matrix-coefficients=9:color-range=1",
        "-color_range", "pc", "-color_primaries", "bt2020", "-color_trc", "smpte2084",
        "-colorspace", "bt2020nc", str(ASSETS / "hdr-reference-pq.avif"),
    ], input=y.tobytes(), check=True)


if __name__ == "__main__":
    main()
