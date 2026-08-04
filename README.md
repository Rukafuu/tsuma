<p align="center">
  <img src="docs/tsuma-logo.png" alt="Tsuma logo" width="240">
</p>

<h1 align="center">Tsuma</h1>

<p align="center">
  Tsuma is a lightweight desktop companion that brings expressive Live2D animations to AI coding assistants through the Model Context Protocol (MCP). It works locally, preserves privacy and reacts to agent events instead of generating responses.
</p>

<p align="center">
  <em>"Tsuma doesn't generate intelligence. She visualizes it."</em>
</p>

<p align="center">
  <strong>Live2D & VRM · MCP · Codex & Cursor · Windows, macOS and Linux</strong>
</p>

> [!NOTE]
> Tsuma is a customized fork of [Persona](https://github.com/xikhar/persona) by [xikhar](https://github.com/xikhar). The original application source is licensed under MIT.

---

## Highlights

- **Live2D & VRM Desktop Companion**: Renders an expressive character in a transparent, always-on-top window.
- **MCP Compatible**: Exposes a local Model Context Protocol (MCP) server so AI coding assistants can trigger physical reactions.
- **Local-First & Privacy Preserving**: Operates strictly on `127.0.0.1`. Audio processing is strictly in-memory; Tsuma never records or stores conversations.
- **Animation Contracts**: Uses high-level symbolic names (`idle`, `greeting`, `celebrate`, `talk`) decoupled from raw file paths.
- **Works with Codex & Cursor**: Native support out of the box with zero cloud dependencies.
- **Extensible Transport Layer**: Supports MCP over HTTP loopback, direct URL protocol schemes (`tsuma://`), and IPC events.

---

## Demo

> [!TIP]
> Placeholders below represent preview media. Real recordings can be added as assets are finalized.

| Preview | Type | Description |
| --- | --- | --- |
| ![Tsuma Companion Idle Demo](docs/tsuma-logo.png) | **GIF / Image** | *Tsuma floating in a transparent overlay window in idle state.* |
| ![Tsuma MCP Reaction Demo](docs/tsuma-logo.png) | **MP4 / Video** | *AI assistant calling `play_animation("celebrate")` upon passing tests.* |
| ![Tsuma Cursor Integration](docs/tsuma-logo.png) | **Screenshot** | *Cursor IDE connected to Tsuma's local MCP endpoint on port 47831.* |

---

## Quick Start

### Requirements
- **Node.js**: 24 or newer
- **npm**: Standard package manager
- **OS**: Windows, macOS, or Linux with hardware-accelerated graphics

```bash
git clone https://github.com/Rukafuu/tsuma.git
cd tsuma
npm install
npm run dev
```

> [!NOTE]
> Character assets are not bundled in the repo for licensing reasons. Add your local `.vrm` and `.vrma` files to `public/assets/` before launching. See [INSTALLATION.md](docs/INSTALLATION.md) for step-by-step asset setup.

### Production Run

```bash
npm start
```

To launch minimized directly in the background / system tray:

```bash
npm start -- --background
```

---

## Supported Integrations

Tsuma connects to AI coding assistants using standard MCP transports:

| Client | Status | Notes |
| --- | --- | --- |
| **Codex** | ✅ Stable | Official MCP support via HTTP loopback |
| **Cursor** | ✅ Stable | Official MCP support via configuration |
| **Claude Code** | 🚧 Planned / Experimental | Documentation and testing coming |
| **Google Antigravity** | 🚧 Planned / Experimental | Documentation and testing coming |

### Connecting Codex

```bash
codex mcp add tsuma --url http://127.0.0.1:47831/mcp
```

### Connecting Cursor

Add Tsuma to your Cursor MCP settings (`mcpServers`):

```json
{
  "mcpServers": {
    "tsuma": {
      "url": "http://127.0.0.1:47831/mcp"
    }
  }
}
```

Once connected, your assistant can use tools like `play_animation`, `control_window`, and `get_status`. For example: *"Show Tsuma and make her celebrate!"*

---

## Architecture

Tsuma uses a four-layer architecture to isolate AI agent tools, Electron lifecycle, native listeners, and the WebGL renderer:

```mermaid
graph TD
    subgraph AI Assistants
        Codex["Codex Client"]
        Cursor["Cursor Client"]
    end

    subgraph Desktop Companion (Electron)
        MCPServer["MCP HTTP Server<br/>(127.0.0.1:47831)"]
        MainApp["Main Process<br/>(Window & Tray)"]
    end

    subgraph Isolated Renderer
        Preload["Preload Bridge"]
        VRMRuntime["React + Three.js VRM Engine"]
    end

    Codex -->|"MCP Tool Calls"| MCPServer
    Cursor -->|"MCP Tool Calls"| MCPServer
    MCPServer -->|"Animation Callbacks"| MainApp
    MainApp -->|"Filtered IPC"| Preload
    Preload -->|"Render Motion"| VRMRuntime
```

For the full architectural specification, see [ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Animation Contracts

### What is an Animation Contract?
An **Animation Contract** is a symbolic reaction name (e.g. `idle`, `greeting`, `celebrate`, `talk`, `dance`) that decouples AI prompt instructions from local 3D file structures.

### Why does it exist?
- **Security**: Prevents AI agents from needing direct filesystem access or path traversal privileges.
- **Flexibility**: You can swap models or animation assets without updating client tools or configuration.

### Minimal JSON Example

**MCP Request**:
```json
{
  "name": "play_animation",
  "arguments": {
    "animation": "greeting"
  }
}
```

**Local Manifest Mapping** (`public/assets/manifest.json`):
```json
{
  "slots": {
    "greeting": ["animations/greeting.vrma"]
  }
}
```

### Lifecycle & Best Practices
1. **Trigger**: Agent calls `play_animation("greeting")`.
2. **Validation**: MCP server checks contract against allowed schema.
3. **Blend**: Three.js smoothly crossfades into the VRMA animation track.
4. **Rest**: Upon completion, character returns seamlessly to `idle`.

Read the full [Animation API Documentation](docs/ANIMATION_API.md) for details.

---

## Roadmap

- [x] MCP transport layer (Streamable HTTP)
- [x] Live2D / VRM runtime integration
- [x] Animation API & contracts system
- [ ] Claude Code integration docs
- [ ] Google Antigravity integration docs
- [ ] Plugin system for custom events
- [ ] Built-in Asset Manager UI
- [ ] Enhanced VRM & Live2D blendshape support

---

## Release Checklist

Before issuing a release:

- [ ] Executable builds compiled & verified (`npm run dist:windows`, `npm run dist:mac`, `npm run dist:linux`)
- [ ] Documentation review ([INSTALLATION.md](docs/INSTALLATION.md), [ARCHITECTURE.md](docs/ARCHITECTURE.md), [ANIMATION_API.md](docs/ANIMATION_API.md))
- [ ] Demo media & screenshots updated
- [ ] Changelog updated ([CHANGELOG.md](CHANGELOG.md))
- [ ] Semantic version updated (`v0.1.0-alpha`)
- [ ] License verification ([LICENSE](LICENSE) & [ASSET_LICENSES.md](ASSET_LICENSES.md))

---

## GitHub Repository Metadata & Topics

Recommended GitHub topics for repository discoverability:

`mcp` · `model-context-protocol` · `live2d` · `desktop-companion` · `ai` · `assistant` · `typescript` · `electron` · `coding-agent` · `codex` · `cursor`

---

## Documentation Index

- [Installation & Asset Setup](docs/INSTALLATION.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [Animation API & Contracts](docs/ANIMATION_API.md)
- [Developer Guide](docs/DEVELOPMENT.md)
- [Frequently Asked Questions (FAQ)](docs/FAQ.md)
- [Release Process](docs/RELEASING.md)
- [Security Policy](SECURITY.md)

---

## Credits and License

- Tsuma is based on [Persona](https://github.com/xikhar/persona), created by [xikhar](https://github.com/xikhar).
- The application source code remains available under the [MIT License](LICENSE).
- Third-party VRM/VRMA media is not included. See [ASSET_LICENSES.md](ASSET_LICENSES.md).
