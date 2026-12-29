---
id: spi-slave
title: papilio_spi_slave
sidebar_label: SPI Slave
sidebar_position: 2
---

# papilio_spi_slave

SPI slave modules for the FPGA and the `PapilioSPI` helper for the ESP32. Most projects get this library through `papilio_wishbone_bus`, which builds on it.

[GitHub: Papilio-Labs/papilio_spi_slave](https://github.com/Papilio-Labs/papilio_spi_slave)

## Gateware

| File | Module | Use |
|------|--------|-----|
| `spi_slave.v` | `spi_slave` | 8, 16 or 32-bit SPI slave with ready/valid handshakes (parameter `TRANSFER_WIDTH`) |
| `spi_slave_fifo.v`, `fifo_sync.v` | | FIFO-buffered variant, also used by the 32-bit bus bridge |
| `spi_bram_controller.v` | | SPI access to a block RAM |
| `spi_wb_bridge.v` | `simple_spi_wb_bridge` | 8-bit SPI-to-Wishbone bridge, 16-bit address |

`simple_spi_wb_bridge` lives only in this library. Frames are `[CMD][ADDR_HI][ADDR_LO][DATA]` with `CMD` 0x00 for a read and 0x01 for a write; the read data comes back in the fourth byte. For new designs use the 32-bit bridge in `papilio_wishbone_bus`.

The slave samples MOSI on the rising edge and shifts MISO on the falling edge, and works up to a 4 MHz SPI clock with a 27 MHz system clock.

## Pins and constraints

`gateware/constraints/papilio_retrocade.cst` maps the four SPI signals.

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

## ESP32

`PapilioSPI` wraps an `SPIClass` for 8, 16 and 32-bit transfers (SPI mode 1, MSB first). See the examples `loopback_test`, `bram_interface` and `burst_transfers` in the repository.

## Tests

`tests/sim/run_all_sims.py` runs self-checking Icarus Verilog testbenches for `spi_slave` and `simple_spi_wb_bridge`.
