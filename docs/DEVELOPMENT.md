# Developing Tsuma

This document covers development workflows, build procedures, testing, and native platform helpers for **Tsuma**.

---

## Architecture Overview

Tsuma maintains four narrow layers:

1. **Native Listeners**: Discover supported voice processes and calculate normalized output levels (`0.0` to `1.0`).
2. **Electron Main Process**: Controls application lifecycle, transparent window state, tray menu, MCP server, and IPC events.
3. **Sandboxed Preload**: Exposes strict IPC bridge boundaries to the WebGL renderer.
4. **React & Three.js Renderer**: Renders the 3D VRM model and blends VRMA animations.

No renderer code has direct filesystem, process, or raw audio access.

---

## MCP Server Development

`electron/mcp-server.cjs` owns the MCP schemas and translates validated tool calls into main process actions.

- **Port**: `127.0.0.1:47831` (overridable via `TSUMA_BRIDGE_PORT` or `PERSONA_BRIDGE_PORT`).
- **Transport**: Stateless Streamable HTTP transport.

When adding or extending MCP tools:
- Keep tool inputs strictly validated with Zod / JSON schemas.
- Mark read-only vs side-effecting tools accurately.
- Add protocol-level tests in `electron/mcp-server.test.cjs`.

---

## Developer Commands

```bash
# Code quality & safety checks
npm run check

# Individual sub-commands
npm run lint          # Run ESLint
npm test              # Run Node & Renderer unit tests
npm run assets:check  # Verify local VRM/VRMA asset safety & manifests
npm run build         # TypeScript build & Vite bundle

# Local execution
npm run dev           # Start Vite dev server & Electron in watch mode
npm start             # Start pre-built Electron app

# Native build & tests
npm run native:build  # Compile platform native audio helper
npm run native:test   # Execute native listener unit tests
```

---

## Packaging Distributions

Target builds must be run on their corresponding operating systems:

```bash
# Linux
npm run dist:linux
npm run dist:appimage

# Windows
npm run dist:windows

# macOS
npm run dist:mac
```

---

## Testing Strategy

- **Node Suite**: Tests MCP tool discovery, JSON-RPC handling, loopback security, and native helper IPC parsing.
- **Vitest Suite**: Tests Three.js animation blending contract and React component state.
- **Native Suite**: Exercises C++ / WASAPI (Windows), Objective-C++ / Core Audio (macOS), and PipeWire (Linux) listeners.

Refer to [RELEASING.md](RELEASING.md) for pre-release verification steps.
