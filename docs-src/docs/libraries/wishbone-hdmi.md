---
id: wishbone-hdmi
title: papilio_wishbone_hdmi
sidebar_label: HDMI video
sidebar_position: 6
---

# papilio_wishbone_hdmi

HDMI video output at 1280 x 720, 60 Hz, controlled from the ESP32 over the Wishbone bus. Three video modes switch at run time: test patterns, an 80 x 26 text screen and a 160 x 120 framebuffer. The TMDS encoder and serialisers are open source; no Gowin DVI IP is needed.

[GitHub: Papilio-Labs/papilio_wishbone_hdmi](https://github.com/Papilio-Labs/papilio_wishbone_hdmi)

## FPGA

```verilog
`EXT_CONNECT(papilio_hdmi_wb #(.BASE_ADDR(16'h2000)), ext_hdmi),   // extended tier, 0x2000
    .O_tmds_clk_p(O_tmds_clk_p),
    .O_tmds_clk_n(O_tmds_clk_n),
    .O_tmds_data_p(O_tmds_data_p),
    .O_tmds_data_n(O_tmds_data_n)
);
```

Copy `gateware/constraints/papilio_retrocade.cst` into `fpga/constraints/` of your project: it places the TMDS pairs (clock P6/T6, data 0 P8/T8, data 1 T11/P11, data 2 R11/T12). The design uses the 27 MHz board clock and builds the 74.25 MHz pixel clock and 371.25 MHz bit clock with the on-chip PLL.

### Address window

The peripheral takes 32 KB of the extended tier: **0x2000-0x9FFF** on the bus. Inside the window:

| Offset | Content |
|--------|---------|
| `0x0000` | Video mode: 0 test pattern, 1 text, 2 framebuffer |
| `0x0010` | Test pattern: 0 colour bars, 1 grid, 2 grayscale ramp |
| `0x0020-0x00FF` | Text mode registers and character RAM |
| `0x0100-0x4BFF` | Framebuffer, one RGB332 byte per pixel (160 x 120) |

The peripheral enforces the window: requests outside 0x2000-0x9FFF are acknowledged with data 0 and never reach the video core.

The simple SPI bridge (legacy mode) moves one byte per transfer, so burst-based calls (`clearFramebuffer`, `drawColorBars`, `fillRect`) need the shared-bus design.

SDRAM and DDR3 live in the large tier (0x01_0000 and up), so they cannot overlap the window. `0xA000-0xFFFF` stays free for another extended-tier peripheral (for example block RAM) behind the extended-tier router.

## ESP32

```cpp
#include <SPI.h>
#include <WishboneSPI.h>
#include <PapilioHdmi.h>

SPIClass fpgaSPI;
PapilioHdmi hdmi(PAPILIO_HDMI_BASE_ADDR);   // 0x2000

void setup() {
  fpgaSPI.begin(1, 4, 2, 3);                // GPIO 1-4, see Overview
  wishboneInit(&fpgaSPI, 3);
  hdmi.begin();

  hdmi.setPattern(0);                       // colour bars
  hdmi.enableTextMode();
  hdmi.clearScreen();
  hdmi.setTextColor(HDMI_COLOR_YELLOW, HDMI_COLOR_BLUE);
  hdmi.setCursor(0, 0);
  hdmi.println("Hello, Papilio!");

  hdmi.enableFramebuffer();
  hdmi.drawColorBars();
  hdmi.setPixel(80, 60, 0xE0);              // RGB332: red
}
```

Text colours are the 16 `HDMI_COLOR_*` values; the cursor runs 0-79 across and 0-25 down. The Adafruit GFX, U8g2, LVGL and TFT_eSPI adapters (`HQVGA_*.h`) need their own libraries in `lib_deps`.

## Command line

| Command | Description |
|---------|-------------|
| `hdmi status` | Video mode, test pattern, cursor |
| `hdmi pattern <0-3>` | 0 bars, 1 grid, 2 grayscale, 3 text mode |
| `hdmi text <message>` | Write text (switches to text mode) |
| `hdmi clear` | Clear the text screen |
| `hdmi color <fg> [bg]` | Text colours 0-15 |
| `hdmi cursor <x> <y>` | Cursor position |
| `hdmi fb [bars\|clear [c]\|pixel x y c\|fill x y w h c]` | Framebuffer |
| `hdmi tutorial` | Interactive tutorial (one step per Enter) |

Needs `-DENABLE_PAPILIO_OS` as a build flag and `papilio_os` 0.3.0 or newer. See the [overview](./) for the SPI pins (GPIO 1-4) and how to enable the command line.

## Tests

`tests/sim` has a testbench for each video mode that scans 720p frames and checks the pixels. `tests/hw` has a reference FPGA design (register block plus HDMI) and an ESP32 sketch that checks the registers of all three modes and shows each one on screen for capture.
