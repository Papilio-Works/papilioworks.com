---
id: index
title: Papilio Libraries
sidebar_label: Overview
sidebar_position: 1
---

# Papilio Libraries

The Papilio libraries add FPGA peripherals to a Retrocade project and give the ESP32-S3 a small driver for each one. They are PlatformIO libraries: the gateware (Verilog) is built into the FPGA bitstream, and the Arduino code runs on the ESP32.

| Library | What it is |
|---------|------------|
| [papilio_spi_slave](./spi-slave) | SPI slave building blocks and a simple SPI-to-Wishbone bridge |
| [papilio_wishbone_bus](./wishbone-bus) | The SPI-to-Wishbone bus: 32-bit bridge, slots and extended tier |
| [papilio_wishbone_register](./wishbone-register) | 16 read/write registers, for tests and reference designs |
| [papilio_wishbone_bram](./wishbone-bram) | Block RAM behind the bus |
| [papilio_wishbone_rgb_led](./wishbone-rgb-led) | WS2812B RGB LED controller |
| [papilio_wishbone_hdmi](./wishbone-hdmi) | HDMI 720p video: test patterns, text and framebuffer, with optional audio |
| [papilio_wishbone_audio](./wishbone-audio) | SID 6581, YM2149 and POKEY sound chips with a mixer and audio output |
| [papilio_os](./papilio-os) | Optional command line and AI protocol on the USB serial port |
| [papilio_wishbone_sdram](./wishbone-sdram) | 32 MB SDRAM behind the bus |
| [papilio_wishbone_ddr3](./wishbone-ddr3) | 128 MB DDR3 with a hardware memory test |
| [papilio_lib_template](./lib-template) | Starting point for a new library |
| [papilio_dev_tools](./dev-tools) | Simulation, VCD and test tools |
| [papilio-project-template](./project-template) | ESP32 and FPGA project to start from |
| [platform-gowin](./platform-gowin) | PlatformIO platform for Gowin FPGAs |

## How the pieces fit

```
ESP32-S3  --SPI (GPIO 1-4)-->  pwb_wb_system (papilio_wishbone_bus)
                                 |- slot 0  0x0000  register block
                                 |- slot 1  0x0100  RGB LED
                                 |- slot 2  0x0200  audio (SID, YM2149, POKEY)
                                 |- ...
                                 `- extended tier 0x2000-0xFFFF  BRAM, video, ...
```

Addresses are 16 bits wide. Slot `n` starts at `n x 0x100`; the extended tier starts at `0x2000`.

## Start from the template

[papilio-project-template](https://github.com/Papilio-Labs/papilio-project-template) already wires the bus. Add the libraries you need to `lib_deps`, add a `SLOT_CONNECT` (or `EXT_CONNECT`) line to `fpga/src/top.v`, and use the driver class in `src/main.cpp`.

```ini
lib_deps =
    https://github.com/Papilio-Labs/papilio_spi_slave.git
    https://github.com/Papilio-Labs/papilio_wishbone_bus.git
    https://github.com/Papilio-Labs/papilio_wishbone_register.git
    https://github.com/Papilio-Labs/papilio_wishbone_bram.git
    https://github.com/Papilio-Labs/papilio_wishbone_rgb_led.git
    https://github.com/Papilio-Labs/papilio_wishbone_hdmi.git
    https://github.com/Papilio-Labs/papilio_wishbone_audio.git
    https://github.com/Papilio-Labs/papilio_os.git   ; optional: serial command line
```

The FPGA can be built with the Gowin toolchain or with the open-source toolchain (`board_build.fpga_toolchain = oss`). Check the picture on the board after every open-source HDMI build: a passing build does not show that the HDMI pins are driven correctly (see the HDMI library page). Library gateware in an `archive/` folder is retired code and is not built.

## Optional command line

Each driver comes with a `papilio_os` plugin. Add `-DENABLE_PAPILIO_OS` to `build_flags`, create the plugin object in `setup()` after the driver, call `PapilioOS.begin()` in `setup()` and `PapilioOS.handle()` in `loop()`, then type `papilio` in the serial monitor. Without `ENABLE_PAPILIO_OS` the plugins are not compiled.

## Library standards

Every library has a README, an `AI_SKILL.md` for AI assistants, examples, simulation tests (`tests/sim`), hardware tests (`tests/hw`) and a `library.json` describing its gateware, constraints and ESP32 class.

## SPI pins on the RetroCade

| Signal | ESP32-S3 GPIO | FPGA pin |
|--------|--------------|----------|
| `spi_sclk` | 1 | A9 |
| `spi_mosi` | 2 | L12 |
| `spi_cs_n` | 3 | J11 |
| `spi_miso` | 4 | F10 |

:::warning[Do not use GPIO 10-13]
GPIO 12 couples into the reset line on GPIO 13. Always use GPIO 1-4 for the SPI link to the FPGA.
:::
