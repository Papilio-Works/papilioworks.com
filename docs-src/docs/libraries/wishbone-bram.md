---
id: wishbone-bram
title: papilio_wishbone_bram
sidebar_label: Block RAM
sidebar_position: 5
---

# papilio_wishbone_bram

Block RAM behind a Wishbone slave port, for memory tests, burst and DMA experiments.

[GitHub: Papilio-Labs/papilio_wishbone_bram](https://github.com/Papilio-Labs/papilio_wishbone_bram)

## FPGA

```verilog
`EXT_CONNECT(wb_bram #(.ADDR_WIDTH(10), .DATA_WIDTH(32)), ext_bram));   // extended tier, 0x2000
```

| Parameter | Default | Meaning |
|-----------|---------|---------|
| `ADDR_WIDTH` | 10 | Word-address bits: 2^ADDR_WIDTH words |
| `DATA_WIDTH` | 32 | Word width |

The ESP32 class stores one byte per word, so `ADDR_WIDTH` 10 gives a 1 KB byte window. 1024 x 32 bits uses 6 of the 46 block RAMs on the GW2A-18. The memory infers block RAM with both the Gowin and the open-source toolchain. No pins, so no constraint file is needed.

## ESP32

```cpp
#include <WishboneSPI.h>
#include <PapilioWbBram.h>

PapilioWbBram bram(0x2000, 1024);   // base address, size in bytes

void setup() {
  // fpgaSPI.begin(1, 4, 2, 3); wishboneInit(&fpgaSPI, 3);   // GPIO 1-4, see Overview
  bram.begin();
  bram.write32(0, 0xDEADBEEF);
  uint32_t v = bram.read32(0);
  bram.fill(16, 8, 0xAA);
}
```

`read8/16/32`, `write8/16/32`, `fill`, `readBlock` and `writeBlock` take byte offsets; out-of-range accesses are ignored.

## Command line

| Command | Description |
|---------|-------------|
| `wb_bram info` | Base address and size |
| `wb_bram read <addr> [8\|16\|32]` | Read |
| `wb_bram write <addr> <value> [8\|16\|32]` | Write |
| `wb_bram dump <start> [length]` | Hex dump |
| `wb_bram fill <start> <end> <value>` | Fill a range |
| `wb_bram tutorial` | Interactive tutorial |

See the [overview](./) for the SPI pins (GPIO 1-4) and how to enable the command line.

## Tests

`tests/sim/run_all_sims.py` covers reset, single and multiple words, byte enables, a 16-word burst, patterns and the last address. `tests/hw` has an ESP32 sketch for the reference FPGA design.
