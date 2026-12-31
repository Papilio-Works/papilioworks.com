---
id: atari-800xl
title: Atari 800XL
sidebar_label: Atari 800XL
sidebar_position: 4
---

# Atari 800XL

**Status: ✓ Working (first release, v0.1.0-retrocade)**

The Atari 800XL core runs Atari 8-bit disks, cartridges and programs with HDMI picture. It is Mark Watson's Atari800Core ([Atari800Nano](https://github.com/Papilio-Retrocade/Atari800Nano), branch `feature/retrocade`), ported to the Retrocade by Papilio Works. **The core has a non-commercial licence: personal, non-commercial use only.**

---

## Download

Download the bitstream: [atari800-retrocade.bin](https://github.com/Papilio-Retrocade/Atari800Nano/releases/download/v0.1.0-retrocade/atari800-retrocade.bin) (v0.1.0-retrocade). The [release page](https://github.com/Papilio-Retrocade/Atari800Nano/releases/tag/v0.1.0-retrocade) has the notes and checksums.

See [Load a Core](../getting-started/load-a-core.md) to program it with Papilio Loader. You need FPGA-Companion v2.2.12 or newer on the board.

---

## SD card

Put your games in `/roms/atari800/`. The disk, cartridge and XEX menu entries open the file browser:

| Menu entry | Files |
|---|---|
| Disk D1 to D4 | `.atr`, `.xfd` |
| Cartridge | `.car`, `.rom` |
| XEX program | `.xex` |

Disk writes go straight into the image on the SD card, so keep a copy of images you care about.

The core starts with the free Altirra OS and Altirra BASIC. It expects them at `/roms/altirraos-xl.rom` and `/roms/atbasic.rom` on the SD card. You can pick other ROMs in the **System ROMs** menu. The core does not ship Atari ROMs.

---

## Use

1. Open the menu, pick **Disk D1** and choose an image.
2. Choose **Cold start** to boot it. **Reset** is a warm reset.
3. A cartridge takes boot priority over a disk. Choose "No Disk" in the cartridge entry to remove it.

---

## What is tested

Boots BASIC; boots ATR disks and writes sectors (the write survives a cold start); 8K cartridges; XEX programs; ACID800 1.2 passes 56 tests, fails 1 and skips 1.

Not tested yet: real keyboard, joysticks and pads, audio, 130XE memory, XFD images, drives D2 to D4, scanline and other settings. 5200 mode is not part of this release.
