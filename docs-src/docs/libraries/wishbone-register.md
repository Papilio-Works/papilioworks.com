---
id: wishbone-register
title: papilio_wishbone_register
sidebar_label: Register Block
sidebar_position: 4
---

# papilio_wishbone_register

Sixteen read/write registers behind a Wishbone slave port: the simplest peripheral, used for bring-up, tests and reference designs.

[GitHub: Papilio-Labs/papilio_wishbone_register](https://github.com/Papilio-Labs/papilio_wishbone_register)

## FPGA

```verilog
`SLOT_CONNECT(0, wb_register_block, slot0_regs));
`SLOT_CONNECT(2, wb_register_block #(.DATA_WIDTH(16)), slot2_regs));
```

| Parameter | Default | Meaning |
|-----------|---------|---------|
| `ADDR_WIDTH` | 4 | 2^ADDR_WIDTH registers |
| `DATA_WIDTH` | 8 | Bits stored per register (8, 16, 24, 32) |
| `RESET_VALUE` | 0 | Value after reset |

No pins, so no constraint file is needed.

## Register map

| Offset | Access | Description |
|--------|--------|-------------|
| 0x00-0x0F | R/W | General-purpose registers |

## ESP32

```cpp
#include <WishboneSPI.h>
#include <PapilioWbRegister.h>

PapilioWbRegister regs(0x0000);   // slot 0

void setup() {
  // fpgaSPI.begin(1, 4, 2, 3); wishboneInit(&fpgaSPI, 3);   // GPIO 1-4, see Overview
  regs.begin();
  regs.writeReg(0, 0x42);
  uint8_t v = regs.readReg(0);
}
```

## Command line

| Command | Description |
|---------|-------------|
| `wb_register status` | Base address and status |
| `wb_register list` | Show registers 0x00-0x0F |
| `wb_register read <addr>` | Read a register |
| `wb_register write <addr> <value>` | Write a register |
| `wb_register tutorial` | Interactive tutorial |

See the [overview](./) for the SPI pins (GPIO 1-4) and how to enable the command line.

## Tests

`tests/sim/run_all_sims.py` checks reset values, write and readback of all registers, byte-select gating and reset. `tests/hw` has an ESP32 sketch for the reference FPGA design.
