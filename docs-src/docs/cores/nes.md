---
id: nes
title: Nintendo NES (NESTang)
sidebar_label: NES
sidebar_position: 4
---

# Nintendo NES (NESTang)

**Status: In Progress**

The NES core targets the Nintendo Entertainment System (1983), with the 2A03 CPU, PPU, APU and broad mapper support.

Based on [NESTang](https://github.com/nand2mario/nestang) by nand2mario and the MiSTle port, running on the Retrocade. Load it from the [Cores page](https://papilioworks.com/cores/), then pick a `.nes` file. You supply your own game files.

---

## Two versions: SDRAM and DDR3

The Nintendo (NES) card on the [Cores page](https://papilioworks.com/cores/) has a **Version** choice.

| Version | Memory | For |
|---|---|---|
| **SDRAM** (default) | SDRAM chip on the carrier board | Playing |
| **DDR3 (test version)** | DDR3 on the Tang Primer 20K module | Helping us test |

Both versions use the same games folder. The menu title of the DDR3 version is "NES (DDR3 test)". To go back, choose SDRAM on the same card.

### Help us test

Play the same games on both versions. If they behave differently, post on [community.papilioworks.com](https://community.papilioworks.com) with:

- the game and the version
- what happened and after how long (freeze, picture, sound)
- whether it happens every time

On the DDR3 version, battery saves, sound, playing with a gamepad, most mappers and a start after a real power-off have not been tested yet, so don't trust it with a save you care about.

---

## 🎓 Want to Go Deeper?

Interested in the NES PPU sprite/background rendering pipeline in FPGA, or mapper implementation?

**[Retro Game Core Development on Papilio Retrocade →](https://learn.papilioworks.com)**
