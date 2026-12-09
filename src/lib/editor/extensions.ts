import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { markdown } from "@codemirror/lang-markdown";
import { drawSelection, EditorView, keymap } from "@codemirror/view";

import { livePreview } from "./livePreview";

const theme = EditorView.theme({
  "&": { height: "100%", color: "var(--text)", backgroundColor: "transparent" },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "inherit", lineHeight: "1.7", overflow: "auto" },
  ".cm-content": { caretColor: "var(--accent)", padding: "0 0 40px" },
  ".cm-cursor": { borderLeftColor: "var(--accent)" },
  ".cm-selectionBackground": { backgroundColor: "var(--selected)" },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
    backgroundColor: "var(--selected)",
  },
  ".cm-h1": { fontSize: "1.9em", fontWeight: "700", lineHeight: "1.3" },
  ".cm-h2": { fontSize: "1.5em", fontWeight: "700", lineHeight: "1.4" },
  ".cm-h3": { fontSize: "1.25em", fontWeight: "600" },
  ".cm-h4, .cm-h5, .cm-h6": { fontWeight: "600" },
  ".cm-strong": { fontWeight: "700" },
  ".cm-em": { fontStyle: "italic" },
  ".cm-inline-code": {
    fontFamily: "monospace",
    backgroundColor: "var(--hover)",
    borderRadius: "4px",
    padding: "0 4px",
  },
});

export const nibExtensions = [
  history(),
  drawSelection(),
  EditorView.lineWrapping,
  keymap.of([...defaultKeymap, ...historyKeymap]),
  markdown(),
  livePreview,
  theme,
];