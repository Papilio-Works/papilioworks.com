---
id: pc-engine
title: PC Engine / TurboGrafx-16 (PCENano)
sidebar_label: PC Engine
sidebar_position: 3
---

# PC Engine / TurboGrafx-16 (PCENano)

**Status: ✓ Working (first release)**

The PC Engine core runs HuCard games on the PC Engine / TurboGrafx-16 (1987) and SuperGrafx games, with HDMI picture and sound.

Based on PCEGT_TangNano by dsayphen and [TurboGrafx16_FPGA](https://github.com/mist-devel/TurboGrafx16_FPGA) — ported to the Retrocade by Papilio Works.

---

## Download

Download the PC Engine bitstream for Papilio Retrocade: [pce_retrocade.bin](https://github.com/Papilio-Retrocade/PCENano/releases/download/v0.1-retrocade/pce_retrocade.bin) (v0.1-retrocade).

See [Load a Core](../getting-started/load-a-core.md) for instructions to program it with Papilio Loader. You need FPGA-Companion v2.2.9 or newer on the board.

---

## Setup

1. Format the SD card as FAT32 and make a folder `/roms/pce`.
2. Copy your own `.pce` (HuCard) and `.sgx` (SuperGrafx) game files into it. Games are not included. Files with a 512-byte copier header also work.
3. Load the core, open the menu on the HDMI screen, choose **Load HuCard** (or **Load SuperGrafx** for `.sgx`) and pick a game.
4. Close the menu to start playing.

With a Companion newer than v2.2.11 the game browser opens in `/roms/pce` and falls back to the card root if the folder is missing. Older Companion versions open at the card root.

## Menu settings

| Setting | Choices |
|---|---|
| Reset | restarts the game (backup RAM is kept) |
| Pad | 2 button, 6 button, SF2 |
| Sprites | 16 or 32 per line (see Known limits) |
| Scanlines | off, 25%, 50%, 100% |
| Zoom | integer, stretch, smooth |
| Volume | 0 to 10 (default 10) |
| Buttons | XY/AB or YX/BA (which pad buttons are I and II) |

## Saves

The core has the console's 2 KB backup RAM. It survives **Reset**, but is lost at **power-off** or when the core is loaded again. Saving to the SD card is not built yet.

## Controls

Connect a USB or Bluetooth pad (see [Pair Your Controller](../getting-started/pair-your-controller.md)). Choose the pad mode in the menu: 2-button for most games, 6-button for 6-button games, and Street Fighter II' for that game's mapper.

## Known limits

- Saves last only until power-off (see above).
- The "32 sprites per line" setting has no visible effect.
- The pad modes switch from the menu, but were not yet tried with a physical pad during release testing.
- CD-ROM games are not supported.
- Not tested: running the core from flash, and games that use backup RAM.

---

## 🎓 Want to Go Deeper?

Curious how the HuC6270 video chip and the 16-bit SDRAM layer work in FPGA logic?

**[Retro Game Core Development on Papilio Retrocade →](https://learn.papilioworks.com)**
