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

With the Gowin toolchain, put all pins of the project in one `.cst` file. Gowin EDA reads only one of several and places the other pins anywhere, without an error.

### Open-source toolchain

Build with `board_build.fpga_toolchain = oss` and platform-gowin 1.4.0 or later, and keep `IO_TYPE=LVCMOS33D` on the TMDS pins, as `papilio_retrocade.cst` does. Older platform versions build without an error, but the board shows no picture: `gowin_pack` drives the TMDS pairs differently from Gowin EDA. **Check the picture on the board after every open-source build.** A finished build and a good Fmax say nothing about the output pins.

Without audio the stream is HDMI (with the AVI InfoFrame), not DVI. In the board test a capture device locked onto a plain DVI stream on about one load in five, with both toolchains. Set `HDMI_MODE` to 0 on `papilio_hdmi_wb` for a DVI stream, for a display that wants it.

### Address window

The peripheral takes 32 KB of the extended tier: **0x2000-0x9FFF** on the bus. Inside the window:

| Offset | Content |
|--------|---------|
| `0x0000` | Video mode: 0 test pattern, 1 text, 2 framebuffer |
| `0x0004-0x000D` | Audio registers, only with `ENABLE_AUDIO` (see [Audio over HDMI](#audio-over-hdmi)) |
| `0x0010` | Test pattern: 0 colour bars, 1 grid, 2 grayscale ramp |
| `0x0020-0x00FF` | Text mode registers and character RAM |
| `0x0100-0x4BFF` | Framebuffer, one RGB332 byte per pixel (160 x 120) |

The peripheral enforces the window: requests outside 0x2000-0x9FFF are acknowledged with data 0 and never reach the video core.

The simple SPI bridge (legacy mode) moves one byte per transfer, so burst-based calls (`clearFramebuffer`, `drawColorBars`, `fillRect`) need the shared-bus design.

The bus addresses `0x0000-0xFFFF`, so other extended-tier peripherals sit above the window: DDR3 at `0xA000-0xB0FF` and SDRAM at `0xC000-0xC4FF` by default, which leaves `0xB100-0xBFFF` and `0xC500-0xFFFF` free for another extended-tier peripheral (for example block RAM) behind the extended-tier router.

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

## Audio over HDMI

From version 0.3.0 the block can send 16-bit stereo sound at 48 kHz with the picture. It is off by default; without it the output is the same as in earlier versions. Set `ENABLE_AUDIO` to 1 and connect a sound source:

```verilog
`EXT_CONNECT(papilio_hdmi_wb #(.BASE_ADDR(16'h2000), .ENABLE_AUDIO(1)), ext_hdmi),
    .audio_clk(clk),          // clock of the three signals below
    .pcm_l(pcm_l),            // signed 16-bit samples
    .pcm_r(pcm_r),
    .pcm_valid(pcm_valid),    // high for one clock per stereo sample
    .O_tmds_clk_p(O_tmds_clk_p),
    .O_tmds_clk_n(O_tmds_clk_n),
    .O_tmds_data_p(O_tmds_data_p),
    .O_tmds_data_n(O_tmds_data_n)
);
```

The samples must average exactly 48 kHz and be timed from the 27 MHz board clock. The monitor rebuilds the audio clock from the pixel clock, so samples timed from another crystal slowly drift and click.

To try it, build `examples/HdmiAudioTone`. It plays a 1 kHz test tone from `papilio_hdmi_tone.v`.

On the ESP32:

```cpp
if (hdmi.hasAudio()) {                       // false when the FPGA design has no audio
  hdmi.setAudioMute(true);                   // sends silence, the monitor keeps the audio signal
  PapilioHdmiAudioStatus s = hdmi.getAudioStatus();
  Serial.println(s.samples);                 // goes up by 48000 per second
}
```

| Offset | Content |
|--------|---------|
| `0x0004` | Audio control: bit 0 mute |
| `0x0005` | Audio status: bit 7 audio built in, bit 1 sending, bit 0 muted |
| `0x0006-0x0009` | Samples sent, 32 bits, low byte first. Reading `0x0006` holds the counter and last sample until the next read of it |
| `0x000A-0x000D` | Last sample sent, left then right, low byte first. Updated every 4 samples |

The HDMI packet code comes from [hdl-util/hdmi](https://github.com/hdl-util/hdmi) by Sameer Puri, used under the MIT licence.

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
| `hdmi audio` | Audio status: sending, muted, samples sent |
| `hdmi mute [on\|off]` | Mute the HDMI audio |
| `hdmi tutorial` | Interactive tutorial (one step per Enter) |

Needs `-DENABLE_PAPILIO_OS` as a build flag and `papilio_os` 0.3.0 or newer. See the [overview](./) for the SPI pins (GPIO 1-4) and how to enable the command line.

## Tests

`tests/sim` has a testbench for each video mode that scans 720p frames and checks the pixels, and a decoder that checks the HDMI audio stream sample by sample. `tests/hw` has a reference FPGA design (register block plus HDMI) and an ESP32 sketch that checks the registers of all three modes and shows each one on screen for capture.
