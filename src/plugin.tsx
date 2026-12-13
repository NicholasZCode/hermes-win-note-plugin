import {
  PALETTE_AREA,
  ROUTES_AREA,
  SIDEBAR_NAV_AREA,
  atom,
  host,
  type PluginContext,
} from '@hermes/plugin-sdk';
import { NotesApi } from './api-adapter';
import { NotesWorkspace } from './notes/NotesWorkspace';
import { WIN_NOTE_CSS } from './styles';

const STYLE_ID = 'hermes-win-note-styles';

function ensureStyles(): () => void {
  if (typeof document === 'undefined') return () => {};
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement('style');
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }
  // Always update textContent on reload so new CSS rules take effect immediately.
  el.textContent = WIN_NOTE_CSS;
  return () => {
    const existing = document.getElementById(STYLE_ID);
    if (existing) existing.remove();
  };
}

export default {
  id: 'win-note',
  name: 'Win Note',
  register(ctx: PluginContext) {
    const removeStyles = ensureStyles();
    const api = new NotesApi(ctx);
    const selectedPageAtom = atom<string>('');

    const disposers = [
      removeStyles,

      // Option C — Full-page Notes route on the left rail
      ctx.register({
        id: 'win-note-route',
        area: ROUTES_AREA,
        data: { path: '/win-note' },
        render: () => (
          <NotesWorkspace ctx={ctx} api={api} mode="full" selectedPageAtom={selectedPageAtom} />
        ),
      }),

      ctx.register({
        id: 'win-note-nav',
        area: SIDEBAR_NAV_AREA,
        order: 35,
        data: {
          path: '/win-note',
          label: 'Win Note',
          codicon: 'book',
        },
      }),

      // Option C — Dockable Side Pane beside Chat
      ctx.register({
        id: 'win-note-pane',
        area: 'panes',
        title: 'Win Note',
        data: {
          placement: 'right',
          // Always a tab inside the Explorer (files) zone; re-homed every boot.
          dock: { pane: 'files', pos: 'center', enforce: true },
          width: '480px',
        },
        render: () => (
          <NotesWorkspace ctx={ctx} api={api} mode="pane" selectedPageAtom={selectedPageAtom} />
        ),
      }),

      // Command palette shortcut
      ctx.register({
        id: 'win-note-open-cmd',
        area: PALETTE_AREA,
        data: {
          label: 'Open Win Note',
          category: 'Notes',
          run: () => {
            if (typeof document !== 'undefined') {
              (host ?? ctx.host)?.navigate('/win-note');
            }
          },
        },
      }),
    ];

    return () => {
      for (const dispose of disposers) {
        try {
          dispose();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  },
};
