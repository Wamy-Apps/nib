import { syntaxTree } from "@codemirror/language";
import type { Range } from "@codemirror/state";
import { Decoration, EditorView, ViewPlugin } from "@codemirror/view";
import type { DecorationSet, ViewUpdate } from "@codemirror/view";

const hidden = Decoration.replace({});

const lineClasses: Record<string, string> = {
  ATXHeading1: "cm-h1",
  ATXHeading2: "cm-h2",
  ATXHeading3: "cm-h3",
  ATXHeading4: "cm-h4",
  ATXHeading5: "cm-h5",
  ATXHeading6: "cm-h6",
};

const markClasses: Record<string, string> = {
  StrongEmphasis: "cm-strong",
  Emphasis: "cm-em",
  InlineCode: "cm-inline-code",
};

const syntaxMarks = new Set(["HeaderMark", "EmphasisMark", "CodeMark"]);

function activeLines(view: EditorView): Set<number> {
  const { doc, selection } = view.state;
  const lines = new Set<number>();
  for (const range of selection.ranges) {
    const last = doc.lineAt(range.to).number;
    for (let n = doc.lineAt(range.from).number; n <= last; n++) lines.add(n);
  }
  return lines;
}

function build(view: EditorView): DecorationSet {
  const active = activeLines(view);
  const ranges: Range<Decoration>[] = [];

  for (const { from, to } of view.visibleRanges) {
    syntaxTree(view.state).iterate({
      from,
      to,
      enter: (node) => {
        const line = view.state.doc.lineAt(node.from);

        if (lineClasses[node.name]) {
          ranges.push(Decoration.line({ class: lineClasses[node.name] }).range(line.from));
        } else if (markClasses[node.name]) {
          ranges.push(Decoration.mark({ class: markClasses[node.name] }).range(node.from, node.to));
        } else if (
          syntaxMarks.has(node.name) &&
          !active.has(line.number) &&
          node.node.parent?.name !== "FencedCode"
        ) {
          // the space after the heading mark goes too
          const end = node.name === "HeaderMark" ? Math.min(node.to + 1, line.to) : node.to;
          ranges.push(hidden.range(node.from, end));
        }
      },
    });
  }

  return Decoration.set(ranges, true);
}

export const livePreview = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;

    constructor(view: EditorView) {
      this.decorations = build(view);
    }

    update(update: ViewUpdate) {
      const treeChanged = syntaxTree(update.startState) !== syntaxTree(update.state);
      if (update.docChanged || update.selectionSet || update.viewportChanged || treeChanged) {
        this.decorations = build(update.view);
      }
    }
  },
  { decorations: (plugin) => plugin.decorations },
);