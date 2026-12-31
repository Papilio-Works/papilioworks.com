---
id: game-boy
title: Game Boy / Game Boy Color
sidebar_label: Game Boy
sidebar_position: 3
---

# Game Boy / Game Boy Color

**Status: ✓ Working (first release, v0.1-retrocade)**

The Game Boy core runs cartridge games for the Game Boy (1989) and the Game Boy Color (1998), with HDMI picture and sound and saves on the SD card. Game Boy games show in the classic green (or one of five other palettes), Game Boy Color games in colour. A Game Boy game can also be run in Game Boy Color mode, which colours it with the console's default palettes.

It is the MiSTer Gameboy core as used in [open-pocket-gbc](https://github.com/LakoMoor/open-pocket-gbc) by LakoMoor (GPL-3.0), ported to the Retrocade by Papilio Works. Source: [open-pocket-gbc, branch retrocade](https://github.com/Papilio-Retrocade/open-pocket-gbc/tree/retrocade). The SameBoy boot ROMs it uses are MIT licensed.

---

## Download

Download the Game Boy bitstream for Papilio Retrocade: [gb_retrocade.bin](https://github.com/Papilio-Retrocade/open-pocket-gbc/releases/download/v0.1-retrocade/gb_retrocade.bin) (v0.1-retrocade). The [release page](https://github.com/Papilio-Retrocade/open-pocket-gbc/releases/tag/v0.1-retrocade) has the notes (`RETROCADE.md`).

See [Load a Core](../getting-started/load-a-core.md) for instructions to program it with Papilio Loader. You need FPGA-Companion v2.2.12 or newer on the board.

---

## Setup

1. Format the SD card as FAT32 and make a folder `/roms/gameboy`.
2. Copy your own `.gb` and `.gbc` game files into it. Games are not included. Any folder under `/roms` works for the file picker.
3. Load the core, open the menu on the HDMI screen, choose **Cartridge:** and pick a game.
4. Close the menu to start playing.

**Model: Auto** (System menu) runs a Game Boy Color game in colour and a Game Boy game in the classic palette. Pick **Game Boy Color** to run Game Boy games with the colour console's palettes, or **Game Boy** to force the original.

## Controls

Connect a USB or Bluetooth pad (see [Pair Your Controller](../getting-started/pair-your-controller.md)). The buttons sit where they do on a Nintendo pad:

| Game Boy | Xbox pad |
|---|---|
| A | B or Y |
| B | A or X |
| Start | Menu |
| Select | View |
| Directions | D-pad |

**System > Swap A/B** reverses A and B. To open the Retrocade menu, hold View and Menu (Select and Start) together for one second, or press the pad's Xbox button.

## Menu settings

| Setting | Choices |
|---|---|
| Cartridge | pick a `.gb` or `.gbc` file |
| Save | the save file; filled in automatically (see Saves) |
| System > Model | Auto, Game Boy, Game Boy Color |
| System > Fast boot | off, on (skips the boot logo) |
| System > Volume | x1, x2, x4 (default), x8. The Game Boy is quiet next to the other cores; the gain never wraps around, it clips |
| System > Swap A/B | off, on |
| Display > Mode | Sharp, LCD grid, Scanlines |
| Display > DMG palette | Grey, Green, Pocket, Light, Amber, Contrast |
| Display > GBC colours | Raw, LCD correct (default) |
| Reset | restarts the game |

Changing the Model or pressing Reset restarts the game, so save first.

## Saves

Games that keep progress (role-playing games, city builders, high scores) save to the cartridge's battery RAM. On the Retrocade that RAM is written to a `.sav` file on the SD card: the core writes changed parts 2 seconds after the game's last write, when you open the menu and when you press Reset. The save is read back when the game starts, so your city or party is there the next time, even after you load a different core or switch the board off.

- **Automatic save file.** An FPGA-Companion with the automatic save creates `<game name>.sav` next to the game the first time you pick it (128 KB, the first pick takes a few seconds) and mounts it. The core's **Save** entry then shows a file. This Companion feature is not in a released version yet (see Known limits).
- **By hand.** With FPGA-Companion v2.2.12 or v2.2.13, make a 128 KB file named `something.sav` on the SD card (any 128 KB file renamed to `.sav` works) and pick it in the **Save** entry after the game. One file holds one game's saves.
- Tested: a uCity city built, saved with the game's Save Game, the core reloaded, and the city came back.

## Known limits

- The automatic save file needs a Companion that is not released yet. Until then, pick the save file by hand (see Saves).
- Games are tested at their title screens (MBC1, MBC3 with battery RAM, MBC5 and Game Boy Color-only cartridges, plus a Game Boy game in Game Boy Color mode). Playing them through with a pad was only done with uCity and Libbet and the Magic Floor, the two free games.
- Not tested: the MBC3 real-time clock (Game Boy Color games with a clock), the second pad, running from flash and long play sessions.
- The 128 KB save file covers the cartridge RAM of every common Game Boy game.
- Not built: 720p output, the link cable and the Super Game Boy borders.
- Gowin reports that the main clock (33.75 MHz target) meets only 32.0 MHz on a few CPU paths. No problem was seen on the board.

---

## 🎓 Want to Go Deeper?

Curious how a Game Boy core is brought to a new board: the 16-bit SDRAM layer and SD card loader in FPGA logic?

**[Retro Game Core Development on Papilio Retrocade →](https://learn.papilioworks.com)**
