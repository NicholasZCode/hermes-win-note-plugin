---
name: win-note
description: Read, search, create, and rich-edit Win Note pages (local SQLite or remote server).
---

# Win Note

Use the `win_note_*` tools whenever the user asks to find, read, create, organize, or edit notes in their Win Note notebooks (including shared notebooks).

## Workflow

1. **Locate first:** Call `win_note_tree` or `win_note_search` to get exact IDs and folder paths — never guess page IDs.
2. **Read before editing:** Always call `win_note_read(page_id=...)` before calling `win_note_edit` so you have the current content and exact 0-based `blockIndex` values.
3. **Prefer surgical edits:** Use `replace_text`, `table_add_row`, `table_update_cell`, `insert_before`, `replace_block`, or `move_blocks` rather than `set_document` so existing formatting, highlights, images, and outline indentation are preserved.
4. **Rich formatting:** `win_note_edit` supports Markdown (`#` headings, `- [ ]` checklists, pipe tables, `==highlights==`, `<details><summary>...</summary>...</details>` toggles) AND explicit `marks` (`bold`, `italic`, `underline`, `highlight`, `color`, `fontSize`, `link`) or full TipTap `blocks` JSON.
5. **Live sync:** Edits commit through canonical Yjs sync and appear live in Hermes Desktop and any connected remote clients within ~1 second.
