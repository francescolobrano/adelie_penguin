# Changelog

## 0.9.4 (pre-release)

### Changed
- The **About** window is the one of all the apps of Axis Mundi: the logo of Axis Mundi and the one of Adélie Penguin next to each other, in the colour of the skin. The buttons Licence and Third-party credits are still there.

### Not changed
- Everything else is as in 0.9.3.

## 0.9.3 (pre-release)

### Added
- **Moving backgrounds in SHOW mode, only if you agree.** Going to SHOW with a moving skin (C-G, Fantasy, Sci-Fi, Hacker) asks whether the background stands still or keeps moving. It asks also when you pick one of those skins while in SHOW, and once if the app opens in SHOW and you have not answered yet. Without a yes the background stands still.

### Changed
- The app file is now called `Adélie Penguin.app`, without the underscore. The old `Adelie_Penguin.app` is not replaced: move it to the Bin. The settings are kept.
- The tabs at the top are always centred, in two rows of four, at any window size.
- The three big octagons are closer, always at the same distance, at any zoom and window size.
- One line thickness for every octagon of the window (tabs, buttons, menu, panels, cards), the same at any zoom.

### Fixed
- Moving backgrounds stayed frozen after going from SHOW back to EDIT.
- Resizing the window restarted the background and moved parts of the page: the header now keeps its height and the big octagons follow the width without jumps.
- Hacker skin with Zoom Normal or Big in a narrow window: the version touched "Monitoring".

## 0.9.2 (pre-release)

### Changed
- **New name: Adélie Penguin** (until 0.9.1: The Endurance). The version number continues and the settings are kept.
- New logo and icon, in the same style as Puffin and Arctic Tern.
- New interface, the same as Puffin: header, tabs, octagons, panels, buttons and dialogs. The functions are the same.

### Added
- **Skins**, the same as Puffin: Dark, Light, C-G, Fantasy, Sci-Fi, Hacker. Gear at the top right, or Menu > Appearance. The phone pages follow the choice. Moving backgrounds only on the Home tab, still in SHOW mode.
- **Info** in the menu bar: About, and Third-party credits with the licence texts. The credit also shows in the Finder (Get Info).

### Fixed
- A script error of the window when going from the OSC monitor tab straight to Network.
- *(package of 0.9.2 replaced on 2026-12-22, second build)* Broken corners of the octagons with Zoom Normal and Big.
- *(second build)* Texts and numbers cut or on top of each other: core numbers on Macs with many cores, long names of Macs, disks, workspaces and network ports, OSC addresses, cue times on narrow phones with a big zoom, the credit line over the OSC log.

### Not changed
- Key apps and their readers.

## 0.9.1 (pre-release)

### Added
- **Phone view** tab in the Mac control window: the same page the phones see, at phone size. It is loaded only while the tab is open.
- **Keep awake** in the window menu: while The Endurance is open the display stays on, the Mac does not sleep and the screensaver does not start (battery or AC). Nothing is changed in System Settings.

### Changed
- New look, dark theme: octagons everywhere (indicators, cues, tags, tabs, buttons, fields and panels), each drawn with one continuous outline. The CPU, RAM and app indicators are regular octagons.
- The Call overlay on the phone page is an octagon.

### Removed
- **QLab sync** (main to backup): removed completely, from the window, the menu, the Network tab and the server.
- **Keynote** as a key app: no useful information could be read from it. A saved Keynote choice falls back to QLab. The beta key apps are unchanged.

### Fixed
- Pull info and Call failed when the Mac name had a curly apostrophe (for example "John's MacBook"): the name in the HTTP header is now plain ASCII.
- The monitor did not start when the app was inside a folder with spaces in its name.
- Removed an old copy of the launcher (`launcher_t`) left inside the app bundle.

## 0.9.0 (pre-release)
- First public version.
