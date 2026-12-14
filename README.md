# Win Note — Hermes Agent Plugin

![Win Note](assets/catalog-banner.jpg)

A OneNote-style rich notes workspace for **Hermes Desktop** (full-page view on the left rail + dockable side pane beside chat) paired with 7 native **Hermes agent tools** (`win_note_*`) so your agent can read, search, create, and rich-edit your notes directly.

Works **out of the box with zero setup** using a private local SQLite database on your machine — or connect it to any cloud / external Notes API endpoint anytime from the in-app **`⚙` Storage & External Connection** menu (supporting **API Key / Bearer Token**, **Session Login**, **HTTP Basic Auth**, or **Trusted Private Network**).

## Features

- **Full Page + Dockable Side Pane:** Write long-form notes in full screen (`Win Note` in the left rail) or dock the same note beside your chat in the right-hand Explorer pane.
- **Rich TipTap + Yjs Editor:** Headings, font sizes, text colors, multicolor highlights, bold/italic/underline/strikethrough, inline code & code blocks, bullet/numbered/checklist lists, collapsible toggles, outline header folding, tables, inline image/file attachments, Undo/Redo, and Find & Replace (`Ctrl+F`).
- **OneNote-Style Organization:** Notebooks, nested folders with 6 folder colors, pages, tags, `PINNED`, `RECENT` (with resizable height), drag-and-drop reordering & moving, right-click / `···` row menus (`F2` rename, duplicate, move, export), and Trash with one-click Restore.
- **Flexible Storage (`⚙` Settings):**
  - **Local SQLite (default):** Zero configuration. Stored privately under `$HERMES_HOME/data/win-note/`.
  - **External Connection / Cloud (optional):** Connect any cloud or self-hosted endpoint via API Key / Bearer Token, Session Login (username + password), HTTP Basic Auth, or private tunnel — with one-click **Test Connection** right in the `⚙` modal.
- **Export, Print & Focus:** Export any page, folder, or notebook as Markdown or a structured `.zip` backup; clean Print / Save as PDF layout; distraction-free Focus mode; Page Comments drawer.
- **Hermes Agent Tools:** `win_note_tree`, `win_note_search`, `win_note_read`, `win_note_create`, `win_note_edit`, `win_note_update_meta`, `win_note_share`.

## Install

### Option 1 — Hermes Desktop (Recommended)
1. Open **Hermes Market → Plugins → Install from URL**.
2. Paste this repository URL:
   ```text
   https://github.com/NicholasZCode/hermes-win-note-plugin
   ```
3. Toggle **Win Note** **ON** in **Hermes Market → Plugins**.
4. Press **Ctrl+K** (or **⌘K** on macOS) and run **Reload desktop plugins**.
5. Open **Win Note** from the left rail (or the right-hand Explorer pane beside chat) — a starter **Personal → Getting Started → Welcome to Win Note** page will be ready immediately.

### Option 2 — Hermes CLI
```bash
hermes plugins install https://github.com/NicholasZCode/hermes-win-note-plugin
hermes plugins enable win-note
```
Then toggle **Win Note** **ON** in Hermes Desktop (**Hermes Market → Plugins**) and press **Ctrl+K** (or **⌘K**) → **Reload desktop plugins**.

> **Note:** If you see a `404 plugin not found` error on first launch, run `hermes gateway restart` in your terminal once so the new Python backend loads, then click **Retry Connection**.

## Updating
1. Run **Hermes Market → Plugins → Check for updates → Update all** (or `hermes plugins update` in your terminal).
2. Press **Ctrl+K** (or **⌘K**) → **Reload desktop plugins**.

## Privacy & disclosure

Win Note is a Hermes Desktop plugin with a Python agent-tool backend. What it touches, in full:

- **Network:** none out of the box. With **Local SQLite** (the default) no note data leaves your machine. If you configure an **External Connection**, requests (tree, page read/sync, asset upload/download, share links) go only to the endpoint URL you supply, authenticated the way you choose — Bearer API key, session login, HTTP Basic, or none on a trusted private network. No telemetry, no analytics, no third-party services, no update checks.
- **Storage:** notes, comments, attachments and connection settings live under `$HERMES_HOME/data/win-note/` (`notes.db`, `settings.json`, `attachments/`), shared by every profile of the same Hermes home. Exports (Markdown/ZIP/print) are generated on demand; nothing is uploaded.
- **Credentials:** the `WIN_NOTE_*` values declared under `optional_env` in `plugin.yaml` are resolved through Hermes's own credential route (`agent.secret_scope.get_secret`), so they come from the active profile's secrets — the plugin never reads `.env`, `auth.json`, a keychain or another tool's login. A password or API key typed into the `⚙` Storage Settings dialog is stored in `settings.json` in that data directory.
- **Desktop UI:** registers one full-page route (`/win-note`), one sidebar nav row, one dockable pane (docked into the Explorer/files zone) and one command-palette entry (**Open Win Note**). It injects a single `<style>` element (`hermes-win-note-styles`) with its own CSS — no external stylesheets, fonts or remote URLs — and removes it when the plugin is disabled or reloaded. Panel widths, section expansion and surface mode are kept in `localStorage` under `win-note.*` keys. No `document.body` observers and no overrides of Hermes core code.
- **Files and clipboard:** attachments are read from and written to the plugin's own data directory only. The clipboard is touched only when you press a Copy action.
- **Processes:** no shell commands, no background processes, no self-updater. Updates arrive through the catalog pin or `hermes plugins update`.
- **Agent tools:** the seven `win_note_*` tools let the agent read, search, create, rich-edit, re-tag and share pages of your notes when you ask it to; every call is a normal Hermes tool call, visible in the transcript.

## Development
```bash
npm install
npm run check
python3 tests/test_win_note_client.py -v
python3 tests/test_local_sqlite.py -v
```
