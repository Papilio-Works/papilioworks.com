---
id: mega-drive
title: Sega Mega Drive / Genesis (MegaDriveNano)
sidebar_label: Mega Drive
sidebar_position: 3
---

# Sega Mega Drive / Genesis (MegaDriveNano)

**Status: ✓ Working (first release, v0.1.0, early)**

The Mega Drive core runs cartridge games for the Sega Mega Drive / Genesis (1988/1989), with HDMI picture and sound. It plays Sonic the Hedgehog and Sonic the Hedgehog 2 from the SD card, with an Xbox pad. It is an early release: see **Known limits** before expecting your whole collection to run.

Genesis and Mega Drive are the same console under two names, so Genesis games work too. The core runs as an NTSC (60 Hz) console that reports the overseas region.

Based on the Genesis core from MiSTer (Sorgelig, Gregory Estrade), the mdtang port by nand2mario and the PCEGT_TangNano Mega Drive profile by dsayphen — ported to the Retrocade by Papilio Works. Source: [MegaDriveNano](https://github.com/Papilio-Retrocade/MegaDriveNano) (GPL-3).

---

## Download

Download the Mega Drive bitstream for Papilio Retrocade: [megadrive_retrocade.bin](https://github.com/Papilio-Retrocade/MegaDriveNano/releases/download/v0.1.0/megadrive_retrocade.bin) (v0.1.0). Checksums are in `SHA256SUMS` on the [release page](https://github.com/Papilio-Retrocade/MegaDriveNano/releases/tag/v0.1.0).

See [Load a Core](../getting-started/load-a-core.md) for instructions to program it with Papilio Loader. Use the FPGA-Companion version Papilio Loader installs on the board (v2.2.9 or newer, as for the PC Engine core).

---

## Setup

1. Format the SD card as FAT32 and make a folder `/roms/megadrive`.
2. Copy your own Mega Drive / Genesis game files into it: `.md` or `.gen`. Games are not included. If your file is a `.bin`, rename it to `.md`. Interleaved `.smd` files (the old copier format) are not supported.
3. Load the core, open the menu on the HDMI screen (the Menu button on an Xbox pad), choose **Cartridge** and pick a game.
4. The menu closes and the game starts.

The game browser opens at the card root in the version tested here: choose `roms`, then `megadrive`.

In Papilio Loader, **Load game** with a `.md` or `.gen` file picks this core and puts the file in `/roms/megadrive/` for you.

## Menu settings

| Setting | Choices |
|---|---|
| Cartridge | pick a game file from the SD card |
| Settings → Buttons | `YX/BA` (default) or `XY/AB`: which pad buttons are Mega Drive A, B and C (see Controls) |
| Settings → Save settings | stores the Buttons choice on the SD card |
| Reset | restarts the game |

## Controls

Connect a USB or Bluetooth pad (see [Pair Your Controller](../getting-started/pair-your-controller.md)). Only an Xbox Wireless Controller over Bluetooth has been tried.

- **Start** is the pad's Start **or Select** button. On an Xbox Bluetooth pad use **View**, because the Menu button always opens the Retrocade menu and never reaches the game.
- Directions: D-pad or left stick.
- With `Buttons: YX/BA` (default) an Xbox pad gives A = Mega Drive B, B = C, X = X (a 6-button pad button that most games ignore). With `XY/AB`, X = A, A = C and B = B. In Sonic games A, B and C all jump, so use whichever is comfortable.
- The Xbox Y button is read as D-pad up by the Retrocade's pad handling (not tested here).

## Saves

Battery saves (games that keep progress on the cartridge) are not tested, and nothing is saved to the SD card.

## Known limits

This is what has and has not been tried. The release build was tested with Sonic the Hedgehog 2; Sonic the Hedgehog ran on the previous build (same console logic).

- **Tested:** Sonic the Hedgehog (512 KB) and Sonic the Hedgehog 2 (1 MB): title screens, demos and play, HDMI picture, sound, one Xbox pad.
- **Not tested:** a second pad, 6-button games, large or bank-switched ROMs (over 1 MB), battery saves, Japanese and PAL games (the core always runs as NTSC), wired USB pads, running the core from flash.
- `.smd` files are not supported, and `.bin` files must be renamed to `.md` for Papilio Loader's Load game (the Retrocade menu lists `.bin`).
- The Retrocade menu sits right of centre on the picture.
- No CD, 32X, Master System or other add-ons.
- The FPGA's block RAM is fully used, so features that need more of it are unlikely to fit.

---

## 🎓 Want to Go Deeper?

Curious how the 68000, VDP and 16-bit SDRAM layer work in FPGA logic?

**[Retro Game Core Development on Papilio Retrocade →](https://learn.papilioworks.com)**
