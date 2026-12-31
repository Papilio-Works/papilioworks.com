---
id: mcp-board-tools
title: AI Board Tools (MCP)
sidebar_label: AI Board Tools
sidebar_position: 6
---

# AI Board Tools (MCP)

The Desktop App's MCP server can do more than flash a board. From Loader 0.5.7 an AI assistant can also talk to the program running on the board, read and write the Wishbone bus, and look at the HDMI picture. This page lists those tools, explains the `@papilio` protocol behind them, and describes the safety rules.

For the connection address and the flashing tools, see [API & Automation](./api-and-automation.md).

---

## What an assistant can do

| Group | Tools | What they do |
|---|---|---|
| Session | `app_connect`, `app_disconnect`, `app_status` | Open the board's USB console and check whether a Papilio OS app is running. Close it again so other programs can use the port. |
| Commands | `app_list_commands`, `app_call`, `app_raw` | List the app's commands, run one by name, or send one command line exactly as typed in its CLI. |
| Generated tools | one per app command, for example `rgbled_setrgb` | After `app_connect`, every command the app registers appears as its own tool, with its arguments. The list refreshes when the app changes. |
| Wishbone bus | `wishbone_read`, `wishbone_write`, `wishbone_dump` | Read or write one address (0x0000-0xFFFF) or burst-read up to 256 words. |
| Pause and breakpoints | `app_breakpoints` and the pause, resume and continue tools | Stop the sketch at a named breakpoint and continue it. |
| App log | `app_log_read`, `app_log_wait` | Read what the app prints, or wait for a line that matches a pattern. |
| Seeing the screen | `capture_hdmi`, `list_capture_sources`, `set_capture_source`, `set_capture_crop`, `clear_capture_crop` | Return a frame of the HDMI picture as an image the assistant can look at, from OBS or an FFmpeg capture device. |
| Flashing and cores | `flash_device`, `flash_device_ota`, `install_core`, `load_game`, `upload_rom`, `board_osd`, `board_send_keys` | Program the board and drive FPGA-Companion. See [API & Automation](./api-and-automation.md). |

The app tools need a sketch that uses [papilio_os](https://github.com/Papilio-Labs/papilio_os) 0.4.0 or later and calls `handle()` in its loop. A board running FPGA-Companion or sitting in the resident loader answers `app_connect` with "no Papilio OS app", and the flashing and core tools still work.

---

## The @papilio protocol

Papilio OS speaks a framed JSON protocol on the board's USB serial port. The CLI keeps working for people; the protocol is for programs.

- A request is one line that starts with `@papilio ` followed by one JSON object with a numeric `id` and an `op`. A request line is at most 512 bytes.
- Every reply is one line that starts with `@papilio ` and carries the same `id`. Any other line is ordinary output and is ignored by the protocol, so the sketch's own prints do not get mixed up with replies.
- `hello` returns the protocol version, the Papilio OS version, the build, the read-only flag, the number of commands and whether the sketch is paused.
- `list` returns the visible commands (module, command, help, read-only flag and arguments). A long list is split with `"next"`.
- `call` runs a command and returns `status` and the printed `output` (at most 1200 bytes, then `"truncated":true`). Arguments cannot contain spaces.
- `status` is one of `ok`, `empty`, `unknown`, `bad_args`, `not_read_only`, `hidden`, `busy`, `too_long`, `bad_request`.
- Events such as a breakpoint arrive as `@papilio {"event":"breakpoint","name":"loop"}`.

Example exchange:

```
@papilio {"id":1,"op":"hello"}
@papilio {"id":1,"ok":true,"protocol":1,"os":"0.4.0","commands":12,"paused":false}
@papilio {"id":2,"op":"call","module":"rgbled","command":"setrgb","args":["25","0","25"]}
@papilio {"id":2,"ok":true,"status":"ok","output":"..."}
```

---

## Safety model

- **Local only.** The server listens on `127.0.0.1`, so only programs on your own computer can use it.
- **Honest tool labels.** Each tool tells the assistant whether it only reads or changes state, using the standard MCP read-only hint. Generated tools take that from the command's read-only flag. Reading tools such as `wishbone_read`, `app_status` and `capture_hdmi` are read-only; `wishbone_write`, `app_raw` and flashing are not.
- **Hidden commands.** A sketch can register a command as hidden. Hidden commands and the built-in CLI commands are not listed and cannot be called. Interactive tutorials should be hidden.
- **Read-only firmware.** A sketch built with `-DPAPILIO_OS_MACHINE_READONLY` refuses every call to a command that is not registered as read-only.
- **Replacing a core needs consent.** `install_core` and `load_game` do not replace the running core unless the assistant passes `allow_core_switch=true`, which it should only do after you agree.
- **Recovery needs consent.** Flashing checks the board's identity. Clearing the OTA metadata during a USB recovery requires `allow_ota_metadata_reset=true`, and `force` cannot bypass that.
- **One program per port.** The app session owns the USB console while it is open. A flash or a reset closes it first and reopens it afterwards. If another program holds the port, the tool says `port_busy`; close the other program or call `app_disconnect`.
- **OBS password.** The OBS WebSocket password used by `capture_hdmi` is stored in the Loader's settings file and is never shown to the assistant.

:::tip
Ask the assistant to read first (`wishbone_read`, `app_list_commands`) before it writes. Most assistants will ask you to confirm tools that change state.
:::

---

## Next Step

**[API & Automation →](./api-and-automation.md)** for the connection address and flashing tools.
