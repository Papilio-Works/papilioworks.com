---
id: pair-your-controller
title: Pair Your Controller
sidebar_label: Pair Your Controller
sidebar_position: 5
---

# Pair Your Controller

FPGA-Companion supports Bluetooth BLE gamepads out of the box. USB HID keyboards and gamepads are also supported if you prefer wired.

---

## Supported Controllers

| Controller | Protocol | Notes |
|---|---|---|
| **Xbox Series X / S** | BLE | Recommended — best tested |
| **PS4 DualShock 4** | BLE | Fully supported |
| **PS5 DualSense** | BLE | Fully supported |
| USB keyboard | USB HID | For C64 text input |
| USB gamepad | USB HID | Generic HID gamepads |

:::note
Original Xbox One controllers (pre-Series) use a proprietary wireless protocol and are **not** supported. Use a Series X/S controller.
:::

---

## Pairing a Bluetooth Controller

There's no pairing menu. While FPGA-Companion is running, the board looks for new Bluetooth
controllers by itself: it searches for 5 seconds, waits 10 seconds, and repeats, as long as it
has room for another device (up to four). Put your controller in **pairing mode** and leave it
there until it connects, which takes up to about **15 seconds**.

:::tip
The search pauses while a core is being programmed over WiFi. Pair before or after, not during.
:::

### Xbox Series X|S

1. Turn the controller on (press the Xbox button).
2. Hold the small **pair** button on the top of the controller until the Xbox button flashes quickly.
3. Wait up to 15 seconds. When it connects, the Xbox button stops flashing.

### PS4 DualShock 4

1. Make sure the controller is off.
2. Hold **Share** and the **PS** button until the light bar flashes.
3. Wait up to 15 seconds for it to connect.

### PS5 DualSense

1. Make sure the controller is off.
2. Hold **Create** and the **PS** button until the light bar flashes.
3. Wait up to 15 seconds for it to connect.

---

## Opening the Menu

Once a controller is connected, press **Menu** (≡) on an Xbox controller, or **Options** on a
PlayStation controller, to open the on-screen menu. Press it again to close it.

| In the menu | Xbox | PlayStation |
|---|---|---|
| Move | D-pad or left stick | D-pad or left stick |
| Select | A | Cross |
| Close | B or Menu | Circle or Options |

With a USB keyboard: **F12** opens and closes the menu, the arrow keys move, **Enter** or
**Space** selects, and **Esc** closes it.

---

## Button Mapping

:::note[Content Coming Soon]
Default button mapping tables for each core (A2600, C64) will be added here.
:::

Default mapping varies by core. The OSD menu allows remapping all buttons.

---

## Using a USB Keyboard or Gamepad

USB Host is **off by default**. To turn it on, start FPGA-Companion and press the ESP32-S3 SuperMini's **BOOT** button once. The board restarts, and its RGB LED turns **turquoise** (green means USB Host is off). Press **BOOT** again to turn it back off. The setting is saved, so it stays the way you left it after a power cycle.

You can now connect a keyboard, mouse, or gamepad to the ESP32-S3 SuperMini's **USB-C port**. The usual setup is a **USB-C to USB-A adapter** (often sold as a USB OTG adapter) in that port, a **USB hub** plugged into the adapter, and your keyboard and gamepad plugged into the hub. A single device can go straight into the adapter. USB HID devices are recognized automatically — no pairing needed.

While the ESP32-S3's USB-C port is used as a host, power the board through the **Retrocade board's USB-C port** (the one wired to the FPGA). Both USB-C ports can be powered at the same time.

:::tip[C64 Users]
A USB keyboard is very useful for the C64 core, which supports full keyboard input for BASIC and games that use keyboard controls.

To play with a USB gamepad on the C64 core, open the menu, go to **System** and set **Joyport 1** (or 2, whichever port the game reads) to **USB #1 Joy**, then **Settings → Save settings** so the choice survives a restart.
:::

---

## Pairing Remembers Your Controllers

FPGA-Companion stores paired controller info in flash memory. Your controller reconnects automatically the next time you turn it and the board on, with no re-pairing.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| Controller doesn't connect | Make sure it's in **pairing mode** (light flashing quickly), not just on, and wait up to 15 seconds. The search pauses while a core is being programmed over WiFi. Holding the pair button again makes a controller pair again from scratch |
| A fifth controller won't connect | The board connects up to four Bluetooth devices at a time; turn one off |
| The menu opened in the middle of a game | **Menu** (Xbox) or **Options** (PlayStation) opens the menu; press it again, or B / Circle, to close it |
| Controller disconnects during play | Move closer to the board; some USB-C chargers cause interference, so try a different power source |

---

## You're Ready to Play

Everything is set up. Connect your HDMI cable to a monitor, power on the Retrocade through the ESP32-S3 SuperMini's USB-C port, press **Menu** (Xbox) or **Options** (PlayStation) to open the menu, and pick a game.

---

## 🎓 Want to Go Deeper?

The Bluetooth HID implementation — how BLE pairing works, how the ESP32-S3 translates gamepad buttons to the FPGA's input interface, how you could add support for a new controller — is covered in the FPGA + ESP32 Wishbone Development course.

**[FPGA + ESP32 Wishbone Development →](https://learn.papilioworks.com)**
