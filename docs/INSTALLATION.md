# Installation Guide

This guide covers system requirements, setup instructions, and character asset installation for **Tsuma**.

---

## Requirements

Before installing Tsuma, ensure your environment meets the following requirements:

- **Node.js**: `v24.0.0` or newer
- **Package Manager**: `npm` (v10+ recommended)
- **OS**: Windows (10 build 20348+), macOS (14.2+), or Linux (with PipeWire)
- **Graphics**: Hardware-accelerated graphics session (for WebGL / Three.js rendering)

---

## Quick Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Rukafuu/tsuma.git
   cd tsuma
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up local character assets**:
   Tsuma requires local VRM and VRMA files to render and animate your companion. Follow the instructions in [Character Assets](#character-assets) below.

4. **Launch in development mode**:
   ```bash
   npm run dev
   ```

---

## Running Tsuma

### Normal Launch

```bash
npm start
```

### Headless / Background Launch (Minimized to Tray)

To start Tsuma directly in the system tray without taking focus:

```bash
npm start -- --background
```

---

## Character Assets

For copyright and privacy reasons, third-party 3D model and animation files are **not** bundled with the repository. You must supply your own `.vrm` model and `.vrma` animation files.

Place your assets in `public/assets/` following this structure:

```text
public/assets/
|-- model.vrm
|-- manifest.json
`-- animations/
    |-- idle.vrma
    |-- talk1.vrma
    |-- talk2.vrma
    |-- talk3.vrma
    |-- greeting.vrma
    |-- celebrate1.vrma
    |-- celebrate2.vrma
    |-- dance1.vrma
    |-- dance2.vrma
    |-- showcase.vrma
    |-- peace.vrma
    |-- shoot.vrma
    |-- spin.vrma
    |-- pose.vrma
    |-- squat.vrma
    |-- head-shake.vrma
    |-- dance25.vrma
    |-- dance28.vrma
    |-- hack.vrma
    `-- reading.vrma
```

### Asset Manifest

`public/assets/manifest.json` maps logical animation slots (such as `idle`, `talk`, `greeting`, `celebrate`, `dance`) to local filenames. See [ANIMATION_API.md](ANIMATION_API.md) for full details on animation slot mapping and contracts.

For asset licensing compliance and sources, refer to [ASSET_LICENSES.md](../ASSET_LICENSES.md).

---

## Platform Notes

### Windows
- Native WASAPI audio loopback requires Windows 10 build 20348 or Windows 11.
- Visual Studio C++ Build Tools are required if compiling native modules from source.

### macOS
- System Audio Recording permission is requested automatically when native audio level detection is active. Audio is processed strictly in-memory.

### Linux
- PipeWire setup is required for automatic voice process level detection.
- Hyprland and standard X11/Wayland window managers are supported out of the box.
