---
id: wishbone-bus
title: papilio_wishbone_bus
sidebar_label: Wishbone Bus
sidebar_position: 3
---

# papilio_wishbone_bus

The SPI-to-Wishbone bus that connects the ESP32-S3 to peripherals in the FPGA. This is the library the project template is built on.

[GitHub: Papilio-Labs/papilio_wishbone_bus](https://github.com/Papilio-Labs/papilio_wishbone_bus)

## Gateware

| Module | Use |
|--------|-----|
| `pwb_wb_system` | Canonical top: reset generator, SPI bridge and interconnect in one module |
| `pwb_spi_wb_bridge` | 32-bit SPI-to-Wishbone bridge with 8/16/24/32-bit transfers, burst mode and FIFO buffering |
| `pwb_wb_interconnect` | Address decoding for the slots and the extended tier |
| `pwb_wb_ext_router` | Optional router that shares the extended tier between several peripherals |
| `pwb_bus_wires.vh` | Wires and the `SLOT_CONNECT`, `EXT_CONNECT` and `EXT_SLOT_CONNECT` macros |

Old copies of the 8-bit bridge are kept in `gateware/archive/` and are not built.

## Address map

| Range | Use |
|-------|-----|
| `0x0000-0x1FFF` | Slots 0-31, 256 bytes each (`n x 0x100`); slot 0 is reserved for the system |
| `0x2000-0xFFFF` | Extended tier for larger peripherals |

## Wiring a peripheral

```verilog
`SLOT_CONNECT(1, wb_simple_rgb_led, slot1_rgb),
    .led_out(rgb_led)
);
`EXT_CONNECT(wb_bram #(.ADDR_WIDTH(10)), ext_bram));   // needs ,`PWB_EXT_PORTS in pwb_wb_system
```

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

`gateware/constraints/papilio_retrocade.cst` contains these pin assignments.

## ESP32 API

```cpp
#include <WishboneSPI.h>

SPIClass fpgaSPI;

void setup() {
  fpgaSPI.begin(1 /*CLK*/, 4 /*MISO*/, 2 /*MOSI*/, 3 /*CS*/);
  wishboneInit(&fpgaSPI, 3);
  wishboneWrite8(0x0003, 0x12);
  uint8_t v = wishboneRead8(0x0003);
  wishboneWrite32(0x0200, 0xDEADBEEF);
}
```

`wishboneSlotBaseAddress(slot, base)` turns a slot number into a byte address. Burst helpers (`wishboneWriteBurst32`, ...) move many words in one transaction.

## Tests

* `tests/sim/run_all_sims.py`: testbenches for the bridge, the interconnect and the extended-tier router.
* `tests/hw`: ESP32 regression sketch and the reference FPGA design shared by the register, BRAM and RGB LED hardware tests.
