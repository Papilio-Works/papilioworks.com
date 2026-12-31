---
id: platform-gowin
title: platform-gowin
sidebar_label: Gowin Platform
sidebar_position: 14
---

# platform-gowin

The PlatformIO platform that builds Gowin FPGA projects: pure FPGA (Verilog, SystemVerilog, VHDL) and dual-target projects with an ESP32 and an FPGA in one project. It is what makes `pio run -e fpga` work in the [project template](./project-template.md).

[GitHub: Papilio-Labs/platform-gowin](https://github.com/Papilio-Labs/platform-gowin)

## Install

```ini
[env:fpga]
platform = https://github.com/Papilio-Labs/platform-gowin.git
board = papilio_retrocade_fpga
framework = hdl
```

Then choose a toolchain:

- **Open source:** `board_build.fpga_toolchain = oss`. Needs the OSS CAD Suite (set `OSS_CAD_SUITE` or `board_build.oss_cad_suite_path`).
- **Gowin EDA:** the default. Install Gowin EDA Educational and, if it is not in a standard place, set `GOWIN_HOME`.

## Build options

Set these per environment as `board_build.<name>`:

| Option | Values | What it does |
|---|---|---|
| `use_sspi_as_gpio`, `use_mspi_as_gpio`, `use_jtag_as_gpio`, `use_ready_as_gpio`, `use_done_as_gpio` | `1` | Use that configuration pin as regular I/O |
| `verilog_std` | `v2001`, `sysv2017` | Verilog language standard for Gowin synthesis. Needed by [papilio_wishbone_ddr3](./wishbone-ddr3). The open-source flow ignores it |

## Features

- Finds HDL sources by itself, including mixed Verilog and VHDL projects
- Keeps IP cores you add in a Gowin project
- Uploads through the resident Papilio ESP bootloader over USB serial (`upload_protocol = papilio_serial`) or HTTP (`papilio_ota`), as well as legacy programmers
- Supports the GW1N, GW2A and GW5A families and the Papilio RetroCade board

Check the picture on the board after every open-source HDMI build: a build that passes does not show that the HDMI pins are driven correctly.

See the repository README for upload options and recovery details.
