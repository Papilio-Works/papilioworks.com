---
id: dev-tools
title: papilio_dev_tools
sidebar_label: Dev Tools
sidebar_position: 12
---

# papilio_dev_tools

Tools for developing and testing Papilio libraries: simulation runners, a VCD parser, test templates and guides. It also carries the notes an AI assistant needs to run these workflows (`AI_SKILL.md`).

[GitHub: Papilio-Labs/papilio_dev_tools](https://github.com/Papilio-Labs/papilio_dev_tools)

## Install

You need Python 3.8 or newer and Icarus Verilog (`iverilog` and `vvp`). Hardware tests also need PlatformIO; GTKWave is optional. On Windows, the OSS CAD Suite provides Icarus Verilog. The repository README has the steps for Windows, macOS and Linux.

Check it works:

```bash
iverilog -V
python tests/sim/run_all_sims.py
```

## What is in it

| Tool | What it does |
|---|---|
| `scripts/parse_vcd.py` | Reads a VCD file as text or JSON, and writes filtered VCDs for GTKWave |
| `scripts/run_sim.py` | Cross-platform simulation runner |
| `tests/sim/run_all_sims.py` | Runs this library's simulations, or those of other libraries with `--libraries` |
| `docs/` | Guides for simulation, VCD analysis, testing and integration patterns |

`python run_all_tests.py` runs the simulation and hardware tests together.
