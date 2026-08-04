# Frequently Asked Questions (FAQ)

### What is Tsuma?
Tsuma is a lightweight desktop companion that brings expressive VRM / 3D animations to AI coding assistants through the Model Context Protocol (MCP).

> *"Tsuma doesn't generate intelligence. She visualizes it."*

---

### Does Tsuma process or record my voice / prompts?
**No.** Tsuma never records your microphone, transcribes speech, or logs prompts. When automatic audio lip-sync is active, Tsuma reads output volume levels strictly in memory and discards every sample immediately after RMS calculation.

---

### Why are 3D model files missing from the repository clone?
To respect third-party model licensing and protect user privacy, character files (`.vrm` and `.vrma`) are not distributed in the git repository. Users add their own assets under `public/assets/`. See [INSTALLATION.md](INSTALLATION.md) for details.

---

### Which AI assistants work with Tsuma?
- **Codex**: Official support via MCP.
- **Cursor**: Official support via MCP.
- **Claude Code & Google Antigravity**: Support planned / experimental.

See the compatibility table in [README.md](../README.md#supported-integrations).

---

### Can I run Tsuma without an AI assistant connected?
Yes. You can launch Tsuma locally, drag the desktop overlay window, and send direct trigger events via loopback HTTP (`http://127.0.0.1:47831`) or protocol deep-links (`tsuma://greeting`).

---

### How do I change the listening port?
Set the `TSUMA_BRIDGE_PORT` (or `PERSONA_BRIDGE_PORT`) environment variable before launching Tsuma:

```bash
TSUMA_BRIDGE_PORT=5000 npm start
```

Update your AI assistant's MCP config URL accordingly.
