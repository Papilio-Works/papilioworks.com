---
id: wishbone-audio
title: papilio_wishbone_audio
sidebar_label: Audio
sidebar_position: 7
---

# papilio_wishbone_audio

Retro sound chips in the FPGA, played from the ESP32 over the Wishbone bus: the **SID 6581** (Commodore 64), the **YM2149** (Atari ST, ZX Spectrum 128) and the **POKEY** (Atari 8-bit). A mixer with volume and mute feeds a sigma-delta DAC on the RetroCade audio jack. The library also plays `.sid` files (it emulates the 6502 on the ESP32) and `.ymd` register dumps.

[GitHub: Papilio-Labs/papilio_wishbone_audio](https://github.com/Papilio-Labs/papilio_wishbone_audio)

## FPGA

One module holds everything. Put it in a slot of the bus:

```verilog
`SLOT_CONNECT(2, papilio_audio_wb, slot2_audio),   // slot 2, 0x0200
    .AUDIO_T(AUDIO_T),
    .AUDIO_R1(AUDIO_R1)
);
```

Copy `gateware/constraints/papilio_retrocade.cst` into `fpga/constraints/` of your project: it places the audio jack pins (`AUDIO_T` R13, `AUDIO_R1` T14). The design needs the 27 MHz board clock. The SID, YM2149 and POKEY are VHDL; the open-source flow converts them with GHDL while it builds, so GHDL must be available (on Windows install it with `winget install ghdl.ghdl.ucrt64.mcode`). Use `board_build.fpga_exclude_sources = */gateware/archive/*`.

### Address block

The block takes slot 2: **0x0200-0x027F**. It never overlaps the HDMI window (0x2000-0x9FFF) or the SDRAM and DDR3 windows. To use another slot change the number in `SLOT_CONNECT` and define `PAPILIO_AUDIO_BASE_ADDR` in the firmware.

| Offset | Content |
|--------|---------|
| `0x00-0x1F` | SID 6581 registers |
| `0x20-0x2D` | YM2149 registers 0-13 |
| `0x40-0x4F` | POKEY registers |
| `0x60` | Mixer control: bit 0 on, bit 1 SID, bit 2 YM2149, bit 3 POKEY, bit 7 mute |
| `0x61` | Master volume (0-255) |
| `0x62`, `0x63`, `0x64` | SID, YM2149, POKEY volume (0-255) |
| `0x65` | Mixer status (read only) |
| `0x66` | **Level meter** (read only): size of the mixed signal over the last 10 ms, 0 = silence |
| `0x70` | ID, reads `0xA1` |

All registers are bytes: use `wishboneWrite8` and `wishboneRead8`. The level meter lets a program, or an AI assistant, check that sound is playing without a speaker. The full register map is in `gateware/README.md`.

## ESP32

```cpp
#include <SPI.h>
#include <WishboneSPI.h>
#include <PapilioAudio.h>

SPIClass fpgaSPI;
SID6581 sid(WB_AUDIO_SID_BASE);
YM2149 ym(WB_AUDIO_YM2149_BASE);
AudioMixer mixer(WB_AUDIO_MIXER_BASE);

void setup() {
  fpgaSPI.begin(1, 4, 2, 3);               // GPIO 1-4, see Overview
  wishboneInit(&fpgaSPI, 3);
  mixer.begin();

  sid.begin();
  sid.setVolume(15);
  sid.V1.setSawtooth(true);
  sid.V1.setEnvelopeSustain(15);
  sid.V1.setNote(60, true);                // middle C

  ym.begin();
  ym.V1.setTone(true);
  ym.V1.setNote(69);                       // A4
  ym.V1.setVolume(15);
}
```

`papilioAudioPresent()` reads the ID register and tells you whether the audio gateware is loaded. `SIDPlayer` and `YMPlayer` play `.sid` and `.ymd` files from memory or LittleFS (see the `sid_player` and `ym_player_demo` examples).

## Command line

| Command | Description |
|---------|-------------|
| `audio status` | Gateware ID and mixer state |
| `audio sid <note\|off> [saw\|tri\|pulse\|noise]` | MIDI note on SID voice 1 |
| `audio ym <note\|off>` | MIDI note on YM2149 channel A |
| `audio pokey <divider\|off>` | Pure tone on POKEY channel 1 |
| `audio volume <0-255>` | Master volume |
| `audio mute [0\|1]` | Mute or unmute |
| `audio stop` | Silence all chips |
| `audio tutorial` | Interactive tutorial (one step per Enter) |

Needs `-DENABLE_PAPILIO_OS` as a build flag and `papilio_os` 0.4.0 or newer. See the [overview](./) for the SPI pins (GPIO 1-4) and how to enable the command line. With the Papilio Loader MCP an AI assistant can call the same commands and read register `0x0266` to hear whether a tone is playing.

## Licences

The SID VHDL is open source: Jan Derogee's core with the filter by Alvaro Lopes (FreeBSD licence). The YM2149 and POKEY are MikeJ's models (BSD-style licence). The library itself is GPL-3.0. Each source file carries its notice; `gateware/README.md` lists them.

## Tests

`tests/sim` simulates the whole top module over the bus: it measures the pitch of the SID, YM2149 and POKEY on the chip outputs and checks the mixer and the level meter. `tests/hw` has a reference FPGA design (register block plus audio) and an ESP32 sketch that plays a tone from each chip and reads the level meter.

### Hardware result

The `tests/hw` test passes on a RetroCade board (15 checks, a tone from each chip), both with the audio library alone and in one design together with HDMI, the RGB LED and the register block.
