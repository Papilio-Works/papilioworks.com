---
id: compatibility
title: Core Compatibility List
sidebar_label: Compatibility List
sidebar_position: 5
---

# Core Compatibility List

Overview of all cores — current status, what works, and what's coming.

| Core | System | Year | Status | Notes |
|---|---|---|---|---|
| A2600Nano | Atari 2600 | 1977 | ✓ Working | Most cartridges. Bankswitching WIP |
| C64Nano | Commodore 64 | 1982 | ✓ Working | Cartridge (`.crt`) images load reliably. Disk (`.d64`) images now load with v2.9.13-retrocade |
| SNESTang | Super Nintendo | 1990 | 🔧 Early release | Mode 7 ✓, SuperFX pending. SDRAM version, plus a [DDR3 test version](./snes.md) |
| PCENano | PC Engine / TurboGrafx-16 | 1987 | ✓ Working | HuCard and SuperGrafx games. Saves last until power-off, pads not yet tested with a physical pad |
| MegaDriveNano | Sega Mega Drive / Genesis | 1988/1989 | ✓ Working | First release (v0.1.0). Sonic 1 and 2 tested. Second pad, 6-button games, large or bank-switched ROMs, battery saves and JP/PAL games untested |
| open-pocket-gbc (Game Boy) | Nintendo Game Boy / Game Boy Color | 1989/1998 | ✓ Working | First release (v0.1-retrocade). Two homebrew games and MBC1, MBC3 and MBC5 cartridges tested; saves on the SD card. Pad play beyond Libbet and uCity, MBC3 real-time clock, second pad and flash loading untested |
| Atari800Nano (Atari 800XL) | Atari 800XL (XL mode) | 1983 | ✓ Working | First release (v0.1.0-retrocade). Boots Altirra OS and BASIC, ATR disks with writes, cartridges and XEX programs; ACID800 passes 56 of 58 tests (1 fail, 1 skipped). Keyboard, joysticks, audio, 130XE RAM, XFD and drives D2-D4 not tested yet; 5200 mode not included. Non-commercial licence (Mark Watson) |
| PCENano (Sega 8-bit) | Sega Game Gear / Master System | 1990/1985 | ✓ Working | First release (sega8-v0.1). Columns, Micro Machines, Defenders of Oasis and two homebrew games tested on the Game Gear side. Saves last until power-off, NTSC only, no FM, SG-1000, PAL or link. SMS Pause, stereo, SMS-mode Game Gear and boot from flash after a power cycle untested. GPL-3.0 |
| NESTang | NES | 1983 | 🔧 In Progress | Some games load and play. Many don't yet, and loading from the menu is slow. SDRAM version, plus a [DDR3 test version](./nes.md) |
| GBATang | Game Boy / GBA | 1989/2001 | 🔍 Investigating | Feasibility under review |
| MiSTeryNano | Atari ST | 1985 | 🔍 Investigating | Port paused. Depends on harbaum collaboration |
| NanoMig | Amiga | 1985 | 🔍 Investigating | Depends on harbaum collaboration |

---

:::note[Content Coming Soon]
Detailed per-game compatibility tables will be added here as testing data is collected. Community contributions welcome — see [Contributing Cores](../advanced/contributing-cores.md).
:::

---

## How to Follow Development

- GitHub: [https://github.com/Papilio-Retrocade](https://github.com/Papilio-Retrocade)
- Community: [https://community.papilioworks.com](https://community.papilioworks.com)

---

## 🎓 Want to Go Deeper?

Want to port a core to the Retrocade yourself?

**[Retro Game Core Development on Papilio Retrocade →](https://learn.papilioworks.com)**
