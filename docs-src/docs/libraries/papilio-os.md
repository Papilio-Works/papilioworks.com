---
id: papilio-os
title: papilio_os
sidebar_label: Papilio OS
sidebar_position: 8
---

# papilio_os

An optional command line for Papilio libraries, on the ESP32's USB serial port. Libraries register their commands automatically, so every library you add shows up in the same console. The same port also speaks a JSON protocol that AI assistants use through the [Papilio Loader](../papilio-loader/mcp-board-tools.md).

[GitHub: Papilio-Labs/papilio_os](https://github.com/Papilio-Labs/papilio_os)

## Turn it on

`ENABLE_PAPILIO_OS` must be a **build flag**, not a `#define` in the sketch: the library plugins are in `.cpp` files and only see flags from `build_flags`.

```ini
build_flags = -DENABLE_PAPILIO_OS
monitor_filters = colorize
```

```cpp
#include <PapilioOS.h>

void setup() {
  Serial.begin(115200);
  PapilioOS.begin();
}

void loop() {
  PapilioOS.handle();
}
```

Press **ESC** in the serial monitor (or type `papilio`) to enter the command line.

## What you get

- Tab completion, command history (Ctrl+B and Ctrl+N), aliases and colours
- `help` and `modules` to see what the libraries registered
- Interactive `tutorial` commands from the libraries
- No code at all when `ENABLE_PAPILIO_OS` is off

## Machine mode

Besides the command line, Papilio OS answers framed JSON lines that start with `@papilio `. A program can list commands, call them, pause the sketch and set breakpoints without parsing human output. See [AI Board Tools](../papilio-loader/mcp-board-tools.md#the-papilio-protocol) for the protocol and the safety rules. Build with `-DPAPILIO_OS_MACHINE_READONLY` to make a firmware refuse calls to commands that are not marked read-only.

## Add commands from your own library

A plugin registers commands with names, argument specs and a read-only flag when `ENABLE_PAPILIO_OS` is defined. `papilio_lib_template` has a complete example.

## Libraries that use it

Every Papilio library page lists its commands in a "Command line" section, for example [Block RAM](./wishbone-bram.md#command-line).
