---
id: snes
title: Super Nintendo (SNESTang)
sidebar_label: SNES
sidebar_position: 3
---

# Super Nintendo (SNESTang)

**Status: Available, early release**

Based on [SNESTang](https://github.com/nand2mario/snestang) by nand2mario and the MiSTle port, running on the Retrocade. Load it from the [Cores page](https://papilioworks.com/cores/), then pick an `.sfc` or `.smc` file. You supply your own game files.

Mode 7 works. Games with the DSP chip, such as Super Mario Kart and Pilotwings, start on the DDR3 version and haven't been checked on the SDRAM release yet. SuperFX games are not supported yet.

---

## Two versions: SDRAM and DDR3

The Super Nintendo card on the [Cores page](https://papilioworks.com/cores/) has a **Version** choice.

| Version | Memory | For |
|---|---|---|
| **SDRAM** (default) | SDRAM chip on the carrier board | Playing |
| **DDR3 (test version)** | DDR3 on the Tang Primer 20K module | Helping us test |

The SDRAM release (v0.1) can show some speckle in the picture. Both versions use the same menu, games folder and settings. The menu title of the DDR3 version is "SNES (DDR3 test)". To go back, choose SDRAM on the same card.

### Help us test

Play the same games on both versions. If they behave differently, post on [community.papilioworks.com](https://community.papilioworks.com) with:

- the game and the version
- what happened (freeze, wrong picture, wrong sound) and after how long
- whether it happens every time

Playing with a gamepad and saving have not been tested on the DDR3 version yet, so don't trust it with a save you care about.

---

## 🎓 Want to Go Deeper?

Want to help port the SNES core, or understand how Mode 7 affine transformation is implemented in FPGA logic?

**[Retro Game Core Development on Papilio Retrocade →](https://learn.papilioworks.com)**
