# Changelog

## 2.2.2 — 2026-12-06

- The player's controls (play/pause, seek bar, settings) no longer go missing when a video is windowed with the keyboard shortcut, the toolbar button or "always fill the tab". Seen on Vimeo players (for example on KodeKloud) and players built like them.

## 2.2.1 — 2026-12-04

- Clicking a video in an embedded player (for example Vimeo videos on KodeKloud) no longer exits windowed fullscreen. The player's own exit button still works.

## 2.2.0 — 2026-12-03

- **Always fill the tab**: add a site from the toolbar button or the settings page, and every video on it goes into windowed fullscreen on its own as soon as it loads, with no click needed. Press Esc to leave; that video stays put until a new one loads.
- **Video files opened directly** (links ending in `.mp4`, `.mkv`, `.webm`, `.mov` and similar) now fill the tab on their own, on any site. On by default; switch it off in settings. Only works when the browser plays the file in the tab rather than downloading it.

## 2.1.1 — 2026-11-26

- Video quality is easier to find: it's in the toolbar popup, and has its own section near the top of the settings page.

## 2.1.0 — 2026-11-26

- **Preferred video quality**: when a video goes windowed, it switches to 1080p (or the quality you pick in settings) if the player offers it, and otherwise keeps the site's choice. Works on YouTube, JW Player, Video.js and hls.js players.
- Firefox: now published on addons.mozilla.org, with automatic updates.

## 2.0.1 — 2026-11-26

- Firefox now requires version 140 or newer (Android: 142), the first versions that understand the add-on's data-collection declaration. Clears the two warnings shown by Mozilla's validator. No other changes.

## 2.0.0 — 2026-11-26

First open-source release; rewrite of the private Firefox-only v1.1.

- Builds for Chrome, Edge, Brave, Opera, Vivaldi (Chromium) and Firefox from one source; Safari via Xcode converter.
- Configurable shortcuts on a settings page: several shortcuts per action, any key combination.
- Clicking or double-clicking the video no longer exits windowed fullscreen; the player's own exit button still works. Links wrapping a player no longer navigate on click.
- New "in place" layout (default): the player stays where the site put it, so site controls and click handlers keep working. The v1.1 overlay method remains as an option.
- Players re-rendered by the site stay windowed.
- Embedded players (iframes) fill the whole tab.
- Built-in `<video controls>` fullscreen is converted to windowed.
- Toolbar popup: toggle the video, switch the extension off per site or everywhere.

## 1.1.0

- Player moved into a top-level overlay to avoid offset players on X.
- Ctrl + Shift + F toggle, Escape to exit.
