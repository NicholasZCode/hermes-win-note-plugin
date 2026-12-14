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

## Development
```bash
npm install
npm run check
python3 tests/test_win_note_client.py -v
python3 tests/test_local_sqlite.py -v
```
