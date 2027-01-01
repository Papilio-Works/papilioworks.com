---
id: sega-8bit
title: Game Gear / Master System (Sega 8-bit)
sidebar_label: Game Gear / Master System
sidebar_position: 4
---

# Game Gear / Master System (Sega 8-bit)

**Status: ✓ Working (first release, v0.1)**

The Sega 8-bit core runs Game Gear and Sega Master System cartridges with HDMI picture and sound. Game Gear games show the 160×144 LCD picture enlarged three times (or the full frame, see the menu).

Based on the `sega8` profile of PCEGT_TangNano by dsayphen and the SMS/GG core (Z80, VDP, PSG) of smstang by nand2mario — ported to the Retrocade by Papilio Works.

---

## Download

Download the Sega 8-bit bitstream for Papilio Retrocade: [sega8_retrocade.bin](https://github.com/Papilio-Retrocade/PCENano/releases/download/sega8-v0.1/sega8_retrocade.bin) (sega8-v0.1).

See [Load a Core](../getting-started/load-a-core.md) for instructions to program it with Papilio Loader. You need FPGA-Companion v2.2.9 or newer on the board.

---

## Setup

1. Format the SD card as FAT32 and make the folders `/roms/gamegear` and `/roms/sms`.
2. Copy your own Game Gear games (`.gg`) into `/roms/gamegear` and Master System games (`.sms`, `.sg`, `.bin`) into `/roms/sms`. Games are not included. Files with a 512-byte copier header also work.
3. Load the core, open the menu on the HDMI screen, choose **Game Gear cartridge** or **Master System cartridge** and pick a game. Use the entry that matches the file: it tells the core whether to act as a Game Gear or a Master System.
4. Close the menu to start playing.

The game browser currently opens at the card root; open the `roms` folder first.

## Menu settings

| Setting | Choices |
|---|---|
| Board | Auto, or a cartridge mapper chosen by hand (see below) |
| GG zoom | LCD 3x (default) or the full frame |
| Scanlines | off, 25%, 50%, 100% |
| Volume | 0 to 10 |
| Reset | restarts the game (cartridge RAM is kept) |

**Board:** Auto works for Sega-style cartridges and detects Codemasters cartridges by their header. Korean and other special mappers, and Game Gear games that run in Master System mode, need the Board set by hand, then **Reset**.

## Saves

Battery RAM games keep their save across **Reset**. It is lost at **power-off** or when another cartridge is loaded. Saving to the SD card is not built yet.

## Controls

Connect a USB or Bluetooth pad (see [Pair Your Controller](../getting-started/pair-your-controller.md)). Button A is button 1, B or Y is button 2, and Start is the Game Gear Start button and the Master System Pause button. On an Xbox pad, Start is the Menu (≡) button; X also acts as Start.

## Known limits

- Saves last only until power-off (see above).
- NTSC only. No FM sound (Japanese Master System), no SG-1000 games, no PAL timing and no link cable.
- Full frame zoom stretches the Game Gear picture wider than the real screen.
- Not all cartridge mappers were tested; set the Board by hand if a game does not start.
- Not tested yet: Pause on a Master System game, Game Gear stereo by ear, SMS-mode Game Gear, a Defenders of Oasis save surviving Reset, and booting from flash after a power cycle.

## Licence

GPL-3.0 (because of the JT89 sound chip core). The T80 Z80 core keeps its BSD-style notice; the VDP files carry no header, as in the upstream smstang project.

---

## 🎓 Want to Go Deeper?

Curious how the VDP and the 16-bit SDRAM layer work in FPGA logic?

**[Retro Game Core Development on Papilio Retrocade →](https://learn.papilioworks.com)**
