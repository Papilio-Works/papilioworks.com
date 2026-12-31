---
id: wishbone-ddr3
title: papilio_wishbone_ddr3
sidebar_label: DDR3
sidebar_position: 10
---

# papilio_wishbone_ddr3

The 128 MB DDR3 of the Tang Primer 20K module on the Retrocade, as a Papilio library: PHY with start-up and read training, a controller, a Wishbone slave for the ESP32, a hardware memory test, an ESP32 API and a [Papilio OS](./papilio-os.md) command line.

[GitHub: Papilio-Labs/papilio_wishbone_ddr3](https://github.com/Papilio-Labs/papilio_wishbone_ddr3)

:::info[Early release]
Version 0.x. It was simulated, fitted with the Gowin tools and run on a Retrocade in December 2026 (training, address and data lines, all four verify patterns over the full 128 MB). One controller port is validated; two to four ports are experimental. Check the repository README for the current status.
:::

## Pieces

| Layer | Use it when |
|---|---|
| `papilio_ddr3_init` (PLL, PHY, training) | you bring your own scheduler |
| `papilio_ddr3_ctrl` | a core needs DDR3 as a RAM with valid/ready ports |
| `papilio_ddr3_wb` | the ESP32 should read, write or test it |
| `PapilioDdr3`, `PapilioDdr3OS` | the C++ API and the `ddr3` command line |

The memory is 64 M words of 16 bits (26-bit word address). The controller closes the page after every access and refreshes by itself.

## Build setup

DDR3 builds with **Gowin EDA only**. The open-source flow (Yosys and nextpnr) can't place the DDR3 PHY, so a project that includes this library must set `board_build.fpga_toolchain = gowin`. The PHY is SystemVerilog in `.v` files, so also turn on the SystemVerilog standard in `platformio.ini`:

```ini
[env:fpga]
board_build.fpga_toolchain = gowin
board_build.verilog_std = sysv2017
```

Copy `papilio_retrocade.cst` and `.sdc` from the library's `gateware/constraints/` into `fpga/constraints/`. The `verilog_std` option needs a [platform-gowin](./platform-gowin) newer than v1.4.0.

## ESP32

```cpp
PapilioDdr3 ddr3(0xA000);          // extended-tier base address
ddr3.begin();                      // waits for start-up and training
ddr3.writeWord(0x1000, 0xBEEF);
uint16_t v = ddr3.readWord(0x1000);
bool ok = ddr3.verify(DDR3_PAT_ADDR, 0, DDR3_TOTAL_WORDS);   // the FPGA tests the memory by itself
```

## Command line

`ddr3 status`, `train`, `read`, `write`, `fill`, `dump`, `verify` and `tutorial`.

## Licence

`library.json` says `MIT AND Apache-2.0`. Read the file headers for the terms of each part.
