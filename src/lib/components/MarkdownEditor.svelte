<script lang="ts">
  import { EditorView } from "@codemirror/view";
  import { nibExtensions } from "$lib/editor/extensions";

  let { value, onchange }: { value: string; onchange: (text: string) => void } = $props();

  function mount(parent: HTMLElement) {
    const view = new EditorView({
      parent,
      doc: value,
      extensions: [
        ...nibExtensions,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) onchange(update.state.doc.toString());
        }),
      ],
    });
    view.focus();
    return { destroy: () => view.destroy() };
  }
</script>

<div class="cm-host" use:mount></div>