---
id: wishbone-sdram
title: papilio_wishbone_sdram
sidebar_label: SDRAM
sidebar_position: 9
---

# papilio_wishbone_sdram

The 32 MB SDRAM of the Retrocade (Winbond W9825G6KH-6) behind the Wishbone bus: HDMI frame buffers, capture buffers and large storage.

[GitHub: Papilio-Labs/papilio_wishbone_sdram](https://github.com/Papilio-Labs/papilio_wishbone_sdram)

:::warning[One file is GPL-3.0]
The library is MIT, but `gateware/papilio_sdram_ctrl.v` derives from nand2mario's `sdram.v` and stays **GPL-3.0** (see its header). A design that includes that file is bound by the GPL-3.0 terms.
:::

## Features

- 32 MB: 4 banks x 8192 rows x 512 columns x 16 bits
- 54 MHz SDRAM clock from a dedicated PLL (27 MHz x 2), CAS latency 2, verified on the Retrocade with both the Gowin and the open-source flow
- The command engine used by the Mega Drive and SNES cores: single-word accesses with auto-precharge
- A hardware memory test (four patterns) that runs inside the FPGA
- A paged 256-word window for streaming transfers

## Where it sits on the bus

The SDRAM wrapper is an extended-tier device at `0xC000` by default (window `0xC000-0xC4FF`). That is above the [HDMI](./wishbone-hdmi) window (`0x2000-0x9FFF`) and the [DDR3](./wishbone-ddr3) window (`0xA000-0xB0FF`), so all three can be in one design. Change `BASE_ADDR` in `top.v` and the base address in `PapilioSdram` together if you need another place.

## ESP32

```cpp
#include <SPI.h>
#include <PapilioSdram.h>

SPIClass fpgaSPI;
PapilioSdram sdram(0xC000);       // extended-tier base address

void setup() {
  fpgaSPI.begin(1, 4, 2, 3);       // GPIO 1-4
  wishboneInit(&fpgaSPI, 3);
  while (!sdram.isReady()) delay(1);
  sdram.writeWord(0x000000, 0xBEEF);
  uint16_t v = sdram.readWord(0x000000);
  sdram.fill(0x010000, 1024, 0x0000);
  bool ok = sdram.verify(SDRAM_PAT_ADDR, 0, 4096);
}
```

Addresses are word addresses (0 to 0xFFFFFF). `writeBlock` and `readBlock` handle page borders. The verify patterns are `SDRAM_PAT_WALKING`, `SDRAM_PAT_ADDR`, `SDRAM_PAT_RANDOM` and `SDRAM_PAT_FILL`.

## Command line

With [papilio_os](./papilio-os.md) the library adds `sdram` commands for status, read, write, fill, dump and verify, plus a tutorial.

## Faster memory

For 128 MB at higher bandwidth, see [papilio_wishbone_ddr3](./wishbone-ddr3.md).
