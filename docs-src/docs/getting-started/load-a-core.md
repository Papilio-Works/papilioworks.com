---
id: load-a-core
title: Load a Core
sidebar_label: Load a Core
sidebar_position: 3
---

# Load a Core

A **core** is the FPGA design that recreates a system, such as the Atari 2600 or Commodore 64. You load cores with **Papilio Loader**, over USB or WiFi. FPGA-Companion does not load or switch cores, so there is no core menu in the on-screen display.

A core is saved in the FPGA's flash, so it stays loaded when you power the board off. To play a different system, load that system's core the same way.

See [Core Compatibility](../cores/compatibility.md) for the cores that are available and how well each one works.

---

## Easiest: Use the Getting Started Flasher

If you followed the [browser-based setup](./flash-firmware.md#recommended-browser-based-setup), the page already installed the Atari 2600 core for you. You only need this page to load a different core later.

---

## Available Core Downloads

Download a Retrocade-ready `.bin` bitstream for the core you want to load:

| Core | Download |
|---|---|
| Atari 2600 (A2600Nano) | [a2600nano_retrocade.bin](https://github.com/Papilio-Retrocade/A2600Nano/releases/download/v1.0-retrocade/a2600nano_retrocade.bin) |
| Commodore 64 (C64Nano) | [C64Nano_Retrocade.bin](https://github.com/Papilio-Retrocade/C64Nano/releases/download/v2.9.13-retrocade/C64Nano_Retrocade.bin) (v2.9.13-retrocade) |
| PC Engine / TurboGrafx-16 (PCENano) | [pce_retrocade.bin](https://github.com/Papilio-Retrocade/PCENano/releases/download/v0.1-retrocade/pce_retrocade.bin) (v0.1-retrocade) |
| Sega Mega Drive / Genesis (MegaDriveNano) | [megadrive_retrocade.bin](https://github.com/Papilio-Retrocade/MegaDriveNano/releases/download/v0.1.0/megadrive_retrocade.bin) (v0.1.0) |
| Game Boy / Game Boy Color | [gb_retrocade.bin](https://github.com/Papilio-Retrocade/open-pocket-gbc/releases/download/v0.1-retrocade/gb_retrocade.bin) (v0.1-retrocade) |
| Atari 800XL (Atari800Nano) | [atari800-retrocade.bin](https://github.com/Papilio-Retrocade/Atari800Nano/releases/download/v0.1.0-retrocade/atari800-retrocade.bin) (v0.1.0-retrocade) |
| Game Gear / Master System (PCENano) | [sega8_retrocade.bin](https://github.com/Papilio-Retrocade/PCENano/releases/download/sega8-v0.1/sega8_retrocade.bin) (sega8-v0.1) |

If v2.9.13-retrocade gives you trouble, the [v2.9.7.1-retrocade](https://github.com/Papilio-Retrocade/C64Nano/releases/tag/v2.9.7.1-retrocade) release is the fallback.

More core downloads will be added as Retrocade-ready releases become available. See [Core Compatibility](../cores/compatibility.md) for the status of other ports.

---

## Load a Core with Papilio Loader

1. Download the `.bin` bitstream for the core from the table above.
2. Open the [Papilio Loader Web Edition](https://papilioworks.com/loader/) in Chrome or Edge, or use the desktop app. The link opens Loader; it does not select the core file for you.
3. In the **FPGA** card, choose a transport:
   - **WiFi** is the fastest, and needs the board to be on your network.
   - **USB** works any time the board is connected to your computer.
4. Choose the downloaded `.bin` file and click **Program FPGA**.
5. Wait for the progress bar to finish. The core starts automatically and the Companion menu appears on your display.

:::warning[Only .bin files work]
Papilio Loader needs Gowin's headerless **Binary File** (`.bin`) export. Files ending in `.fs` are not supported.
:::

For more detail on each option, see [Flashing Devices](../papilio-loader/flashing-devices.md).

---

## Verify the Core Loaded

After the core starts:

- The HDMI output shows the core's startup screen or ROM browser.
- The on-screen menu matches the core you loaded.

If nothing appears, see [Common Issues](../troubleshooting/common-issues.md).

---

## Next Step

Core is loaded. Now set up your SD card with ROMs:

**[Set Up Your SD Card →](./sd-card-setup.md)**

---

## 🎓 Want to Go Deeper?

How the ESP32-S3 programs the FPGA, how bitstreams are structured, and how cores talk to FPGA-Companion over SPI is exactly the kind of thing covered in the FPGA Fundamentals course.

**[FPGA Fundamentals: AI as Your Co-Developer →](https://learn.papilioworks.com)**
