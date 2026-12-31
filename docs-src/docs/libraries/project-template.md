---
id: project-template
title: papilio-project-template
sidebar_label: Project Template
sidebar_position: 13
---

# papilio-project-template

A PlatformIO project that builds ESP32-S3 firmware and Gowin FPGA gateware together for the Retrocade. The ESP32 talks to the FPGA peripherals over the SPI-to-Wishbone bus. Start new Papilio projects here.

[GitHub: Papilio-Labs/papilio-project-template](https://github.com/Papilio-Labs/papilio-project-template)

## Build

Install [PlatformIO](https://docs.platformio.org/en/latest/core/installation/) and an FPGA toolchain, then:

```bash
pio run -e fpga
pio run -e esp32
```

The FPGA build does not need a prior ESP32 build. The template defaults to the open-source toolchain (`board_build.fpga_toolchain = oss`: Yosys, nextpnr and Apicula from the [OSS CAD Suite](https://github.com/YosysHQ/oss-cad-suite-build/releases)). Set it to `gowin` to use Gowin EDA instead.

## What you edit

| File | What it holds |
|---|---|
| `platformio.ini` | Libraries (`lib_deps`) and board settings |
| `fpga/src/top.v` | Peripheral instances: one `SLOT_CONNECT` per peripheral |
| `fpga/constraints/papilio_retrocade_base.cst` | Pin assignments |
| `src/main.cpp` | Drivers and your application |

PlatformIO brings the libraries in; you write the instances, the addresses and the code that uses them. The starter project has the bus and a register block. To add another peripheral, uncomment its library in `lib_deps`, add its `SLOT_CONNECT` line in `top.v` and its driver in `main.cpp`, using the same slot number in both.

## Upload

The template uploads through the resident Papilio ESP bootloader over USB or WiFi, so no desktop tools are needed for normal uploads. The bootloader must already be on the board (the [Papilio Loader](../papilio-loader/index.md) installs it).

## Libraries

See the [library overview](./) for the libraries and the SPI pins (GPIO 1-4).
