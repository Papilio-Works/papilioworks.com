---
id: lib-template
title: papilio_lib_template
sidebar_label: Library Template
sidebar_position: 11
---

# papilio_lib_template

The starting point for a new Papilio library. Copy it, rename it, and you have the layout every Papilio library follows: gateware, an ESP32 class, a Papilio OS plugin, an example, simulation and hardware tests, `AI_SKILL.md` and `library.json`.

[GitHub: Papilio-Labs/papilio_lib_template](https://github.com/Papilio-Labs/papilio_lib_template)

## What is in it

| Part | Purpose |
|---|---|
| `gateware/` | A Wishbone slave module that works in any bus slot, and a constraint folder |
| `src/` | An ESP32 class with `fromSlot(n)` and a [Papilio OS](./papilio-os.md) plugin |
| `examples/TemplateCLI` | An example with both the API and the command line |
| `tests/sim`, `tests/hw` | Simulation tests and a hardware test |
| `AI_SKILL.md` | Notes for AI assistants working on the library |
| `library.json` | The PlatformIO metadata: version, dependencies, licence |

## Using it

The module and the example use bus slot 1 (`0x0100`): `SLOT_CONNECT(1, papilio_template, ...)` in `top.v` and `PapilioTemplate::fromSlot(1)` in the sketch. The SPI link to the FPGA uses GPIO 1-4. `TEMPLATE_README.md` in the repository describes the full workflow.

The README of the template is full of `TODO` markers on purpose: replace each one when you write your library.
