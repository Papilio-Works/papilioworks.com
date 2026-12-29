---
id: wishbone-rgb-led
title: papilio_wishbone_rgb_led
sidebar_label: RGB LED
sidebar_position: 6
---

# papilio_wishbone_rgb_led

WS2812B RGB LED controller with three colour registers and a busy flag.

[GitHub: Papilio-Labs/papilio_wishbone_rgb_led](https://github.com/Papilio-Labs/papilio_wishbone_rgb_led)

## FPGA

```verilog
`SLOT_CONNECT(1, wb_simple_rgb_led, slot1_rgb),
    .led_out(rgb_led)
);
```

On the RetroCade the LED data pin is `P9` (`gateware/constraints/papilio_retrocade.cst`):

```
IO_LOC "led_out" P9;
IO_PORT "led_out" IO_TYPE=LVCMOS33 PULL_MODE=NONE DRIVE=8;
```

The WS2812B timing is derived from the 27 MHz clock.

## Register map (slot base + offset)

| Offset | Name | Access | Description |
|--------|------|--------|-------------|
| 0x00 | LED_GREEN | R/W | Green, 0-255 |
| 0x01 | LED_RED | R/W | Red, 0-255 |
| 0x02 | LED_BLUE | R/W | Blue, 0-255 |
| 0x03 | LED_CTRL | R | Bit 0 = busy |

Any colour write schedules one frame about 37 us later. A write that arrives while a frame is being sent is sent right after it, so the LED always ends up with the latest colour.

## ESP32

```cpp
#include <WishboneSPI.h>
#include <PapilioRGBLed.h>

PapilioRGBLed rgbLed = PapilioRGBLed::fromSlot(1);   // same slot as SLOT_CONNECT

void setup() {
  // fpgaSPI.begin(1, 4, 2, 3); wishboneInit(&fpgaSPI, 3);   // GPIO 1-4, see Overview
  if (rgbLed.begin()) rgbLed.setColorRGB(25, 0, 0);   // dim red
}
```

`setColor(0xGGRRBB)` takes the colour in WS2812B (green, red, blue) order; `setColorRGB(r, g, b)` takes the usual order. `isBusy()` reports a frame in progress.

## Command line

| Command | Description |
|---------|-------------|
| `rgbled status` | Base address and busy flag |
| `rgbled setrgb <r> <g> <b>` | Set the colour |
| `rgbled setcolor 0x<GGRRBB>` | Set the colour in GRB hex |
| `rgbled tutorial` | Tutorial |

See the [overview](./) for the SPI pins (GPIO 1-4) and how to enable the command line.

## Tests

`tests/sim/run_all_sims.py` decodes the 24-bit WS2812B frame from the pin and checks the registers and the busy flag. `tests/hw` has an ESP32 sketch for the reference FPGA design.
