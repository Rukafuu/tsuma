# Tsuma Architecture

Tsuma is designed with four narrow, decoupled security layers to isolate system execution, network boundaries, rendering, and native audio process inspection.

> **Core Philosophy**: *"Tsuma doesn't generate intelligence. She visualizes it."*

---

## Architectural Overview Diagram

```mermaid
graph TD
    subgraph AI Assistants & MCP Clients
        Codex["Codex Client"]
        Cursor["Cursor Client"]
        OtherMCP["MCP / HTTP Clients"]
    end

    subgraph Desktop Runtime (Electron Main Process)
        MCPServer["MCP HTTP Server<br/>(127.0.0.1:47831)"]
        LoopbackAPI["Loopback Event API"]
        MainApp["Main Process<br/>(Lifecycle & Tray Controls)"]
    end

    subgraph Native Audio Subsystem
        WinWASAPI["Windows WASAPI<br/>Loopback"]
        MacCoreAudio["macOS Core Audio<br/>Tap"]
        LinuxPipeWire["Linux PipeWire<br/>Graph"]
    end

    subgraph Isolated Sandboxed Renderer
        Preload["Preload Bridge<br/>(IPC Sandbox)"]
        ReactCanvas["React + Three.js"]
        VRMRuntime["VRM Model & VRMA<br/>Animation Engine"]
    end

    Codex -->|"MCP Tool Calls (Streamable HTTP)"| MCPServer
    Cursor -->|"MCP Tool Calls (Streamable HTTP)"| MCPServer
    OtherMCP -->|"POST /events or GET /mcp"| LoopbackAPI

    MCPServer -->|"Validated Animation Callbacks"| MainApp
    LoopbackAPI -->|"State Updates"| MainApp

    WinWASAPI -->|"NDJSON Lip Sync Levels"| MainApp
    MacCoreAudio -->|"NDJSON Lip Sync Levels"| MainApp
    LinuxPipeWire -->|"RMS Audio Level Stream"| MainApp

    MainApp -->|"Filtered IPC Events"| Preload
    Preload -->|"Normalized Animation / Audio Events"| ReactCanvas
    ReactCanvas -->|"Blend & Render Motion"| VRMRuntime
```

---

## Component Breakdown

### 1. Model Context Protocol (MCP) Server Layer
- **Location**: `electron/mcp-server.cjs`
- **Transport**: Stateless Streamable HTTP transport listening strictly on loopback (`127.0.0.1:47831`).
- **Function**: Receives structured JSON-RPC requests from AI coding assistants (Codex, Cursor) and exposes tools:
  - `play_animation`: Triggers character animations (`idle`, `greeting`, `talk`, `celebrate`, `dance`, etc.).
  - `control_window`: Shows, hides, or toggles window visibility.
  - `get_status`: Returns current window and voice state without exposing conversation content.
- **Security Boundary**: The MCP server cannot access the raw renderer, execute arbitrary commands, or read local file paths.

### 2. Electron Main Process & Lifecycle
- **Location**: `electron/main.cjs`
- **Function**: Owns desktop lifecycle, transparent window creation, tray icon controls, local URL scheme handling (`tsuma://`), and native listener lifecycle.
- **Security**: Strict Context Isolation and Node integration disabled for the renderer window.

### 3. Native Audio Listeners
- **Location**: `native/` and `scripts/`
- **Function**: Inspects output volume levels of designated target AI voice applications (e.g. OpenAI / Codex desktop app voice output).
- **Implementation**:
  - **Windows**: WASAPI loopback (`PROCESS_LOOPBACK_MODE_INCLUDE_TARGET_PROCESS_TREE`).
  - **macOS**: Core Audio process tap.
  - **Linux**: PipeWire graph stream matching.
- **Privacy Assurance**: Audio data is calculated in memory for RMS lip-sync levels (`0.0` to `1.0`) and immediately discarded. Audio is never recorded, transcribed, or stored.

### 4. Sandboxed WebGL & VRM Renderer
- **Location**: `src/` (React, Three.js, `@pixiv/three-vrm`)
- **Function**: Loads `.vrm` 3D character assets and applies `.vrma` skeletal motion sequences.
- **Security**: Sandboxed browser environment with zero filesystem, raw network, or operating system privileges. Reads normalized IPC events exposed by `preload.cjs`.
