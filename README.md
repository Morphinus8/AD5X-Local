# AD5X Local

An experimental mobile web interface for FlashForge AD5X in Home Assistant OS. It talks directly to the printer on the LAN using port 8898. It needs neither a FlashForge account nor a Home Assistant API token.

## Install

Copy the ad5x_local directory into the Home Assistant local apps directory (/addons) using your existing local file access. Reload the app store, install AD5X Local under Local apps, start it, and open the sidebar entry as an administrator.

Start in demo mode to explore the interface. To connect a printer, enable LAN mode on the printer, set its private IPv4 address, serial number and LAN code in the Supervisor configuration, turn off demo mode, and restart the app. Leave controls disabled for monitoring. Keep the optional standalone port disabled when using Home Assistant ingress.

## Printer firmware

Choose the firmware in **Settings → Apps → AD5X Local → Configuration**. Save the change and restart AD5X Local.

| Installed firmware | Setting | Connection |
| --- | --- | --- |
| Original FlashForge | `zmod_enabled: false` (default) | FlashForge LAN API on port 8898 |
| Z-Mod | `zmod_enabled: true` | FlashForge LAN API on port 8898, plus Moonraker on port 7125 for Z-Mod features |

The switch selects which interfaces the app uses. It does not install or modify the printer firmware. Z-Mod features include Moonraker diagnostics, camera capture where a compatible stream is available, and Moonraker-based LED control. Keep the printer and these ports on your local network.

The interface shows status, temperatures, IFS, and recent files reported by the printer. It can upload a sliced AD5X `.gcode.3mf` without starting a print. Print start and scheduling are separately gated by `allow_print_start`, which defaults to off. The recent list can also include local upload receipts, so an entry alone does not verify that a file is still on the printer.

## Privacy

Keep all real settings in Supervisor. Never commit configuration exports, backups, logs, or printer files. Treat backups containing /data/options.json as sensitive. Communication between the app and printer uses HTTP on the LAN. Keep port 8898 on a trusted network.

## Development

Install ad5x_local/requirements.txt and run python -m unittest discover -s tests -v from the repository root. For a loopback demo, run python -m app --demo from ad5x_local.

MIT license. Unofficial project. The interface defaults to English. Choose Polski under Settings → Language to switch. Your browser remembers the selection.
