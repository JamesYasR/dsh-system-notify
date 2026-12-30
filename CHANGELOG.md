# Changelog

All notable changes to this project are documented here.

## 1.2.2

- **Widen the DSH support range to the whole `0.4.x` line**: `engines.dsh` and
  `dsh.compatibility.dsh` now use
  `>=0.2.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`. Existing 0.2.x / 0.3.x
  support is retained, and future 0.4.0 candidates, the 0.4.0 stable release,
  and 0.4.x patch releases are accepted. `0.5.0` and later remain excluded.
- **Verified against DSH `0.4.0-rc.1`**: no further host or client API change
  was required beyond the 1.2.1 adaptation; the plugin loads, its settings
  entry is registered, and desktop notification delivery works.

## 1.2.1

- Support DeepSeek Harness `0.4.0-rc.1` in the manifest.
- Move the notification form to the installed plugin's detail page.
- Hide the workflow notification option when the host has no workflow engine.

## 1.2.0 — 2026-12-20

DSH 0.3 compatibility declaration and manifest checks.

- **Stale DSH support range**: `dsh.compatibility.dsh` still stopped at
  `<0.3.0-0`, and the package had no `engines.dsh` declaration, so DSH could
  not enforce the plugin's compatibility at install/startup and newer plugin
  indexes could treat it as unsupported on DSH 0.3. Both fields now declare
  `>=0.2.0-rc.2 <0.4.0-0`, and `dsh.compatibility.dshReleases` lists
  `0.3.0-rc.2` and `0.3.0-rc.4` as compatible.
- **Verified against DSH `0.3.0-rc.4`**: the bundle row, `settings.section`
  settings page, `dsh-system-notify://` action protocol and Windows toast
  delivery all load and run on the current desktop runtime.
- **Install from GitHub for persistence**: a local `link:` install points at
  a checkout directory; deleting that directory leaves a dangling junction
  and the plugin cannot load. README now recommends the GitHub source for
  installed use and explains how to recover from a disabled/stale local row.
- Added manifest regression tests for package/runtime version agreement and
  DSH compatibility declarations (66 tests total).

## 1.1.0 — 2026-10-27

Interactive notifications and custom sound files.

- **Approve / reject from the notification**: approval requests now carry
  `Approve` / `Reject` buttons; the outcome is returned to DSH directly.
- **Answer questions from the notification**: single-choice options become
  buttons; overflow and multi-select questions open a picker dialog; `Other…`
  opens a text input. Unsupported shapes fall back to the Chat UI.
- **20 s interaction window** (configurable 5–300 s); timeout or `Open DSH`
  delegates back to the normal Chat prompt.
- Windows uses a per-user `dsh-system-notify://` protocol handler
  (`lib/responder.ps1`) to post actions to a loopback `/respond` route; Linux
  uses freedesktop `ActionInvoked` + zenity dialogs.
- Per-event **custom sound files** with upload from the settings page
  (WAV on Windows; WAV/OGG on Ubuntu), stored under the plugin config
  directory; legacy `sound.customPath` is still honoured.
- New settings: interactive toggle/timeout, per-event custom sound paths and
  upload buttons.
- 64 unit tests.

## 1.0.0 — 2026-10-27

Initial public release.

- Desktop notifications for DeepSeek Harness event lifecycle:
  - turn completed / error / blocked / max-tokens / aborted;
  - `ask_user_question` input requests and tool approval requests;
  - goal completed / blocked;
  - subagent and workflow completion (optional).
- Windows backend: PowerShell + WinRT Toast, DSH Desktop AUMID
  `com.deepseek.dsh`, click-to-focus through the `dsh://open` deep link.
- Ubuntu backend: `gdbus`/`notify-send` notifications, `paplay`/`pw-play`/`aplay`
  sounds, clickable notifications through `ActionInvoked` + `wmctrl`/`xdotool`.
- macOS best-effort backend: `osascript` + `afplay`, click support via
  `terminal-notifier`.
- Four notification styles with a dedicated privacy mode.
- Configurable events, sounds, delivery mode, quiet hours, minimum duration,
  cooldown, content fields and custom icon.
- Optional agent tool `send_desktop_notification`.
- Bilingual settings page (Chinese/English) under Settings → System
  Notifications, backed by same-origin host routes.
- Bundled original chime/alert WAV files and SVG/PNG artwork.
- 47 unit tests plus cross-platform CI (Ubuntu + Windows, Node 20/22).
