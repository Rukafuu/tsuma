<p align="center">
  <img src="docs/tsuma-logo.png" alt="Tsuma logo" width="240">
</p>

<h1 align="center">Tsuma</h1>

<p align="center">
  A cute, animated VRM companion that lives on your desktop and reacts to your AI assistant.
</p>

<p align="center">
  <strong>VRM + VRMA · MCP · Codex · Cursor · Windows, macOS and Linux</strong>
</p>

> [!NOTE]
> Tsuma is a customized fork of [Persona](https://github.com/xikhar/persona) by
> [xikhar](https://github.com/xikhar). The original application source is
> licensed under MIT.

## What Tsuma does

- Renders a VRM character in a transparent, always-on-top desktop window.
- Plays VRMA reactions requested by an AI assistant through a local MCP server.
- Detects supported voice-app output and animates the character while it speaks.
- Lets you drag the `•••` handle to move Tsuma; the position is restored next time.
- Keeps the character media local, so restricted models and motions are not
  accidentally published with the source.

Tsuma never speaks or records your microphone. The MCP server only exposes the
character's visual controls on `127.0.0.1`.

## Quick start

Requirements:

- Node.js 24 or newer
- npm
- A desktop session with hardware-accelerated graphics

```bash
git clone <your-tsuma-repository-url>
cd tsuma
npm install
npm run demo
```

Character media is intentionally not included. Before the first launch, add
your own VRM and VRMA files as described in [Character assets](#character-assets).

For later launches:

```bash
npm start
```

To start minimized in the background:

```bash
npm start -- --background
```

## Connect an AI assistant

Keep Tsuma running while the assistant is connected.

### Codex

```bash
codex mcp add tsuma --url http://127.0.0.1:47831/mcp
```

### Cursor

Add this server to your Cursor MCP configuration:

```json
{
  "mcpServers": {
    "tsuma": {
      "url": "http://127.0.0.1:47831/mcp"
    }
  }
}
```

The assistant can then use `play_animation`, `control_window`, and `get_status`.
For example: “Show Tsuma and make her greet me.”

## Installed animation contract

The public MCP interface uses friendly names instead of file paths:

| Command | Intended reaction |
| --- | --- |
| `idle` | Neutral idle |
| `reading` | Reading / working idle |
| `greeting` | Greeting |
| `talk` | Speaking |
| `celebrate` | Celebration |
| `dance` | Random dance |
| `showcase` | Character showcase |
| `peace` | Peace sign |
| `shoot` | Playful shooting pose |
| `spin` | Spin |
| `pose` | Pose |
| `squat` | Squat |
| `head_shake` | Head shake |
| `dance_25` | Dance 25 |
| `dance_28` | Dance 28 |
| `hack` | HACK dance |

An animation only works when its corresponding local `.vrma` file exists.

## Window controls

- Drag `•••` to move the window.
- Scroll over the character to zoom.
- Left-drag the character to orbit.
- Right-drag the character to pan.
- Use the tray icon to show, hide, or quit Tsuma.

## Character assets

VRM and VRMA files are ignored by Git on purpose. Add them locally under:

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

`public/assets/manifest.json` is the authoritative list of slots. You may use
different media, provided you rename the files to the expected slots and obey
their licenses.

The exact third-party media used during local development is not distributed
with Tsuma. Sources and important restrictions are documented in
[ASSET_LICENSES.md](ASSET_LICENSES.md).

## Development

```bash
npm run check
npm run native:build
npm run native:test
```

Build packages on the operating system you are targeting:

```bash
npm run dist:linux
npm run dist:windows
npm run dist:mac
```

More detail:

- [Architecture and development](docs/DEVELOPMENT.md)
- [Codex and integration API](docs/INTEGRATIONS.md)
- [Release process](docs/RELEASING.md)
- [Security policy](SECURITY.md)

## Credits and license

- Tsuma is based on [Persona](https://github.com/xikhar/persona), created by
  [xikhar](https://github.com/xikhar).
- The application source remains available under the [MIT License](LICENSE).
- The Tsuma logo was created for this fork and is included in the repository.
- Third-party VRM and VRMA media is not covered by the MIT license and is not
  included.

See [ASSET_LICENSES.md](ASSET_LICENSES.md) before distributing a build.
