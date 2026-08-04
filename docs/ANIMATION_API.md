# Animation API & Animation Contracts

Tsuma provides a predictable, decoupled animation system driven by **Animation Contracts**.

---

## What is an Animation Contract?

An **Animation Contract** is a stable, high-level name (like `idle`, `greeting`, `celebrate`, or `talk`) that represents a specific visual reaction.

Instead of requiring an AI agent to specify raw 3D file paths or low-level bone keyframes, the agent requests a symbolic reaction name. Tsuma maps that name to local `.vrma` files specified in `public/assets/manifest.json`.

---

## Why Does It Exist?

1. **Security & Privacy**: AI agents do not need filesystem access or knowledge of your local media directory.
2. **Model Independence**: You can swap out the 3D VRM model or replace animation files without changing your MCP client configuration or prompt logic.
3. **Deterministic Behavior**: AI tools interact with closed, validated animation schemas, eliminating runtime errors caused by missing file paths or invalid asset extensions.

---

## Minimal JSON Example

### 1. MCP Tool Call (Client -> Tsuma)

An AI coding assistant (like Codex or Cursor) sends an MCP tool call to Tsuma's loopback endpoint:

```json
{
  "name": "play_animation",
  "arguments": {
    "animation": "celebrate"
  }
}
```

### 2. Local Asset Manifest (`public/assets/manifest.json`)

Tsuma resolves `"celebrate"` against the local manifest:

```json
{
  "version": 1,
  "slots": {
    "idle": ["animations/idle.vrma"],
    "greeting": ["animations/greeting.vrma"],
    "celebrate": [
      "animations/celebrate1.vrma",
      "animations/celebrate2.vrma"
    ],
    "talk": [
      "animations/talk1.vrma",
      "animations/talk2.vrma",
      "animations/talk3.vrma"
    ]
  }
}
```

If multiple files are mapped to a single slot, Tsuma randomly selects one for natural variation.

---

## Lifecycle of an Animation Request

```text
[ AI Agent ] ──> (MCP play_animation: "celebrate")
                      │
                      ▼
[ MCP Server ] ──> Validates input schema & maps contract name
                      │
                      ▼
[ Electron Main ] ──> Sends IPC event to Preload Bridge
                      │
                      ▼
[ Three.js / VRM ] ──> Blends current pose -> Plays VRMA -> Smooth return to Idle
```

1. **Trigger**: An agent or user invokes an animation contract via MCP tool, HTTP loopback endpoint, or deep-link protocol (`tsuma://celebrate`).
2. **Validation**: The MCP server validates the requested contract against the allowed schema.
3. **Crossfade / Transition**: The Three.js VRM runtime crossfades smoothly from the current motion to the target `.vrma` animation track.
4. **Playback & Completion**: The character performs the reaction. Once completed, Tsuma seamlessly transitions back to the active `idle` state.

---

## Installed Animation Contracts

| Contract Name | Reaction Description |
| --- | --- |
| `idle` | Neutral idle state |
| `reading` | Focused reading / working pose |
| `greeting` | Welcoming wave or bow |
| `talk` | Speaking / expression motion |
| `celebrate` | Enthusiastic celebration |
| `dance` | Dynamic dance motion |
| `showcase` | Character turn & showcase |
| `peace` | Victory / peace pose |
| `shoot` | Playful finger-gun pose |
| `spin` | Full turn spin |
| `pose` | Model pose |
| `squat` | Squatting motion |
| `head_shake` | Head shake / nod |
| `hack` | Energetic hacking motion |

---

## Best Practices

- **Keep Slot Names Generic**: Standardize on high-level intent (`greeting`, `talk`, `celebrate`) rather than specific file names.
- **Use Crossfade Transitions**: Ensure custom VRMA animations start and end in neutral rest poses for smooth blending.
- **Fallback Safety**: If a requested contract is not installed in `manifest.json`, Tsuma safely falls back to `idle` without crashing.
